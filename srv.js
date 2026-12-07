/* بوابة السيرفر: كود المدرب + سحب المحتوى. fail-closed: لا يوجد 200 في الفتحة دي = لا يوجد دروس. */
(function(){
const URL='https://bkchgimuzcihcrfgkonl.supabase.co/functions/v1/get-content';
const ANON='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJrY2hnaW11emNpaGNyZmdrb25sIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU5OTIzMzcsImV4cCI6MjExMTU2ODMzN30.tY7slifDDrllphsWorYIsin4FM9_7KcEAXtMDArSlQI';
const APP='coach',CK='code',CV='contentver',DK='devid';
let READY=false,PEND=false,MEM=null,TRIES=0;
const code=()=>{try{return LS.get(CK,'')||''}catch(e){return ''}};
const cached=()=>{try{return MEM}catch(e){return null}};
const cver=()=>{try{return LS.get(CV,null)}catch(e){return null}};
function wipe(){MEM=null;LS.set(CK,'');LS.set(CV,null)}
function devId(){let v=LS.get(DK,'');if(!v){v='';const a='0123456789abcdef';for(let i=0;i<32;i++)v+=a[Math.floor(Math.random()*16)];LS.set(DK,v)}return v}
function inject(d){if(window.__SRCINJ||!d||!d.src)return;['content','terms','stills','games','english'].forEach(k=>{if(!d.src[k])return;const sc=document.createElement('script');sc.textContent=d.src[k];document.head.appendChild(sc)});window.__SRCINJ=true}
function cachePay(d){try{caches.open('imgstore-v1').then(c=>c.put('/payload',new Response(JSON.stringify(d),{headers:{'Content-Type':'application/json'}}))).catch(()=>{})}catch(e){}}
function offlineTry(){
  return caches.open('imgstore-v1').then(c=>c.match('/payload')).then(r=>r?r.json():null).then(d=>{
    if(!d){lockScreen();return}
    if(!code()){codeScreen('');return}
    MEM=d;window.__OFFLINE=1;hydrate(d);route();
    const b=document.createElement('div');b.className='warn';b.style.margin='8px 0';b.textContent='أوفلاين: بتشتغل من نسخة محفوظة على الموبايل. الصور المحفوظة ظاهرة، والباقي هيفتح لما النت يرجع.';
    A.insertBefore(b,A.firstChild);
  }).catch(()=>lockScreen());
}
function offBoot(){setTimeout(function(){try{if(window.OFF){OFF.hydrateUrls().then(function(){if(window.ASSET)ASSET.apply()});OFF.ui();OFF.autoStart();}}catch(e){}},700)}
function hydrate(d){inject(d);window.ACAD=(d&&d.subjects)||d||{};if(d&&d.data)window.DATA=d.data;window.__SRVHYD=true;READY=true;offBoot()}
function screen(h){A.innerHTML=h;scrollTo(0,0)}
function codeScreen(msg){screen(`<div class="pin"><img src="${logoImg()}" alt=""><h1>${BRAND}</h1><p>أدخل كود المدرب</p><input id="cc" autocomplete="off" autocapitalize="characters" spellcheck="false"><button id="cb">دخول</button><div id="ce" style="color:#fca5a5;margin-top:10px;font-size:15px;min-height:20px">${msg||''}</div></div>`);
 const go=()=>{const v=($('#cc').value||'').trim();if(!v){$('#ce').textContent='اكتب الكود الأول';return}$('#cb').textContent='بيتحقق...';check(v)};
 $('#cb').onclick=go;$('#cc').onkeydown=e=>{if(e.key==='Enter')go()}}
function lockScreen(msg){screen(`<div class="pin"><img src="${logoImg()}" alt=""><h1>${BRAND}</h1><p>${msg||'التطبيق محتاج إنترنت عشان يفتح'}</p><button id="rt">إعادة المحاولة</button><div style="color:var(--mute);margin-top:12px;font-size:14px;line-height:1.7">اتأكد من الاتصال وجرب تاني. الدروس مش بتتفتح من غير تحقق من السيرفر.</div></div>`);$('#rt').onclick=()=>{PEND=false;READY=false;route()}}
function check(c,nover){
 if(PEND)return;PEND=true;
 const ct=new AbortController(),tm=setTimeout(()=>ct.abort(),12000);
 const v=nover?undefined:(cver()||undefined);
 fetch(URL,{method:'POST',signal:ct.signal,headers:{'Content-Type':'application/json',apikey:ANON},body:JSON.stringify({app:APP,code:c,version:v,device_id:devId()})})
  .then(r=>r.text().then(txt=>{
    clearTimeout(tm);PEND=false;
    let j={};try{j=JSON.parse(txt)}catch(e){}
    const why=(j&&(j.error||j.code))||'';
    const MSG={invalid_or_revoked:'الكود غير صالح أو تم إيقافه.',code_expired:'الكود ده انتهت صلاحيته. اطلب كود جديد.',device_limit:'الكود ده مفتوح على أجهزة كتير. اقفل جهاز تاني أو اطلب كود جديد.',rate_limited:'محاولات كتير على الكود. استنى دقيقة وجرب تاني.'};
    if(r.status===429){lockScreen(MSG.rate_limited);return}
    if(r.status===403||why==='device_limit'){lockScreen(MSG.device_limit);return}
    if(r.status===401){TRIES++;wipe();codeScreen((MSG[why]||(TRIES>=3?'الكود غير صالح أو تم إيقافه.':'الكود غير صالح.'))+(why?' <small style="opacity:.6">('+why+')</small>':''));return}
    if(r.status===400){lockScreen('طلب ناقص من التطبيق. اقفل التطبيق وافتحه تاني.');return}
    if(r.status>=500){lockScreen('السيرفر مش متاح دلوقتي. جرب تاني بعد شوية.');return}
    if(r.status!==200){lockScreen();return}
    if(j&&j.content){TRIES=0;MEM=j.content;LS.set(CK,c);LS.set(CV,j.version);cachePay(j.content);hydrate(j.content);route();return}
    if(j&&j.unchanged&&MEM){TRIES=0;LS.set(CK,c);hydrate(MEM);route();return}
    if(j&&j.unchanged&&!MEM){check(c,true);return}
    lockScreen();
  }))
  .catch(()=>{clearTimeout(tm);PEND=false;offlineTry()})
}
window.SRV={ready:()=>READY,enter:()=>{const c=code();if(c){check(c);return true}if(typeof OPEN_ACCESS!=='undefined'&&OPEN_ACCESS&&window.__BUNDLE){hydrate(window.__BUNDLE);if(window.route)route();return true}codeScreen('');return true},reset:()=>{READY=false},wipe:wipe,check:check,mem:()=>MEM};
})();
