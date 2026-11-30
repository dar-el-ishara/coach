/* Academy engine: subjects > levels > chapters > lessons, quizzes, progress, notes, certificates. All local only. */

function drillSvg(g){const W=g.w||100,H=g.h||70;let o=`<svg viewBox="0 0 ${W} ${H}" style="width:100%;border-radius:14px;background:#e3f3ea;border:2px solid #0b7a56" xmlns="http://www.w3.org/2000/svg"><defs><marker id="ar" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#0b7a56"/></marker></defs><rect x="2" y="2" width="${W-4}" height="${H-4}" fill="none" stroke="#0b7a56" stroke-width=".8" stroke-dasharray="3 2"/>`;
 (g.items||[]).forEach(i=>{if(i.t==='cone')o+=`<path d="M${i.x-2},${i.y+2} L${i.x},${i.y-3} L${i.x+2},${i.y+2} z" fill="#c9a227"/>`;
  else if(i.t==='p')o+=`<circle cx="${i.x}" cy="${i.y}" r="3.4" fill="#0b7a56"/><text x="${i.x}" y="${i.y+1.2}" font-size="3.6" fill="#ffffff" text-anchor="middle" font-family="Cairo">${esc(i.l||'')}</text>`;
  else if(i.t==='q')o+=`<circle cx="${i.x}" cy="${i.y}" r="3.4" fill="#0f1f35"/><text x="${i.x}" y="${i.y+1.2}" font-size="3.6" fill="#ffffff" text-anchor="middle" font-family="Cairo">${esc(i.l||'')}</text>`;
  else if(i.t==='ball')o+=`<circle cx="${i.x}" cy="${i.y}" r="1.8" fill="#ffffff" stroke="#0f1f35" stroke-width=".6"/>`;
  else if(i.t==='goal')o+=`<rect x="${i.x}" y="${i.y}" width="${i.w||14}" height="${i.h||3}" fill="none" stroke="#0f1f35" stroke-width="1"/>`;
  else if(i.t==='arrow')o+=`<line x1="${i.x1}" y1="${i.y1}" x2="${i.x2}" y2="${i.y2}" stroke="#0b7a56" stroke-width="1" ${i.d?'stroke-dasharray="3 2"':''} marker-end="url(#ar)"/>`;
  else if(i.t==='txt')o+=`<text x="${i.x}" y="${i.y}" font-size="4" fill="#5d6b80" font-family="Cairo">${esc(i.l)}</text>`});
 return o+'</svg>'}
function drillCard(d){return `<div class="card"><h2 class="sec">تطبيق ميداني: ${esc(d.title)}</h2>${drillSvg(d.g)}<small style="color:var(--mute)">● أخضر: لاعب · ● كحلي: مدافع أو خصم · ▲ ذهبي: قمع · سهم أخضر: اتجاه الحركة. رسم توضيحي مش بالمقياس.</small>
 <div class="mini m1"><b>الأرقام (عدّلها حسب اللي عندك)</b><div>لاعبين: ${esc(d.n)} · مساحة: ${esc(d.area)} · وقت: ${esc(d.time)} · شدة: ${esc(d.int)} · راحة: ${esc(d.rest)}</div></div>
 <div class="lab" style="font-weight:800;margin-top:10px">طريقة التنفيذ</div>${ul(d.how)}<div class="lab" style="font-weight:800">أخطاء محتملة</div>${ul(d.err)}<div class="lab" style="font-weight:800">طوّر التمرين (أصعب)</div>${ul(d.up)}<div class="lab" style="font-weight:800">بسّط التمرين (أسهل)</div>${ul(d.down)}<small style="color:var(--mute)">${esc(d.note||'الأرقام تقديرية مني وليست من مصدر، وتتعدل حسب مستوى الأولاد.')}</small></div>`}
window.ACAD=window.ACAD||{};

const SUBJ_LIST=[['s1','acad/s1.js']];
const LVL={b:['المستوى الأول','Beginner','مبتدئ'],i:['المستوى الثاني','Intermediate','متوسط'],a:['المستوى الثالث','Advanced','متقدم']};
const TAGN={b:'كتاب',m:'موقع إلكتروني',v:'فيديو',g:'عام',o:'رسمي'};
const AS={get(){return LS.get('acad',{done:{},quiz:{},notes:{},save:{},exam:{}})},set(v){LS.set('acad',v)}};
function loadSubj(){return Promise.all(SUBJ_LIST.map(([id,src])=>window.ACAD[id]?1:new Promise(r=>{const s=document.createElement('script');s.src=src;s.onload=r;s.onerror=r;document.head.appendChild(s)})))}
const lessonsOf=(S,lv)=>{const o=[];(S.levels.find(x=>x.k===lv)||{chapters:[]}).chapters.forEach(c=>c.lessons.forEach(l=>o.push(l)));return o};
const allLessons=S=>S.levels.flatMap(l=>l.chapters.flatMap(c=>c.lessons));
const pct=(S,st)=>{const L=allLessons(S);return L.length?Math.round(L.filter(l=>st.done[l.id]).length*100/L.length):0};
const tg=t=>`<span class="tg2">${TAGN[t]||'عام'}</span>`;
const ul=a=>a&&a.length?'<ul>'+a.map(x=>`<li>${esc(x)}</li>`).join('')+'</ul>':'';
const qt=q=>q.t==='tf'?'<span class="qtype">صح/غلط</span>':q.t==='ap'?'<span class="qtype ap">تطبيقي</span>':'<span class="qtype">اختيار</span>';
const bar=p=>`<div class="pb"><i style="width:${p}%"></i></div>`;
function acadBack(to,txt){return `<button class="back" onclick="location.hash='${to}'">${txt||'← رجوع'}</button>`}
async function acadRoute(p){
 A.innerHTML=acadBack('#/','← الرئيسية')+'<div class="card">بيحمّل...</div>';await loadSubj();
 const st=AS.get(),sid=p[0];
 if(!sid)return acadHome(st);
 if(sid==='refs')return acadRefs();
 if(sid==='vids')return acadVids();
 if(sid==='saved')return acadSaved(st);
 if(sid==='mist')return acadMist(st);
 if(sid==='terms')return acadTerms();
 const S=window.ACAD[sid];if(!S)return acadHome(st);
 if(p[1]==='l'&&p[2])return acadLesson(S,p[2],st);
 if(p[1]==='chq'&&p[2]!==undefined)return acadChq(S,p[2],p[3],st);
 if(p[1]==='exam'&&p[2])return acadExam(S,p[2],st);
 if(p[1]==='cert'&&p[2])return acadCert(S,p[2],st);
 return acadSubject(S,p[1]||'b',st)}
function acadHome(st){
 const S=Object.values(window.ACAD);
 A.innerHTML=acadBack('#/','← الرئيسية')+hdr('الأكاديمية','مواد علمية بالمستويات والدروس والاختبارات')+
 `<div class="warn" style="margin-bottom:14px">كل درس فيه تاج للمصدر: كتاب فتحته، موقع إلكتروني، فيديو، رسمي، أو «عام» (شرحي). تقدّمك وملاحظاتك بتتحفظ على موبايلك بس. الشهادات داخلية من التطبيق ومش اعتماد رسمي.</div>`+
 S.map(s=>{const p=pct(s,st),n=allLessons(s).length;return `<button class="wk" style="flex-direction:column;align-items:stretch" onclick="location.hash='#/acad/${s.id}'"><div class="row"><i>${AR(s.no)}</i><div><b>${esc(s.ar)}</b><br><small style="color:var(--mute)">${esc(s.en)} · ${AR(n)} درس · ${AR(p)}٪</small></div></div>${bar(p)}</button>`}).join('')+
 `<div class="grid"><button class="wk" onclick="location.hash='#/acad/terms'"><div><b>قاموس الأكاديمية</b><br><small style="color:var(--mute)">مصطلحات الدروس بالعربي والإنجليزي</small></div></button><button class="wk" onclick="location.hash='#/acad/refs'"><div><b>المراجع</b><br><small style="color:var(--mute)">كل مصادر الدروس</small></div></button><button class="wk" onclick="location.hash='#/acad/vids'"><div><b>الفيديوهات</b><br><small style="color:var(--mute)">اللينكات المتأكدة</small></div></button><button class="wk" onclick="location.hash='#/acad/saved'"><div><b>المحفوظات والملاحظات</b><br><small style="color:var(--mute)">${AR(Object.keys(st.save).filter(k=>st.save[k]).length)} درس</small></div></button></div>`+
 `<div class="card"><h2 class="sec">الخريطة</h2><p style="margin:0;color:var(--mute)">بنبني مادة مادة، وكل مادة بتتقفل كاملة (مستويات وفصول ودروس واختبارات) قبل اللي بعدها. المادة الجاية بتظهر هنا لما تتبني بالكامل.</p></div>`;scrollTo(0,0)}
function acadSubject(S,lv,st){
 const L=S.levels.find(x=>x.k===lv)||S.levels[0],ls=lessonsOf(S,L.k),dn=ls.filter(l=>st.done[l.id]).length,ex=st.exam[S.id+'-'+L.k];
 const nAll=allLessons(S).length,nCh=S.levels.reduce((a,x)=>a+x.chapters.length,0),p0=pct(S,st);
 A.innerHTML=acadBack('#/acad','← الأكاديمية')+`<div class="card cvc">${cover(S)}<div class="cvb"><h1>${esc(S.ar)}</h1><small>${esc(S.en)}</small></div></div>`+
 `<div class="sg"><div class="sc"><small>الدروس</small><b>${AR(nAll)}</b></div><div class="sc"><small>الفصول</small><b>${AR(nCh)}</b></div><div class="sc"><small>المستويات</small><b>${AR(S.levels.length)}</b></div><div class="sc"><small>إنجازك</small><b>${AR(p0)}٪</b></div></div>`+
 `<div class="card"><h2 class="sec">مقدمة</h2><p style="margin-top:0">${esc(S.intro)}</p>${bar(p0)}<h2 class="sec" style="margin-top:14px">هتتعلم إيه</h2>${ul(S.levels.flatMap(x=>x.chapters.map(c=>c.h)))}</div>`+
 `<div class="chips">${S.levels.map(x=>`<button class="chipb ${x.k===L.k?'on':''}" onclick="location.hash='#/acad/${S.id}/${x.k}'">${LVL[x.k][0]}<small>${LVL[x.k][2]}</small></button>`).join('')}</div>`+
 `<div class="card"><small style="color:var(--mute)">${esc(LVL[L.k][1])} · ${AR(ls.length)} درس · خلصت ${AR(dn)}</small><p style="margin:6px 0 0">${esc(L.goal||'')}</p></div>`+
 L.chapters.map((c,ci)=>`<div class="card"><h2 class="sec">${esc(c.h)}</h2>${c.en?`<small style="color:var(--mute)">${esc(c.en)}</small>`:''}${c.lessons.map((l,i)=>{const q=st.quiz[l.id];return `<button class="wk" onclick="location.hash='#/acad/${S.id}/l/${l.id}'"><i>${st.done[l.id]?'✓':AR(i+1)}</i><div><b>${esc(l.ar)}</b><br><small style="color:var(--mute)">${esc(l.en)}${q?' · اختبار '+AR(q.s)+'/'+AR(q.t):''}</small></div></button>`}).join('')}<button class="btn alt" style="margin-top:8px" onclick="location.hash='#/acad/${S.id}/chq/${L.k}/${ci}'">اختبار الباب (${AR(c.lessons.reduce((a,l)=>a+l.quiz.length,0))} سؤال)</button></div>`).join('')+
 `<div class="card"><h2 class="sec">امتحان ${LVL[L.k][0]}</h2><p>أسئلة من كل دروس المستوى. النجاح ٧٠٪ أو أكتر. ${ex?'آخر نتيجة: '+AR(ex.s)+' من '+AR(ex.t):''}</p><button class="btn" onclick="location.hash='#/acad/${S.id}/exam/${L.k}'">ابدأ الامتحان</button>${ex&&ex.s*100/ex.t>=70&&dn===ls.length?` <button class="btn alt" onclick="location.hash='#/acad/${S.id}/cert/${L.k}'">شهادة الإتمام</button>`:''}${ex&&ex.s*100/ex.t>=70&&dn<ls.length?'<p><small style="color:var(--mute)">الشهادة بتظهر لما تخلص كل دروس المستوى.</small></p>':''}</div>`;scrollTo(0,0)}
function findLesson(S,id){for(const lv of S.levels)for(const c of lv.chapters)for(const l of c.lessons)if(l.id===id)return[l,lv,c];return[]}
function acadLesson(S,id,st){
 const[l,lv,ch]=findLesson(S,id);if(!l)return acadSubject(S,'b',st);
 const ls=lessonsOf(S,lv.k),ix=ls.findIndex(x=>x.id===id),nx=ls[ix+1],pv=ls[ix-1],note=st.notes[id]||'';
 let h=acadBack(`#/acad/${S.id}/${lv.k}`,'← '+esc(S.ar)+' · '+LVL[lv.k][2])+hdr(esc(l.ar),esc(l.en));
 h+=`<div class="card"><small style="color:var(--mute)">${esc(ch.h)} · ${LVL[lv.k][2]}</small><div class="row" style="margin-top:8px"><button class="btn alt" id="sv">${st.save[id]?'محفوظ ✓':'احفظ الدرس'}</button>${st.done[id]?'<span class="ok">خلصت الدرس ✓</span>':''}</div></div>`;
 h+=`<div class="card"><h2 class="sec">١. مقدمة</h2><p>${esc(l.intro)}</p><h2 class="sec">٢. أهداف الدرس</h2>${ul(l.goals)}</div>`;
 h+=`<div class="card"><h2 class="sec">٣. الشرح</h2>${l.body.map(b=>`<div class="tp ${b[2]&&b[2]!=='g'?'tb':'tg'}"><b>${esc(b[0])} ${tg(b[2])}</b><div>${esc(b[1])}</div></div>`).join('')}</div>`;
 if(l.terms&&l.terms.length)h+=`<div class="card"><h2 class="sec">٤. المصطلحات</h2>${l.terms.map(t=>`<div class="mini m0"><b>${esc(t[0])} <span style="direction:ltr;unicode-bidi:isolate;color:var(--mute)">${esc(t[1])}</span></b><div>${esc(t[2])}</div></div>`).join('')}</div>`;
 if(!(l.figs&&l.figs.length))h+=`<div class="card"><h2 class="sec">٥. صور ورسومات</h2><p style="margin:0;color:var(--mute)">مفيش صورة اتأكدت من رخصتها لهذا الدرس. الرسم التوضيحي موجود في التطبيق الميداني تحت.</p></div>`;
 if(l.figs&&l.figs.length)h+=`<div class="card"><h2 class="sec">٥. صور ورسومات</h2>${l.figs.map(f=>`<figure style="margin:0 0 12px">${f[0].startsWith('<svg')?f[0]:`<img src="${f[0]}" style="width:100%;border-radius:14px" alt="">`}<figcaption style="color:var(--mute);font-size:15px">${esc(f[1])}</figcaption></figure>`).join('')}</div>`;
 if(l.vids&&l.vids.length)h+=`<div class="card"><h2 class="sec">٦. فيديوهات</h2><div class="lk">${l.vids.map(v=>`<a href="${v[1]}" target="_blank" rel="noopener">▶ ${esc(v[0])}<br><small>${esc(v[2]||'')}</small></a>`).join('')}</div></div>`;
 const sec=(n,t,k)=>l[k]&&l[k].length?`<h2 class="sec" style="margin-top:14px">${n}. ${t}</h2>${typeof l[k]==='string'?`<p>${esc(l[k])}</p>`:ul(l[k])}`:'';
 if(!(l.vids&&l.vids.length))h+=`<div class="card"><h2 class="sec">٦. فيديوهات</h2><p style="margin:0;color:var(--mute)">مفيش فيديو اتأكدت من محتواه لهذا الدرس لحد دلوقتي، ومش هحط لينك غير مقري. بدّله بمشاهدة التمرين الميداني اللي تحت.</p></div>`;
 h+=`<div class="card">${sec('٧','أمثلة من كرة القدم','ex')}${sec('٨','تطبيق في الملعب','field')}${sec('٩','حالة واقعية','case')}${sec('١٠','الأخطاء الشائعة','mistakes')}${sec('١١','إزاي المدرب يستخدم ده؟','use')}${sec('١٢','ملخص','sum')}</div>`;
 if(l.drill)h+=drillCard(l.drill);
 h+=`<div class="card"><h2 class="sec">١٣. أسئلة مراجعة</h2>${l.review.map((q,i)=>`<details class="rv"><summary>${AR(i+1)}. ${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`).join('')}</div>`;
 h+=`<div class="card" id="qz"><h2 class="sec">١٤. اختبار قصير</h2>${l.quiz.map((q,i)=>`<div class="rate"><b>${AR(i+1)}. ${qt(q)}${esc(q.q)}</b>${q.o.map((o,j)=>`<label class="chk"><input type="radio" name="q${i}" value="${j}"><span>${esc(o)}</span></label>`).join('')}<div class="why" id="w${i}"></div></div>`).join('')}<button class="btn" id="qs">صحّح</button><div id="qr"></div></div>`;
 h+=`<div class="card"><h2 class="sec">١٥. ملاحظاتي</h2><textarea id="nt" class="srch" rows="4" placeholder="اكتب ملاحظاتك على الدرس">${esc(note)}</textarea><button class="btn alt" id="ns">احفظ الملاحظة</button></div>`;
 h+=`<div class="card"><h2 class="sec">١٦. مراجع ومصادر</h2>${l.refs.map(r=>`<div class="tp ${r[1]==='g'?'tg':'tb'}"><b>${tg(r[1])} ${esc(r[0])}</b><div>${esc(r[2]||'')}${r[3]?`<br><a href="${r[3]}" target="_blank" rel="noopener" style="color:var(--ac);font-weight:800">فتح المصدر</a>`:''}</div></div>`).join('')}</div>`;
 h+=`<div class="grid">${nx?`<button class="back" onclick="location.hash='#/acad/${S.id}/l/${nx.id}'">الدرس التالي →</button>`:'<span></span>'}${pv?`<button class="back" onclick="location.hash='#/acad/${S.id}/l/${pv.id}'">← الدرس السابق</button>`:'<span></span>'}</div>`;
 A.innerHTML=h;scrollTo(0,0);
 $('#sv').onclick=()=>{const s=AS.get();s.save[id]=!s.save[id];AS.set(s);$('#sv').textContent=s.save[id]?'محفوظ ✓':'احفظ الدرس'};
 $('#ns').onclick=()=>{const s=AS.get();s.notes[id]=$('#nt').value;AS.set(s);$('#ns').textContent='اتحفظت ✓'};
 $('#qs').onclick=()=>{let sc=0,miss=false;l.quiz.forEach((q,i)=>{const c=document.querySelector(`input[name=q${i}]:checked`);if(!c){miss=true;return}const ok=+c.value===q.a;if(ok)sc++;$('#w'+i).innerHTML=`<div class="${ok?'ok':'warn'}" style="margin-top:6px">${ok?'صح ✓ ':'غلط. الصح: '+esc(q.o[q.a])+' · '}${esc(q.why||'')}</div>`});
  if(miss){alert('جاوب على كل الأسئلة');return}const t=l.quiz.length,s=AS.get(),pass=sc*100/t>=70;s.quiz[id]={s:sc,t};if(pass)s.done[id]=true;AS.set(s);
  $('#qr').innerHTML=`<div class="${pass?'ok':'warn'}" style="margin-top:10px;font-size:18px">نتيجتك ${AR(sc)} من ${AR(t)}. ${pass?'نجحت وخلصت الدرس ✓':'محتاج تراجع الدرس وتعيد. النجاح ٧٠٪.'}</div>`}}
function acadExam(S,lk,st){
 const pool=lessonsOf(S,lk).flatMap(l=>l.quiz.map(q=>({...q,from:l.ar}))),N=Math.min(10,pool.length);
 const pick=pool.map(q=>[Math.random(),q]).sort((a,b)=>a[0]-b[0]).slice(0,N).map(x=>x[1]);
 A.innerHTML=acadBack(`#/acad/${S.id}/${lk}`,'← المادة')+hdr('امتحان '+LVL[lk][0],esc(S.ar))+`<div class="card">${pick.map((q,i)=>`<div class="rate"><b>${AR(i+1)}. ${qt(q)}${esc(q.q)}</b><br><small style="color:var(--mute)">من درس: ${esc(q.from)}</small>${q.o.map((o,j)=>`<label class="chk"><input type="radio" name="q${i}" value="${j}"><span>${esc(o)}</span></label>`).join('')}<div id="w${i}"></div></div>`).join('')}<button class="btn" id="qs">صحّح</button><div id="qr"></div></div>`;scrollTo(0,0);
 $('#qs').onclick=()=>{let sc=0,miss=false;pick.forEach((q,i)=>{const c=document.querySelector(`input[name=q${i}]:checked`);if(!c){miss=true;return}const ok=+c.value===q.a;if(ok)sc++;$('#w'+i).innerHTML=`<div class="${ok?'ok':'warn'}" style="margin-top:6px">${ok?'صح ✓ ':'غلط. الصح: '+esc(q.o[q.a])+' · '}${esc(q.why||'')}</div>`});if(miss){alert('جاوب على كل الأسئلة');return}const s=AS.get();s.exam[S.id+'-'+lk]={s:sc,t:N,d:new Date().toISOString().slice(0,10)};AS.set(s);$('#qr').innerHTML=`<div class="${sc*100/N>=70?'ok':'warn'}" style="margin-top:10px;font-size:18px">نتيجتك ${AR(sc)} من ${AR(N)}. ${sc*100/N>=70?'نجحت ✓':'أعد المحاولة بعد مراجعة الدروس.'}</div>`}}
function acadCert(S,lk,st){
 const ex=st.exam[S.id+'-'+lk];if(!ex)return acadSubject(S,lk,st);
 A.innerHTML=acadBack(`#/acad/${S.id}/${lk}`,'← المادة')+`<div class="card cert"><small>شهادة إتمام داخلية · دفتر المدرب</small><h1>${esc(S.ar)}</h1><p>${LVL[lk][0]} · ${LVL[lk][2]}</p><p>تشهد المنصة بإتمام المتدرب</p><h2>محمد علي حمزة</h2><p>جميع دروس المستوى واختبارها، ونتيجة الامتحان ${AR(ex.s)} من ${AR(ex.t)}</p><p>${AR(ex.d||'')}</p><small>هذه شهادة داخلية من التطبيق، وليست اعتمادًا رسميًا من أي جهة (FIFA أو UEFA أو الاتحاد المصري).</small></div>`;scrollTo(0,0)}
function acadSaved(st){const ids=Object.keys(st.save).filter(k=>st.save[k]),nts=Object.keys(st.notes).filter(k=>st.notes[k]);const rows=[...new Set([...ids,...nts])];
 const f=id=>{for(const S of Object.values(window.ACAD)){const[l]=findLesson(S,id);if(l)return[S,l]}};
 A.innerHTML=acadBack('#/acad','← الأكاديمية')+hdr('المحفوظات والملاحظات','دروسك وملاحظاتك')+(rows.length?rows.map(id=>{const r=f(id);if(!r)return'';return `<div class="card"><button class="wk" onclick="location.hash='#/acad/${r[0].id}/l/${id}'"><div><b>${esc(r[1].ar)}</b><br><small style="color:var(--mute)">${esc(r[0].ar)}</small></div></button>${st.notes[id]?`<div class="warn">${esc(st.notes[id])}</div>`:''}</div>`}).join(''):'<div class="card">لسه مفيش دروس محفوظة أو ملاحظات.</div>')}
function acadTerms(){const all=[];Object.values(window.ACAD).forEach(S=>allLessons(S).forEach(l=>(l.terms||[]).forEach(t=>all.push([...t,l.ar,S.id,l.id]))));all.sort((a,b)=>a[1].localeCompare(b[1]));
 A.innerHTML=acadBack('#/acad','← الأكاديمية')+hdr('قاموس الأكاديمية',AR(all.length)+' مصطلح')+`<input id="sq" class="srch" placeholder="دوّر على مصطلح بالعربي أو الإنجليزي"><div id="tl2"></div>`;
 const draw=q=>{$('#tl2').innerHTML=all.filter(t=>!q||(t[0]+t[1]+t[2]).toLowerCase().includes(q.toLowerCase())).map(t=>`<div class="mini m0"><b>${esc(t[0])} <span style="direction:ltr;unicode-bidi:isolate;color:var(--mute)">${esc(t[1])}</span></b><div>${esc(t[2])}</div><small style="color:var(--mute)">درس: <a href="#/acad/${t[4]}/l/${t[5]}">${esc(t[3])}</a></small></div>`).join('')||'<div class="card">مفيش نتايج.</div>'};draw('');$('#sq').oninput=e=>draw(e.target.value);scrollTo(0,0)}
function acadRefs(){const all=[];Object.values(window.ACAD).forEach(S=>allLessons(S).forEach(l=>l.refs.forEach(r=>all.push([r,l,S]))));const seen={};
 const rows=all.filter(a=>{const k=a[0][0];if(seen[k])return false;seen[k]=1;return true});
 A.innerHTML=acadBack('#/acad','← الأكاديمية')+hdr('المراجع',AR(rows.length)+' مصدر')+`<div class="warn" style="margin-bottom:12px">كل مصدر هنا اتفتح وقريت منه فعلاً. الكتب من مكتبتك بتتذكر بأرقام الصفحات، ومفيش نسخ من نصوصها.</div>`+rows.map(a=>`<div class="card"><b>${tg(a[0][1])} ${esc(a[0][0])}</b><div>${esc(a[0][2]||'')}${a[0][3]?`<br><a href="${a[0][3]}" target="_blank" rel="noopener" style="color:var(--ac);font-weight:800">فتح المصدر</a>`:''}</div><small style="color:var(--mute)">استُخدم في: ${esc(a[1].ar)}</small></div>`).join('');scrollTo(0,0)}
function acadVids(){const all=[];Object.values(window.ACAD).forEach(S=>allLessons(S).forEach(l=>(l.vids||[]).forEach(v=>all.push([v,l]))));
 A.innerHTML=acadBack('#/acad','← الأكاديمية')+hdr('الفيديوهات',AR(all.length)+' فيديو')+(all.length?all.map(a=>`<div class="card"><div class="lk"><a href="${a[0][1]}" target="_blank" rel="noopener">▶ ${esc(a[0][0])}<br><small>${esc(a[0][2]||'')}</small></a></div><small style="color:var(--mute)">مرتبط بدرس: ${esc(a[1].ar)}</small></div>`).join(''):'<div class="card">لسه مفيش فيديو اتأكدت من محتواه. مش هحط فيديو غير مقري وصفه أو محتواه.</div>');scrollTo(0,0)}
window.acadRoute=acadRoute;

function acadChq(S,lk,ci,st){const L=S.levels.find(x=>x.k===lk),c=L&&L.chapters[+ci];if(!c)return acadSubject(S,'b',st);
 const pool=c.lessons.flatMap(l=>l.quiz.map(q=>({...q,from:l.ar,lid:l.id})));
 A.innerHTML=acadBack(`#/acad/${S.id}/${lk}`,'← المادة')+hdr('اختبار: '+esc(c.h),esc(S.ar))+`<div class="card">${pool.map((q,i)=>`<div class="rate"><b>${AR(i+1)}. ${qt(q)}${esc(q.q)}</b><br><small style="color:var(--mute)">من درس: ${esc(q.from)}</small>${q.o.map((o,j)=>`<label class="chk"><input type="radio" name="q${i}" value="${j}"><span>${esc(o)}</span></label>`).join('')}<div id="w${i}"></div></div>`).join('')}<button class="btn" id="qs">صحّح</button><div id="qr"></div></div>`;scrollTo(0,0);
 $('#qs').onclick=()=>{let sc=0,miss=false;const bad=[];pool.forEach((q,i)=>{const c2=document.querySelector(`input[name=q${i}]:checked`);if(!c2){miss=true;return}const ok=+c2.value===q.a;if(ok)sc++;else bad.push(q);$('#w'+i).innerHTML=`<div class="${ok?'ok':'warn'}" style="margin-top:6px">${ok?'صح ✓ ':'غلط. الصح: '+esc(q.o[q.a])+' · '}${esc(q.why||'')}</div>`});if(miss){alert('جاوب على كل الأسئلة');return}
  const s=AS.get();s.mist=s.mist||{};bad.forEach(q=>{s.mist[q.lid+'|'+q.q]={q:q.q,o:q.o,a:q.a,why:q.why||'',from:q.from,sid:S.id,lid:q.lid}});pool.forEach(q=>{if(!bad.includes(q))delete s.mist[q.lid+'|'+q.q]});s.chq=s.chq||{};s.chq[S.id+'-'+lk+'-'+ci]={s:sc,t:pool.length};AS.set(s);
  $('#qr').innerHTML=`<div class="${sc*100/pool.length>=70?'ok':'warn'}" style="margin-top:10px;font-size:18px">نتيجتك ${AR(sc)} من ${AR(pool.length)}. ${bad.length?`الأسئلة الغلط اتحفظت في <a href="#/acad/mist">مراجعة الأخطاء</a>.`:'مفيش أخطاء.'}</div>`}}
function acadMist(st){const m=Object.values(st.mist||{});
 A.innerHTML=acadBack('#/acad','← الأكاديمية')+hdr('مراجعة الأخطاء',AR(m.length)+' سؤال محتاج مراجعة')+(m.length?m.map(x=>`<div class="card"><b>${esc(x.q)}</b><div class="ok" style="margin-top:8px">الإجابة الصح: ${esc(x.o[x.a])}</div><p style="margin:6px 0">${esc(x.why)}</p><small style="color:var(--mute)">من درس: <a href="#/acad/${x.sid}/l/${x.lid}">${esc(x.from)}</a></small></div>`).join(''):'<div class="card">لسه مفيش أخطاء متسجلة. أخطاءك في اختبارات الأبواب بتتحفظ هنا لحد ما تجاوبها صح.</div>')}
