import assert from 'node:assert/strict';
import {handleRegistration,validToken,saveToDatabase} from '../app/menu/registration.js';
const env={MAAJGHAR_ORIGINS:'http://localhost:3000',MAAJGHAR_SESSION_SECRET:'testing_only_abcdefghijklmnopqrstuvwxyz_',MAAJGHAR_API_SECRET:'testing_only_1234567890abcdefghijklmnop',MAAJGHAR_API_URL:'https://test-api.invalid'};
const req=(body)=>new Request('http://localhost:3000/menu',{method:'POST',headers:{'Content-Type':'application/json',Origin:env.MAAJGHAR_ORIGINS},body:JSON.stringify(body)});
const sample={name:'Sample Visitor',mobile:'9876500000',marketing:false,building:'Hermes',flat:'A-101',language:'mr'};
for(const invalid of [{building:' '},{building:'__other__'},{flat:''},{language:'fr'}]){
 const bad=await handleRegistration(req({...sample,...invalid}),{env});
 assert.equal(bad.status,400);
}
let r=await handleRegistration(req(sample),{env,saveLead:async()=>{throw Error('DB unavailable')}});
assert.equal(r.status,503);assert.equal(r.headers.get('set-cookie'),null);
r=await handleRegistration(req({...sample,mobile:'123'}),{env,saveLead:async()=>{throw Error('must not be called')}});
assert.equal(r.status,400);
let attempts=0;const originalFetch=globalThis.fetch;
globalThis.fetch=async(url,options)=>{
 assert.equal(url,'https://test-api.invalid/api/maajghar/leads');
 assert.equal(options.headers['X-Maajghar-Secret'],env.MAAJGHAR_API_SECRET);
 const payload=JSON.parse(options.body);assert.equal(payload.mobile,sample.mobile);assert.equal(payload.building,sample.building);assert.equal(payload.flat,sample.flat);assert.equal(payload.language,sample.language);attempts++;
 return Response.json({ok:true});
};
try{
 r=await handleRegistration(req(sample),{env,saveLead:saveToDatabase});
 assert.equal(r.status,200);assert.equal(attempts,1);assert.equal((await r.json()).pdf,'/menu/pdf?lang=mr');
 assert.ok(validToken(r.headers.get('set-cookie'),env.MAAJGHAR_SESSION_SECRET));
}finally{globalThis.fetch=originalFetch}
const custom=await handleRegistration(req({...sample,building:'New Tower'}),{env,saveLead:async(lead)=>{assert.equal(lead.building,'New Tower');assert.equal(lead.flat,sample.flat)}});assert.equal(custom.status,200);
console.log('PASS: validation, database API write, secret, cookie gate, and failure handling');
