/* ui4: Body-OS look: top bar, home grid */
(function(){
const A=document.getElementById('app');
function bar(){if(document.getElementById('tb'))return;const d=document.createElement('div');d.id='tb';d.innerHTML='<button id="tbs" aria-label="حسابي">⚙️</button><input id="tbq" type="search" enterkeyhint="search" placeholder="بحث في كل التطبيق"><span class="lg"><b>CoachPath</b><i>CP</i></span>';document.body.insertBefore(d,A);
 d.querySelector('#tbs').onclick=()=>{location.hash='#/me'};
 const q=d.querySelector('#tbq');let t;q.oninput=()=>{clearTimeout(t);t=setTimeout(()=>{const v=q.value.trim();if(!v)return;if(!/^#\/lib/.test(location.hash))location.hash='#/lib';let n=0;const go=()=>{const e=document.getElementById('lq');if(e){e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))}else if(n++<20)setTimeout(go,100)};setTimeout(go,150)},350)}}
bar();
const card=(e,t,s,h)=>`<button class="hc" onclick="location.hash='${h}'"><span class="e">${e}</span><span><b>${t}</b><small>${s}</small></span></button>`;
const _d=window.dash;
window.dash=async function(){await _d();
 try{const g=stats(),n=g.subs.length;
 const hero=`<div class="hb"><div class="nm"><b>${AR(g.p)}٪</b><small>تقدّمك</small></div><div class="tx"><h1>CoachPath</h1><p>أكاديمية تدريب كرة القدم: اتعلّم، درّب، قيّم.</p></div></div>`;
 const grid=`<div class="hg">`+card('📘','الأكاديمية',AR(n)+' مادة · '+AR(g.tot)+' درس','#/acad')+card('🎬','الفيديوهات','شروحات الدروس','#/acad/vids')+card('📖','المصطلحات','قاموس المدرب','#/terms')+card('📚','مكتبتي','دوّر وصفّي دروسك','#/lib')+card('🧰','الأدوات','أوراق وأدوات الحصة','#/tools')+card('📋','لوحة التشكيل','رتّب اللاعبين','#/board')+card('⭐','المحفوظات','دروسك وملاحظاتك','#/acad/saved')+card('✅','مراجعة الأخطاء','أسئلة غلطت فيها','#/acad/mist')+`</div>`;
 const kids=[...A.children];const cta=A.querySelector('.cta');
 const subs=[...A.querySelectorAll('button.subj')];
 A.innerHTML=hero+(cta?`<div class="gl">كمّل من حيث وقفت</div>`+cta.outerHTML.replace('class="cta"','class="cta" style="display:flex"'):'')+`<div class="gl">الأقسام</div>`+grid+`<div class="gl">المواد</div>`+subs.map(b=>b.outerHTML).join('');
 }catch(e){}};
try{LS.set('theme','dark');document.documentElement.setAttribute('data-theme','dark');const m=document.querySelector('meta[name=theme-color]');if(m)m.content='#0D131F'}catch(e){}
setTimeout(()=>{try{window.route()}catch(e){}},0);
})();
