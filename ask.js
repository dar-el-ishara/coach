/* v90: مساعد المفاهيم — استرجاع من الدروس نفسها مع المصدر. مفيش موديل ذكاء اصطناعي شغال.
   مكان التوصيل للموديل جاهز في ASK_MODEL لكنه مقفول (null) لحد ما يتفعّل بسيرفر وكود. */
(function(){
const STOP='من في على عن الى إلى مع اللي اللي الذي التي هو هي ان أن إن ما لا ده دي كده ازاي إزاي ليه ليش لماذا هل ثم قد كل بعض بين عند لما لو ولا او أو the a an of to in for and or is are what how why when who'.split(/\s+/);
const norm=s=>String(s||'').toLowerCase()
 .replace(/[\u064B-\u0652\u0670\u0640]/g,'')
 .replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي')
 .replace(/[^\p{L}\p{N}\s]/gu,' ');
const toks=s=>norm(s).split(/\s+/).filter(w=>w&&w.length>1&&STOP.indexOf(w)<0).map(w=>w.replace(/^ال/,''));
let IDX=null;
function build(){
 const out=[];
 const subs=(window.ACAD&&Object.values(window.ACAD))||[];
 subs.forEach(S=>{(S.levels||[]).forEach(lv=>(lv.chapters||[]).forEach(c=>(c.lessons||[]).forEach(l=>{
  const base={S,l,lv,c};
  const push=(h,t,tag)=>out.push(Object.assign({h:h||l.ar,t:String(t||''),tag:tag||'g'},base));
  if(l.intro)push('مقدمة الدرس',l.intro,'g');
  (l.body||[]).forEach(b=>push(b[0],b[1],b[2]));
  if(l.goals&&l.goals.length)push('أهداف الدرس',l.goals.join(' '),'g');
  if(l.field)push('على الملعب',l.field,'g');
  if(l.mistakes&&l.mistakes.length)push('أخطاء شائعة',[].concat(l.mistakes).join(' '),'g');
  if(l.sum)push('الخلاصة',l.sum,'g');
  (l.terms||[]).forEach(t=>push('مصطلح: '+t[0],t[0]+' — '+(t[2]||t[1]||''),'g'));
  (l.quiz||[]).forEach(q=>push('سؤال',q.q+' — '+(q.why||''),'g'));
 })))});
 out.forEach(o=>{o.tk=toks(o.h+' '+o.t);o.len=Math.max(4,o.tk.length);});
 return out;
}
function score(q,o){
 const qs=toks(q);if(!qs.length)return 0;
 const hs=toks(o.h);let s=0;
 qs.forEach(w=>{
  let best=0;
  o.tk.forEach(t=>{if(t===w)best=Math.max(best,1);else if(t.indexOf(w)===0||w.indexOf(t)===0)best=Math.max(best,.55)});
  hs.forEach(t=>{if(t===w)best=Math.max(best,1.6);else if(t.indexOf(w)===0)best=Math.max(best,1.1)});
  s+=best;
 });
 return s/Math.sqrt(o.len)*(1+Math.min(.4,o.tk.length/300));
}
function srcOf(o){
 const ref=(o.l.refs||[])[0];
 const tagTxt=o.tag==='b'?'من كتبك':'عام / استنتاج';
 const name=ref?(ref[0]+(ref[2]?' — '+ref[2]:'')):'درس: '+o.l.ar;
 return{tagTxt,name,book:o.tag==='b'};
}
function snippet(o,q){
 const t=o.t;const qs=toks(q);
 let i=-1;const nt=norm(t);
 qs.forEach(w=>{if(i<0){const k=nt.indexOf(w);if(k>=0)i=k}});
 if(i<0)return t.slice(0,300)+(t.length>300?'…':'');
 const start=Math.max(0,i-90),end=Math.min(t.length,start+320);
 return (start>0?'…':'')+t.slice(start,end)+(end<t.length?'…':'');
}
/* ===== مكان الموديل: مقفول دلوقتي. لما يتفعّل، بيتبعت السؤال + المقاطع المسترجعة. ===== */
/* المساعد الذكي: بيتبعت السؤال + المقاطع المسترجعة بس. مفيش أي بيانات لاعبين ولا ملاحظات.
   لو الـrelay مش متاح أو رجّع خطأ، الصفحة بتفضل زي ما هي: استرجاع من الدروس بمصدرها. */
async function askAI(q,res){
 const box=document.getElementById('aians'); if(!box)return;
 const cfg=window.ASK_RELAY||{};
 if(!cfg.enabled||!cfg.url){box.innerHTML='';return}
 box.innerHTML='<div class="acard"><b>المساعد بيفكر…</b></div>';
 try{
  const r=await fetch(cfg.url,{method:'POST',headers:{'Content-Type':'application/json','X-Relay-Token':cfg.token||''},
   body:JSON.stringify({q:q,passages:res.map(x=>({t:x.o.t,s:srcOf(x.o).name}))})});
  const j=await r.json();
  if(!j||!j.ok)throw new Error((j&&j.reason)||'relay');
  box.innerHTML=`<div class="acard"><div class="ahead"><span class="abadge gn">شرح المساعد</span><b>إجابة من المقاطع</b></div><p>${esc(j.answer)}</p><div class="afoot"><small>${esc(j.provider||'')} · ${esc(j.model||'')} · الأرقام بين أقواس هي رقم المقطع اللي تحت</small></div></div>`;
 }catch(e){box.innerHTML='<div class="card" style="color:var(--mute)">المساعد الذكي مش متاح دلوقتي. النتايج اللي تحت من دروسك بمصادرها وبتشتغل عادي.</div>'}
}
window.ASK_MODEL=null; /* مثال عند التفعيل: {url:'https://<project>.supabase.co/functions/v1/ask'} */
async function askModel(q,passages){
 if(!window.ASK_MODEL||!ASK_MODEL.url)return null;
 const r=await fetch(ASK_MODEL.url,{method:'POST',headers:{'Content-Type':'application/json'},
  body:JSON.stringify({q,passages:passages.map(p=>({t:p.o.t,s:srcOf(p.o).name}))})});
 if(!r.ok)throw new Error('model '+r.status);
 return r.json();
}
function page(){
 if(!IDX)IDX=build();
 const q=(window.__ASKQ||'').trim();window.__ASKQ='';
 let res=[];
 if(q)res=IDX.map(o=>({o,s:score(q,o)})).filter(x=>x.s>0).sort((a,b)=>b.s-a.s).slice(0,6);
 const chips=['التوقع عند الأطفال','سرعة اللاعب','إحماء الحصة','التغذية قبل المباراة','إصابات الركبة','دافعية اللاعب','الضغط العالي','الإحماء'];
 const chipHtml=chips.map(c=>`<button class="achip" data-q="${esc(c)}">${esc(c)}</button>`).join('');
 const rows=res.map(x=>{const s=srcOf(x.o);
  return `<div class="acard"><div class="ahead"><span class="abadge ${s.book?'bk':'gn'}">${esc(s.tagTxt)}</span><b>${esc(x.o.h)}</b></div>
  <p>${esc(snippet(x.o,q))}</p>
  <div class="afoot"><small>${esc(s.name)} · ${esc(x.o.S.ar)} · ${esc(x.o.c.h||'')}</small><button class="amore" onclick="location.hash='#/acad/${x.o.S.id}/l/${x.o.l.id}'">افتح الدرس ‹</button></div></div>`}).join('');
 const body=q?(res.length?`<div class="sh" style="margin:6px 2px 8px"><span class="si">${illo('search')}</span><span><b>النتايج من دروسك</b><small>${AR(res.length)} مقطع · كل مقطع بمصدره</small></span></div>${rows}`:`<div class="card" style="text-align:center;color:var(--mute)">مفيش مقطع فيه الكلمة دي. جرّب كلمة أقصر زي «سرعة» أو «إحماء».</div>`)
  :`<div class="card"><h2 class="sec">اسأل عن أي فكرة</h2><p style="color:var(--mute);margin-top:0">المساعد بيدوّر في دروس الأكاديمية كلها ويرجّعلك المقطع اللي فيه الإجابة مع مصدره. مفيش تأليف.</p><div class="achips">${chipHtml}</div></div>`;
 A.innerHTML=`<div class="sh" style="margin-top:14px"><span class="si">${illo('assist')}</span><span><b>مساعد المفاهيم</b><small>إجابات من دروسك بمصدرها</small></span></div>
 <div class="hsearch" style="margin:0 0 12px"><div class="inp">${ico('search',18)}<input id="aq" value="${esc(q)}" placeholder="اكتب سؤالك... مثال: إزاي بيتحسن التوقع؟"><button class="go" id="ag">اسأل</button></div></div>
 <div id="aians"></div>
 ${body}
 <div class="note">المساعد دلوقتي بيسترجع من محتوى الأكاديمية نفسه (كتبك + المصادر الخارجية) وبيعرض المصدر مع كل مقطع. الشرح الكامل بالذكاء الاصطناعي لسه مش مفعّل، ومش هيشتغل قبل ما سيرفر وكود API يتظبطوا.</div>`;
 const inp=document.getElementById('aq');
 const go=()=>{const v=(inp.value||'').trim();if(!v)return;window.__ASKQ=v;page()};
 document.getElementById('ag').onclick=go;
 inp.onkeydown=e=>{if(e.key==='Enter')go()};
 document.querySelectorAll('.achip').forEach(b=>b.onclick=()=>{window.__ASKQ=b.dataset.q;page()});
 if(q&&res.length)askAI(q,res);
 scrollTo(0,0);
}
window.ask={page,search:(q)=>{if(!IDX)IDX=build();return IDX.map(o=>({o,s:score(q,o)})).filter(x=>x.s>0).sort((a,b)=>b.s-a.s).slice(0,6)},askModel};
})();
