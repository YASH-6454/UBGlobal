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
input[type=text],input[type=tel],#building{width:100%;height:52px;padding:0 14px;border:1px solid #d9c5ba;border-radius:8px;color:#341821;background:#fff;font-size:16px;outline:0}
input:focus-within,#building:focus{border-color:var(--orange);box-shadow:0 0 0 3px #e2782920}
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
header{gap:12px}
header nav{display:flex;align-items:center;justify-content:flex-end;gap:16px;flex:0 0 auto}
header nav a{font-size:14px;font-weight:600;white-space:nowrap;min-height:40px}
header nav a:focus-visible,#language:focus-visible{outline:2px solid var(--orange);outline-offset:3px}
.language-control{display:inline-flex;align-items:center;position:relative}
.language-control::after{content:"";position:absolute;right:12px;width:6px;height:6px;border-right:1.5px solid var(--ink);border-bottom:1.5px solid var(--ink);transform:translateY(-2px) rotate(45deg);pointer-events:none}
#language{appearance:none;-webkit-appearance:none;display:block;font:inherit;font-size:14px;font-weight:600;line-height:1.25;padding:10px 29px 10px 12px;background:#fffdf9;color:var(--ink);border:1px solid var(--line);border-radius:8px;min-height:40px;min-width:100px;cursor:pointer}
#language:hover{border-color:#ceae96}
#language:disabled{opacity:.65;cursor:wait}
@media(max-width:780px){header nav{gap:12px}header nav a{font-size:13px}#language{font-size:13px;min-width:94px;padding:10px 25px 10px 10px;min-height:40px}.language-control::after{right:11px}}
@media(max-width:365px){.brand{width:92px}header{gap:8px}header nav{gap:7px}header nav a{font-size:12px}#language{min-width:82px;font-size:12px;padding-left:9px;padding-right:23px}.language-control::after{right:10px}}
html:not(:lang(en)) :is(h1,h2,.kicker){letter-spacing:normal;line-height:1.35;font-family:system-ui,sans-serif}
html:not(:lang(en)) h1 em{font-style:normal}
@media(max-width:540px){html:not(:lang(en)) h1{font-size:clamp(23px,6.6vw,32px)}.phone input{padding-right:4px}}
.building-select{position:relative}
.building-select::after{content:"";position:absolute;right:18px;top:50%;width:7px;height:7px;border-right:1.8px solid var(--ink);border-bottom:1.8px solid var(--ink);transform:translateY(-70%) rotate(45deg);pointer-events:none}
#building{appearance:none;-webkit-appearance:none;font:inherit;font-size:16px;padding:0 42px 0 14px;cursor:pointer}
#building:invalid{color:#786a65}
#building option,#building optgroup{color:#341821}
</style></head>
<body>
<div class="loader" id="loader" hidden aria-label="Maajghar opening animation"><video id="opening" muted playsinline preload="metadata" aria-hidden="true" src="/menu-assets/loading.mp4"></video><button class="skip" id="skip" type="button">Skip animation</button></div>
<div class="shell"><header><img class="brand" src="/menu-assets/logo.webp" alt="Maajghar — Traditional Food Culture of Bharat"><nav><a href="https://www.maajghar.com/" target="_blank" rel="noopener noreferrer">Visit website</a><span class="language-control"><select id="language" aria-label="Language"><option value="en" lang="en">English</option><option value="hi" lang="hi">हिन्दी</option><option value="mr" lang="mr">मराठी</option></select></span></nav></header>
<main><section class="intro"><div class="kicker">Tiffin subscription menu</div><h1><span>Fresh food.</span><br><em>Just like home.</em></h1><p>Discover Maajghar’s daily tiffins, subscription plans and fresh salads.</p><div class="food"><img src="/menu-assets/tiffin.webp" alt="Maajghar tiffin with rice, roti, vegetables, dal and salad"></div></section>
<section class="formcard" aria-labelledby="form-title">
<div id="entry"><h2 id="form-title">Explore our menu</h2><p class="subtitle">Enter your name, mobile number, building and flat number to view the full menu.</p>
<noscript><p class="error">Please enable JavaScript to access the menu.</p></noscript><form id="lead-form" method="post" action="/menu" novalidate>
<label for="name" class="field">Full name</label><input id="name" name="name" type="text" placeholder="Enter your full name" autocomplete="name" maxlength="100" required>
<label for="mobile" class="field">Mobile number</label><div class="phone"><span>+91</span><input id="mobile" name="mobile" type="tel" placeholder="10-digit mobile number" inputmode="numeric" autocomplete="tel-national" maxlength="14" required></div>
<label for="building" class="field">Building name</label><div class="building-select"><select id="building" name="building" required><option id="building-placeholder" value="" disabled selected>Select your building</option><optgroup id="sector-a" label="Sector A"><option value="Hermes">Hermes</option><option value="Helios">Helios</option><option value="Melona">Melona</option><option value="Clio">Clio</option><option value="Argus">Argus</option><option value="Aura">Aura</option><option value="Aurora">Aurora</option><option value="Minerva">Minerva</option><option value="Atlas">Atlas</option></optgroup><optgroup id="sector-c" label="Sector C"><option value="Flora">Flora</option><option value="Zeus">Zeus</option><option value="Hera">Hera</option><option value="Artemis">Artemis</option><option value="Orion">Orion</option><option value="Vesta">Vesta</option><option value="Venus">Venus</option><option value="Selene">Selene</option></optgroup><option id="building-other-option" value="__other__">Other (building not listed)</option></select></div>
<div id="other-building-wrap" hidden><label for="other-building" class="field">Enter building name</label><input id="other-building" name="otherBuilding" type="text" maxlength="100" placeholder="Type your building name" disabled></div>
<label for="flat" class="field">Flat number</label><input id="flat" name="flat" type="text" maxlength="30" required placeholder="e.g. A-101">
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

const picker=document.getElementById('language');
const translations={
 'title':['माझघर | टिफ़िन मेन्यू','माझघर | डब्याचा मेनू'],
 '#skip':['एनिमेशन छोड़ें','अॅनिमेशन वगळा'],
 'header a':['वेबसाइट देखें','वेबसाइट पाहा'],
 '.kicker':['टिफ़िन सदस्यता मेन्यू','डबा वर्गणी योजना व मेनू'],
 'h1 span':['ताज़ा खाना।','ताजं जेवण.'],
 'h1 em':['बिल्कुल घर जैसा।','अगदी घरच्यासारखं.'],
 '.intro p':['माझघर के रोज़ के टिफ़िन, सदस्यता योजनाओं और ताज़ा सलाद के बारे में जानें।','माझघरचे रोजचे डबे, वर्गणी योजना आणि ताजे सॅलड यांची माहिती घ्या.'],
 '#form-title':['हमारा मेन्यू देखें','आमचा मेनू पाहा'],
 '.subtitle':['पूरा मेन्यू देखने के लिए अपना नाम, मोबाइल नंबर, इमारत का नाम और फ़्लैट नंबर भरें।','संपूर्ण मेनू पाहण्यासाठी तुमचे नाव, मोबाईल क्रमांक, इमारतीचे नाव आणि फ्लॅट क्रमांक भरा.'],
 '[for=name]':['पूरा नाम','पूर्ण नाव'],
 '#name@placeholder':['अपना पूरा नाम लिखें','तुमचे पूर्ण नाव लिहा'],
 '[for=mobile]':['मोबाइल नंबर','मोबाईल क्रमांक'],
 '#mobile@placeholder':['10 अंकों का नंबर','10 अंकी क्रमांक'],
 '[for=building]':['इमारत का नाम','इमारतीचे नाव'],
 '#building-placeholder':['अपनी इमारत चुनें','तुमची इमारत निवडा'],
 '#sector-a@label':['सेक्टर A','सेक्टर A'],
 '#sector-c@label':['सेक्टर C','सेक्टर C'],
 '#building-other-option':['अन्य (इमारत सूची में नहीं है)','इतर (इमारत यादीत नाही)'],
 '[for=other-building]':['इमारत का नाम लिखें','इमारतीचे नाव लिहा'],
 '#other-building@placeholder':['अपनी इमारत का नाम लिखें','तुमच्या इमारतीचे नाव लिहा'],
 '[for=flat]':['फ़्लैट नंबर','फ्लॅट क्रमांक'],
 '#flat@placeholder':['जैसे A-101','उदा. A-101'],
 '.consent span':['मुझे WhatsApp पर माझघर के मेन्यू और ऑफ़र की जानकारी चाहिए। (वैकल्पिक)','मला WhatsApp वर माझघरच्या मेनूतील बदल आणि ऑफर यांची माहिती हवी आहे. (ऐच्छिक)'],
 '#submit':['मेन्यू देखें','मेनू पाहा'],
 '.note':['मेन्यू दिखाने और कार्यक्रम से जुड़ी आपकी पूछताछ का जवाब देने के लिए हम आपकी जानकारी लेते हैं। प्रचार संदेश पाना वैकल्पिक है।','मेनू दाखवण्यासाठी आणि कार्यक्रमासंबंधी तुमच्या चौकशीला उत्तर देण्यासाठी आम्ही तुमची माहिती घेतो. जाहिरातीचे संदेश मिळवणे ऐच्छिक आहे.'],
 '#success h2':['धन्यवाद!','धन्यवाद!'],
 '#success p':['आपकी जानकारी मिल गई है। मेन्यू खुल रहा है।','तुमची माहिती मिळाली आहे. मेनू उघडत आहे.'],
 '#success a':['पीडीएफ़ मेन्यू खोलें','पीडीएफ मेनू उघडा'],
 'footer span':['माझघर · हिरानंदानी फॉर्च्यून सिटी, पनवेल','माझघर · हिरानंदानी फॉर्च्यून सिटी, पनवेल'],
 '#language@aria-label':['भाषा चुनें','भाषा निवडा'],
 '#loader@aria-label':['माझघर का एनिमेशन','माझघरचे अॅनिमेशन'],
 '.brand@alt':['माझघर — भारत की पारंपरिक खाद्य संस्कृति','माझघर — भारताची पारंपरिक खाद्यसंस्कृती'],
 '.food img@alt':['चावल, रोटी, सब्ज़ी, दाल और सलाद वाला टिफ़िन','भात, पोळी, भाजी, डाळ आणि सॅलड असलेला डबा']
};
const fields=Object.entries(translations).map(([key,labels])=>{
 const [selector,attr]=key.split('@'),el=document.querySelector(selector);
 return {el,attr,values:[attr?el.getAttribute(attr):el.textContent,...labels]};
});
let index=0;
function translate(){
 index=picker.selectedIndex;
 document.documentElement.lang=picker.value;
 error.textContent='';
 for(const {el,attr,values} of fields){
  if(attr)el.setAttribute(attr,values[index]);else el.textContent=values[index];
 }
 document.querySelector('#success a').href='/menu/pdf?lang='+picker.value;
}
picker.addEventListener('change',translate);
form.addEventListener('input',()=>{error.textContent=''});
const buildingPicker=document.getElementById('building'),otherBuilding=document.getElementById('other-building'),otherWrap=document.getElementById('other-building-wrap');
function syncOtherBuilding(){
 const other=buildingPicker.value==='__other__';
 otherWrap.hidden=!other;otherBuilding.disabled=!other;otherBuilding.required=other;
}
buildingPicker.addEventListener('change',()=>{syncOtherBuilding();if(!otherWrap.hidden)otherBuilding.focus()});
window.addEventListener('pageshow',syncOtherBuilding);
syncOtherBuilding();
window.addEventListener('pageshow',()=>{picker.disabled=false;submit.disabled=false;translate()});
function cleanPhone(v){
 const d=v.replace(/[०-९]/g,n=>String(n.charCodeAt(0)-2406)).replace(/\D/g,'');
 return d.length===12&&d.startsWith('91')?d.slice(2):d;
}
mobile.addEventListener('input',()=>{mobile.value=cleanPhone(mobile.value).slice(0,10)});
function warn(id,messages){error.textContent=messages[index];document.getElementById(id).focus()}
form.addEventListener('submit',async(e)=>{
 e.preventDefault();error.textContent='';
 if(submit.disabled)return;
 const data=new FormData(form),name=data.get('name').trim(),phone=cleanPhone(data.get('mobile'));
 const selected=String(data.get('building')||'');
 const building=String(selected==='__other__'?data.get('otherBuilding')||'':selected).trim(),flat=String(data.get('flat')||'').trim(),language=picker.value;
 if(name.length<2||!/[\p{L}]/u.test(name))return warn('name',['Enter your full name.','अपना पूरा नाम लिखें।','तुमचे पूर्ण नाव लिहा.']);
 if(!/^[6-9]\d{9}$/.test(phone))return warn('mobile',['Enter a valid 10-digit Indian mobile number.','सही 10 अंकों का भारतीय मोबाइल नंबर लिखें।','वैध 10 अंकी भारतीय मोबाईल क्रमांक लिहा.']);
 if(!selected)return warn('building',['Select your building.','अपनी इमारत चुनें।','तुमची इमारत निवडा.']);
 if(!/[\p{L}\p{N}]/u.test(building))return warn('other-building',['Enter your building name.','अपनी इमारत का नाम लिखें।','तुमच्या इमारतीचे नाव लिहा.']);
 if(!/[\p{L}\p{N}]/u.test(flat))return warn('flat',['Enter your flat number.','फ़्लैट नंबर लिखें।','फ्लॅट क्रमांक लिहा.']);
 picker.disabled=submit.disabled=true;submit.textContent=['Opening menu…','मेन्यू खुल रहा है…','मेनू उघडत आहे…'][index];form.setAttribute('aria-busy','true');
 try{
  const response=await fetch('/menu',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,mobile:phone,building,flat,language,marketing:data.has('marketing'),website:data.get('website')})});
  const result=await response.json();
  if(!response.ok||!result.ok||result.pdf!=='/menu/pdf?lang='+language)throw Error();
  document.getElementById('entry').hidden=true;document.getElementById('success').hidden=false;
  location.assign(result.pdf);
 }catch{
  picker.disabled=submit.disabled=false;form.removeAttribute('aria-busy');translate();
  error.textContent=['Could not open the menu. Please try again or ask our team for help.','मेन्यू नहीं खुल सका। फिर से कोशिश करें या हमारी टीम से मदद लें।','मेनू उघडता आला नाही. पुन्हा प्रयत्न करा किंवा आमच्या टीमची मदत घ्या.'][index];
 }
});
})();
</script></body></html>`;
