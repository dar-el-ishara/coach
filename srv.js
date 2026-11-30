/* بوابة السيرفر: كود المدرب + سحب المحتوى. fail-closed: مفيش 200 في الفتحة دي = مفيش دروس. */
(function(){
const URL='https://bkchgimuzcihcrfgkonl.supabase.co/functions/v1/get-content';
const ANON='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJrY2hnaW11emNpaGNyZmdrb25sIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU5OTIzMzcsImV4cCI6MjExMTU2ODMzN30.tY7slifDDrllphsWorYIsin4FM9_7KcEAXtMDArSlQI';
const APP='coach',CK='code',CC='content';
let READY=false,PEND=false;
const code=()=>{try{return LS.get(CK,'')||''}catch(e){return ''}};
const cached=()=>{try{return LS.get(CC,null)}catch(e){return null}};
function wipe(){LS.set(CK,'');LS.set(CC,null)}
function hydrate(d){window.ACAD=(d&&d.subjects)||d||{};window.__SRVHYD=true;READY=true}
function screen(h){A.innerHTML=h;scrollTo(0,0)}
function codeScreen(msg){screen(`<div class="pin"><img src="icons/logo.png" alt=""><h1>دفتر المدرب</h1><p>أدخل كود المدرب</p><input id="cc" autocomplete="off" autocapitalize="characters" spellcheck="false"><button id="cb">دخول</button><div id="ce" style="color:#fca5a5;margin-top:10px;font-size:15px;min-height:20px">${msg||''}</div></div>`);
 const go=()=>{const v=($('#cc').value||'').trim();if(!v){$('#ce').textContent='اكتب الكود الأول';return}$('#cb').textContent='بيتحقق...';check(v)};
 $('#cb').onclick=go;$('#cc').onkeydown=e=>{if(e.key==='Enter')go()}}
function lockScreen(){screen(`<div class="pin"><img src="icons/logo.png" alt=""><h1>دفتر المدرب</h1><p>التطبيق محتاج إنترنت عشان يفتح</p><button id="rt">إعادة المحاولة</button><div style="color:var(--mute);margin-top:12px;font-size:14px;line-height:1.7">اتأكد من الاتصال وجرب تاني. الدروس مش بتتفتح من غير تحقق من السيرفر.</div></div>`);$('#rt').onclick=()=>{PEND=false;READY=false;route()}}
function check(c){
 if(PEND)return;PEND=true;
 const ct=new AbortController(),tm=setTimeout(()=>ct.abort(),12000);
 const ca=cached();
 fetch(URL,{method:'POST',signal:ct.signal,headers:{'Content-Type':'application/json',apikey:ANON},body:JSON.stringify({app:APP,code:c,version:ca?ca.version:undefined})})
  .then(r=>r.text().then(txt=>{
    clearTimeout(tm);PEND=false;
    let j={};try{j=JSON.parse(txt)}catch(e){}
    if(r.status===401){wipe();codeScreen('الكود غير صالح أو تم إيقافه');return}
    if(r.status!==200){lockScreen();return}
    if(j&&j.content){LS.set(CK,c);LS.set(CC,{version:j.version,data:j.content});hydrate(j.content);route();return}
    if(j&&j.unchanged&&ca){LS.set(CK,c);hydrate(ca.data);route();return}
    lockScreen();
  }))
  .catch(()=>{clearTimeout(tm);PEND=false;lockScreen()})
}
window.SRV={ready:()=>READY,enter:()=>{const c=code();if(c)check(c);else codeScreen('');return true},reset:()=>{READY=false},wipe:wipe,check:check};
})();
