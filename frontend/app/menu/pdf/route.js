import { validToken, noStore } from '../registration.js';
import { loadMenuPdf } from '../menu-pdf.js';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export async function GET(request){
 if(!validToken(request.headers.get('cookie'),process.env.MAAJGHAR_SESSION_SECRET||'')){
  return new Response(null,{status:303,headers:{...noStore,Location:'/menu'}});
 }
 const lang=new URL(request.url).searchParams.get('lang')??'en';
 if(!['en','hi','mr'].includes(lang))return new Response(null,{status:400,headers:noStore});
 let bytes;try{bytes=await loadMenuPdf(lang)}catch{return new Response(({en:'Menu temporarily unavailable.',hi:'मेन्यू अभी उपलब्ध नहीं है।',mr:'मेनू सध्या उपलब्ध नाही.'})[lang],{status:503,headers:{...noStore,"Content-Type":"text/plain; charset=utf-8"}})}
 const size=bytes.length,headers={...noStore,'Content-Type':'application/pdf','Content-Disposition':'inline; filename="Maajghar-Tiffin-Menu-'+lang+'.pdf"','Accept-Ranges':'bytes'};
 let start=0,end=size-1,status=200;const range=request.headers.get('range');
 if(range){const match=/^bytes=(\d*)-(\d*)$/.exec(range);
  if(!match||(!match[1]&&!match[2]))return new Response(null,{status:416,headers:{...headers,'Content-Range':'bytes */'+size}});
  if(!match[1]){start=Math.max(0,size-Number(match[2]));end=size-1}else{start=Number(match[1]);end=match[2]?Math.min(end,Number(match[2])):end}
  if(start>end||start>=size||!Number.isSafeInteger(start)||!Number.isSafeInteger(end))return new Response(null,{status:416,headers:{...headers,'Content-Range':'bytes */'+size}});
  status=206;headers['Content-Range']='bytes '+start+'-'+end+'/'+size;
 }
 headers['Content-Length']=String(end-start+1);
 let offset=start;
 const body=new ReadableStream({pull(controller){
  if(offset>end){controller.close();return}
  const next=Math.min(offset+65536,end+1);
  controller.enqueue(bytes.subarray(offset,next));offset=next;
 }});
 return new Response(body,{status,headers});
}
