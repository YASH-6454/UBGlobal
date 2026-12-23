import { createHmac, timingSafeEqual } from 'node:crypto';
const TTL = 30 * 60;
export const noStore = { 'Cache-Control':'no-store', 'X-Content-Type-Options':'nosniff', 'Referrer-Policy':'no-referrer' };
export function json(body,status=200,headers={}) {
  return new Response(JSON.stringify(body),{status,headers:{...noStore,'Content-Type':'application/json; charset=utf-8',...headers}});
}
function equal(a,b){const x=Buffer.from(String(a)),y=Buffer.from(String(b));return x.length===y.length&&timingSafeEqual(x,y)}
function sign(value,secret){return createHmac('sha256',secret).update(value).digest('base64url')}
export function makeToken(secret){
 const value=String(Math.floor(Date.now()/1000)+TTL);return value+'.'+sign(value,secret);
}
export function validToken(cookie,secret){
 if(!secret||secret.length<32)return false;
 const token=(cookie||'').split(';').map(x=>x.trim()).find(x=>x.startsWith('maajghar_menu='))?.slice(14);
 if(!token)return false;const [exp,sig,...extra]=token.split('.');
 return !extra.length&&/^\d+$/.test(exp)&&Number(exp)>Math.floor(Date.now()/1000)&&Number(exp)<=Math.floor(Date.now()/1000)+TTL+2&&equal(sig||'',sign(exp,secret));
}
export function validate(body){
 if(!body||typeof body!=='object'||body.website)return null;
 const name=typeof body.name==='string'?body.name.trim().replace(/\s+/g,' '):'';
 const mobile=typeof body.mobile==='string'?body.mobile:'';
 if(name.length<2||name.length>100||/[\x00-\x1f\x7f]/.test(name)||! /[\p{L}]/u.test(name)||! /^[6-9]\d{9}$/.test(mobile))return null;
 const address=(value,max)=>typeof value==='string' && value.length<=max && !/[\x00-\x1f\x7f]/.test(value) && /[\p{L}\p{N}]/u.test(value) ? value.trim() : '';
 const building=address(body.building,100), flat=address(body.flat,30);
 const language=body.language??'en';
 if(!building||building==='__other__'||!flat||!['en','hi','mr'].includes(language))return null;
 return {name,mobile,building,flat,language,marketing:body.marketing===true,source:'Maajghar event stall'};
}
export async function saveToDatabase(lead,env=process.env){
 const base=(env.MAAJGHAR_API_URL||env.NEXT_PUBLIC_API_URL||'').replace(/\/$/,'');
 const secret=env.MAAJGHAR_API_SECRET||'';
 if(!base||secret.length<32)throw new Error('Maajghar API not configured');
 const url=new URL(base);
 if(url.protocol!=='https:'&&!(url.protocol==='http:'&&['localhost','127.0.0.1'].includes(url.hostname)))throw new Error('API must use HTTPS');
 const res=await fetch(base+'/api/maajghar/leads',{method:'POST',headers:{'Content-Type':'application/json','X-Maajghar-Secret':secret},body:JSON.stringify(lead),redirect:'error',cache:'no-store',signal:AbortSignal.timeout(20000)});
 const result=await res.json();
 if(!res.ok||result.ok!==true)throw new Error('Database write failed');
}
export async function handleRegistration(request,{env=process.env,saveLead=saveToDatabase}={}){
 const secret=env.MAAJGHAR_SESSION_SECRET||'';
 if(secret.length<32)return json({ok:false,message:'Menu registration is temporarily unavailable. Please ask our stall team for assistance.'},503);
 const origin=request.headers.get('origin');
 const allowed=(env.MAAJGHAR_ORIGINS||'https://ubglobal.in,https://www.ubglobal.in').split(',').map(x=>x.trim());
 if(!origin||!allowed.includes(origin))return json({ok:false,message:'Please open the menu link directly and try again.'},403);
 if(!(request.headers.get('content-type')||'').includes('application/json'))return json({ok:false,message:'Invalid request.'},415);
 let lead;
 try{const raw=await request.text();if(raw.length>3000)throw Error();lead=validate(JSON.parse(raw))}catch{}
 if(!lead)return json({ok:false,message:'Please check your name, mobile number, building and flat number.'},400);
 try{await saveLead(lead,env)}catch{return json({ok:false,message:'We could not save your details. Please try again in a moment or ask our stall team.'},503)}
 const cookie='maajghar_menu='+makeToken(secret)+'; Path=/menu; Max-Age='+TTL+'; HttpOnly; SameSite=Lax'+(origin.startsWith('https://')?'; Secure':'');
 return json({ok:true,pdf:'/menu/pdf?lang='+lead.language},200,{'Set-Cookie':cookie});
}
