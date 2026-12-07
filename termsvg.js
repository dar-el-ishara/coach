/* رسومات بطاقات المصطلحات: لاعب مرسوم بنفس هيئة البطاقة المعتمدة + مشهد لكل مفهوم.
   كل رسمة فيها المصطلح الإنجليزي مكتوب جواها (شرط محمد). لا أخضر ولا أزرق. */
(function(){
const SKIN='#e8c39e',HAIR='#1f2328',RED='#c8102e',DARK='#1f2328',GREY='#8b9298',CREAM='#f3ead9';

const POSES={
 stand:{legs:[[[-7,-70],[-8,-38],[-8,-6]],[[7,-70],[8,-38],[8,-6]]],arms:[[[-13,-114],[-20,-92],[-22,-70]],[[13,-114],[20,-92],[22,-70]]]},
 run:{legs:[[[-7,-70],[-24,-46],[-16,-10]],[[7,-70],[18,-52],[28,-26]]],arms:[[[-13,-114],[-28,-100],[-18,-94]],[[13,-114],[26,-98],[32,-74]]]},
 kick:{legs:[[[-7,-70],[-11,-36],[-11,-6]],[[7,-70],[26,-62],[40,-44]]],arms:[[[-13,-114],[-26,-104],[-34,-92]],[[13,-114],[26,-104],[34,-88]]]},
 pass:{legs:[[[-7,-70],[-10,-38],[-10,-6]],[[7,-70],[22,-54],[36,-34]]],arms:[[[-13,-114],[-22,-96],[-26,-74]],[[13,-114],[24,-100],[30,-80]]]},
 jump:{legs:[[[-7,-70],[-17,-48],[-11,-24]],[[7,-70],[17,-48],[11,-24]]],arms:[[[-13,-114],[-24,-134],[-20,-154]],[[13,-114],[24,-134],[20,-154]]]},
 defend:{legs:[[[-7,-70],[-21,-40],[-25,-6]],[[7,-70],[21,-40],[25,-6]]],arms:[[[-13,-114],[-31,-106],[-40,-96]],[[13,-114],[31,-106],[40,-96]]]},
 coach:{legs:[[[-7,-70],[-9,-38],[-9,-6]],[[7,-70],[10,-38],[10,-6]]],arms:[[[-13,-114],[-26,-122],[-38,-136]],[[13,-114],[20,-92],[22,-70]]]},
 tackle:{legs:[[[-7,-70],[-32,-46],[-44,-18]],[[7,-70],[12,-40],[18,-14]]],arms:[[[-13,-114],[-28,-96],[-34,-74]],[[13,-114],[22,-96],[28,-74]]]},
 receive:{legs:[[[-7,-70],[-9,-38],[-9,-6]],[[7,-70],[18,-40],[12,-12]]],arms:[[[-13,-114],[-24,-98],[-28,-76]],[[13,-114],[24,-98],[28,-76]]]},
 sprint:{legs:[[[-7,-70],[-30,-52],[-24,-16]],[[7,-70],[16,-56],[30,-34]]],arms:[[[-13,-114],[-32,-108],[-24,-96]],[[13,-114],[30,-104],[36,-86]]]},
 throwin:{legs:[[[-7,-70],[-8,-38],[-8,-6]],[[7,-70],[8,-38],[8,-6]]],arms:[[[-13,-114],[-17,-140],[-13,-162]],[[13,-114],[17,-140],[13,-162]]]}
};

function limb(pts,w,c){
  return '<path d="M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L')+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
}
function figure(pose,x,y,s){
  const P=POSES[pose]||POSES.stand; s=s||1.18; let g='';
  P.legs.forEach(leg=>{
    g+=limb(leg,15,SKIN)+limb([leg[1],leg[2]],13,RED);
    const bx=leg[2][0],by=leg[2][1];
    g+='<ellipse cx="'+(bx+3).toFixed(1)+'" cy="'+(by+2).toFixed(1)+'" rx="11" ry="6" fill="'+DARK+'"/>';
  });
  g+='<path d="M-14,-76 L14,-76 L12,-44 L4,-40 L-4,-40 L-12,-44 Z" fill="'+DARK+'"/>';
  g+='<path d="M-14,-116 L14,-116 L12,-70 L-12,-70 Z" fill="'+RED+'"/>';
  P.arms.forEach(arm=>{
    g+=limb(arm,12,SKIN);
    const sh=arm[0],el=arm[1];
    g+=limb([sh,[sh[0]*.72+el[0]*.28,sh[1]*.72+el[1]*.28]],14,RED);
  });
  g+='<circle cx="0" cy="-140" r="14" fill="'+SKIN+'"/>';
  g+='<path d="M-14,-142 a14 14 0 0 1 28 0 z" fill="'+HAIR+'"/>';
  g+='<circle cx="-4" cy="-139" r="1.8" fill="'+HAIR+'"/><circle cx="4" cy="-139" r="1.8" fill="'+HAIR+'"/>';
  return '<g transform="translate('+x+','+y+') scale('+s+','+s+')">'+g+'</g>';
}
function ball(x,y,r){r=r||9;return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#fffaf0" stroke="'+DARK+'" stroke-width="2"/><path d="M'+x+' '+(y-r*.55)+' L'+(x+r*.5)+' '+y+' L'+x+' '+(y+r*.55)+' L'+(x-r*.5)+' '+y+' Z" fill="'+DARK+'"/>';}
function arrow(x1,y1,x2,y2,dashed,w){w=w||3.4;return '<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" stroke="'+RED+'" stroke-width="'+w+'" fill="none"'+(dashed?' stroke-dasharray="7 6"':'')+' marker-end="url(#tgah)"/>';}
function curve(x1,y1,x2,y2,dashed){const mx=(x1+x2)/2,my=Math.min(y1,y2)-46;return '<path d="M'+x1+' '+y1+' Q'+mx+' '+my+' '+x2+' '+y2+'" stroke="'+RED+'" stroke-width="3" fill="none"'+(dashed?' stroke-dasharray="7 6"':'')+' marker-end="url(#tgah)"/>';}
function ground(y){y=y||196;return '<line x1="12" y1="'+y+'" x2="388" y2="'+y+'" stroke="'+DARK+'" stroke-width="2" opacity=".25"/>';}
function goal(x,y,w,h){w=w||64;h=h||44;let s='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="none" stroke="'+DARK+'" stroke-width="4"/>';
  for(let i=1;i<5;i++){const gx=x+w*i/5;s+='<line x1="'+gx.toFixed(1)+'" y1="'+y+'" x2="'+gx.toFixed(1)+'" y2="'+(y+h)+'" stroke="'+DARK+'" stroke-width="1" opacity=".45"/>';}
  for(let i=1;i<3;i++){const gy=y+h*i/3;s+='<line x1="'+x+'" y1="'+gy.toFixed(1)+'" x2="'+(x+w)+'" y2="'+gy.toFixed(1)+'" stroke="'+DARK+'" stroke-width="1" opacity=".45"/>';}
  return s;}
function cone(x,y){return '<path d="M'+(x-9)+' '+y+' L'+x+' '+(y-22)+' L'+(x+9)+' '+y+' Z" fill="'+RED+'"/><rect x="'+(x-12)+'" y="'+(y-3)+'" width="24" height="5" rx="2" fill="'+DARK+'"/>';}
function topPitch(x,y,w,h){
  let s='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4" fill="'+CREAM+'" stroke="'+DARK+'" stroke-width="2.4"/>';
  s+='<line x1="'+x+'" y1="'+(y+h/2)+'" x2="'+(x+w)+'" y2="'+(y+h/2)+'" stroke="'+DARK+'" stroke-width="1.6" opacity=".5"/>';
  s+='<circle cx="'+(x+w/2)+'" cy="'+(y+h/2)+'" r="'+(h/7).toFixed(1)+'" fill="none" stroke="'+DARK+'" stroke-width="1.6" opacity=".5"/>';
  s+='<rect x="'+x+'" y="'+(y+h/2-h/6)+'" width="'+(w/6).toFixed(1)+'" height="'+(h/3).toFixed(1)+'" fill="none" stroke="'+DARK+'" stroke-width="1.6" opacity=".5"/>';
  s+='<rect x="'+(x+w-w/6).toFixed(1)+'" y="'+(y+h/2-h/6)+'" width="'+(w/6).toFixed(1)+'" height="'+(h/3).toFixed(1)+'" fill="none" stroke="'+DARK+'" stroke-width="1.6" opacity=".5"/>';
  return s;}

const SC={
 pitch:()=>ground()+figure('stand',96,196)+topPitch(190,66,190,120),
 positions:()=>{let s=ground()+topPitch(190,60,190,126);[[240,90],[240,158],[300,120],[340,96]].forEach(p=>s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="9" fill="'+RED+'"/>');return s+arrow(250,96,288,116,true)+figure('stand',96,196);},
 formation:()=>{let s=ground()+topPitch(190,58,190,130);[[228,74],[228,122],[228,172],[270,96],[270,148],[312,88],[312,156],[348,122]].forEach(p=>s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="8" fill="'+RED+'"/>');return s+figure('coach',96,196);},
 setpiece:()=>{let s=ground()+ball(214,186);[[286,176],[312,180],[338,176]].forEach(p=>s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="11" fill="'+GREY+'"/>');return s+curve(228,178,320,120)+figure('pass',120,196);},
 keeper:()=>ground()+goal(250,108,110,66)+figure('jump',200,196)+'<circle cx="182" cy="52" r="8" fill="'+RED+'"/><circle cx="218" cy="52" r="8" fill="'+RED+'"/>'+arrow(120,150,236,120,true)+ball(108,160),
 referee:()=>ground()+'<rect x="70" y="86" width="46" height="66" rx="5" fill="'+RED+'"/><rect x="130" y="98" width="42" height="60" rx="5" fill="'+CREAM+'" stroke="'+DARK+'" stroke-width="2.4"/><g transform="translate(268,150)"><circle r="16" fill="'+CREAM+'" stroke="'+DARK+'" stroke-width="3"/><path d="M-6 -8 L16 -18 L6 6 Z" fill="'+DARK+'"/></g>'+arrow(300,132,340,108,true),
 firstaid:()=>ground()+'<rect x="90" y="112" width="120" height="80" rx="8" fill="'+CREAM+'" stroke="'+DARK+'" stroke-width="3"/><rect x="146" y="130" width="10" height="44" fill="'+RED+'"/><rect x="129" y="147" width="44" height="10" fill="'+RED+'"/><circle cx="286" cy="152" r="34" fill="none" stroke="'+DARK+'" stroke-width="3"/><circle cx="286" cy="152" r="16" fill="none" stroke="'+DARK+'" stroke-width="2" opacity=".55"/>',
 food:()=>ground()+'<rect x="120" y="92" width="46" height="100" rx="12" fill="'+RED+'"/><rect x="132" y="76" width="22" height="20" rx="4" fill="'+DARK+'"/><circle cx="248" cy="150" r="42" fill="'+RED+'"/><path d="M248 108 q4 -14 16 -18" stroke="'+DARK+'" stroke-width="4" fill="none"/>',
 psych:()=>ground()+'<circle cx="180" cy="120" r="58" fill="'+CREAM+'" stroke="'+DARK+'" stroke-width="3"/><rect x="164" y="176" width="32" height="20" fill="'+CREAM+'" stroke="'+DARK+'" stroke-width="3"/><path d="M164 118 q18 -22 34 0 q16 22 30 2" stroke="'+RED+'" stroke-width="4" fill="none" stroke-dasharray="7 6"/>'+arrow(262,96,330,66,true),
 growth:()=>ground()+figure('stand',104,196,.66)+figure('stand',286,196,1.12)+arrow(150,62,226,26,true),
 chart:()=>{let s=ground();[44,78,112].forEach((h,i)=>{s+='<rect x="'+(96+i*56)+'" y="'+(196-h)+'" width="34" height="'+h+'" fill="'+RED+'" opacity="'+(.45+i*.22)+'"/>';});return s+'<line x1="80" y1="196" x2="300" y2="196" stroke="'+DARK+'" stroke-width="2.4"/>'+arrow(300,120,352,78,true);},
 equipment:()=>ground()+cone(110,196)+cone(170,196)+cone(230,196)+ball(300,186)+'<rect x="330" y="150" width="40" height="46" rx="4" fill="none" stroke="'+DARK+'" stroke-width="3"/>',
 offside:()=>ground()+topPitch(190,62,190,124)+'<line x1="300" y1="62" x2="300" y2="186" stroke="'+RED+'" stroke-width="2.4" stroke-dasharray="7 6"/><circle cx="252" cy="104" r="9" fill="'+GREY+'"/><circle cx="252" cy="150" r="9" fill="'+GREY+'"/><circle cx="330" cy="126" r="9" fill="'+RED+'"/>'+arrow(316,126,356,126,true)+ball(322,152)+figure('run',96,196,.92),
 rondo:()=>{let s=ground();[[150,116],[232,116],[232,186],[150,186]].forEach(p=>s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="12" fill="'+RED+'"/>');return s+'<circle cx="191" cy="151" r="12" fill="'+GREY+'"/>'+ball(210,140,8)+'<rect x="138" y="104" width="106" height="94" fill="none" stroke="'+DARK+'" stroke-width="1.6" stroke-dasharray="6 6" opacity=".45"/>'+figure('pass',330,196,.9);},
 injury:()=>ground()+figure('run',140,196)+'<circle cx="166" cy="128" r="17" fill="none" stroke="'+RED+'" stroke-width="3.4"/><circle cx="166" cy="128" r="6" fill="'+RED+'"/>'+arrow(196,118,268,96,true)+'<rect x="292" y="128" width="66" height="52" rx="6" fill="'+CREAM+'" stroke="'+DARK+'" stroke-width="2.6"/><rect x="318" y="140" width="8" height="28" fill="'+RED+'"/><rect x="306" y="150" width="32" height="8" fill="'+RED+'"/>',
 header:()=>ground(206)+figure('jump',150,206,.98)+ball(150,30,10)+arrow(150,44,150,56,true)+'<circle cx="272" cy="130" r="11" fill="'+GREY+'"/>'+arrow(178,74,258,116,true),
 throwin:()=>{let s=ground()+figure('throwin',130,196)+ball(130,16,10);[[250,176],[276,180],[302,176]].forEach(p=>s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="11" fill="'+GREY+'"/>');return s+curve(156,34,246,128);},
 scan:()=>ground()+figure('stand',120,196)+curve(170,52,330,88)+ball(340,150),
 pass:()=>ground()+figure('pass',130,196)+arrow(186,168,300,176)+ball(316,176),
 shoot:()=>ground()+figure('kick',120,196)+arrow(180,150,300,150)+goal(310,130),
 dribble:()=>ground()+figure('run',120,196)+ball(168,186)+arrow(196,160,268,128,true)+cone(300,196),
 run:()=>ground()+figure('sprint',150,196)+arrow(220,120,330,120,true),
 jump:()=>ground(206)+figure('jump',150,206)+arrow(196,60,196,22,true),
 defend:()=>ground()+figure('defend',130,196)+ball(250,186)+arrow(240,150,180,150,true),
 tackle:()=>ground()+figure('tackle',130,196)+ball(250,186),
 receive:()=>ground()+figure('receive',140,196)+ball(164,186),
 coach:()=>ground()+figure('coach',120,196)+'<rect x="230" y="96" width="120" height="80" rx="6" fill="#fffaf0" stroke="'+DARK+'" stroke-width="3"/>'+[0,1,2,3,4,5].map(i=>'<circle cx="'+(250+(i%3)*40)+'" cy="'+(120+Math.floor(i/3)*34)+'" r="7" fill="'+RED+'"/>').join(''),
 target:()=>ground()+figure('pass',120,196)+arrow(180,160,292,120)+goal(300,88,70,50),
 space:()=>ground()+'<rect x="200" y="70" width="170" height="120" rx="8" fill="'+RED+'" opacity=".07"/><rect x="200" y="70" width="170" height="120" rx="8" fill="none" stroke="'+RED+'" stroke-width="2" stroke-dasharray="7 6" opacity=".5"/>'+figure('stand',120,196),
 cones:()=>ground()+figure('run',110,196)+ball(150,188)+cone(230,196)+cone(290,196)+cone(350,196)
};

/* كلمات مفتاحية: أول تطابق بيفوز. المشهد بيتختار من كلام المصطلح نفسه. */
const RULES=[
 ['تسلل','offside'],['روندو','rondo'],['إصابة','injury'],['تمزق','injury'],['التواء','injury'],['كدمة','injury'],['إسعاف','injury'],['علاج','injury'],['تأهيل','injury'],
 ['ضربة رأس','header'],['رأسية','header'],['تماس','throwin'],
 ['تسديد','shoot'],['تسديدة','shoot'],['تصويب','shoot'],
 ['تمرير','pass'],['تمريرة','pass'],['عرضية','pass'],
 ['مراوغة','dribble'],['دريبل','dribble'],['تحكم','dribble'],
 ['استلام','receive'],['تسلم','receive'],
 ['تدخل','tackle'],['التحام','tackle'],['افتكاك','tackle'],
 ['حارس','keeper'],['مرمى','keeper'],
 ['حكم','referee'],['بطاقة','referee'],['جزاء','referee'],['قانون','referee'],
 ['تغذية','food'],['سوائل','food'],['كربوهيدرات','food'],['بروتين','food'],['طاقة','food'],
 ['نفسي','psych'],['ثقة','psych'],['تحفيز','psych'],['قلق','psych'],['تركيز','psych'],['انتباه','psych'],
 ['نمو','growth'],['بلوغ','growth'],['طفرة','growth'],
 ['تحليل','chart'],['إحصاء','chart'],['بيانات','chart'],['مؤشر','chart'],
 ['أدوات','equipment'],['معدات','equipment'],['مخروط','equipment'],['أقماع','equipment'],['حواجز','equipment'],
 ['مركز','positions'],['مراكز','positions'],['ظهير','positions'],['جناح','positions'],['مهاجم','positions'],['مدافع','positions'],
 ['خطة','formation'],['خطط','formation'],['تشكيل','formation'],
 ['ثابتة','setpiece'],['ركنية','setpiece'],['رمية حرة','setpiece'],
 ['ملعب','pitch'],['دائرة','pitch'],
 ['مساحة','space'],['ضغط','defend'],['دفاع','defend'],['استعادة','defend'],['تغطية','defend'],['تأمين','defend'],
 ['هجوم','target'],['هدف','target'],
 ['مدرب','coach'],['حصة','coach'],['تدريب','coach'],['تمرين','coach'],['تخطيط','coach'],
 ['جري','run'],['سرعة','run'],['تحول','run'],['قفز','jump'],['وثب','jump'],['ارتقاء','jump']
];
/* مشهد افتراضي لكل باب من الـ٢٥ باب */
const CH=['pitch','positions','formation','target','target','defend','run','setpiece','pass','dribble','keeper','referee','referee','run','run','injury','food','psych','growth','coach','coach','coach','coach','chart','equipment'];

function pick(ar,en,ci){
  const a=String(ar||'');
  const el=String(en||'').toLowerCase();
  /* الحالة بتغلب الباب: «سليم/جاهز» مش «مصاب» */
  const OPP=[['fit','run'],['ready','run'],['healthy','run'],['recover','run'],['return to play','run'],
             ['injur','injury'],['pain','injury'],['strain','injury'],['rehab','injury'],['physio','injury']];
  for(let i=0;i<OPP.length;i++){ if(el.indexOf(OPP[i][0])>=0) return OPP[i][1]; }
  for(let i=0;i<RULES.length;i++){ if(a.indexOf(RULES[i][0])>=0) return RULES[i][1]; }
  const e=String(en||'').toLowerCase();
  const E=[['pass','pass'],['shoot','shoot'],['dribbl','dribble'],['run','run'],['jump','jump'],['defen','defend'],['tackl','tackle'],['offside','offside'],['goal','target'],['coach','coach'],['injur','injury'],['growth','growth'],['nutrition','food'],['whistle','referee']];
  for(let i=0;i<E.length;i++){ if(e.indexOf(E[i][0])>=0) return E[i][1]; }
  return CH[ci]||'pitch';
}

const DEFS='<defs><marker id="tgah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="'+RED+'"/></marker></defs>';

function wrapLine(t,max){
  const w=String(t||'').split(/\s+/); const out=[]; let cur='';
  w.forEach(x=>{ if((cur+' '+x).trim().length>max){ if(cur)out.push(cur); cur=x; } else cur=(cur?cur+' ':'')+x; });
  if(cur)out.push(cur);
  return out.slice(0,2);
}
window.TERMSVG={
  scene:pick,
  fig:figure, ball:ball, arrow:arrow, curve:curve, ground:ground, goal:goal, cone:cone, pitch:topPitch, SC:SC,
  svg:function(en,ar,ci,fallback){
    const k=pick(ar,en,ci);
    const body=(SC[k]||SC.pitch)();
    let text=String(en||fallback||'').trim();
    let lines=wrapLine(text,46);
    if(lines.length===1&&lines[0].length>46) lines=[lines[0].slice(0,44)+'…'];
    const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    const y0=lines.length>1?242:250;
    const txt=lines.map((l,i)=>'<text x="200" y="'+(y0+i*16)+'" direction="ltr" text-anchor="middle" font-family="Segoe UI,Tahoma,sans-serif" font-size="14.5" font-weight="700" fill="'+DARK+'">'+esc(l)+'</text>').join('');
    return '<svg class="gsv" viewBox="0 0 400 266" xmlns="http://www.w3.org/2000/svg">'+DEFS+body+txt+'</svg>';
  }
};
})();
