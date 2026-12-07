/* transition drawings: before/after */
(function(){var st=document.createElement("style");st.textContent=`
.trnw{margin-top:16px;border-top:1px solid #e6dcc8;padding-top:12px}
.trnh{font-size:16.5px;color:#1f2328;margin:0 0 10px;font-weight:800}
.trnttl{font-weight:800;font-size:15px;color:#1f2328;padding:9px 10px 2px;text-align:center;line-height:1.45}
.trnpanels{display:flex;flex-direction:column;gap:9px;padding:6px 6px 2px}
.trnpanel{background:#fdf6e9;border:1px solid #eadfc9;border-radius:10px;padding-bottom:2px}
.trnpanel svg{display:block;width:100%;height:auto;padding-bottom:7px}
.trncap{padding:8px 10px 11px;font-size:14px;color:#3b4249;line-height:1.75;text-align:center}
.trncap b{color:#c8102e}
.trngrid{display:flex;flex-direction:column;gap:9px}
.trncard{background:#fffaf0;border:1px solid #e6dcc8;border-radius:12px;overflow:hidden}
`;document.head.appendChild(st);})();
window.TRANS={
 's3/w1': `<div class="trnpanels">
  <div class="trnpanel"><div class="trntag hchip" style="display:block;margin:7px auto 0;width:max-content;font-size:11.5px;font-weight:800;border-radius:7px;padding:1px 10px;line-height:1.8">قبل</div>
   <svg viewBox="0 0 300 250">
    <rect x="12" y="12" width="276" height="226" fill="none" stroke="#1f2328" stroke-width="1" opacity=".14"/>
    <line x1="12" y1="125" x2="288" y2="125" stroke="#1f2328" stroke-width="1" opacity=".10" stroke-dasharray="5 6"/>
    <rect x="168" y="46" width="112" height="158" rx="6" fill="#c8102e" opacity=".06"/>
    <rect x="168" y="46" width="112" height="158" rx="6" fill="none" stroke="#c8102e" stroke-width="1.5" stroke-dasharray="7 5" opacity=".5"/>
    <text x="224" y="38" text-anchor="middle" font-size="11.5" fill="#c8102e" font-family="Tahoma" font-weight="700">كتلتنا</text>
    <g fill="#1f2328" opacity=".7"><circle cx="92" cy="112" r="11"/><circle cx="140" cy="66" r="11"/><circle cx="136" cy="188" r="11"/><circle cx="56" cy="150" r="11"/></g>
    <g transform="translate(74,108)"><circle r="7" fill="#fffaf0" stroke="#1f2328" stroke-width="2"/><path d="M0 -3.4 L2.8 1 L0 3.4 L-2.8 1 Z" fill="#1f2328"/></g>
    <path d="M100 116 Q118 122 128 126" stroke="#1f2328" stroke-width="2.2" fill="none" stroke-dasharray="5 4" marker-end="url(#adw1)" opacity=".75"/>
    <g fill="#c8102e"><circle cx="196" cy="150" r="12"/><circle cx="232" cy="104" r="12"/><circle cx="230" cy="196" r="12"/><circle cx="256" cy="150" r="12"/></g>
    <g fill="#fffaf0" font-size="12.5" font-weight="700" text-anchor="middle" font-family="Tahoma"><text x="196" y="155">١</text><text x="232" y="109">٢</text><text x="230" y="201">٣</text><text x="256" y="155">٤</text></g>
    <text x="150" y="218" text-anchor="middle" font-size="12" fill="#5b636b" font-family="Tahoma"><tspan x="150" dy="0">إحنا في الكتلة والخصم</tspan><tspan x="150" dy="13">بيلعب</tspan></text>
   </svg>
  </div>
  <div class="trnpanel"><div class="trntag hchip" style="display:block;margin:7px auto 0;width:max-content;font-size:11.5px;font-weight:800;border-radius:7px;padding:1px 10px;line-height:1.8">بعد</div>
   <svg viewBox="0 0 300 250">
    <rect x="12" y="12" width="276" height="226" fill="none" stroke="#1f2328" stroke-width="1" opacity=".14"/>
    <line x1="12" y1="125" x2="288" y2="125" stroke="#1f2328" stroke-width="1" opacity=".10" stroke-dasharray="5 6"/>
    <g fill="#1f2328" opacity=".45"><circle cx="150" cy="58" r="11"/><circle cx="176" cy="196" r="11"/><circle cx="104" cy="176" r="11"/></g>
    <g fill="#c8102e"><circle cx="206" cy="150" r="12"/><circle cx="196" cy="70" r="12"/><circle cx="120" cy="206" r="12"/><circle cx="248" cy="150" r="12"/></g>
    <g fill="#fffaf0" font-size="12.5" font-weight="700" text-anchor="middle" font-family="Tahoma"><text x="206" y="155">١</text><text x="196" y="75">٢</text><text x="120" y="211">٣</text><text x="248" y="155">٤</text></g>
    <g transform="translate(222,158)"><circle r="7" fill="#fffaf0" stroke="#1f2328" stroke-width="2"/><path d="M0 -3.4 L2.8 1 L0 3.4 L-2.8 1 Z" fill="#1f2328"/></g>
    <path d="M200 148 Q178 120 164 98" stroke="#c8102e" stroke-width="3.2" fill="none" marker-end="url(#ahw1)"/>
    <text x="92" y="118" text-anchor="middle" font-size="11.5" fill="#c8102e" font-family="Tahoma" font-weight="700">أول بصّة للأمام</text>
    <path d="M196 80 Q168 74 140 82" stroke="#c8102e" stroke-width="2.4" fill="none" stroke-dasharray="6 4" marker-end="url(#ahw1)"/>
    <path d="M232 196 Q262 202 276 204" stroke="#c8102e" stroke-width="2.4" fill="none" stroke-dasharray="6 4" marker-end="url(#ahw1)"/>
    <path d="M120 200 Q96 194 78 190" stroke="#c8102e" stroke-width="2.4" fill="none" stroke-dasharray="6 4" marker-end="url(#ahw1)"/>
    <text x="150" y="218" text-anchor="middle" font-size="12" fill="#5b636b" font-family="Tahoma"><tspan x="150" dy="0">استعدنا الكرة: تمريرة أولى</tspan><tspan x="150" dy="13">للأمام وجري في ٣ مساحات</tspan></text>
   </svg>
  </div>
 </div>
 <div class="trncap"><b>قبل:</b> إحنا في الكتلة والخصم معاه الكرة. <b>بعد:</b> أول ما نستعيدها، أول بصّة للأمام وتمريرة تكسر الخط، ولاعب في العمق ولاعب في العرض ولاعب خلف الكرة — مش كله في نفس المكان.</div>
`,
 's3/w2': `<div class="trngrid">

 <div class="trncard">
  <div class="trnttl">الاستعادة الفورية</div>
  <div class="trnpanel"><div class="trntag hchip" style="display:block;margin:7px auto 0;width:max-content;font-size:11.5px;font-weight:800;border-radius:7px;padding:1px 10px;line-height:1.8">قبل</div>
   <svg viewBox="0 0 300 240">
    <rect x="12" y="12" width="276" height="216" fill="none" stroke="#1f2328" stroke-width="1" opacity=".14"/>
    <line x1="12" y1="120" x2="288" y2="120" stroke="#1f2328" stroke-width="1" opacity=".10" stroke-dasharray="5 6"/>
    <g fill="#c8102e"><circle cx="78" cy="150" r="12"/><circle cx="146" cy="118" r="12"/><circle cx="206" cy="72" r="12"/><circle cx="198" cy="166" r="12"/></g>
    <g fill="#fffaf0" font-size="12.5" font-weight="700" text-anchor="middle" font-family="Tahoma"><text x="78" y="155">١</text><text x="146" y="123">٢</text><text x="206" y="77">٣</text><text x="198" y="171">٤</text></g>
    <g fill="#1f2328" opacity=".7"><circle cx="112" cy="96" r="11"/><circle cx="168" cy="152" r="11"/><circle cx="164" cy="58" r="11"/><circle cx="238" cy="118" r="11"/></g>
    <g transform="translate(60,146)"><circle r="7" fill="#fffaf0" stroke="#1f2328" stroke-width="2"/><path d="M0 -3.4 L2.8 1 L0 3.4 L-2.8 1 Z" fill="#1f2328"/></g>
    <text x="150" y="222" text-anchor="middle" font-size="12" fill="#5b636b" font-family="Tahoma">الكرة معنا وثلاثة لاعبين قدّامها</text>
   </svg>
  </div>
  <div class="trnpanel"><div class="trntag hchip" style="display:block;margin:7px auto 0;width:max-content;font-size:11.5px;font-weight:800;border-radius:7px;padding:1px 10px;line-height:1.8">بعد</div>
   <svg viewBox="0 0 300 240">
    <rect x="12" y="12" width="276" height="216" fill="none" stroke="#1f2328" stroke-width="1" opacity=".14"/>
    <line x1="12" y1="120" x2="288" y2="120" stroke="#1f2328" stroke-width="1" opacity=".10" stroke-dasharray="5 6"/>
    <rect x="176" y="48" width="104" height="140" rx="6" fill="#c8102e" opacity=".06"/>
    <rect x="176" y="48" width="104" height="140" rx="6" fill="none" stroke="#c8102e" stroke-width="1.5" stroke-dasharray="7 5" opacity=".5"/>
    <text x="228" y="40" text-anchor="middle" font-size="11.5" fill="#c8102e" font-family="Tahoma" font-weight="700">الكتلة</text>
    <circle cx="92" cy="142" r="11" fill="#1f2328" opacity=".7"/>
    <g transform="translate(73,138)"><circle r="7" fill="#fffaf0" stroke="#1f2328" stroke-width="2"/><path d="M0 -3.4 L2.8 1 L0 3.4 L-2.8 1 Z" fill="#1f2328"/></g>
    <g fill="#1f2328" opacity=".7"><circle cx="148" cy="84" r="11"/><circle cx="52" cy="196" r="11"/><circle cx="150" cy="200" r="11"/></g>
    <g fill="#c8102e"><circle cx="140" cy="172" r="12"/><circle cx="208" cy="112" r="12"/><circle cx="232" cy="72" r="12"/><circle cx="228" cy="160" r="12"/></g>
    <g fill="#fffaf0" font-size="12.5" font-weight="700" text-anchor="middle" font-family="Tahoma"><text x="140" y="177">١</text><text x="208" y="117">٢</text><text x="232" y="77">٣</text><text x="228" y="165">٤</text></g>
    <path d="M130 166 L108 152" stroke="#c8102e" stroke-width="3.2" fill="none" marker-end="url(#ah2w2)"/>
    <text x="96" y="184" text-anchor="middle" font-size="11" fill="#c8102e" font-family="Tahoma" font-weight="700">ضغط فوري</text>
    <path d="M218 112 Q244 114 252 112" stroke="#c8102e" stroke-width="2.4" fill="none" stroke-dasharray="6 4" marker-end="url(#ah2w2)"/>
    <path d="M238 162 Q256 162 264 160" stroke="#c8102e" stroke-width="2.4" fill="none" stroke-dasharray="6 4" marker-end="url(#ah2w2)"/>
    <path d="M242 72 Q262 74 270 76" stroke="#c8102e" stroke-width="2.4" fill="none" stroke-dasharray="6 4" marker-end="url(#ah2w2)"/>
    <text x="150" y="222" text-anchor="middle" font-size="12" fill="#5b636b" font-family="Tahoma">أقرب لاعب يضغط، والباقي يرجع</text>
   </svg>
  </div>
  <div class="trncap"><b>قبل:</b> الكرة معنا. <b>بعد:</b> الكرة قريبة وفيه دعم، فأقرب لاعب يضغط مكان الفقدان والباقي يرجع يشكّل الكتلة.</div>
 </div>

 <div class="trncard">
  <div class="trnttl">التراجع</div>
  <div class="trnpanel"><div class="trntag hchip" style="display:block;margin:7px auto 0;width:max-content;font-size:11.5px;font-weight:800;border-radius:7px;padding:1px 10px;line-height:1.8">قبل</div>
   <svg viewBox="0 0 300 240">
    <rect x="12" y="12" width="276" height="216" fill="none" stroke="#1f2328" stroke-width="1" opacity=".14"/>
    <line x1="12" y1="120" x2="288" y2="120" stroke="#1f2328" stroke-width="1" opacity=".10" stroke-dasharray="5 6"/>
    <g fill="#c8102e"><circle cx="78" cy="150" r="12"/><circle cx="146" cy="118" r="12"/><circle cx="206" cy="72" r="12"/><circle cx="198" cy="166" r="12"/></g>
    <g fill="#fffaf0" font-size="12.5" font-weight="700" text-anchor="middle" font-family="Tahoma"><text x="78" y="155">١</text><text x="146" y="123">٢</text><text x="206" y="77">٣</text><text x="198" y="171">٤</text></g>
    <g fill="#1f2328" opacity=".7"><circle cx="112" cy="96" r="11"/><circle cx="168" cy="152" r="11"/><circle cx="164" cy="58" r="11"/><circle cx="238" cy="118" r="11"/></g>
    <g transform="translate(60,146)"><circle r="7" fill="#fffaf0" stroke="#1f2328" stroke-width="2"/><path d="M0 -3.4 L2.8 1 L0 3.4 L-2.8 1 Z" fill="#1f2328"/></g>
    <text x="150" y="222" text-anchor="middle" font-size="12" fill="#5b636b" font-family="Tahoma">الكرة معنا وثلاثة لاعبين قدّامها</text>
   </svg>
  </div>
  <div class="trnpanel"><div class="trntag hchip" style="display:block;margin:7px auto 0;width:max-content;font-size:11.5px;font-weight:800;border-radius:7px;padding:1px 10px;line-height:1.8">بعد</div>
   <svg viewBox="0 0 300 240">
    <rect x="12" y="12" width="276" height="216" fill="none" stroke="#1f2328" stroke-width="1" opacity=".14"/>
    <line x1="12" y1="120" x2="288" y2="120" stroke="#1f2328" stroke-width="1" opacity=".10" stroke-dasharray="5 6"/>
    <rect x="176" y="48" width="104" height="140" rx="6" fill="#c8102e" opacity=".06"/>
    <rect x="176" y="48" width="104" height="140" rx="6" fill="none" stroke="#c8102e" stroke-width="1.5" stroke-dasharray="7 5" opacity=".5"/>
    <text x="228" y="40" text-anchor="middle" font-size="11.5" fill="#c8102e" font-family="Tahoma" font-weight="700">الكتلة</text>
    <circle cx="92" cy="142" r="11" fill="#1f2328" opacity=".7"/>
    <g transform="translate(73,138)"><circle r="7" fill="#fffaf0" stroke="#1f2328" stroke-width="2"/><path d="M0 -3.4 L2.8 1 L0 3.4 L-2.8 1 Z" fill="#1f2328"/></g>
    <g fill="#1f2328" opacity=".7"><circle cx="140" cy="80" r="11"/><circle cx="60" cy="196" r="11"/><circle cx="140" cy="206" r="11"/></g>
    <g fill="#c8102e"><circle cx="150" cy="176" r="12"/><circle cx="208" cy="112" r="12"/><circle cx="232" cy="72" r="12"/><circle cx="228" cy="160" r="12"/></g>
    <g fill="#fffaf0" font-size="12.5" font-weight="700" text-anchor="middle" font-family="Tahoma"><text x="150" y="181">١</text><text x="208" y="117">٢</text><text x="232" y="77">٣</text><text x="228" y="165">٤</text></g>
    
    <path d="M166 186 L204 186" stroke="#c8102e" stroke-width="3.2" fill="none" marker-end="url(#ah2w2)"/>
    <text x="190" y="208" text-anchor="middle" font-size="11" fill="#c8102e" font-family="Tahoma" font-weight="700">رجوع كله</text>
    <path d="M218 112 Q244 114 252 112" stroke="#c8102e" stroke-width="2.4" fill="none" stroke-dasharray="6 4" marker-end="url(#ah2w2)"/>
    <path d="M238 162 Q256 162 264 160" stroke="#c8102e" stroke-width="2.4" fill="none" stroke-dasharray="6 4" marker-end="url(#ah2w2)"/>
    <path d="M242 72 Q262 74 270 76" stroke="#c8102e" stroke-width="2.4" fill="none" stroke-dasharray="6 4" marker-end="url(#ah2w2)"/>
    <path d="M104 142 Q118 142 124 142" stroke="#1f2328" stroke-width="2.2" fill="none" stroke-dasharray="5 4" marker-end="url(#adw2)" opacity=".7"/>
    <text x="150" y="30" text-anchor="middle" font-size="11.5" fill="#5b636b" font-family="Tahoma">مفيش دعم قريب</text>
   </svg>
  </div>
  <div class="trncap"><b>قبل:</b> الكرة معنا. <b>بعد:</b> الكرة عدّت الخط ومفيش دعم قريب، فالفريق كله يرجع بدل ما يضغط، والخصم هو اللي بيطلع بالكرة.</div>
 </div>

`,
 's3/v5': `<div class="trnpanels">
  <div class="trnpanel"><div class="trntag hchip" style="display:block;margin:7px auto 0;width:max-content;font-size:11.5px;font-weight:800;border-radius:7px;padding:1px 10px;line-height:1.8">قبل</div>
   <svg viewBox="0 0 300 250">
    <rect x="12" y="12" width="276" height="226" fill="none" stroke="#1f2328" stroke-width="1" opacity=".14"/>
    <line x1="12" y1="125" x2="288" y2="125" stroke="#1f2328" stroke-width="1" opacity=".10" stroke-dasharray="5 6"/>
    <line x1="196" y1="12" x2="196" y2="204" stroke="#c8102e" stroke-width="1.4" stroke-dasharray="7 6" opacity=".5"/>
    <text x="196" y="30" text-anchor="middle" font-size="10.5" fill="#c8102e" font-family="Tahoma" font-weight="700">خلف الكرة</text>
    <g fill="#c8102e"><circle cx="74" cy="120" r="12"/><circle cx="118" cy="82" r="12"/><circle cx="118" cy="172" r="12"/><circle cx="228" cy="92" r="12"/><circle cx="232" cy="176" r="12"/></g>
    <g fill="#fffaf0" font-size="12.5" font-weight="700" text-anchor="middle" font-family="Tahoma"><text x="74" y="125">١</text><text x="118" y="87">٢</text><text x="118" y="177">٣</text><text x="228" y="97">٤</text><text x="232" y="181">٦</text></g>
    <g transform="translate(56,116)"><circle r="7" fill="#fffaf0" stroke="#1f2328" stroke-width="2"/><path d="M0 -3.4 L2.8 1 L0 3.4 L-2.8 1 Z" fill="#1f2328"/></g>
    <g fill="#1f2328" opacity=".7"><circle cx="96" cy="52" r="11"/><circle cx="150" cy="150" r="11"/><circle cx="172" cy="66" r="11"/></g>
    <text x="150" y="216" text-anchor="middle" font-size="12" fill="#5b636b" font-family="Tahoma"><tspan x="150" dy="0">إحنا بنهاجم واتنين ورا</tspan><tspan x="150" dy="13">الكرة</tspan></text>
   </svg>
  </div>
  <div class="trnpanel"><div class="trntag hchip" style="display:block;margin:7px auto 0;width:max-content;font-size:11.5px;font-weight:800;border-radius:7px;padding:1px 10px;line-height:1.8">بعد</div>
   <svg viewBox="0 0 300 250">
    <rect x="12" y="12" width="276" height="226" fill="none" stroke="#1f2328" stroke-width="1" opacity=".14"/>
    <line x1="12" y1="125" x2="288" y2="125" stroke="#1f2328" stroke-width="1" opacity=".10" stroke-dasharray="5 6"/>
    <line x1="196" y1="12" x2="196" y2="204" stroke="#c8102e" stroke-width="1.4" stroke-dasharray="7 6" opacity=".5"/>
    <text x="196" y="30" text-anchor="middle" font-size="10.5" fill="#c8102e" font-family="Tahoma" font-weight="700">خلف الكرة</text>
    <g fill="#1f2328" opacity=".7"><circle cx="112" cy="128" r="11"/><circle cx="164" cy="70" r="11"/><circle cx="150" cy="196" r="11"/></g>
    <g transform="translate(94,124)"><circle r="7" fill="#fffaf0" stroke="#1f2328" stroke-width="2"/><path d="M0 -3.4 L2.8 1 L0 3.4 L-2.8 1 Z" fill="#1f2328"/></g>
    <g fill="#c8102e"><circle cx="164" cy="132" r="12"/><circle cx="132" cy="82" r="12"/><circle cx="228" cy="96" r="12"/><circle cx="232" cy="180" r="12"/><circle cx="90" cy="188" r="12"/></g>
    <g fill="#fffaf0" font-size="12.5" font-weight="700" text-anchor="middle" font-family="Tahoma"><text x="164" y="137">١</text><text x="132" y="87">٢</text><text x="228" y="101">٤</text><text x="232" y="185">٦</text><text x="90" y="193">٣</text></g>
    <path d="M152 130 L128 126" stroke="#c8102e" stroke-width="3.2" fill="none" marker-end="url(#ahv5)"/>
    <text x="150" y="160" text-anchor="middle" font-size="10.5" fill="#c8102e" font-family="Tahoma" font-weight="700">ضغط فوري</text>
    <path d="M132 88 Q160 96 190 110" stroke="#c8102e" stroke-width="2.4" fill="none" stroke-dasharray="6 4" marker-end="url(#ahv5)"/>
    <path d="M90 188 Q124 178 160 166" stroke="#c8102e" stroke-width="2.4" fill="none" stroke-dasharray="6 4" marker-end="url(#ahv5)"/>
    <path d="M228 96 Q214 100 204 106" stroke="#c8102e" stroke-width="2.4" fill="none" stroke-dasharray="6 4" marker-end="url(#ahv5)"/>
    <text x="150" y="216" text-anchor="middle" font-size="12" fill="#5b636b" font-family="Tahoma"><tspan x="150" dy="0">أقرب لاعب يضغط والباقي</tspan><tspan x="150" dy="13">يرجع ورا الكرة</tspan></text>
   </svg>
  </div>
 </div>
 <div class="trncap"><b>قبل:</b> إحنا بنهاجم واتنين على الأقل ورا الكرة. <b>بعد:</b> الكرة اتخسرت: أقرب لاعب يضغط فورًا لتأخير الهجمة، والباقي يرجع بسرعة يقفل العمق، والاتنين اللي ورا الكرة يفضلوا مكانهم.</div>
`,
 's3/u5': `<div class="trnpanels">
  <div class="trnpanel"><div class="trntag hchip" style="display:block;margin:7px auto 0;width:max-content;font-size:11.5px;font-weight:800;border-radius:7px;padding:1px 10px;line-height:1.8">قبل</div>
   <svg viewBox="0 0 300 250">
    <rect x="12" y="12" width="276" height="226" fill="none" stroke="#1f2328" stroke-width="1" opacity=".14"/>
    <line x1="12" y1="125" x2="288" y2="125" stroke="#1f2328" stroke-width="1" opacity=".10" stroke-dasharray="5 6"/>
    <g fill="#1f2328" opacity=".7"><circle cx="150" cy="96" r="11"/><circle cx="92" cy="70" r="11"/><circle cx="98" cy="150" r="11"/><circle cx="206" cy="62" r="11"/><circle cx="214" cy="140" r="11"/></g>
    <g transform="translate(168,92)"><circle r="7" fill="#fffaf0" stroke="#1f2328" stroke-width="2"/><path d="M0 -3.4 L2.8 1 L0 3.4 L-2.8 1 Z" fill="#1f2328"/></g>
    <path d="M196 106 Q176 100 162 96" stroke="#1f2328" stroke-width="2.2" fill="none" stroke-dasharray="5 4" marker-end="url(#adu5)" opacity=".7"/>
    <g fill="#c8102e"><circle cx="206" cy="112" r="12"/><circle cx="240" cy="70" r="12"/><circle cx="246" cy="160" r="12"/><circle cx="232" cy="206" r="12"/></g>
    <g fill="#fffaf0" font-size="12.5" font-weight="700" text-anchor="middle" font-family="Tahoma"><text x="206" y="117">١</text><text x="240" y="75">٢</text><text x="246" y="165">٣</text><text x="232" y="211">٤</text></g>
    <text x="150" y="218" text-anchor="middle" font-size="12" fill="#5b636b" font-family="Tahoma"><tspan x="150" dy="0">الخصم طالع بكل لاعبيه</tspan><tspan x="150" dy="13">والكرة قدامهم</tspan></text>
   </svg>
  </div>
  <div class="trnpanel"><div class="trntag hchip" style="display:block;margin:7px auto 0;width:max-content;font-size:11.5px;font-weight:800;border-radius:7px;padding:1px 10px;line-height:1.8">بعد</div>
   <svg viewBox="0 0 300 250">
    <rect x="12" y="12" width="276" height="226" fill="none" stroke="#1f2328" stroke-width="1" opacity=".14"/>
    <line x1="12" y1="125" x2="288" y2="125" stroke="#1f2328" stroke-width="1" opacity=".10" stroke-dasharray="5 6"/>
    <g fill="#1f2328" opacity=".45"><circle cx="236" cy="60" r="11"/><circle cx="252" cy="150" r="11"/><circle cx="226" cy="200" r="11"/></g>
    <g fill="#c8102e"><circle cx="206" cy="120" r="12"/><circle cx="120" cy="58" r="12"/><circle cx="96" cy="196" r="12"/><circle cx="232" cy="120" r="12"/></g>
    <g fill="#fffaf0" font-size="12.5" font-weight="700" text-anchor="middle" font-family="Tahoma"><text x="206" y="125">١</text><text x="120" y="63">٢</text><text x="96" y="201">٣</text><text x="232" y="125">٤</text></g>
    <g transform="translate(186,124)"><circle r="7" fill="#fffaf0" stroke="#1f2328" stroke-width="2"/><path d="M0 -3.4 L2.8 1 L0 3.4 L-2.8 1 Z" fill="#1f2328"/></g>
    <path d="M198 112 Q170 88 140 70" stroke="#c8102e" stroke-width="3.2" fill="none" marker-end="url(#ahu5)"/>
    <text text-anchor="middle" x="150" y="150" font-size="11" fill="#c8102e" font-family="Tahoma" font-weight="700">التمريرة الأولى للأمام</text>
    <path d="M206 134 Q170 160 126 184" stroke="#c8102e" stroke-width="2.4" fill="none" stroke-dasharray="6 4" marker-end="url(#ahu5)"/>
    <path d="M118 62 Q92 66 74 78" stroke="#c8102e" stroke-width="2.4" fill="none" stroke-dasharray="6 4" marker-end="url(#ahu5)"/>
    <text text-anchor="middle" x="78" y="40" font-size="11" fill="#c8102e" font-family="Tahoma" font-weight="700">عمق</text>
    <text text-anchor="middle" x="146" y="206" font-size="11" fill="#c8102e" font-family="Tahoma" font-weight="700">عرض</text>
    <text text-anchor="middle" x="222" y="184" font-size="11" fill="#5b636b" font-family="Tahoma">خلف الكرة</text>
    <text x="150" y="218" text-anchor="middle" font-size="12" fill="#5b636b" font-family="Tahoma"><tspan x="150" dy="0">استعدنا: بصّة أمام، و٣</tspan><tspan x="150" dy="13">لاعبين في ٣ مساحات</tspan></text>
   </svg>
  </div>
 </div>
 <div class="trncap"><b>قبل:</b> الخصم طالع بكل لاعبيه والكرة قدامهم. <b>بعد:</b> أول ما نستعيدها، البصّة الأولى للأمام وتمريرة تكسر الخط، ولاعب في العمق ولاعب في العرض وواحد خلف الكرة — القرار في ٣ ثواني قبل ما الخصم ينظم.</div>
`,
 's3/t6': `<div class="trnpanels">
  <div class="trnpanel"><div class="trntag hchip" style="display:block;margin:7px auto 0;width:max-content;font-size:11.5px;font-weight:800;border-radius:7px;padding:1px 10px;line-height:1.8">قبل</div>
   <svg viewBox="0 0 300 250">
<rect x="12" y="12" width="276" height="226" fill="none" stroke="#1f2328" stroke-width="1" opacity=".14"/>
<line x1="12" y1="125" x2="288" y2="125" stroke="#1f2328" stroke-width="1" opacity=".10" stroke-dasharray="5 6"/>
<g fill="#1f2328" opacity=".7"><circle cx="120" cy="70" r="11"/><circle cx="176" cy="176" r="11"/><circle cx="86" cy="168" r="11"/></g>
<g fill="#c8102e"><circle cx="196" cy="140" r="12"/><circle cx="150" cy="66" r="12"/><circle cx="160" cy="200" r="12"/></g>
<g fill="#fffaf0" font-size="12.5" font-weight="700" text-anchor="middle" font-family="Tahoma"><text x="196" y="145">١</text><text x="150" y="71">٢</text><text x="160" y="205">٣</text></g>
<g transform="translate(216,146)"><circle r="7" fill="#fffaf0" stroke="#1f2328" stroke-width="2"/><path d="M0 -3.4 L2.8 1 L0 3.4 L-2.8 1 Z" fill="#1f2328"/></g>
<path d="M184 128 Q158 148 136 162" stroke="#c8102e" stroke-width="3.2" fill="none" marker-end="url(#aht6)"/>
<text x="88" y="150" text-anchor="middle" font-size="11" fill="#c8102e" font-family="Tahoma" font-weight="700">مساحة مفتوحة</text>
<text x="150" y="218" text-anchor="middle" font-size="12" fill="#5b636b" font-family="Tahoma"><tspan x="150" dy="0">استعدنا الكرة والخصم مش</tspan><tspan x="150" dy="13">منظم</tspan></text></svg>
  </div>
  <div class="trnpanel"><div class="trntag hchip" style="display:block;margin:7px auto 0;width:max-content;font-size:11.5px;font-weight:800;border-radius:7px;padding:1px 10px;line-height:1.8">بعد</div>
   <svg viewBox="0 0 300 250">
<rect x="12" y="12" width="276" height="226" fill="none" stroke="#1f2328" stroke-width="1" opacity=".14"/>
<line x1="12" y1="125" x2="288" y2="125" stroke="#1f2328" stroke-width="1" opacity=".10" stroke-dasharray="5 6"/>
<g fill="#1f2328" opacity=".7"><circle cx="128" cy="96" r="11"/><circle cx="128" cy="152" r="11"/><circle cx="172" cy="124" r="11"/><circle cx="212" cy="86" r="11"/><circle cx="212" cy="166" r="11"/></g>
<g fill="#c8102e"><circle cx="252" cy="130" r="12"/><circle cx="236" cy="72" r="12"/><circle cx="238" cy="196" r="12"/></g>
<g fill="#fffaf0" font-size="12.5" font-weight="700" text-anchor="middle" font-family="Tahoma"><text x="252" y="135">١</text><text x="236" y="77">٢</text><text x="238" y="201">٣</text></g>
<g transform="translate(270,124)"><circle r="7" fill="#fffaf0" stroke="#1f2328" stroke-width="2"/><path d="M0 -3.4 L2.8 1 L0 3.4 L-2.8 1 Z" fill="#1f2328"/></g>
<path d="M244 140 Q262 148 274 152" stroke="#c8102e" stroke-width="3.2" fill="none" stroke-dasharray="6 4" marker-end="url(#aht6)"/>
<text text-anchor="middle" x="150" y="196" font-size="11" fill="#c8102e" font-family="Tahoma" font-weight="700">الخصم اتظمّم</text>
<text x="150" y="234" text-anchor="middle" font-size="12" fill="#5b636b" font-family="Tahoma">بعد ٣ ثواني المساحة قفلت</text></svg>
  </div>
 </div>
 <div class="trncap"><b>قبل:</b> أول ٣ ثواني بعد استعادة الكرة الخصم لسه مش منظم، والمساحة مفتوحة قدامنا. <b>بعد:</b> بعد ٣ ثواني بيكون رجع واتظمّم، والمساحة بتقفل — فالفرصة في النافذة دي مش بعدها.</div>
`,
 's3/v4': `<div class="trnpanels">
  <div class="trnpanel"><div class="trntag hchip" style="display:block;margin:7px auto 0;width:max-content;font-size:11.5px;font-weight:800;border-radius:7px;padding:1px 10px;line-height:1.8">قبل</div>
   <svg viewBox="0 0 300 250">
<rect x="12" y="12" width="276" height="226" fill="none" stroke="#1f2328" stroke-width="1" opacity=".14"/>
<line x1="12" y1="125" x2="288" y2="125" stroke="#1f2328" stroke-width="1" opacity=".10" stroke-dasharray="5 6"/>
<rect x="18" y="40" width="112" height="160" rx="6" fill="#c8102e" opacity=".06"/>
<rect x="18" y="40" width="112" height="160" rx="6" fill="none" stroke="#c8102e" stroke-width="1.5" stroke-dasharray="7 5" opacity=".5"/>
<text x="74" y="32" text-anchor="middle" font-size="11" fill="#c8102e" font-family="Tahoma" font-weight="700">ضغط عالي</text>
<g fill="#c8102e"><circle cx="42" cy="80" r="12"/><circle cx="46" cy="170" r="12"/><circle cx="98" cy="120" r="12"/><circle cx="160" cy="70" r="12"/></g>
<g fill="#fffaf0" font-size="12.5" font-weight="700" text-anchor="middle" font-family="Tahoma"><text x="42" y="85">١</text><text x="46" y="175">٢</text><text x="98" y="125">٣</text><text x="160" y="75">٤</text></g>
<g fill="#1f2328" opacity=".7"><circle cx="60" cy="60" r="11"/><circle cx="80" cy="196" r="11"/><circle cx="110" cy="70" r="11"/></g>
<g transform="translate(78,56)"><circle r="7" fill="#fffaf0" stroke="#1f2328" stroke-width="2"/><path d="M0 -3.4 L2.8 1 L0 3.4 L-2.8 1 Z" fill="#1f2328"/></g>
<path d="M196 120 L264 120" stroke="#1f2328" stroke-width="2" stroke-dasharray="4 5" opacity=".45"/>
<text x="230" y="110" text-anchor="middle" font-size="11" fill="#5b636b" font-family="Tahoma">مساحة كبيرة ورانا</text>
<text x="150" y="234" text-anchor="middle" font-size="12" fill="#5b636b" font-family="Tahoma">بنضغط عند دفاعهم</text></svg>
  </div>
  <div class="trnpanel"><div class="trntag hchip" style="display:block;margin:7px auto 0;width:max-content;font-size:11.5px;font-weight:800;border-radius:7px;padding:1px 10px;line-height:1.8">بعد</div>
   <svg viewBox="0 0 300 250">
<rect x="12" y="12" width="276" height="226" fill="none" stroke="#1f2328" stroke-width="1" opacity=".14"/>
<line x1="12" y1="125" x2="288" y2="125" stroke="#1f2328" stroke-width="1" opacity=".10" stroke-dasharray="5 6"/>
<rect x="168" y="40" width="112" height="160" rx="6" fill="#c8102e" opacity=".06"/>
<rect x="168" y="40" width="112" height="160" rx="6" fill="none" stroke="#c8102e" stroke-width="1.5" stroke-dasharray="7 5" opacity=".5"/>
<text x="224" y="32" text-anchor="middle" font-size="11" fill="#c8102e" font-family="Tahoma" font-weight="700">كتلة متوسطة</text>
<g fill="#c8102e"><circle cx="196" cy="80" r="12"/><circle cx="200" cy="170" r="12"/><circle cx="240" cy="124" r="12"/><circle cx="252" cy="70" r="12"/></g>
<g fill="#fffaf0" font-size="12.5" font-weight="700" text-anchor="middle" font-family="Tahoma"><text x="196" y="85">١</text><text x="200" y="175">٢</text><text x="240" y="129">٣</text><text x="252" y="75">٤</text></g>
<g fill="#1f2328" opacity=".7"><circle cx="120" cy="90" r="11"/><circle cx="120" cy="160" r="11"/><circle cx="70" cy="124" r="11"/></g>
<g transform="translate(102,86)"><circle r="7" fill="#fffaf0" stroke="#1f2328" stroke-width="2"/><path d="M0 -3.4 L2.8 1 L0 3.4 L-2.8 1 Z" fill="#1f2328"/></g>
<path d="M150 210 Q170 200 190 190" stroke="#c8102e" stroke-width="2.4" fill="none" stroke-dasharray="6 4" marker-end="url(#ahv4)"/>
<text x="120" y="48" text-anchor="middle" font-size="11" fill="#5b636b" font-family="Tahoma">الخصم بيطلع</text>
<text x="150" y="234" text-anchor="middle" font-size="12" fill="#5b636b" font-family="Tahoma">بنستنى ونحمي العمق</text></svg>
  </div>
 </div>
 <div class="trncap"><b>قبل:</b> ضغط عالي عند دفاعهم: أقرب فرصة للتسجيل، لكن مساحة كبيرة ورا خطنا لو اتكسر. <b>بعد:</b> تراجع لكتلة متوسطة: العمق محمي والخصم هو اللي بيطلع، والمرتدة بتبقى متاحة.</div>
`,
 's3/w3': `<div class="trnpanels">
  <div class="trnpanel"><div class="trntag hchip" style="display:block;margin:7px auto 0;width:max-content;font-size:11.5px;font-weight:800;border-radius:7px;padding:1px 10px;line-height:1.8">قبل</div>
   <svg viewBox="0 0 300 250">
<rect x="12" y="12" width="276" height="226" fill="none" stroke="#1f2328" stroke-width="1" opacity=".14"/>
<line x1="12" y1="125" x2="288" y2="125" stroke="#1f2328" stroke-width="1" opacity=".10" stroke-dasharray="5 6"/>
<g fill="#1f2328" opacity=".7"><circle cx="120" cy="66" r="11"/><circle cx="150" cy="186" r="11"/></g>
<g fill="#c8102e"><circle cx="212" cy="130" r="12"/><circle cx="152" cy="72" r="12"/><circle cx="176" cy="200" r="12"/></g>
<g fill="#fffaf0" font-size="12.5" font-weight="700" text-anchor="middle" font-family="Tahoma"><text x="212" y="135">١</text><text x="152" y="77">٢</text><text x="176" y="205">٣</text></g>
<g transform="translate(232,124)"><circle r="7" fill="#fffaf0" stroke="#1f2328" stroke-width="2"/><path d="M0 -3.4 L2.8 1 L0 3.4 L-2.8 1 Z" fill="#1f2328"/></g>
<path d="M200 124 Q168 108 140 98" stroke="#c8102e" stroke-width="3.2" fill="none" marker-end="url(#ahw3)"/>
<text text-anchor="middle" x="86" y="120" font-size="11" fill="#c8102e" font-family="Tahoma" font-weight="700">مساحة؟ أعداد؟ مسافة؟</text>
<text x="150" y="234" text-anchor="middle" font-size="12" fill="#5b636b" font-family="Tahoma">التلاتة في صالحنا</text></svg>
  </div>
  <div class="trnpanel"><div class="trntag hchip" style="display:block;margin:7px auto 0;width:max-content;font-size:11.5px;font-weight:800;border-radius:7px;padding:1px 10px;line-height:1.8">بعد</div>
   <svg viewBox="0 0 300 250">
<rect x="12" y="12" width="276" height="226" fill="none" stroke="#1f2328" stroke-width="1" opacity=".14"/>
<line x1="12" y1="125" x2="288" y2="125" stroke="#1f2328" stroke-width="1" opacity=".10" stroke-dasharray="5 6"/>
<g fill="#1f2328" opacity=".7"><circle cx="150" cy="72" r="11"/><circle cx="150" cy="130" r="11"/><circle cx="150" cy="188" r="11"/><circle cx="196" cy="104" r="11"/></g>
<g fill="#c8102e"><circle cx="238" cy="146" r="12"/><circle cx="252" cy="84" r="12"/><circle cx="248" cy="206" r="12"/></g>
<g fill="#fffaf0" font-size="12.5" font-weight="700" text-anchor="middle" font-family="Tahoma"><text x="238" y="151">١</text><text x="252" y="89">٢</text><text x="248" y="211">٣</text></g>
<g transform="translate(220,140)"><circle r="7" fill="#fffaf0" stroke="#1f2328" stroke-width="2"/><path d="M0 -3.4 L2.8 1 L0 3.4 L-2.8 1 Z" fill="#1f2328"/></g>
<path d="M248 152 Q264 158 272 164" stroke="#c8102e" stroke-width="3.2" fill="none" stroke-dasharray="6 4" marker-end="url(#ahw3)"/>
<text text-anchor="middle" x="120" y="120" font-size="11" fill="#c8102e" font-family="Tahoma" font-weight="700">مفيش مساحة والخصم أكتر</text>
<text x="150" y="234" text-anchor="middle" font-size="12" fill="#5b636b" font-family="Tahoma">نحتفظ بالكرة</text></svg>
  </div>
 </div>
 <div class="trncap"><b>قبل:</b> أول سؤال: فيه مساحة؟ وبعده: أنا كام ضد كام؟ وقد إيه قريب من مرماهم؟ لو التلاتة في صالحنا، الكرة بتروح للأمام. <b>بعد:</b> لو أول سؤال جوابه لأ، مفيش داعي تقرا الباقي — القرار الاحتفاظ بالكرة.</div>
`,
 's3/x4': `<div class="trnpanels">
  <div class="trnpanel"><div class="trntag hchip" style="display:block;margin:7px auto 0;width:max-content;font-size:11.5px;font-weight:800;border-radius:7px;padding:1px 10px;line-height:1.8">قبل</div>
   <svg viewBox="0 0 300 250">
<rect x="12" y="12" width="276" height="226" fill="none" stroke="#1f2328" stroke-width="1" opacity=".14"/>
<line x1="12" y1="125" x2="288" y2="125" stroke="#1f2328" stroke-width="1" opacity=".10" stroke-dasharray="5 6"/>
<line x1="24" y1="60" x2="276" y2="60" stroke="#c8102e" stroke-width="1.4" stroke-dasharray="7 6" opacity=".45"/>
<line x1="24" y1="196" x2="276" y2="196" stroke="#c8102e" stroke-width="1.4" stroke-dasharray="7 6" opacity=".45"/>
<g fill="#c8102e"><circle cx="196" cy="126" r="12"/><circle cx="120" cy="60" r="12"/><circle cx="120" cy="196" r="12"/><circle cx="76" cy="126" r="12"/></g>
<g fill="#fffaf0" font-size="12.5" font-weight="700" text-anchor="middle" font-family="Tahoma"><text x="196" y="131">١</text><text x="120" y="65">٢</text><text x="120" y="201">٣</text><text x="76" y="131">٤</text></g>
<g transform="translate(216,120)"><circle r="7" fill="#fffaf0" stroke="#1f2328" stroke-width="2"/><path d="M0 -3.4 L2.8 1 L0 3.4 L-2.8 1 Z" fill="#1f2328"/></g>
<g fill="#1f2328" opacity=".7"><circle cx="160" cy="80" r="11"/><circle cx="160" cy="172" r="11"/><circle cx="44" cy="86" r="11"/><circle cx="44" cy="166" r="11"/></g>
<text text-anchor="middle" x="78" y="46" font-size="11" fill="#5b636b" font-family="Tahoma">جناحين على الجناب</text>
<text x="150" y="234" text-anchor="middle" font-size="12" fill="#5b636b" font-family="Tahoma">سبعة ضد سبعة: عرض بلاعبين</text></svg>
  </div>
  <div class="trnpanel"><div class="trntag hchip" style="display:block;margin:7px auto 0;width:max-content;font-size:11.5px;font-weight:800;border-radius:7px;padding:1px 10px;line-height:1.8">بعد</div>
   <svg viewBox="0 0 300 250">
<rect x="12" y="12" width="276" height="226" fill="none" stroke="#1f2328" stroke-width="1" opacity=".14"/>
<line x1="12" y1="125" x2="288" y2="125" stroke="#1f2328" stroke-width="1" opacity=".10" stroke-dasharray="5 6"/>
<line x1="24" y1="60" x2="276" y2="60" stroke="#c8102e" stroke-width="1.4" stroke-dasharray="7 6" opacity=".45"/>
<line x1="24" y1="196" x2="276" y2="196" stroke="#c8102e" stroke-width="1.4" stroke-dasharray="7 6" opacity=".45"/>
<g fill="#c8102e"><circle cx="196" cy="126" r="12"/><circle cx="120" cy="60" r="12"/><circle cx="76" cy="126" r="12"/><circle cx="140" cy="196" r="12"/></g>
<g fill="#fffaf0" font-size="12.5" font-weight="700" text-anchor="middle" font-family="Tahoma"><text x="196" y="131">١</text><text x="120" y="65">٢</text><text x="76" y="131">٤</text><text x="140" y="201">٣</text></g>
<g transform="translate(216,120)"><circle r="7" fill="#fffaf0" stroke="#1f2328" stroke-width="2"/><path d="M0 -3.4 L2.8 1 L0 3.4 L-2.8 1 Z" fill="#1f2328"/></g>
<g fill="#1f2328" opacity=".7"><circle cx="160" cy="84" r="11"/><circle cx="164" cy="168" r="11"/></g>
<path d="M186 116 Q150 96 128 74" stroke="#c8102e" stroke-width="3.2" fill="none" marker-end="url(#ahx4)"/>
<text text-anchor="middle" x="78" y="46" font-size="11" fill="#5b636b" font-family="Tahoma">جناح واحد كل جنب</text>
<text x="150" y="234" text-anchor="middle" font-size="12" fill="#5b636b" font-family="Tahoma">خمسة ضد خمسة: مسافات أقصر</text></svg>
  </div>
 </div>
 <div class="trncap"><b>قبل:</b> سبعة ضد سبعة: عرض بلاعبين على الجناب وعمق برأس حربة، والتحول في ٣ ثواني. <b>بعد:</b> خمسة ضد خمسة: نفس المبادئ بمساحة أقل — لاعب واحد على كل جنب، مسافات أقصر، والتحول أسرع لأن المرمى أقرب.</div>
`,
 's3/w4': `<div class="trnpanels">
  <div class="trnpanel"><div class="trntag hchip" style="display:block;margin:7px auto 0;width:max-content;font-size:11.5px;font-weight:800;border-radius:7px;padding:1px 10px;line-height:1.8">قبل</div>
   <svg viewBox="0 0 300 250"><rect x="12" y="12" width="276" height="226" fill="none" stroke="#1f2328" stroke-width="1" opacity=".14"/><rect x="276" y="96" width="9" height="58" fill="none" stroke="#1f2328" stroke-width="2" opacity=".45"/><rect x="15" y="96" width="9" height="58" fill="none" stroke="#1f2328" stroke-width="2" opacity=".45"/><g fill="#1f2328" opacity=".7"><circle cx="100" cy="96" r="11"/><circle cx="196" cy="150" r="11"/><circle cx="150" cy="196" r="11"/></g><g fill="#c8102e"><circle cx="70" cy="60" r="12"/><circle cx="140" cy="52" r="12"/><circle cx="206" cy="68" r="12"/><circle cx="60" cy="180" r="12"/></g><g fill="#fffaf0" font-size="12.5" font-weight="700" text-anchor="middle" font-family="Tahoma"><text x="70" y="65">١</text><text x="140" y="57">٢</text><text x="206" y="73">٣</text><text x="60" y="185">٤</text></g><g transform="translate(88,66)"><circle r="7" fill="#fffaf0" stroke="#1f2328" stroke-width="2"/><path d="M0 -3.4 L2.8 1 L0 3.4 L-2.8 1 Z" fill="#1f2328"/></g><text x="150" y="218" text-anchor="middle" font-size="12" fill="#5b636b" font-family="Tahoma"><tspan x="150" dy="0">مساحة كبيرة وكرة واحدة:</tspan><tspan x="150" dy="13">التحوّل قليل</tspan></text></svg>
  </div>
  <div class="trnpanel"><div class="trntag hchip" style="display:block;margin:7px auto 0;width:max-content;font-size:11.5px;font-weight:800;border-radius:7px;padding:1px 10px;line-height:1.8">بعد</div>
   <svg viewBox="0 0 300 250"><rect x="12" y="12" width="276" height="226" fill="none" stroke="#1f2328" stroke-width="1" opacity=".14"/><rect x="62" y="62" width="176" height="126" rx="8" fill="#c8102e" opacity=".06"/><rect x="62" y="62" width="176" height="126" rx="8" fill="none" stroke="#c8102e" stroke-width="1.6" stroke-dasharray="6 5" opacity=".55"/><rect x="66" y="100" width="8" height="40" fill="none" stroke="#1f2328" stroke-width="2" opacity=".45"/><rect x="226" y="100" width="8" height="40" fill="none" stroke="#1f2328" stroke-width="2" opacity=".45"/><rect x="140" y="62" width="40" height="8" fill="none" stroke="#1f2328" stroke-width="2" opacity=".45"/><g fill="#c8102e"><circle cx="104" cy="96" r="12"/><circle cx="172" cy="88" r="12"/><circle cx="122" cy="158" r="12"/><circle cx="190" cy="152" r="12"/></g><g fill="#fffaf0" font-size="12.5" font-weight="700" text-anchor="middle" font-family="Tahoma"><text x="104" y="101">١</text><text x="172" y="93">٢</text><text x="122" y="163">٣</text><text x="190" y="157">٤</text></g><g transform="translate(122,98)"><circle r="7" fill="#fffaf0" stroke="#1f2328" stroke-width="2"/><path d="M0 -3.4 L2.8 1 L0 3.4 L-2.8 1 Z" fill="#1f2328"/></g><text x="150" y="210" text-anchor="middle" font-size="11" fill="#c8102e" font-family="Tahoma" font-weight="700">شرط زمني: خمس ثواني</text><text x="150" y="234" text-anchor="middle" font-size="12" fill="#5b636b" font-family="Tahoma">مساحة صغيرة و٣ أهداف مؤقتة</text></svg>
  </div>
 </div>
 <div class="trncap"><b>قبل:</b> ٤ ضد ٤ في مساحة كبيرة وكرة واحدة: الكرة بتتغيّر قليل، فالتمرين بيدرّب الاستحواذ مش لحظة التحوّل. <b>بعد:</b> نفس الأعداد في مساحة صغيرة بأهداف مؤقتة وشرط زمني بعد كل استعادة، فالكرة بتتغيّر كثير في وقت قصير.</div>
`,
 's3/w5': `<div class="trnpanels">
  <div class="trnpanel"><div class="trntag hchip" style="display:block;margin:7px auto 0;width:max-content;font-size:11.5px;font-weight:800;border-radius:7px;padding:1px 10px;line-height:1.8">قبل</div>
   <svg viewBox="0 0 300 250"><rect x="12" y="12" width="276" height="226" fill="none" stroke="#1f2328" stroke-width="1" opacity=".14"/><line x1="12" y1="125" x2="288" y2="125" stroke="#1f2328" stroke-width="1" opacity=".10" stroke-dasharray="5 6"/><g fill="#1f2328" opacity=".7"><circle cx="150" cy="112" r="11"/></g><g fill="#c8102e"><circle cx="140" cy="86" r="12"/><circle cx="170" cy="94" r="12"/><circle cx="132" cy="140" r="12"/><circle cx="172" cy="144" r="12"/></g><g fill="#fffaf0" font-size="12.5" font-weight="700" text-anchor="middle" font-family="Tahoma"><text x="140" y="91">١</text><text x="170" y="99">٢</text><text x="132" y="145">٣</text><text x="172" y="149">٤</text></g><g transform="translate(168,112)"><circle r="7" fill="#fffaf0" stroke="#1f2328" stroke-width="2"/><path d="M0 -3.4 L2.8 1 L0 3.4 L-2.8 1 Z" fill="#1f2328"/></g><text x="150" y="192" text-anchor="middle" font-size="11" fill="#c8102e" font-family="Tahoma" font-weight="700">الكل بيروح ناحية الكرة</text><text x="150" y="218" text-anchor="middle" font-size="12" fill="#5b636b" font-family="Tahoma"><tspan x="150" dy="0">التكدس: التحوّل بيتحول</tspan><tspan x="150" dy="13">لتجمّع</tspan></text></svg>
  </div>
  <div class="trnpanel"><div class="trntag hchip" style="display:block;margin:7px auto 0;width:max-content;font-size:11.5px;font-weight:800;border-radius:7px;padding:1px 10px;line-height:1.8">بعد</div>
   <svg viewBox="0 0 300 250"><rect x="12" y="12" width="276" height="226" fill="none" stroke="#1f2328" stroke-width="1" opacity=".14"/><line x1="12" y1="125" x2="288" y2="125" stroke="#1f2328" stroke-width="1" opacity=".10" stroke-dasharray="5 6"/><g fill="#1f2328" opacity=".7"><circle cx="150" cy="104" r="11"/></g><g fill="#c8102e"><circle cx="126" cy="92" r="12"/><circle cx="174" cy="92" r="12"/><circle cx="96" cy="178" r="12"/><circle cx="150" cy="182" r="12"/><circle cx="204" cy="178" r="12"/><circle cx="60" cy="182" r="12"/></g><g fill="#fffaf0" font-size="12.5" font-weight="700" text-anchor="middle" font-family="Tahoma"><text x="126" y="97">١</text><text x="174" y="97">٢</text><text x="96" y="183">٣</text><text x="150" y="187">٤</text><text x="204" y="183">٦</text><text x="60" y="187">٧</text></g><g transform="translate(168,104)"><circle r="7" fill="#fffaf0" stroke="#1f2328" stroke-width="2"/><path d="M0 -3.4 L2.8 1 L0 3.4 L-2.8 1 Z" fill="#1f2328"/></g><text x="150" y="58" text-anchor="middle" font-size="11" fill="#c8102e" font-family="Tahoma" font-weight="700">٢ للاستعادة</text><text x="150" y="152" text-anchor="middle" font-size="11" fill="#c8102e" font-family="Tahoma" font-weight="700">٤ للتراجع</text><text x="150" y="234" text-anchor="middle" font-size="12" fill="#5b636b" font-family="Tahoma">٢ يضغطوا و٤ بيتأمّنوا</text></svg>
  </div>
 </div>
 <div class="trncap"><b>قبل:</b> كل اللاعبين بيروحوا ناحية الكرة، فالتحوّل بيتحول لتكدس والخصم بيلاقي مساحة فاضية. <b>بعد:</b> قاعدة «٢ للاستعادة، ٤ للتراجع»: اتنين بس بيضغطوا، وأربعة بيتأمّنوا ورا الكرة.</div>
`,
 's3/z5': `<div class="trnpanels">
  <div class="trnpanel"><div class="trntag hchip" style="display:block;margin:7px auto 0;width:max-content;font-size:11.5px;font-weight:800;border-radius:7px;padding:1px 10px;line-height:1.8">قبل</div>
   <svg viewBox="0 0 300 250"><rect x="12" y="12" width="276" height="226" fill="none" stroke="#1f2328" stroke-width="1" opacity=".14"/><line x1="12" y1="125" x2="288" y2="125" stroke="#1f2328" stroke-width="1" opacity=".10" stroke-dasharray="5 6"/><g fill="#1f2328" opacity=".7"><circle cx="200" cy="86" r="11"/></g><g fill="#c8102e"><circle cx="120" cy="66" r="12"/><circle cx="170" cy="60" r="12"/><circle cx="224" cy="62" r="12"/><circle cx="86" cy="96" r="12"/></g><g fill="#fffaf0" font-size="12.5" font-weight="700" text-anchor="middle" font-family="Tahoma"><text x="120" y="71">١</text><text x="170" y="65">٢</text><text x="224" y="67">٣</text><text x="86" y="101">٤</text></g><g transform="translate(216,90)"><circle r="7" fill="#fffaf0" stroke="#1f2328" stroke-width="2"/><path d="M0 -3.4 L2.8 1 L0 3.4 L-2.8 1 Z" fill="#1f2328"/></g><text x="150" y="192" text-anchor="middle" font-size="11" fill="#c8102e" font-family="Tahoma" font-weight="700">كل الفريق طالع</text><text x="150" y="218" text-anchor="middle" font-size="12" fill="#5b636b" font-family="Tahoma"><tspan x="150" dy="0">بعد خسارة الكرة: مفيش حد</tspan><tspan x="150" dy="13">خلف الكرة</tspan></text></svg>
  </div>
  <div class="trnpanel"><div class="trntag hchip" style="display:block;margin:7px auto 0;width:max-content;font-size:11.5px;font-weight:800;border-radius:7px;padding:1px 10px;line-height:1.8">بعد</div>
   <svg viewBox="0 0 300 250"><rect x="12" y="12" width="276" height="226" fill="none" stroke="#1f2328" stroke-width="1" opacity=".14"/><line x1="12" y1="125" x2="288" y2="125" stroke="#1f2328" stroke-width="1" opacity=".10" stroke-dasharray="5 6"/><g fill="#1f2328" opacity=".7"><circle cx="150" cy="104" r="11"/><circle cx="206" cy="86" r="11"/></g><g fill="#c8102e"><circle cx="110" cy="180" r="12"/><circle cx="190" cy="180" r="12"/><circle cx="150" cy="66" r="12"/><circle cx="90" cy="92" r="12"/></g><g fill="#fffaf0" font-size="12.5" font-weight="700" text-anchor="middle" font-family="Tahoma"><text x="110" y="185">١</text><text x="190" y="185">٢</text><text x="150" y="71">٣</text><text x="90" y="97">٤</text></g><g transform="translate(168,100)"><circle r="7" fill="#fffaf0" stroke="#1f2328" stroke-width="2"/><path d="M0 -3.4 L2.8 1 L0 3.4 L-2.8 1 Z" fill="#1f2328"/></g><path d="M120 168 Q140 130 150 88" stroke="#c8102e" stroke-width="3.2" fill="none" stroke-dasharray="6 4" marker-end="url(#ahz5)"/><text x="150" y="212" text-anchor="middle" font-size="11" fill="#c8102e" font-family="Tahoma" font-weight="700">٢ خلف الكرة دايمًا</text><text x="150" y="234" text-anchor="middle" font-size="12" fill="#5b636b" font-family="Tahoma">المرتد بيتوقّف ورا الكرة</text></svg>
  </div>
 </div>
 <div class="trncap"><b>قبل:</b> بعد خسارة الكرة الفريق كله طالع، فالهجمة المرتدة للخصم بتلاقي المساحة مفتوحة. <b>بعد:</b> اتنين بيفضلوا خلف الكرة وقت الهجوم، والهجوم بيبدأ سريع من غير ما يتكشف الفريق.</div>
`,
};
