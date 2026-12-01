/* الصور المحمية: بنطلب من السيرفر لينكات موقّعة قصيرة الأجل بعد التحقق، ومش بنخزّنها على الموبايل. */
window.ASSET=(function(){
const URL='https://bkchgimuzcihcrfgkonl.supabase.co/functions/v1/get-assets';
const ANON='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJrY2hnaW11emNpaGNyZmdrb25sIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU5OTIzMzcsImV4cCI6MjExMTU2ODMzN30.tY7slifDDrllphsWorYIsin4FM9_7KcEAXtMDArSlQI';
const DK='devid',CK='code',APP='coach';
let MAP={},EXP=0,Q=[],BUSY=false,FAILS=0;
function devId(){let v=LS.get(DK,'');if(!v){v='';const a='0123456789abcdef';for(let i=0;i<32;i++)v+=a[Math.floor(Math.random()*16)];LS.set(DK,v)}return v}
const code=()=>LS.get(CK,'')||'';
function note(t){let e=document.getElementById('assetnote');if(!e){e=document.createElement('div');e.id='assetnote';e.className='warn';e.style.cssText='font-size:14px;margin:8px 0';const h=document.querySelector('#app .card')||document.getElementById('app');if(h)h.appendChild(e)}e.textContent=t}
function flush(){
  if(BUSY||!Q.length)return;BUSY=true;
  const keys=Q.slice(0,50);Q=Q.slice(50);
  const ct=new AbortController(),tm=setTimeout(()=>ct.abort(),12000);
  fetch(URL,{method:'POST',signal:ct.signal,headers:{'Content-Type':'application/json',apikey:ANON},body:JSON.stringify({app:APP,code:code(),device_id:devId(),keys})})
   .then(r=>r.json().catch(()=>({})).then(j=>{
     clearTimeout(tm);BUSY=false;
     if(r.status===200&&j&&j.urls){FAILS=0;const ttl=(j.expires_in||900)*1000;Object.keys(j.urls).forEach(k=>{MAP[k]=j.urls[k]});EXP=Date.now()+ttl;apply();
       const miss=(j.missing||0);if(miss)note('فيه صور لسه مش مرفوعة على السيرفر ('+miss+') — هتظهر لما تترفع.');}
     else if(r.status===401||r.status===403){FAILS++;note('الصور مش بتفتح: الكود محتاج تحقق جديد. اقفل التطبيق وافتحه تاني بالكود.')}
     else{FAILS++;if(FAILS<3)setTimeout(flush,4000)}
     if(Q.length)flush();
   }))
   .catch(()=>{clearTimeout(tm);BUSY=false;FAILS++;if(FAILS<3)setTimeout(flush,4000)});
}
function signed(keys){
  return fetch(URL,{method:'POST',headers:{'Content-Type':'application/json',apikey:ANON},body:JSON.stringify({app:APP,code:code(),device_id:devId(),keys:keys})})
   .then(r=>r.json()).then(j=>(j&&j.urls)||{}).catch(()=>({}));
}
function want(k){if(!k||MAP[k]&&EXP>Date.now())return;if(Q.indexOf(k)<0)Q.push(k);setTimeout(flush,60)}
function apply(){
  const live=EXP>Date.now();
  document.querySelectorAll('img[data-asset]').forEach(img=>{
    const k=img.getAttribute('data-asset');
    if(window.OFF&&OFF.url&&OFF.url(k)){const u=OFF.url(k);if(img.getAttribute('src')!==u)img.setAttribute('src',u);return}
    if(live&&MAP[k]){if(img.getAttribute('src')!==MAP[k])img.setAttribute('src',MAP[k]);img.dataset.tried=''}
    else if(!img.dataset.tried){img.dataset.tried='1';if(typeof OPEN_ACCESS!=='undefined'&&OPEN_ACCESS&&!code()){if(img.getAttribute('src')!==k)img.setAttribute('src',k)}else want(k)}
  });
}
function refresh(){if(EXP&&Date.now()>EXP-60000){EXP=0;document.querySelectorAll('img[data-asset]').forEach(i=>i.dataset.tried='');apply()}}
try{new MutationObserver(()=>apply()).observe(document.body,{childList:true,subtree:true})}catch(e){}
window.addEventListener('load',apply);
setInterval(refresh,60000);
return {apply,want,refresh,signed,url:k=>MAP[k]||''};
})();
