/* واجهة زجاجية: شاشة اختيار الدور (أول فتحة) + كروت إحصائيات حقيقية في الرئيسية. */
(function(){
const AR2=n=>String(n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const ROLES=[['coach','⚽','مدرب ميداني','عايز أحضّر حصة وأتعلم وأدرّب','#/'],['mgr','🏟️','مدير أكاديمية','إدارة الأكاديمية وتخطيط الموسم','#/acad/s14'],['learn','📘','بتعلّم التدريب','ابدأ من دروس الأكاديمية بالترتيب','#/acad']];
function role(){try{return LS.get('role','')}catch(e){return ''}}
function showRole(force){
  if(document.getElementById('rolescr'))return;
  const d=document.createElement('div');d.id='rolescr';
  d.innerHTML='<h1>أهلاً بيك في CoachPath</h1><p>اختار إنت مين، وهنفتحلك على الصفحة المناسبة. تقدر تغيّره بعدين من حسابي.</p>'+ROLES.map(r=>`<button class="rl" data-r="${r[0]}"><span class="ic">${r[1]}</span><span><b>${r[2]}</b><small>${r[3]}</small></span></button>`).join('')+'<div class="nt">كل الدروس مفتوحة من الأول في كل الأحوال.</div>';
  document.body.appendChild(d);
  d.onclick=e=>{const b=e.target.closest('.rl');if(!b)return;const r=ROLES.find(x=>x[0]===b.dataset.r);try{LS.set('role',r[0])}catch(_){}d.remove();location.hash=r[4];if(r[4]==='#/')setTimeout(inject,100)}
}
function stats(){const st=AS.get();const done=Object.keys(st.done||{}).filter(k=>st.done[k]).length,save=Object.keys(st.save||{}).filter(k=>st.save[k]).length,qz=Object.keys(st.quiz||{}).length;const TOT=239;return [['دروس مكتملة',done,TOT],['محفوظة',save,0],['اختبارات اتعملت',qz,0]]}
function inject(){
  const a=document.getElementById('app');if(!a)return;
  const h=(location.hash||'#/').replace(/^#\/?/,'');
  if(h!==''&&h!=='home')return;
  if(a.querySelector('.qsg')){return}
  const hb=a.querySelector('.hb');if(!hb)return;
  const S=stats();const g=document.createElement('div');g.className='qsg';
  g.innerHTML=S.map(s=>`<div class="qs"><b>${s[1]}</b><small>${s[0]}${s[2]?' من '+AR2(s[2]):''}</small>${s[2]?`<i><u style="width:${Math.min(100,Math.round(s[1]*100/s[2]))}%"></u></i>`:''}</div>`).join('');
  hb.insertAdjacentElement('afterend',g);
}
function meBtn(){
  const h=(location.hash||'').replace(/^#\/?/,'');if(h!=='me')return;const a=document.getElementById('app');if(!a||a.querySelector('#rolebtn'))return;
  const c=a.querySelector('.card');if(!c)return;const b=document.createElement('button');b.id='rolebtn';b.className='btn alt';b.style.marginTop='10px';b.textContent='غيّر الدور';b.onclick=()=>{showRole(true)};c.appendChild(b)}
function tick(){if(!role()&&!document.getElementById('gate')&&!document.querySelector('.pin')&&document.getElementById('app')&&document.getElementById('app').children.length)showRole();inject();meBtn()}
try{new MutationObserver(tick).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
window.addEventListener('hashchange',()=>setTimeout(tick,50));
window.addEventListener('load',()=>setTimeout(tick,300));
})();
