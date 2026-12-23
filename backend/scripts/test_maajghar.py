"""Runs in isolation with in-memory MongoDB-like test doubles; never uses real customer data."""
import importlib.util
import os
import sys
import types
from pathlib import Path
from fastapi import FastAPI, Header, HTTPException
from fastapi.testclient import TestClient

class Result:
    acknowledged = True
    def __init__(self, matched_count, upserted_id=None):
        self.matched_count, self.upserted_id = matched_count, upserted_id
class Cursor:
    def __init__(self, docs): self.docs=docs
    def sort(self, order): return self
    def skip(self, n): self.docs=self.docs[n:]; return self
    def limit(self,n): self.docs=self.docs[:n]; return self
    def __aiter__(self):
        async def gen():
            for doc in self.docs: yield doc
        return gen()
class Collection:
    def __init__(self): self.docs={}
    async def update_one(self,q,update,upsert):
        key=q["_id"]
        if key in self.docs:
            self.docs[key].update(update["$set"]);return Result(1)
        if not upsert: return Result(0)
        self.docs[key]={"_id":key,**update["$setOnInsert"],**update["$set"]};return Result(0,key)
    async def count_documents(self,q): return len(self.docs)
    def find(self,q): return Cursor(list(self.docs.values()))
col=Collection()
database=types.ModuleType("database");database.get_db=lambda: {"maajghar_event_leads":col}
dependencies=types.ModuleType("dependencies")
async def get_current_admin(authorization: str | None=Header(default=None)):
    if authorization!="Bearer test-admin": raise HTTPException(status_code=401)
    return {"username":"test-admin"}
dependencies.get_current_admin=get_current_admin
ratelimit=types.ModuleType("ratelimit");ratelimit.check_rate_limit=lambda *a,**kw:None
pymongo=types.ModuleType("pymongo");errors=types.ModuleType("pymongo.errors")
class DuplicateKeyError(Exception): pass
errors.DuplicateKeyError=DuplicateKeyError
sys.modules.update(database=database,dependencies=dependencies,ratelimit=ratelimit,pymongo=pymongo)
sys.modules["pymongo.errors"]=errors
spec=importlib.util.spec_from_file_location("maajghar",Path(__file__).resolve().parent.parent/"routers/maajghar.py")
module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module)
app=FastAPI();app.include_router(module.router)
os.environ["MAAJGHAR_API_SECRET"]="local_test_only_1234567890abcdef_12345"
c=TestClient(app)
url="/api/maajghar/leads"; h={"X-Maajghar-Secret":os.environ["MAAJGHAR_API_SECRET"]}
lead={"name":"Test Visitor","mobile":"9876500000","marketing":False,"building":"Tower A","flat":"A-101","language":"mr"}
for patch in ({"flat":""},{"building":" "},{"language":"xx"}):
    assert c.post(url,json={**lead,**patch},headers=h).status_code==422
assert c.post(url,json=lead).status_code==403
assert c.post(url,json={**lead,"mobile":"123"},headers=h).status_code==422
assert c.post(url,json=lead,headers=h).json()=={"ok":True}
assert c.post(url,json={**lead,"name":"Test Updated","marketing":True},headers=h).json()=={"ok":True}
assert len(col.docs)==1 and col.docs["9876500000"]["name"]=="Test Updated"
assert c.post(url,json={"name":"Test Updated","mobile":lead["mobile"],"marketing":True},headers=h).status_code==200
assert col.docs[lead["mobile"]]["building"]=="Tower A"
assert c.post(url,json=lead,headers=h).status_code==200
assert c.post(url,json={**lead,"name":"Test Updated","marketing":True},headers=h).status_code==200
assert c.get("/api/admin/maajghar-leads").status_code==401
admin={"Authorization":"Bearer test-admin"}
r=c.get("/api/admin/maajghar-leads",headers=admin)
assert r.status_code==200 and r.json()["total"]==1 and r.json()["leads"][0]["marketing_consent"]==True
r=c.get("/api/admin/maajghar-leads/export.csv",headers=admin)
assert r.status_code==200 and "Test Updated" in r.text and "Tower A,A-101,mr" in r.text
assert c.get("/api/admin/maajghar-leads/export.csv").status_code==401
print("PASS: secret gate, validation, duplicate update, admin authentication, list, CSV")
