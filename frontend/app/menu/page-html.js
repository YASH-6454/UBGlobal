export const pageHtml = String.raw`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#fff8ef"><meta name="robots" content="noindex"><title>Maajghar | Tiffin Menu</title>
<style>
:root{--cream:#fff9f1;--ink:#4d1722;--muted:#68504e;--orange:#d45c0b;--gold:#e89439;--line:#ead8c9;--white:#fff;--serif:Georgia,'Times New Roman',serif}
*{box-sizing:border-box}body{margin:0;background:var(--cream);color:var(--ink);font:16px/1.5 system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif}a{color:inherit}button,input{font:inherit}button{cursor:pointer}
.shell{max-width:1170px;margin:0 auto;padding:22px 32px 0}
header{display:flex;align-items:center;justify-content:space-between;gap:24px;border-bottom:1px solid var(--line);padding:0 0 18px}
.brand{display:block;width:145px;height:auto;mix-blend-mode:multiply}
header a{display:flex;align-items:center;gap:7px;color:var(--ink);font-size:14px;text-decoration:none;font-weight:600}header a:hover{text-decoration:underline}
main{display:grid;grid-template-columns:1fr .92fr;align-items:center;gap:72px;padding:50px 0 40px;min-height:590px}
.intro{position:relative;padding-top:10px}.kicker{color:#ad4b09;font-size:12px;letter-spacing:.17em;font-weight:750;text-transform:uppercase}
h1{font-family:var(--serif);font-weight:500;font-size:clamp(38px,5vw,68px);line-height:1.03;letter-spacing:-.045em;margin:15px 0 16px}
h1 em{color:var(--orange);font-weight:500} .intro p{font-size:17px;max-width:450px;margin:0 0 25px;color:var(--muted)}
.food{position:relative;max-width:440px;margin:0 auto 0 0;border-radius:45% 45% 24% 24%;background:radial-gradient(ellipse,#fbe5c4,transparent 69%);display:grid;place-items:center;min-height:220px}
.food img{width:min(96%,390px);height:auto;filter:drop-shadow(0 12px 16px #4d172225);transform:rotate(-6deg)}
.formcard{background:white;border:1px solid #edddd0;box-shadow:0 18px 56px #58211e13;border-radius:24px;padding:35px 34px;max-width:480px;width:100%;position:relative}
.formcard:before{content:"";display:block;width:50px;height:4px;background:var(--orange);border-radius:2px;margin-bottom:22px}
h2{font-family:var(--serif);font-size:31px;font-weight:600;line-height:1.17;letter-spacing:-.025em;margin:0 0 8px}
.subtitle{margin:0 0 23px;color:var(--muted);font-size:15px}
label.field{display:block;font-size:14px;font-weight:700;margin:16px 0 7px}
input[type=text],input[type=tel]{width:100%;height:52px;padding:0 14px;border:1px solid #d9c5ba;border-radius:8px;color:#341821;background:#fff;font-size:16px;outline:0}
input:focus-within{border-color:var(--orange);box-shadow:0 0 0 3px #e2782920}
.phone{display:flex;align-items:center;position:relative}.phone span{position:absolute;left:14px;font-weight:700;font-size:15px;border-right:1px solid #e4d6cc;padding-right:12px}.phone input{padding-left:68px}
.consent{display:flex;align-items:start;gap:10px;font-size:13px;line-height:1.5;margin:17px 0;color:var(--muted)}.consent input{accent-color:var(--orange);width:18px;height:18px;margin:1px 0 0;flex:none}
.primary{display:flex;justify-content:center;align-items:center;text-decoration:none;border:0;border-radius:9px;background:var(--ink);color:white;font-size:16px;font-weight:700;min-height:53px;padding:14px 18px;width:100%;transition:background .2s}.primary:hover{background:#6d2534}.primary:disabled{opacity:.65;cursor:wait}
.note{font-size:12px;color:#715c55;line-height:1.5;margin:12px 0 0;text-align:center}.error{color:#a0281e;font-size:13px;font-weight:600;margin:10px 0;min-height:0}.error:empty{display:none}
.trap{position:absolute;left:-9999px;top:-9999px}
footer{border-top:1px solid var(--line);display:flex;justify-content:space-between;gap:10px;align-items:center;padding:20px 0 24px;color:#755b50;font-size:12px}footer a{font-weight:600}
.success{padding:14px 0}.success h2{margin-bottom:12px}.success p{color:var(--muted);margin-bottom:22px}.success .mark{background:#fef3e6;border-radius:50%;height:54px;width:54px;display:grid;place-items:center;color:var(--orange);font-size:28px;margin-bottom:20px}
.loader{position:fixed;inset:0;z-index:1000;background:#fff;display:flex;align-items:center;justify-content:center;transition:opacity .3s}.loader[hidden]{display:none!important}.loader video{width:min(100vw,1024px);height:auto;max-height:80vh;background:white}.skip{position:absolute;bottom:max(30px,env(safe-area-inset-bottom));right:24px;color:#6e5143;background:#fff;border:1px solid #e7d9d0;padding:10px 16px;border-radius:30px;font-size:14px}
@media(max-width:780px){.shell{padding:15px 19px 0}header{padding:0 0 13px}.brand{width:117px}header a{font-size:13px}main{display:flex;flex-direction:column;gap:22px;align-items:stretch;min-height:auto;padding:24px 0 25px}.intro{padding:0 106px 0 0;min-height:126px}.kicker{font-size:10px;letter-spacing:.11em;white-space:normal}h1{font-size:clamp(31px,7.8vw,43px);margin:8px 0 10px}.intro p{font-size:13px;line-height:1.45;margin:0}.food{position:absolute;right:-1px;top:23px;width:105px;min-height:0;margin:0}.food img{width:115px;max-width:100%}.formcard{max-width:none;padding:24px 20px;border-radius:19px}.formcard:before{margin-bottom:15px}h2{font-size:26px}.subtitle{font-size:14px;margin-bottom:18px}footer{align-items:start;padding:15px 0 22px;line-height:1.5}.note{font-size:12px}}
@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important;transition:none!important}.loader{display:none!important}}
</style></head>
<body>
<div class="loader" id="loader" hidden aria-label="Maajghar opening animation"><video id="opening" muted playsinline preload="metadata" aria-hidden="true" src="/menu-assets/loading.mp4"></video><button class="skip" id="skip" type="button">Skip animation</button></div>
<div class="shell"><header><img class="brand" src="/menu-assets/logo.webp" alt="Maajghar — Traditional Food Culture of Bharat"><a href="https://www.maajghar.com/" target="_blank" rel="noopener noreferrer">Visit website</a></header>
<main><section class="intro"><div class="kicker">Tiffin subscription menu</div><h1>Fresh food.<br><em>Just like home.</em></h1><p>Discover Maajghar’s daily tiffins, subscription plans and fresh salads.</p><div class="food"><img src="/menu-assets/tiffin.webp" alt="Maajghar tiffin with rice, roti, vegetables, dal and salad"></div></section>
<section class="formcard" aria-labelledby="form-title">
<div id="entry"><h2 id="form-title">Explore our menu</h2><p class="subtitle">Enter your name and mobile number to view the full menu.</p>
<noscript><p class="error">Please enable JavaScript to access the menu.</p></noscript><form id="lead-form" method="post" action="/menu" novalidate>
<label for="name" class="field">Full name</label><input id="name" name="name" type="text" placeholder="Enter your full name" autocomplete="name" maxlength="100" required>
<label for="mobile" class="field">Mobile number</label><div class="phone"><span>+91</span><input id="mobile" name="mobile" type="tel" placeholder="10-digit mobile number" inputmode="numeric" autocomplete="tel-national" maxlength="14" required></div>
<label class="consent"><input type="checkbox" name="marketing" id="marketing"><span>I would like to receive menu updates and offers from Maajghar on WhatsApp. (Optional)</span></label>
<div class="trap" aria-hidden="true"><label>Leave this blank<input name="website" tabindex="-1" autocomplete="off"></label></div>
<p id="error" class="error" role="alert"></p><button class="primary" type="submit" id="submit">View Menu</button><p class="note">Your details are collected to provide menu access and manage your event enquiry. Marketing is optional.</p></form>
</div>
<div id="success" class="success" hidden><div class="mark" aria-hidden="true">✓</div><h2>Thank you!</h2><p>Your details have been received. Your menu is opening now.</p><a class="primary" href="/menu/pdf">Open PDF Menu</a></div>
</section></main><footer><span>Maajghar · Hiranandani Fortune City, Panvel</span><a href="https://www.maajghar.com/" target="_blank" rel="noopener noreferrer">maajghar.com</a></footer></div>
<script>
(function(){
const loader=document.getElementById('loader'),video=document.getElementById('opening');
let shown=false;try{shown=sessionStorage.getItem('maajghar-intro')==='1'}catch{}
function close(){loader.hidden=true;video.pause();try{sessionStorage.setItem('maajghar-intro','1')}catch{}}
if(!shown&&!matchMedia('(prefers-reduced-motion: reduce)').matches){loader.hidden=false;video.addEventListener('ended',close,{once:true});video.addEventListener('error',close,{once:true});document.getElementById('skip').addEventListener('click',close);video.play().catch(close);setTimeout(close,6200)}
const form=document.getElementById('lead-form'),submit=document.getElementById('submit'),error=document.getElementById('error'),mobile=document.getElementById('mobile');
function cleanPhone(v){const d=v.replace(/\D/g,'');return d.length===12&&d.startsWith('91')?d.slice(2):d}
mobile.addEventListener('input',()=>{mobile.value=cleanPhone(mobile.value).slice(0,10)});
form.addEventListener('submit',async(e)=>{
 e.preventDefault();error.textContent='';
 const data=new FormData(form), name=String(data.get('name')||'').trim(), phone=cleanPhone(String(data.get('mobile')||''));
 if(name.length<2){error.textContent='Please enter your full name.';document.getElementById('name').focus();return}
 if(!/^[6-9]\d{9}$/.test(phone)){error.textContent='Please enter a valid 10-digit Indian mobile number.';mobile.focus();return}
 submit.disabled=true;submit.textContent='Opening menu…';form.setAttribute('aria-busy','true');
 try{
 const response=await fetch('/menu',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,mobile:phone,marketing:data.has('marketing'),website:String(data.get('website')||'')})});
 const result=await response.json();
 if(!response.ok||!result.ok)throw new Error(result.message||'We could not save your details. Please try again.');
 document.getElementById('entry').hidden=true;document.getElementById('success').hidden=false;
 location.assign('/menu/pdf');
 }catch(err){error.textContent=err.message||'Please check your internet connection and try again.';submit.disabled=false;submit.textContent='View Menu';form.removeAttribute('aria-busy')}
});
})();
</script></body></html>`;
