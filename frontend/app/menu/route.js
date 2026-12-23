import { pageHtml } from './page-html.js';
import { handleRegistration, noStore, saveToDatabase } from './registration.js';
import { loadMenuPdf } from './menu-pdf.js';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export async function GET() {
  return new Response(pageHtml,{headers:{...noStore,'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self'; media-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'"}});
}
export async function POST(request) {
  return handleRegistration(request,{saveLead:async(lead,env)=>{await loadMenuPdf(lead.language);await saveToDatabase(lead,env)}});
}
