const $=s=>document.querySelector(s),A=$('#app'),T=$('#tabs');
const AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const IC={"train": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"4.5\"/><circle cx=\"12\" cy=\"12\" r=\"1\" fill=\"currentColor\"/>", "terms": "<path d=\"M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z\"/><path d=\"M5 17a3 3 0 0 1 3-3h11\"/><path d=\"M9 8h6\"/>", "grow": "<path d=\"M12 21v-9\"/><path d=\"M12 12c0-4 3-6 7-6 0 4-3 6-7 6z\"/><path d=\"M12 15c0-3-2-5-6-5 0 3 2 5 6 5z\"/>", "psy": "<path d=\"M4 5h16v11H9l-5 4z\"/><path d=\"M8 10h8M8 13h5\"/>", "tired": "<rect x=\"3\" y=\"8\" width=\"16\" height=\"9\" rx=\"2.5\"/><path d=\"M21 11v3\"/><path d=\"M6 12h4\"/>", "noeq": "<path d=\"M4 9h16v11H4z\"/><path d=\"M9 9V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3\"/><path d=\"M4 14h16\"/>", "field": "<circle cx=\"12\" cy=\"7\" r=\"3\"/><path d=\"M5 21v-3a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v3\"/>", "match": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M12 5v14\"/><circle cx=\"12\" cy=\"12\" r=\"2.5\"/><path d=\"M3 9.5h3v5H3M21 9.5h-3v5h3\"/>", "aid": "<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"4\"/><path d=\"M12 8v8M8 12h8\"/>", "drop": "<path d=\"M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z\"/>", "sheet": "<rect x=\"5\" y=\"4\" width=\"14\" height=\"17\" rx=\"2\"/><path d=\"M9 4V3h6v1\"/><path d=\"M8.5 11l1.5 1.5L13 9.5M8.5 17h7\"/>", "plan": "<path d=\"M4 20l1-4L16 5l3 3L8 19z\"/><path d=\"M14 7l3 3\"/>", "star": "<path d=\"M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.2 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z\"/>", "ball": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 8l3.5 2.5-1.3 4h-4.4l-1.3-4z\"/><path d=\"M12 3v5M15.5 10.5l5-1.5M14.2 14.5l3 4M9.8 14.5l-3 4M8.5 10.5L3.5 9\"/>"};const ico=(k,s)=>`<svg class="ico" viewBox="0 0 24 24" width="${s||26}" height="${s||26}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${IC[k]||IC.ball}</svg>`;
const TABS=[
['train','train','التدريب','حصص كل الفئات بالأسبوع','main'],
['terms','terms','المصطلحات','مجمّعة بالعربي والإنجليزي','know'],
['grow','grow','النمو والحركة','الطفل بيكبر إزاي','know'],
['psy','psy','علم النفس','الأطفال وأولياء الأمور','know'],
['tired','tired','التعب والراحة','إزاي تعرف اللاعب تعبان','know'],
['field','field','المدرب في الملعب','وقفتك وصوتك والحصة','pitch'],
['match','match','المباريات والخطط','تشكيلات وضغط وحارس','pitch'],
['noeq','noeq','لو الأدوات ناقصة','بدائل الكونات والكور','pitch'],
['aid','aid','إسعافات الملعب','أنفية، التواء، ضربة، حر','pitch'],
['water','drop','الماية والحر والأكل','قبل وأثناء وبعد الحصة','pitch'],
['sheet','sheet','الحضور والتقييم','ورقة لكل لاعب','tools'],
['plan','plan','تحضير الحصة','ورقة فاضية تملّيها','tools'],
['review','star','مراجعة المدرب','٥ أسئلة بعد كل حصة','tools'],
['lfc','ball','حصة ليفربول','حصة U7 كاملة','tools']];
const GROUPS={main:'',know:'اعرف أكتر',pitch:'في الملعب',tools:'أدواتي'};
const SEC={train:['#b3262f','#fbe3e0'],terms:['#c27a10','#fdeccb'],grow:['#d4561b','#fde4d5'],psy:['#a02c5b','#f9dde8'],tired:['#7a4a2a','#f1e1d3'],noeq:['#d98a1c','#fdebc8'],field:['#8e2a2a','#f5dcdc'],match:['#3d3d44','#e6e4e2'],aid:['#c62828','#fcdcdc'],water:['#b8582a','#fbe2d2'],sheet:['#9c6b12','#f7e8c6'],plan:['#a8412a','#f8ddd3'],review:['#c27a10','#fdeccb'],lfc:['#b3262f','#fbe3e0'],'':['#b3262f','#fbe3e0']};
function paint(k){const c=SEC[k]||SEC[''],r=document.documentElement.style;r.setProperty('--a',c[0]);r.setProperty('--ac',c[0]);r.setProperty('--sky',c[1]);r.setProperty('--ab',c[1]);const m=document.querySelector('meta[name=theme-color]');if(m)m.content='#f7f0e3'}
const YEARS=['2022','2020','2017','2015','2013'],CLR={2022:0,2020:1,2017:2,2015:3,2013:4};
const PIN='203208',KEY='coach-pin';
function gate(){A.innerHTML=`<div class="pin"><img src="icons/logo.png" alt=""><h1>دفتر المدرب</h1><p>اكتب الرقم السري</p><input id="p" type="password" inputmode="numeric" autocomplete="off"><button id="b">دخول</button></div>`;
const go=()=>{if($('#p').value===PIN){try{localStorage.setItem(KEY,'1')}catch(e){}route()}else{$('#p').value='';$('#p').placeholder='غلط'}};$('#b').onclick=go;$('#p').onkeydown=e=>{if(e.key==='Enter')go()}}
const ok=()=>{try{return localStorage.getItem(KEY)==='1'}catch(e){return false}};
const li=a=>a&&a.length?'<ul>'+a.map(x=>`<li>${esc(x)}</li>`).join('')+'</ul>':'';
function tabs(cur){T.innerHTML=''}
const hdr=(t,s)=>{const k=(location.hash.replace(/^#\/?/,'').split('/')[0]),T0=TABS.find(x=>x[0]===k);return `<div class="top"><div class="chip">${ico(T0?T0[1]:'ball',30)}</div><div><h1>${t}</h1><small>${s||''}</small></div></div>`}
function mainHome(){tabs();const grp=g=>TABS.filter(t=>t[4]===g).map(t=>`<button class="tile ${g==='main'?'wide':''}" style="--ac:${SEC[t[0]][0]};--ab:${SEC[t[0]][1]}" onclick="location.hash='#/${t[0]}'"><span class="ic">${ico(t[1],g==='main'?34:28)}</span><span class="tx"><b>${t[2]}</b><small>${t[3]}</small></span></button>`).join('');
A.innerHTML=`<div class="cover"><div class="crest"><img src="icons/logo.png" alt=""></div><div class="cv"><small>دفتر المدرب</small><h1>محمد علي حمزة</h1><div class="ph">01094099234</div></div></div>`+Object.keys(GROUPS).map(g=>`${GROUPS[g]?`<div class="gl">${GROUPS[g]}</div>`:''}<div class="tiles ${g}">${grp(g)}</div>`).join('');scrollTo(0,0)}
function home(){tabs('train');A.innerHTML=`<button class="back" onclick="location.hash='#/'">← الرئيسية</button>`+hdr('التدريب','اختار الفئة ثم الأسبوع')+`<div class="grid">`+YEARS.map(y=>{const Y=DATA[y];return `<button class="yr c${CLR[y]}" onclick="location.hash='#/train/${y}'"><b>${AR(y)}</b><span>${esc(Y.age)}</span><br><span>${AR(Y.weeks.length)} أسبوع</span></button>`}).join('')+`</div><div class="card" style="margin-top:14px"><b class="h">إزاي تستخدمه</b><p>كل أسبوع فيه حصة كاملة: إحماء، تمرين رئيسي برابط فيديو، تمرين تطبيقي، ومباراة صغيرة. الأسابيع من ١ لـ١٠ هي منهج قايتباي، والأسابيع ١١ و١٢ زيادة.</p></div>`}
function year(y){const Y=DATA[y];tabs('train');A.innerHTML=`<button class="back" onclick="location.hash='#/train'">← الفئات</button>`+hdr('مواليد '+AR(y),Y.age)+`<span class="phase">${esc(Y.phase)}</span><div style="height:12px"></div>`+Y.weeks.map(w=>`<button class="wk ${w.n>10?'ex':''}" onclick="location.hash='#/train/${y}/${w.n}'"><i>${AR(w.n)}</i><div><b>${esc(w.drill.theme_ar)}</b><br><small style="color:var(--mute)">${esc(w.drill.title_ar)}</small></div></button>`).join('')}
function step(cls,name,min,title,body){return `<div class="card step ${cls}"><span class="min">${AR(min)} د</span><span class="lab" style="margin:0">${name}</span><div class="h">${esc(title)}</div><div>${body}</div></div>`}
function week(y,n){const Y=DATA[y],w=Y.weeks.find(x=>x.n==n);if(!w)return home();const d=w.drill,s=w.session,st=s.structure;tabs('train');
const m=i=>st[i]?parseInt(String(st[i].minutes).replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c))):0;
const mins=p=>{const f=st.find(x=>x.part===p);return f?String(f.minutes).replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)):'';};
let h=`<button class="back" onclick="location.hash='#/train/${y}'">← أسابيع ${AR(y)}</button>`+hdr('الأسبوع '+AR(n)+' · '+esc(d.theme_ar),esc(d.theme_en)+' · مواليد '+AR(y));
h+=`<div class="card"><b class="h">هدف الأسبوع</b><p style="margin:4px 0">${esc(d.goal)}</p>${s.coach_note?`<div class="warn">ملاحظة المدرب: <b>${esc(s.coach_note.title)}</b><br>${esc(s.coach_note.text)}</div>`:''}</div>`;
h+=step('s-warm','١ · إحماء',mins('إحماء'),s.warm_up.title,esc(s.warm_up.text));
const still=`<img class="still" src="stills/${y}-${n}.png" alt="" onerror="this.remove()">`;
const SK=(window.STILLS||{})[y+'-'+n];const stepsHtml=SK?`<div class="lab">الخطوات بالصور</div><div class="warn" style="font-size:14px">رسومات توضيحية من فوق: الدائرة الصفراء لاعب، الحمراء مدافع، الخضراء حارس، البرتقالي قمع. النص هو المرجع.</div>${d.steps.map((x,i)=>`<div class="ps"><div class="pn">${AR(i+1)}</div>${SK[i]?`<img src="stills/${esc(SK[i])}" alt="" loading="lazy">`:''}<p>${esc(x)}</p></div>`).join('')}`:`<div class="lab">الخطوات</div><ol>${d.steps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`;
const dBody=`<span class="tag">${esc(d.setup_tag||'')}</span><span class="tag">${esc(d.video_length?'فيديو '+d.video_length:'')}</span><div class="lab">الإعداد</div>${li(d.setup)}${stepsHtml}<a class="yt" href="${esc(d.youtube_url)}" target="_blank" rel="noopener">▶ شاهد التمرين على يوتيوب</a><div class="lab">نقاط التدريب</div>${li(d.coaching_points)}<div class="lab">أخطاء شائعة</div>${li(d.mistakes)}<div class="lab">تصعيب التمرين</div>${li(d.progression)}<p><small style="color:var(--mute)">المصدر: قناة <a href="${esc(d.channel_url||d.youtube_url)}" target="_blank" rel="noopener">${esc(d.channel)}</a> · ${d.verified?'<span class="ok">الرابط اتفتح واتراجع ٣٠ نوفمبر ٢٠٢٦</span>':'غير مراجع'}</small></p>`;
h+=step('s-main','٢ · تمرين رئيسي',mins('رئيسي'),d.title_ar+' ('+d.title_en+')',dBody);
const t=s.tactical_or_scrimmage;
if(s.scrimmage_rule){h+=step('s-tac','٣ · تكتيكي',mins('تكتيكي'),t.title,esc(t.text));h+=step('s-game','٤ · تقسيمة',mins('تقسيمة'),'قاعدة التقسيمة',esc(s.scrimmage_rule.text))}
else{const p3=st[2]?st[2].part:'تطبيقي',p4=st[3];h+=step('s-tac','٣ · '+p3,mins(p3),t.title,esc(t.text));if(p4)h+=step('s-cool','٤ · '+p4.part,p4.minutes.replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)),'',s.coach_note?esc(s.coach_note.text):'')}
const nx=Y.weeks.find(x=>x.n==n+1),pv=Y.weeks.find(x=>x.n==n-1);
h+=`<div class="grid">${nx?`<button class="back" onclick="location.hash='#/train/${y}/${n+1}'">الأسبوع التالي →</button>`:'<span></span>'}${pv?`<button class="back" onclick="location.hash='#/train/${y}/${n-1}'">← الأسبوع السابق</button>`:'<span></span>'}</div>`;
A.innerHTML=h;scrollTo(0,0)}

function page(k){const P=PAGES[k],t=TABS.find(x=>x[0]===k);tabs();let h=`<button class="back" onclick="location.hash='#/'">← الرئيسية</button>`+hdr(P.title,P.sub);
h+=`<div class="warn" style="margin-bottom:14px">${esc(P.label)}</div>`;
P.blocks.forEach(b=>{h+=`<div class="card"><h2 class="sec">${esc(b.h)}</h2>`;if(b.book)h+=`<div class="ok" style="margin-bottom:8px">📚 من الكتاب: ${esc(b.book)}</div>`;
if(b.p)h+=`<p>${esc(b.p)}</p>`;
if(b.cards)h+=b.cards.map((c,i)=>`<div class="mini m${i%5}"><b>${esc(c[0])}</b><div>${esc(c[1])}</div></div>`).join('');
if(b.steps)h+='<ol>'+b.steps.map(x=>`<li>${esc(x)}</li>`).join('')+'</ol>';
if(b.say)h+=`<div class="say"><b>🗣 قول كده</b>${li(b.say)}</div>`;
if(b.list)h+=li(b.list);
if(b.two)h+=`<div class="two"><div class="good"><b>✅ الصح</b>${li(b.two.good)}</div><div class="bad"><b>❌ الغلط</b>${li(b.two.bad)}</div></div>`;
if(b.note)h+=`<div class="warn">${esc(b.note)}</div>`;h+=`</div>`});A.innerHTML=h;scrollTo(0,0)}

function termsPage(){tabs();const all=TERMS;A.innerHTML=`<button class="back" onclick="location.hash='#/'">← الرئيسية</button>`+hdr('المصطلحات','مصطلحات الكورة مجمّعة بالعربي والإنجليزي')+`<div class="warn" style="margin-bottom:12px">شرح بسيط من إعداد المساعد، مش من كتاب بعينه.</div><input id="q" class="srch" placeholder="🔍 دوّر عن مصطلح...">`+`<div id="tl"></div>`;
const draw=q=>{q=q.trim().toLowerCase();$('#tl').innerHTML=all.map(g=>{const it=g.t.filter(x=>!q||(x[0]+x[1]+x[2]).toLowerCase().includes(q));return it.length?`<div class="card"><h2 class="sec">${esc(g.g)} <span class="tag">${AR(it.length)}</span></h2>`+it.map(x=>`<div class="term ${g.c}"><b>${esc(x[0])}</b> <span class="en">${esc(x[1])}</span><div>${esc(x[2])}</div></div>`).join('')+`</div>`:''}).join('')||'<div class="card soon">مفيش نتيجة.</div>'};
draw('');$('#q').oninput=e=>draw(e.target.value);scrollTo(0,0)}

function lfcPage(){tabs();const N=18;A.innerHTML=`<button class="back" onclick="location.hash='#/'">← الرئيسية</button>`+hdr('حصة ليفربول','حصة U7 · ٦٠ دقيقة · دليل المدرب')+`<div class="warn" style="margin-bottom:12px">الجلسة مبنية على دليل أكاديمية ليفربول الدولية، والشرح بالعربي والصور (اللاعب الأصفر) رسومات مولّدة بالذكاء الاصطناعي للتوضيح. اضغط على أي صفحة لتكبيرها.</div><a class="yt" style="background:var(--mint);color:#7a5a10" href="files-lfc.pdf" target="_blank" rel="noopener">📄 افتح الدليل كملف PDF</a>`+Array.from({length:N},(_,i)=>{const n=String(i+1).padStart(2,'0');return `<a href="lfc/p-${n}.jpg" target="_blank" rel="noopener"><img class="pg" loading="lazy" src="lfc/p-${n}.jpg" alt="صفحة ${i+1}"></a><div class="cap">صفحة ${AR(i+1)} من ${AR(N)}</div>`}).join('');scrollTo(0,0)}
function soon(k){const t=TABS.find(x=>x[0]===k);tabs(k);A.innerHTML=top(t[2],'')+`<div class="card soon"><b>${t[1]} ${t[2]}</b>هذا القسم قيد التجهيز.</div>`}
function route(){if(!ok())return gate();const p=location.hash.replace(/^#\/?/,'').split('/');paint(p[0]);A.classList.remove('in');void A.offsetWidth;A.classList.add('in');if(!p[0])return mainHome();if(p[0]==='train'){if(p[1]&&DATA[p[1]]){return p[2]?week(p[1],+p[2]):year(p[1])}return home()}p[0]==='terms'?termsPage():p[0]==='lfc'?lfcPage():PAGES[p[0]]?page(p[0]):soon(p[0])}
addEventListener('hashchange',route);route();
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
