/* خرائط ذهنية تتولد من محتوى الدرس نفسه — SVG جوه الصفحة */
(function(){
 const AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
 const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 function wrap(t,max){t=String(t||'').replace(/\s+/g,' ').trim();const w=t.split(' ');const out=[];let ln='';
  for(const x of w){if((ln+' '+x).trim().length<=max)ln=(ln+' '+x).trim();else{if(ln)out.push(ln);ln=x}}
  if(ln)out.push(ln);return out}
 function cut(t,n){t=String(t||'').replace(/\s+/g,' ').trim();if(t.length<=n)return t;const p=t.slice(0,n);const k=p.lastIndexOf(' ');return (k>n*0.6?p.slice(0,k):p)+'…'}
 function svg(les,subjTitle){
  const B=[];
  if(les.intro)B.push(['الفكرة',cut(les.intro,90)]);
  if(les.terms&&les.terms.length)B.push(['مصطلحات',les.terms.slice(0,3).map(t=>String(t[0]).replace(/[·،\s]+$/,'').trim()).join('، ')]);
  if(les.field&&les.field.length)B.push(['في الملعب',cut(les.field[0],80)]);
  if(les.goals&&les.goals.length)B.push(['الهدف',cut(les.goals[0],70)]);
  if(les.mistakes&&les.mistakes.length)B.push(['تجنّب',cut(les.mistakes[0],70)]);
  if(les.sum)B.push(['الخلاصة',cut(les.sum,90)]);
  const cols=2, CW=166, GAPX=10, GAPY=10, PAD=8, W=360;
  const colX=[PAD, PAD+CW+GAPX];
  const rows=Math.ceil(B.length/cols);
  const heights=B.map(b=>{const lines=wrap(b[1],21);return Math.max(56,36+lines.length*16)});
  const rowH=[];for(let r=0;r<rows;r++){rowH[r]=Math.max(heights[r*cols]||0,heights[r*cols+1]||0)}
  const hubH=58, hubY=PAD;
  let y=hubY+hubH+22; const pos=[];
  for(let r=0;r<rows;r++){for(let c=0;c<cols;c++){const i=r*cols+c;if(i>=B.length)continue;pos[i]={x:colX[c],y:y,h:rowH[r]}}y+=rowH[r]+GAPY}
  const H=y+PAD-4;
  let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="خريطة ذهنية للدرس" style="display:block;max-width:100%;height:auto">`;
  s+=`<defs><style>.mh{font:800 15px Cairo,sans-serif;fill:#fff}.mb{font:700 12.5px Cairo,sans-serif;fill:#1f2328}.mt{font:800 12.5px Cairo,sans-serif;fill:#c8102e}.mc{fill:none;stroke:#c8102e;stroke-width:1.6;opacity:.55}</style></defs>`;
  s+=`<rect x="0" y="0" width="${W}" height="${H}" rx="16" fill="#f6f1e7"/>`;
  s+=`<rect x="${PAD}" y="${hubY}" width="${W-2*PAD}" height="${hubH}" rx="14" fill="#1f2328"/>`;
  s+=`<text class="mh" x="${W/2}" y="${hubY+24}" text-anchor="middle" direction="rtl">${esc(cut(les.ar,42))}</text>`;
  s+=`<text x="${W/2}" y="${hubY+44}" text-anchor="middle" direction="rtl" style="font:700 11.5px Cairo,sans-serif;fill:#e7ddc9">${esc(cut(subjTitle||'',50))}</text>`;
  const hy=hubY+hubH;
  B.forEach((b,i)=>{
   const p=pos[i];if(!p)return;
   const cx=p.x+CW/2;
   s+=`<path class="mc" d="M ${W/2} ${hy} L ${W/2} ${p.y-9} L ${cx} ${p.y-9} L ${cx} ${p.y}" stroke-linejoin="round"/>`;
   s+=`<rect x="${p.x}" y="${p.y}" width="${CW}" height="${p.h}" rx="12" fill="#fffaf0" stroke="#e7ddc9"/>`;
   s+=`<rect x="${p.x+CW-4}" y="${p.y+8}" width="4" height="${p.h-16}" rx="2" fill="#c8102e"/>`;
   s+=`<text class="mt" x="${p.x+CW-14}" y="${p.y+19}" text-anchor="start" direction="rtl">${esc(b[0])}</text>`;
   wrap(b[1],21).forEach((ln,k)=>{s+=`<text class="mb" x="${p.x+CW-14}" y="${p.y+37+k*16}" text-anchor="start" direction="rtl">${esc(ln)}</text>`});
  });
  s+='</svg>';
  return s;
 }
 function card(les,subjTitle){
  return `<div class="card"><h2 class="sec">خريطة الدرس</h2>${svg(les,subjTitle)}<small style="color:var(--mute);display:block;margin-top:8px">الخريطة مولّدة من عناوين الدرس ومصطلحاته وخلاصته، مش رسمة ثابتة.</small></div>`;
 }
 function stageSvg(st){
  const B=st.items.map(it=>({t:AR(it.week)+' · '+it.name, sub:(it.state==='ok'?'مواليد '+AR(it.year)+' أسبوع '+AR(it.n):'تمرين عام'), ok:it.state==='ok'}));
  const cols=2, CW=166, GAPX=10, GAPY=10, PAD=8, W=360;
  const colX=[PAD, PAD+CW+GAPX];
  const rows=Math.ceil(B.length/cols);
  const heights=B.map(b=>{const lines=wrap(b.sub,22);return Math.max(50,34+lines.length*15)});
  const rowH=[];for(let r=0;r<rows;r++){rowH[r]=Math.max(heights[r*cols]||0,heights[r*cols+1]||0)}
  const hubH=64, hubY=PAD;
  let y=hubY+hubH+22; const pos=[];
  for(let r=0;r<rows;r++){for(let c=0;c<cols;c++){const i=r*cols+c;if(i>=B.length)continue;pos[i]={x:colX[c],y:y,h:rowH[r]}}y+=rowH[r]+GAPY}
  const H=y+PAD-4;
  let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="خريطة ذهنية للقسم" style="display:block;max-width:100%;height:auto">`;
  s+=`<defs><style>.sh{font:800 15px Cairo,sans-serif;fill:#fff}.ss{font:700 11.5px Cairo,sans-serif;fill:#e7ddc9}.sb{font:800 12.5px Cairo,sans-serif;fill:#1f2328}.sp{font:700 11px Cairo,sans-serif;fill:#6b7280}.sc{fill:none;stroke:#c8102e;stroke-width:1.6;opacity:.55}</style></defs>`;
  s+=`<rect x="0" y="0" width="${W}" height="${H}" rx="16" fill="#f6f1e7"/>`;
  s+=`<rect x="${PAD}" y="${hubY}" width="${W-2*PAD}" height="${hubH}" rx="14" fill="#1f2328"/>`;
  s+=`<text class="sh" x="${W/2}" y="${hubY+26}" text-anchor="middle" direction="rtl">${esc(st.ar)}</text>`;
  s+=`<text class="ss" x="${W/2}" y="${hubY+44}" text-anchor="middle" direction="rtl">${esc(st.ages)} · ${AR(st.weeks)} أسبوع · حصة ٦٠ دقيقة</text>`;
  s+=`<text class="ss" x="${W/2}" y="${hubY+58}" text-anchor="middle" direction="rtl">${esc(st.split)}</text>`;
  const hy=hubY+hubH;
  B.forEach((b,i)=>{
   const p=pos[i];if(!p)return;
   const cx=p.x+CW/2;
   s+=`<path class="sc" d="M ${W/2} ${hy} L ${W/2} ${p.y-9} L ${cx} ${p.y-9} L ${cx} ${p.y}" stroke-linejoin="round"/>`;
   s+=`<rect x="${p.x}" y="${p.y}" width="${CW}" height="${p.h}" rx="12" fill="#fffaf0" stroke="${b.ok?'#e7ddc9':'#d97706'}"/>`;
   s+=`<rect x="${p.x+CW-4}" y="${p.y+8}" width="4" height="${p.h-16}" rx="2" fill="${b.ok?'#c8102e':'#d97706'}"/>`;
   s+=`<text class="sb" x="${p.x+CW-14}" y="${p.y+19}" text-anchor="start" direction="rtl">${esc(cut(b.t,24))}</text>`;
   wrap(b.sub,22).forEach((ln,k)=>{s+=`<text class="sp" x="${p.x+CW-14}" y="${p.y+36+k*15}" text-anchor="start" direction="rtl">${esc(ln)}</text>`});
  });
  s+='</svg>';
  return s}
window.MIND={svg,card,stage:stageSvg};
})();
