/* جليف ٥ المرسوم: كل الخطوط عندنا بترسم ٥ دايرة مقفولة، فبتتقري صفر.
   هنا بنرسمها بشكل مفتوح من فوق (قلب مقلوب) وبنستبدلها في أي نص على الشاشة. */
(function(){
window.NUM5_WORDS=false; /* اضبطها true عشان ٥ تتحول كلام بدل الجليف */
const WORDS={0:'صفر',1:'واحد',2:'اتنين',3:'تلاتة',4:'أربعة',5:'خمسة',6:'ستة',7:'سبعة',8:'تمانية',9:'تسعة'};
function wnum(n){ if(n<10)return WORDS[n]; if(n===10)return 'عشرة';
  if(n<20)return ['عشرة','حداشر','اتناشر','تلاتاشر','أربعتاشر','خمستاشر','ستاشر','سبعتاشر','تمنتاشر','تسعتاشر'][n-10];
  if(n<100){const t=Math.floor(n/10),o=n%10;return ['','عشرة','عشرين','تلاتين','أربعين','خمسين','ستين','سبعين','تمانين','تسعين'][t]+(o?' و'+WORDS[o]:'');}
  const h=Math.floor(n/100),o=n%100;return (h===1?'مئة':WORDS[h]+' مية')+(o?' و'+wnum(o):'');}
const SHAPE='<svg class="d5" viewBox="0 0 100 120" aria-hidden="true" focusable="false"><path d="M50 116C7 78 3 33 26 19c13-7 24 3 24 13 0-10 11-20 24-13 23 14 19 59-24 97Z" fill="currentColor"/></svg>';
function swap(node){
  if(!node||!node.nodeValue||node.nodeValue.indexOf('\u0665')<0)return;
  if(window.NUM5_WORDS){node.nodeValue=node.nodeValue.replace(/[٠-٩]*٥[٠-٩]*/g,function(t){return wnum(parseInt(t.replace(/[٠-٩]/g,function(c){return '٠١٢٣٤٥٦٧٨٩'.indexOf(c)}),10))});return;}
  const parts=node.nodeValue.split('\u0665');
  if(parts.length<2)return;
  const fs=(node.parentNode&&node.parentNode.nodeType===1)?parseFloat(getComputedStyle(node.parentNode).fontSize)||16:16;
  const SH=fs<=14?SHAPE.replace('class="d5"','class="d5 d5s"'):SHAPE;
  const frag=document.createDocumentFragment();
  parts.forEach(function(p,i){
    if(i)frag.appendChild(document.createRange().createContextualFragment(SH));
    if(p)frag.appendChild(document.createTextNode(p));
  });
  node.parentNode.replaceChild(frag,node);
}
function walk(root){
  if(!root)return;
  if(root.nodeType===3){swap(root);return;}
  if(root.nodeType!==1)return;
  if(root.classList&&root.classList.contains('d5'))return;
  const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null);
  const list=[];let n;
  while((n=tw.nextNode())){if(n.nodeValue.indexOf('\u0665')>=0)list.push(n);}
  list.forEach(swap);
}
function start(){
  walk(document.body);
  const ob=new MutationObserver(function(muts){
    ob.disconnect();
    try{
      muts.forEach(function(m){
        if(m.type==='characterData'){walk(m.target);}
        else{for(const nd of m.addedNodes)walk(nd);}
      });
    }finally{ob.observe(document.body,{childList:true,subtree:true,characterData:true});}
  });
  ob.observe(document.body,{childList:true,subtree:true,characterData:true});
}
window.NUM5={walk:walk};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
