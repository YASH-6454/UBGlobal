'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
const PAGE_SIZE = 50;
function dateLabel(value) {
  return new Date(value).toLocaleString('en-IN',{timeZone:'Asia/Kolkata',dateStyle:'medium',timeStyle:'short'});
}
export default function MaajgharLeads() {
  const router=useRouter();
  const [input,setInput]=useState(''),[q,setQ]=useState(''),[page,setPage]=useState(1);
  const [data,setData]=useState({leads:[],total:0}),[loading,setLoading]=useState(true),[error,setError]=useState(''),[refresh,setRefresh]=useState(0),[exporting,setExporting]=useState(false);
  useEffect(()=>{
    const controller=new AbortController();
    const request=async()=>{
      setLoading(true);setError('');
      try {
        const token=localStorage.getItem('admin_token');
        if(!token){router.push('/admin/login');return}
        const params=new URLSearchParams({q,page:String(page),limit:String(PAGE_SIZE)});
        const response=await fetch(API+'/api/admin/maajghar-leads?'+params,{headers:{Authorization:'Bearer '+token},signal:controller.signal,cache:'no-store'});
        if(response.status===401){localStorage.removeItem('admin_token');router.push('/admin/login');return}
        if(!response.ok)throw Error('Could not load customer leads.');
        setData(await response.json());
      }catch(err){if(err.name!=='AbortError')setError(err.message||'Unable to load leads.')}
      finally{if(!controller.signal.aborted)setLoading(false)}
    };request();return()=>controller.abort();
  },[q,page,refresh,router]);
  async function download(){
    setExporting(true);setError('');
    try{
      const token=localStorage.getItem('admin_token');
      if(!token){router.push('/admin/login');return}
      const response=await fetch(API+'/api/admin/maajghar-leads/export.csv?'+new URLSearchParams({q}),{headers:{Authorization:'Bearer '+token},cache:'no-store'});
      if(response.status===401){localStorage.removeItem('admin_token');router.push('/admin/login');return}
      if(!response.ok)throw Error('Could not export leads.');
      const url=URL.createObjectURL(await response.blob());const a=document.createElement('a');a.href=url;a.download='maajghar-event-leads.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
    }catch(err){setError(err.message||'Export failed.')}finally{setExporting(false)}
  }
  return <section className="space-y-5">
    <div className="flex flex-wrap justify-between items-start gap-3">
      <div><h1 className="text-3xl font-bold text-primary">Maajghar leads</h1><p className="mt-1 text-secondary">Event menu registrations</p></div>
      <button type="button" className="bg-primary text-white px-4 py-3 rounded-xl disabled:opacity-50" onClick={download} disabled={exporting}>{exporting?'Exporting…':'Export CSV'}</button>
    </div>
    <div className="bg-white rounded-2xl border border-surface-darker/40 p-5">
      <p className="text-secondary text-sm">Matching customers</p><p className="text-3xl text-primary font-bold">{loading?'—':data.total}</p>
    </div>
    <form className="flex flex-wrap gap-2" onSubmit={e=>{e.preventDefault();setPage(1);setQ(input.trim())}}>
      <input aria-label="Search name or mobile number" className="min-w-0 flex-1 bg-white border rounded-xl p-3" placeholder="Search name or mobile number" value={input} onChange={e=>setInput(e.target.value)} maxLength={100}/>
      <button className="bg-primary text-white px-4 rounded-xl" type="submit">Search</button>
      <button className="border px-4 rounded-xl" type="button" onClick={()=>{setInput('');setQ('');setPage(1);setRefresh(x=>x+1)}}>Reset / Refresh</button>
    </form>
    {error&&<p role="alert" className="text-red-700">{error}</p>}
    <div className="bg-white rounded-2xl border border-surface-darker/40 overflow-x-auto">
      <table className="w-full min-w-[1050px] text-left text-sm"><thead className="bg-surface"><tr>{['Name','Mobile','Building','Flat','Language','WhatsApp consent','First registration','Last registration'].map(x=><th className="p-3 font-semibold text-primary" key={x}>{x}</th>)}</tr></thead>
      <tbody>{loading?<tr><td colSpan={8} className="p-8 text-center">Loading…</td></tr>:data.leads.length===0?<tr><td colSpan={8} className="p-8 text-center">No leads found.</td></tr>:data.leads.map(lead=><tr key={lead.mobile} className="border-t border-surface-darker/40">
        <td className="p-3 font-medium">{lead.name}</td><td className="p-3 tabular-nums">+91 {lead.mobile}</td><td className="p-3">{lead.building||'—'}</td><td className="p-3">{lead.flat||'—'}</td><td className="p-3">{{en:'English',hi:'हिन्दी',mr:'मराठी'}[lead.language]||'English'}</td><td className="p-3">{lead.marketing_consent?'Yes':'No'}</td><td className="p-3">{dateLabel(lead.created_at)}</td><td className="p-3">{dateLabel(lead.last_registered_at)}</td>
      </tr>)}</tbody></table>
    </div>
    <div className="flex justify-between items-center"><button className="border py-2 px-4 rounded-lg disabled:opacity-40" disabled={loading||page===1} onClick={()=>setPage(x=>x-1)}>Previous</button><span className="text-sm">Page {page} of {Math.max(1,Math.ceil(data.total/PAGE_SIZE))}</span><button className="border py-2 px-4 rounded-lg disabled:opacity-40" disabled={loading||page*PAGE_SIZE>=data.total} onClick={()=>setPage(x=>x+1)}>Next</button></div>
    <p className="text-sm text-secondary">Marketing permission is recorded as submitted. Mobile ownership is not verified by OTP.</p>
  </section>
}
