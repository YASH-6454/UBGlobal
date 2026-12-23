// Run from frontend: MAAJGHAR_PDF_KEY=<64 hex chars> node scripts/encrypt-maajghar-menu.mjs /path/to/menu.pdf
// This stores authenticated ciphertext only. Never commit the original PDF or its key.
import { createCipheriv, randomBytes } from 'node:crypto';
import { mkdir, readFile, readdir, unlink, writeFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
const lang=process.argv[3]||'en';
if(!['en','hi','mr'].includes(lang))throw Error('Use en, hi or mr');
const key=(lang==='en'?process.env.MAAJGHAR_PDF_KEY:process.env.MAAJGHAR_LOCALIZED_PDF_KEY)||'';
if(!/^[0-9a-fA-F]{64}$/.test(key)||!process.argv[2])throw Error('Pass the source PDF path and the corresponding 32-byte hex menu key.');
const source=await readFile(resolve(process.argv[2]));
if(source.subarray(0,5).toString()!=='%PDF-')throw Error('Source is not a PDF.');
const iv=randomBytes(12),cipher=createCipheriv('aes-256-gcm',Buffer.from(key,'hex'),iv);
const encrypted=Buffer.concat([iv,cipher.update(source),cipher.final(),cipher.getAuthTag()]);
const directory=resolve('private/maajghar-menu'+(lang==='en'?'':'-'+lang));await mkdir(directory,{recursive:true});
for(const name of await readdir(directory))if(/^part-\d{3}\.enc$/.test(name))await unlink(join(directory,name));
const chunkSize=680000;
for(let i=0;i<encrypted.length;i+=chunkSize){
  const part='part-'+String(i/chunkSize).padStart(3,'0')+'.enc';
  await writeFile(join(directory,part),encrypted.subarray(i,i+chunkSize));
}
console.log('Encrypted menu saved:', Math.ceil(encrypted.length/chunkSize),'parts.');
