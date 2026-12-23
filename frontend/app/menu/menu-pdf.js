import { createDecipheriv } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
const cached=new Map();
export async function loadMenuPdf(lang='en'){
 if(!['en','hi','mr'].includes(lang))throw Error('Unsupported language');
 const key=(lang==='en'?process.env.MAAJGHAR_PDF_KEY:process.env.MAAJGHAR_LOCALIZED_PDF_KEY)||'';
 if(!/^[0-9a-fA-F]{64}$/.test(key))throw Error('Menu encryption is not configured');
 if(cached.get(lang)?.key===key)return cached.get(lang).bytes;
 const dir=join(process.cwd(),'private',lang==='en'?'maajghar-menu':'maajghar-menu-'+lang);
 const parts=(await readdir(dir)).filter(n=>/^part-\d{3}\.enc$/.test(n)).sort();
 if(!parts.length||parts.some((p,i)=>p!=='part-'+String(i).padStart(3,'0')+'.enc'))throw Error('Missing encrypted menu parts');
 const encrypted=Buffer.concat(await Promise.all(parts.map(p=>readFile(join(dir,p)))));
 if(encrypted.length<32)throw Error('Invalid encrypted menu');
 const iv=encrypted.subarray(0,12), tag=encrypted.subarray(-16);
 const decipher=createDecipheriv('aes-256-gcm',Buffer.from(key,'hex'),iv);
 decipher.setAuthTag(tag);
 const bytes=Buffer.concat([decipher.update(encrypted.subarray(12,-16)),decipher.final()]);
 if(bytes.subarray(0,5).toString()!=='%PDF-')throw Error('Invalid menu file');
 cached.set(lang,{key,bytes});return bytes;
}
