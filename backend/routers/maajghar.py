"""Maajghar event registrations — use the existing UBGlobal MongoDB connection."""
from typing import Literal
import csv
import hmac
import io
import os
import re
from datetime import datetime, timezone
from fastapi import APIRouter, Depends, Header, HTTPException, Query, Response
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field, field_validator, model_validator
from pymongo.errors import DuplicateKeyError
from database import get_db
from dependencies import get_current_admin
from ratelimit import check_rate_limit

router = APIRouter()
COLLECTION = "maajghar_event_leads"
SOURCE = "Maajghar event stall"

class MaajgharLead(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    mobile: str = Field(pattern=r"^[6-9][0-9]{9}$")
    marketing: bool = False
    building: str | None = Field(default=None, min_length=1, max_length=100)
    flat: str | None = Field(default=None, min_length=1, max_length=30)
    language: Literal["en", "hi", "mr"] = "en"

    @field_validator("building", "flat")
    @classmethod
    def address(cls, value: str | None) -> str | None:
        if value is None:
            return None
        if not any(ch.isalnum() for ch in value) or any(ord(ch)<32 or ord(ch)==127 for ch in value):
            raise ValueError("Enter a valid address")
        return value.strip()

    @model_validator(mode="after")
    def address_pair(self):
        if (self.building is None) != (self.flat is None):
            raise ValueError("Provide building and flat together")
        return self

    @field_validator("name")
    @classmethod
    def clean_name(cls, name: str) -> str:
        name = " ".join(name.strip().split())
        if len(name) < 2 or not any(ch.isalpha() for ch in name) or any(ord(ch) < 32 or ord(ch) == 127 for ch in name):
            raise ValueError("Enter a valid name")
        return name

def require_frontend_secret(x_maajghar_secret: str | None = Header(default=None)) -> None:
    expected = os.getenv("MAAJGHAR_API_SECRET", "")
    if len(expected) < 32:
        raise HTTPException(status_code=503, detail="Registration unavailable")
    if not x_maajghar_secret or not hmac.compare_digest(x_maajghar_secret.encode("utf-8"), expected.encode("utf-8")):
        raise HTTPException(status_code=403, detail="Not authorized")

def collection():
    db = get_db()
    if db is None:
        raise HTTPException(status_code=503, detail="Database unavailable")
    return db[COLLECTION]

@router.post("/api/maajghar/leads", dependencies=[Depends(require_frontend_secret)])
async def register_lead(lead: MaajgharLead):
    # Per-process service limit; configure an additional Vercel POST /menu rate limit.
    check_rate_limit("maajghar:event", max_hits=300, window_seconds=60)
    col = collection()
    now = datetime.now(timezone.utc)
    # Mobile is the collection-specific unique _id: repeated/concurrent submissions do not create multiple leads.
    query = {"_id": lead.mobile}
    update = {
        "$setOnInsert": {"created_at": now, "mobile": lead.mobile},
        "$set": {"name": lead.name, "language": lead.language, "marketing_consent": lead.marketing,
                 "last_registered_at": now, "source": SOURCE},
    }
    if lead.building is not None:
        update["$set"].update({"building": lead.building, "flat": lead.flat})
    try:
        result = await col.update_one(query, update, upsert=True)
    except DuplicateKeyError:
        result = await col.update_one(query, update, upsert=False)
    if not result.acknowledged or not (result.matched_count or result.upserted_id is not None):
        raise HTTPException(status_code=503, detail="Registration could not be saved")
    return {"ok": True}

def search_query(q: str):
    q = q.strip()
    if not q:
        return {}
    pattern = re.escape(q)
    return {"$or": [{"name": {"$regex": pattern, "$options": "i"}},
                    {"building": {"$regex": pattern, "$options":"i"}},
                    {"flat": {"$regex": pattern, "$options":"i"}},
                    {"mobile": {"$regex": pattern}}]}

def serialize(doc):
    return {
        "building": doc.get("building",""), "flat": doc.get("flat",""),
        "language": doc.get("language","en"),
        "name": doc["name"], "mobile": doc["mobile"],
        "marketing_consent": doc["marketing_consent"], "source": doc["source"],
        "created_at": doc["created_at"].replace(tzinfo=timezone.utc).isoformat(),
        "last_registered_at": doc["last_registered_at"].replace(tzinfo=timezone.utc).isoformat(),
    }

def query_cursor(col, query):
    return col.find(query).sort([("last_registered_at", -1), ("_id", 1)])

@router.get("/api/admin/maajghar-leads")
async def get_leads(response: Response, page: int = Query(1, ge=1, le=100000),
                    limit: int = Query(50, ge=1, le=100),
                    q: str = Query("", max_length=100),
                    admin: dict = Depends(get_current_admin)):
    response.headers["Cache-Control"] = "no-store"
    col = collection()
    query = search_query(q)
    total = await col.count_documents(query)
    leads = [serialize(doc) async for doc in query_cursor(col, query).skip((page-1)*limit).limit(limit)]
    return {"total": total, "page": page, "limit": limit, "leads": leads}

def safe_csv(value):
    value = str(value)
    if value.lstrip().startswith(("=", "+", "-", "@")) or value.startswith(("\t", "\r", "\n")):
        return "'" + value
    return value

@router.get("/api/admin/maajghar-leads/export.csv")
async def export_leads(q: str = Query("", max_length=100),
                       admin: dict = Depends(get_current_admin)):
    col = collection()
    async def rows():
        output = io.StringIO()
        writer = csv.writer(output)
        writer.writerow(["First registration (UTC)", "Last registration (UTC)", "Name", "Mobile number", "Building", "Flat", "Language", "WhatsApp consent", "Source"])
        yield "\ufeff" + output.getvalue()
        async for doc in query_cursor(col, search_query(q)):
            d = serialize(doc)
            output.seek(0); output.truncate(0)
            writer.writerow([d["created_at"], d["last_registered_at"], safe_csv(d["name"]),
                             d["mobile"], safe_csv(d["building"]), safe_csv(d["flat"]), safe_csv(d["language"]),
                             "Yes" if d["marketing_consent"] else "No", d["source"]])
            yield output.getvalue()
    return StreamingResponse(rows(), media_type="text/csv; charset=utf-8", headers={
        "Content-Disposition": "attachment; filename=maajghar-event-leads.csv",
        "Cache-Control": "no-store",
    })
