/* رسومات عناوين الأقسام (١٧ مادة): لوحة كبيرة لكل مادة، بنفس ستايل الأكاديمية.
   ممنوع أخضر وأزرق. مفيش كتابة إنجليزي جوه الرسمة. كل رسمة من موضوع المادة نفسها. */
(function(){
const T=window.TERMSVG||{};
const fig=T.fig||function(){return''}, ball=T.ball||function(){return''}, arrow=T.arrow||function(){return''},
      curve=T.curve||function(){return''}, ground=T.ground||function(){return''},
      goal=T.goal||function(){return''}, cone=T.cone||function(){return''}, pitch=T.pitch||function(){return''};
const RED='#c8102e',DARK='#1f2328',MUTE='#5b636b',CREAM='#f3ead9',AMBER='#d97706';

function bars(x,y,vals,w,gap,col){
  const n=vals.length,mx=Math.max.apply(null,vals),bw=(w-gap*(n-1))/n;let s='';
  vals.forEach(function(v,i){const h=Math.round(v/mx*64);s+='<rect x="'+(x+i*(bw+gap))+'" y="'+(y-h)+'" width="'+bw+'" height="'+h+'" rx="3" fill="'+(col||RED)+'" opacity="'+(i===n-1?1:.62)+'"/>';});
  return s+'<line x1="'+x+'" y1="'+y+'" x2="'+(x+w)+'" y2="'+y+'" stroke="'+DARK+'" stroke-width="2" opacity=".3"/>';
}
function board(x,y,w,h){
  let s='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" fill="#fffaf0" stroke="'+DARK+'" stroke-width="3"/>';
  for(let i=1;i<4;i++)s+='<line x1="'+(x+10)+'" y1="'+(y+i*h/4)+'" x2="'+(x+w-10-i*7)+'" y2="'+(y+i*h/4)+'" stroke="'+MUTE+'" stroke-width="2" opacity=".45"/>';
  return s+'<line x1="'+(x+w/2)+'" y1="'+(y+h)+'" x2="'+(x+w/2-8)+'" y2="'+(y+h+16)+'" stroke="'+DARK+'" stroke-width="3"/><line x1="'+(x+w/2)+'" y1="'+(y+h)+'" x2="'+(x+w/2+8)+'" y2="'+(y+h+16)+'" stroke="'+DARK+'" stroke-width="3"/>';
}
function firstaid(x,y,s){s=s||1;return '<g transform="translate('+x+' '+y+') scale('+s+')"><rect x="-26" y="-20" width="52" height="40" rx="6" fill="#fffaf0" stroke="'+DARK+'" stroke-width="3"/><rect x="-9" y="-24" width="18" height="7" rx="3" fill="'+DARK+'"/><path d="M-4 -12 L-4 12 M-16 0 L16 0" stroke="'+RED+'" stroke-width="7" stroke-linecap="round"/></g>';}
function shield(x,y,s){s=s||1;return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M0 -26 L24 -16 L24 4 Q24 22 0 30 Q-24 22 -24 4 L-24 -16 Z" fill="#fffaf0" stroke="'+DARK+'" stroke-width="3"/><path d="M-9 2 L-2 10 L11 -8" fill="none" stroke="'+RED+'" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>';}
function head(x,y,r){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+RED+'" stroke-width="3" stroke-dasharray="6 5"/>';}
function frame(inner){
  return '<svg viewBox="0 0 400 216" style="width:100%;display:block;border-radius:18px;background:linear-gradient(165deg,#fbf6e8,#f1e7cf)" xmlns="http://www.w3.org/2000/svg">'+
   '<defs><marker id="tgah" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 Z" fill="'+RED+'"/></marker></defs>'+
   '<rect x="6" y="6" width="388" height="204" rx="14" fill="none" stroke="'+AMBER+'" stroke-width="2" stroke-dasharray="7 5" opacity=".7"/>'+inner+'</svg>';
}
const G=170; /* خط الأرض */

const SCENES={
 /* ١ النمو والتطور الحركي: تدرّج في الحجم */
 s1:function(){return ground(G)+fig('stand',78,G,.62)+fig('pass',180,G,.82)+fig('run',300,G,1)+
   arrow(110,120,150,104)+arrow(226,96,266,74)+'<path d="M60 196 L340 196" stroke="'+RED+'" stroke-width="3" opacity=".25"/>';},
 /* ٢ علم الحركة والبيوميكانيكا: رفسة + مسار + زاوية */
 s2:function(){return ground(G)+fig('kick',150,G,.95)+ball(292,96,13)+curve(196,110,278,94)+
   '<path d="M150 158 L246 138" stroke="'+DARK+'" stroke-width="3" stroke-dasharray="6 5" opacity=".6"/>'+
   '<path d="M198 158 A48 48 0 0 0 186 128" fill="none" stroke="'+RED+'" stroke-width="3"/>';},
 /* ٣ التكتيك: ملعب من فوق + تحركات */
 s3:function(){return '<g transform="translate(196 20) scale(1.05)">'+pitch(0,0,190,140)+
   '<circle cx="52" cy="44" r="7" fill="'+RED+'"/><circle cx="112" cy="96" r="7" fill="'+DARK+'"/><circle cx="150" cy="42" r="7" fill="'+RED+'"/>'+
   '<path d="M52 44 L100 74" stroke="'+RED+'" stroke-width="3" marker-end="url(#tgah)"/><path d="M112 96 L142 60" stroke="'+DARK+'" stroke-width="3" marker-end="url(#tgah)"/>'+
   '</g>'+fig('coach',84,G-4,.78)+arrow(120,120,150,104);},
 /* ٤ فسيولوجيا الجهد: جري + منحنى استهلاك */
 s4:function(){return ground(G)+fig('run',118,G,.95)+bars(236,168,[26,42,58,72],116,10)+
   '<path d="M236 122 Q270 96 300 104 T352 74" fill="none" stroke="'+DARK+'" stroke-width="3" stroke-dasharray="7 5" opacity=".65"/>';},
 /* ٥ الإعداد النفسي: تركيز + أسهم للداخل */
 s5:function(){return ground(G)+fig('stand',196,G,.95)+head(196,92,34)+
   arrow(96,64,158,82)+arrow(300,64,238,82)+arrow(196,26,196,52)+
   '<circle cx="196" cy="92" r="10" fill="'+RED+'" opacity=".18"/>';},
 /* ٦ الإصابات الرياضية: موضع الإصابة */
 s6:function(){return ground(G)+fig('run',150,G,.98)+
   '<rect x="176" y="120" width="26" height="30" rx="6" fill="'+RED+'" opacity=".18" stroke="'+RED+'" stroke-width="3" stroke-dasharray="6 4"/>'+
   shield(300,110,.95)+arrow(214,132,266,116);},
 /* ٧ الإسعاف الأولي */
 s7:function(){return ground(G)+fig('stand',112,G,.9)+firstaid(268,124,1.15)+arrow(160,132,224,124);},
 /* ٨ التعلم الحركي: مدرب + مخروط + تكرار */
 s8:function(){return ground(G)+fig('coach',92,G,.9)+cone(190,G)+cone(250,G)+cone(310,G)+
   curve(120,120,196,88,true)+curve(196,88,262,88,true)+curve(262,88,320,90,true);},
 /* ٩ التشريح: عضلة الفخذ */
 s9:function(){return ground(G)+fig('stand',190,G,1)+
   '<path d="M182 116 Q198 108 204 126 Q206 142 194 146 Q180 140 182 116 Z" fill="'+RED+'" opacity=".75"/>'+
   arrow(268,112,212,124)+'<circle cx="196" cy="150" r="46" fill="none" stroke="'+RED+'" stroke-width="2" stroke-dasharray="5 5" opacity=".6"/>';},
 /* ١٠ اللياقة البدنية */
 s10:function(){return ground(G)+fig('jump',140,G,.92)+bars(232,168,[34,50,66,80],116,10,DARK)+
   arrow(196,96,224,86);},
 /* ١١ التأهيل: عودة تدريجية */
 s11:function(){return ground(G)+fig('run',110,G,.9)+firstaid(196,140,.85)+fig('run',300,G,.9)+
   arrow(150,140,176,140)+arrow(226,140,258,140);},
 /* ١٢ الاختبارات والقياس */
 s12:function(){return ground(G)+cone(84,G)+cone(140,G)+cone(196,G)+fig('run',280,G,.9)+
   '<circle cx="112" cy="86" r="24" fill="none" stroke="'+DARK+'" stroke-width="3"/><path d="M112 86 L112 70 M112 86 L124 92" stroke="'+RED+'" stroke-width="3" stroke-linecap="round"/>';},
 /* ١٣ تحليل الأداء */
 s13:function(){return '<g transform="translate(24 24) scale(.9)">'+pitch(0,0,170,126)+'</g>'+
   '<g transform="translate(196 30)">'+board(0,0,150,86)+'</g>'+bars(210,168,[24,40,30,56,44,70],140,7)+
   fig('coach',70,G-2,.8);},
 /* ١٤ إدارة الأكاديمية */
 s14:function(){return ground(G)+fig('coach',96,G,.86)+board(196,42,140,86)+cone(360,G)+
   arrow(150,116,190,100)+'<circle cx="330" cy="118" r="16" fill="#fffaf0" stroke="'+DARK+'" stroke-width="3"/><circle cx="330" cy="118" r="6" fill="'+RED+'"/>';},
 /* ١٥ حمل التدريب: شدة على أسابيع */
 s15:function(){return ground(G)+fig('run',92,G,.85)+bars(160,170,[22,44,66,34,58,40,52],200,9)+
   '<line x1="160" y1="118" x2="360" y2="118" stroke="'+RED+'" stroke-width="3" stroke-dasharray="7 5"/>';},
 /* ١٦ تصميم الحصة: تخطيط + تنفيذ */
 s16:function(){return ground(G)+fig('coach',78,G,.86)+board(160,40,120,80)+cone(320,G)+cone(356,G)+
   '<path d="M186 140 Q232 118 268 132" fill="none" stroke="'+RED+'" stroke-width="3" marker-end="url(#tgah)"/>';},
 /* ١٧ تخطيط التدريب: شبكة أسابيع */
 s17:function(){return ground(G)+fig('coach',80,G,.86)+
   (function(){let s='<rect x="170" y="40" width="180" height="108" rx="8" fill="#fffaf0" stroke="'+DARK+'" stroke-width="3"/>';for(let r=1;r<3;r++)s+='<line x1="170" y1="'+(40+r*36)+'" x2="350" y2="'+(40+r*36)+'" stroke="'+MUTE+'" stroke-width="2" opacity=".45"/>';for(let c=1;c<4;c++)s+='<line x1="'+(170+c*45)+'" y1="40" x2="'+(170+c*45)+'" y2="148" stroke="'+MUTE+'" stroke-width="2" opacity=".45"/>';return s+'<rect x="170" y="40" width="45" height="36" fill="'+RED+'" opacity=".55"/>'+
   '<rect x="260" y="76" width="45" height="36" fill="'+RED+'" opacity=".3"/><rect x="305" y="112" width="45" height="36" fill="'+RED+'" opacity=".18"/>';})();}
};
function secHead(sid){const f=SCENES[sid]||SCENES.s1;return frame(f());}
window.SECHEAD={svg:secHead,has:function(sid){return !!SCENES[sid]}};
})();
