/* gate: post-render enforcement of palette rules */
(function(){
var RED='rgb(200, 16, 46)',INK='rgb(31, 35, 40)',CARD='rgb(255, 250, 240)',PAGE='rgb(246, 241, 231)';
function isAmber(c){var m=/rgb\((\d+), (\d+), (\d+)\)/.exec(c||'');if(!m)return false;var r=+m[1],g=+m[2],b=+m[3];return r>170&&g>60&&g<190&&b<90;}
function fix(){titleFix();svgNum();
  var app=document.getElementById('app');if(!app)return;
  document.body.style.background=PAGE;app.style.background=PAGE;
  var els=app.querySelectorAll('*');
  for(var i=0;i<els.length;i++){
    var el=els[i],s=getComputedStyle(el),tag=el.tagName;
    if(tag==='svg'||tag==='path'||tag==='circle'||tag==='text'||tag==='line'||tag==='rect')continue;
    if((/^H[1-4]$/.test(tag)||el.classList.contains('sec')||el.classList.contains('sec-title'))&&!el.classList.contains('lh')){el.style.setProperty('color',INK,'important');continue;}
    if(el.classList.contains('hchip')){el.style.setProperty('color',INK,'important');el.style.setProperty('background','#EFE4CE','important');continue;}
    if(isAmber(s.color)){
      var fs=parseFloat(s.fontSize)||0,t=(el.textContent||'').trim();
      el.style.setProperty('color',INK,'important');
    }
    if(isAmber(s.backgroundColor)){el.style.setProperty('background',CARD,'important');}
    var ownDigits=false;for(var ci=0;ci<el.childNodes.length;ci++){var cn=el.childNodes[ci];if(cn.nodeType===3&&/[\u0660-\u0669]/.test(cn.nodeValue||'')){ownDigits=true;break;}}
    if(ownDigits&&fs<18){el.style.setProperty('font-size','18px','important');el.style.setProperty('line-height','1.6','important');}
    if(s.boxShadow&&s.boxShadow!=='none')el.style.setProperty('box-shadow','none','important');
    if(s.backgroundImage&&s.backgroundImage.indexOf('gradient')>=0)el.style.setProperty('background-image','none','important');
  }
}
var t=null;function soon(){clearTimeout(t);t=setTimeout(fix,90);}
window.addEventListener('hashchange',soon);
document.addEventListener('DOMContentLoaded',soon);
setTimeout(fix,600);setTimeout(fix,1600);setTimeout(fix,3000);

function svgNum(){
  var t=document.querySelectorAll('#app svg text');
  for(var i=0;i<t.length;i++){var el=t[i];
    if(!/[\u0660-\u0669]/.test(el.textContent||''))continue;
    for(var k=0;k<3;k++){var r=el.getBoundingClientRect();var h=r.height||0;
      if(h>=17.5||h<=0)break;
      var cur=parseFloat(getComputedStyle(el).fontSize)||8;
      el.style.setProperty('font-size',(cur*(18/h)).toFixed(1)+'px','important');}
  }
}
function titleFix(){var a=document.querySelectorAll('#app h2.lh');for(var i=0;i<a.length;i++){a[i].style.setProperty('color',RED,'important');a[i].style.setProperty('font-size','22px','important');a[i].style.setProperty('font-weight','800','important');a[i].style.setProperty('line-height','1.35','important');}}
try{var mo=new MutationObserver(function(){clearTimeout(t);t=setTimeout(fix,60);});mo.observe(document.getElementById('app'),{childList:true,subtree:true});}catch(e){}
window.__gateFix=fix;
})();
