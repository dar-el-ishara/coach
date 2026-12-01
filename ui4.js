/* ui4: Body-OS look: top bar, home grid */
(function(){
const A=document.getElementById('app');
function bar(){if(document.getElementById('tb'))return;const d=document.createElement('div');d.id='tb';d.innerHTML='<button id="tbs" aria-label="حسابي">⚙️</button><input id="tbq" type="search" enterkeyhint="search" placeholder="بحث في كل التطبيق"><span class="lg"><b>CoachPath</b><i>CP</i></span>';document.body.insertBefore(d,A);
 d.querySelector('#tbs').onclick=()=>{location.hash='#/me'};
 const q=d.querySelector('#tbq');let t;q.oninput=()=>{clearTimeout(t);t=setTimeout(()=>{const v=q.value.trim();if(!v)return;if(!/^#\/lib/.test(location.hash))location.hash='#/lib';let n=0;const go=()=>{const e=document.getElementById('lq');if(e){e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))}else if(n++<20)setTimeout(go,100)};setTimeout(go,150)},350)}}
bar();
const card=(e,t,s,h)=>`<button class="hc" onclick="location.hash='${h}'"><span class="e">${e}</span><span><b>${t}</b><small>${s}</small></span></button>`;
window.__homeBody=function(g,st,ll){
 const subs=A.querySelector('.cards2');const n=g.subs.length;
 const hero=`<div class="hb"><div class="nm"><b>${AR(g.p)}%</b><small>تقدّمك</small></div><div class="tx"><h1>CoachPath</h1><p>أكاديمية تدريب كرة القدم: اتعلّم، درّب، قيّم.</p></div></div>`;
 const cont=ll?`<button class="hc wide" onclick="location.hash='#/acad/${ll[0].id}/l/${ll[1].id}'"><span class="e">▶️</span><span><b>كمّل من حيث وقفت</b><small>${esc(ll[1].ar)}</small></span></button>`:'';
 const grid=`<div class="hg">${cont}`+card('📘','الأكاديمية',AR(n)+' مادة','#/spec')+card('🎬','الفيديوهات','شروحات الدروس','#/acad/vids')+card('🧰','استوديو المدرب','أدوات الحصة','#/tools')+card('📚','المكتبة','دوّر وصفّي الدروس','#/lib')+card('📖','المصطلحات','قاموس المدرب','#/acad/terms')+card('📑','المراجع','مصادر الدروس','#/acad/refs')+card('🏃','مسبح التمارين','تمارين جاهزة','#/drills')+card('📈','متابعة الأحمال','حمل التدريب','#/load')+card('🗓️','تصميم الوحدة','حضّر حصتك','#/plan')+card('🧑‍🤝‍🧑','تقييم اللاعبين','ورقة التقييم','#/sheet')+card('📋','لوحة التشكيل','رتّب اللاعبين','#/board')+card('🏆','ملف المدرب','إنجازك','#/portfolio')+`</div>`;
 A.innerHTML=hero+`<div class="gl">الأقسام</div>`+grid+`<div class="gl">مواد الأكاديمية</div>`+(subs?subs.outerHTML:'');
};

/* one fixed bottom bar everywhere */
(function(){const TB=document.getElementById('tabs');if(!TB)return;
const TABS5=[['','home','الرئيسية'],['spec','grid','الأكاديمية'],['tools','tools2','الاستوديو'],['lib','lib','المكتبة'],['me','user','حسابي']];
const act=()=>{const k=(location.hash||'#/').replace(/^#\/?/,'').split('/')[0];if(k===''||k==='home')return '';if(k==='lib')return 'lib';if(k==='me')return 'me';if(k==='tools'||['plan','sheet','review','board','match','noeq','aid','water','study','field','train','drills','flash','load','portfolio','offline'].includes(k))return 'tools';return 'spec'};
let busy=false;const fix=()=>{if(busy||!TB.children.length)return;const a=act();if(TB.dataset.k===a&&TB.children.length===TABS5.length)return;busy=true;TB.dataset.k=a;TB.innerHTML=TABS5.map(n=>`<button class="${n[0]===a?'on':''}" onclick="location.hash='#/${n[0]}'" aria-label="${n[2]}">${ico(n[1],23)}<span>${n[2]}</span></button>`).join('');busy=false};
new MutationObserver(fix).observe(TB,{childList:true});addEventListener('hashchange',()=>setTimeout(fix,0));fix();})();
try{LS.set('theme','dark');document.documentElement.setAttribute('data-theme','dark');const m=document.querySelector('meta[name=theme-color]');if(m)m.content='#0D131F'}catch(e){}
setTimeout(()=>{try{window.route()}catch(e){}},0);
})();
