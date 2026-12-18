import { createDecipheriv } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
let cached;
export async function loadMenuPdf(){
 const key=process.env.MAAJGHAR_PDF_KEY||'';
 if(!/^[0-9a-fA-F]{64}$/.test(key))throw Error('Menu encryption is not configured');
 if(cached?.key===key)return cached.bytes;
 const dir=join(process.cwd(),'private','maajghar-menu');
 const parts=(await readdir(dir)).filter(n=>/^part-\d{3}\.enc$/.test(n)).sort();
 if(!parts.length||parts.some((p,i)=>p!=='part-'+String(i).padStart(3,'0')+'.enc'))throw Error('Missing encrypted menu parts');
 const encrypted=Buffer.concat(await Promise.all(parts.map(p=>readFile(join(dir,p)))));
 if(encrypted.length<32)throw Error('Invalid encrypted menu');
 const iv=encrypted.subarray(0,12), tag=encrypted.subarray(-16);
 const decipher=createDecipheriv('aes-256-gcm',Buffer.from(key,'hex'),iv);
 decipher.setAuthTag(tag);
 const bytes=Buffer.concat([decipher.update(encrypted.subarray(12,-16)),decipher.final()]);
 if(bytes.subarray(0,5).toString()!=='%PDF-')throw Error('Invalid menu file');
 cached={key,bytes};return bytes;
}
