/* ui4: Body-OS look: top bar, home grid */
(function(){
const A=document.getElementById('app');
function bar(){if(document.getElementById('tb'))return;const d=document.createElement('div');d.id='tb';
 d.innerHTML='<button class="tbb" id="tbback" aria-label="رجوع"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button><div class="tbt" id="tbt">CoachPath</div><button class="tbb" id="tbhome" aria-label="الرئيسية"><svg viewBox="0 0 24 24"><path d="M4 11.5l8-6.5 8 6.5"/><path d="M6.5 10.5V19h11v-8.5"/></svg></button>';
 document.body.insertBefore(d,A);
 d.querySelector('#tbback').onclick=()=>{try{if(history.length>1){history.back();return}}catch(e){}location.hash='#/'};
 d.querySelector('#tbhome').onclick=()=>{location.hash='#/'};
}
window.__setTitle=function(t){const e=document.getElementById('tbt');if(e&&t)e.textContent=t;window.__titleSet=true};
function titleFallback(){const h1=document.querySelector('#app h1');if(window.__titleSet||!h1)return;const t=h1.textContent.trim();if(t)window.__setTitle(t)}
addEventListener('hashchange',()=>{window.__titleSet=false;[400,900,1600].forEach(ms=>setTimeout(titleFallback,ms))});
bar();
const card=(k,t,s,h)=>`<button class="hc" onclick="location.hash='${h}'"><span class="e">${window.illo?illo(k):''}</span><span><b>${t}</b><small>${s}</small></span></button>`;
window.__homeBody=function(g,st,ll){
 const subs=A.querySelector('.cards2');const n=g.subs.length;
 const hero=`<div class="hb"><div class="nm"><b>${AR(g.p)}<i>٪</i></b><small>تقدّمك</small></div><div class="tx"><h1>CoachPath</h1><p>أكاديمية تدريب كرة القدم: اتعلّم، درّب، قيّم.</p></div></div>`;
 const cont=ll?`<button class="hc wide" onclick="location.hash='#/acad/${ll[0].id}/l/${ll[1].id}'"><span class="e" style="color:#d97706">${ico('play',30)}</span><span><b>كمّل من حيث وقفت</b><small>${esc(ll[1].ar)}</small></span></button>`:'';
 const grid=`<div class="hg">${cont}`+card('grid','الأكاديمية',AR(n)+' مادة','#/spec')+card('video','الفيديوهات','شروحات الدروس','#/acad/vids')+card('tools','استوديو المدرب','أدوات الحصة','#/tools')+card('book','المكتبة','دوّر وصفّي الدروس','#/lib')+card('doc','المصطلحات','قاموس المدرب','#/acad/terms')+card('refs','المراجع','مصادر الدروس','#/acad/refs')+card('training','مسبح التمارين','تمارين جاهزة','#/drills')+card('load','متابعة الأحمال','حمل التدريب','#/load')+card('calendar','تصميم الوحدة','حضّر حصتك','#/plan')+card('players','تقييم اللاعبين','ورقة التقييم','#/sheet')+card('tactics','لوحة التشكيل','رتّب اللاعبين','#/board')+card('trophy','ملف المدرب','إنجازك','#/portfolio')+`</div>`;
 A.innerHTML=hero+`<div class="gl">الأقسام</div>`+grid+`<div class="gl">مواد الأكاديمية</div>`+(subs?subs.outerHTML:'');
};

/* one fixed bottom bar everywhere */
(function(){const TB=document.getElementById('tabs');if(!TB)return;
const TABS5=[['','home','الرئيسية'],['spec','grid','الأكاديمية'],['tools','tools2','الاستوديو'],['lib','lib','المكتبة'],['me','user','حسابي']];
const act=()=>{const k=(location.hash||'#/').replace(/^#\/?/,'').split('/')[0];if(k===''||k==='home')return '';if(k==='lib')return 'lib';if(k==='me')return 'me';if(k==='tools'||['plan','sheet','review','board','match','noeq','aid','water','study','field','train','drills','flash','load','portfolio','offline'].includes(k))return 'tools';return 'spec'};
let busy=false;const fix=()=>{if(busy||!TB.children.length)return;const a=act();if(TB.dataset.k===a&&TB.children.length===TABS5.length)return;busy=true;TB.dataset.k=a;TB.innerHTML=TABS5.map(n=>`<button class="${n[0]===a?'on':''}" onclick="location.hash='#/${n[0]}'" aria-label="${n[2]}">${ico(n[1],23)}<span>${n[2]}</span></button>`).join('');busy=false};
new MutationObserver(fix).observe(TB,{childList:true});addEventListener('hashchange',()=>setTimeout(fix,0));fix();})();
try{const T=LS.get('theme','light')==='dark'?'dark':'light';LS.set('theme',T);document.documentElement.setAttribute('data-theme',T);const m=document.querySelector('meta[name=theme-color]');if(m)m.content='#1f2328'}catch(e){}
setTimeout(()=>{try{window.route()}catch(e){}},0);
})();
