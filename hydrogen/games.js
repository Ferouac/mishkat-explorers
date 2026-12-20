/* Challenges for "The journey of a hydrogen molecule": Build the car, Green or not? */
(function(){
"use strict";
var T=function(a,e){return MX.t(a,e)};
var css=`
.bc-wrap{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:16px}
@media(max-width:860px){.bc-wrap{grid-template-columns:1fr}}
.bc-car{position:relative;border-radius:24px;background:radial-gradient(120% 90% at 50% 35%,#0b2a4b,#051428 80%);padding:8px;touch-action:none}
html[data-theme=light] .bc-car{background:radial-gradient(120% 90% at 50% 35%,#ffffff,#dbe8f5 80%)}
.bc-car svg{display:block;width:100%;height:auto}
.bc-tray{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;align-content:start}
.bc-p{display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 8px;border-radius:20px;border:2px solid var(--g-bd);background:var(--g-card);color:var(--ink);font:700 16px var(--font);cursor:grab;touch-action:none;user-select:none}
.bc-p.sel{border-color:#f7a83a;box-shadow:0 0 0 4px rgba(247,168,58,.3)}.bc-p.done{opacity:.25;pointer-events:none}
.bc-p svg{width:56px;height:40px}
.bc-ghost{position:fixed;z-index:100;pointer-events:none;width:110px;translate:-50% -50%;opacity:.9}
.bc-z{cursor:pointer}.bc-z rect{transition:fill .2s,stroke .2s}
.bc-fact{min-height:3.4em}
.gn-arena{display:flex;flex-direction:column;align-items:center;gap:18px}
.gn-card{width:min(560px,100%);min-height:220px;border-radius:28px;padding:22px 24px;display:flex;flex-direction:column;gap:12px;align-items:center;justify-content:center;text-align:center;background:var(--g-card);border:2px solid var(--g-bd);box-shadow:var(--g-sh);font:700 clamp(20px,2.2vw,26px)/1.5 var(--font);transition:transform .35s var(--spring),opacity .3s;touch-action:pan-y}
.gn-card .ic{font-size:52px;line-height:1}
.gn-card.ok{border-color:#3fbf6a;box-shadow:0 0 0 6px rgba(63,191,106,.25)}.gn-card.no{border-color:#e5484d;box-shadow:0 0 0 6px rgba(229,72,77,.22)}
.gn-btns{display:flex;gap:14px;flex-wrap:wrap;justify-content:center}
.gn-btns button{min-width:170px;min-height:68px;border-radius:22px;border:0;font:700 20px var(--font);cursor:pointer;box-shadow:0 7px 0 rgba(0,0,0,.18)}
.gn-btns button:active{transform:translateY(5px);box-shadow:0 2px 0 rgba(0,0,0,.18)}
.gn-g{background:#3fbf6a;color:#06210f}.gn-x{background:#8a93a0;color:#10151c}
.gn-why{width:min(560px,100%);font-size:17px;line-height:1.6;min-height:3.2em;text-align:center}
`;
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

/* ================= Build the car ================= */
var PARTS=[
 {id:"tank",x:255,y:150,w:170,h:50,c:"#f7a83a",n:["خزان الهيدروجين","Hydrogen tank"],f:["هنا يحفظ الهيدروجين مضغوطا بقوة 700 ضعف ضغط الهواء، تحت المقاعد وخلفها.","Hydrogen is kept here, squeezed to 700 times normal air pressure, under and behind the seats."],ic:'<svg viewBox="0 0 56 40"><rect x="4" y="10" width="48" height="20" rx="10" fill="#f7a83a"/><text x="28" y="25" font-size="11" font-weight="700" text-anchor="middle" fill="#1b1204">H₂</text></svg>'},
 {id:"stack",x:470,y:118,w:100,h:52,c:"#8ecbff",n:["خلايا الوقود","Fuel cell"],f:["هنا يلتقي الهيدروجين بالأكسجين من الهواء فيصنعان الكهرباء. هذا قلب السيارة!","Here hydrogen meets oxygen from the air and together they make electricity. It's the heart of the car!"],ic:'<svg viewBox="0 0 56 40"><rect x="8" y="6" width="40" height="28" rx="4" fill="#8ecbff"/><path d="M16 6v28M24 6v28M32 6v28M40 6v28" stroke="#0c1e37" stroke-width="2"/></svg>'},
 {id:"air",x:600,y:118,w:70,h:44,c:"#a5b4fc",n:["مدخل الهواء","Air intake"],f:["تتنفس السيارة الهواء من الأمام لتأخذ الأكسجين، بعد تنظيفه من الغبار.","The car breathes air in at the front to get oxygen, after cleaning out the dust."],ic:'<svg viewBox="0 0 56 40"><path d="M6 12h30M6 20h40M6 28h30" stroke="#a5b4fc" stroke-width="5" stroke-linecap="round"/></svg>'},
 {id:"motor",x:120,y:160,w:80,h:50,c:"#c792ea",n:["المحرك الكهربائي","Electric motor"],f:["الكهرباء تدير المحرك، والمحرك يدير العجلات الخلفية بهدوء.","Electricity spins the motor, and the motor turns the back wheels quietly."],ic:'<svg viewBox="0 0 56 40"><circle cx="28" cy="20" r="15" fill="#c792ea"/><circle cx="28" cy="20" r="5" fill="#0c1e37"/></svg>'},
 {id:"exhaust",x:20,y:198,w:80,h:24,c:"#22b6f2",n:["العادم","Exhaust"],f:["لا يخرج منه دخان، فقط قطرات ماء!","No smoke comes out, only drops of water!"],ic:'<svg viewBox="0 0 56 40"><rect x="4" y="16" width="34" height="8" rx="4" fill="#6d737a"/><path d="M46 12c-4 6-5 9-5 11a5 5 0 0 0 10 0c0-2-1-5-5-11z" fill="#22b6f2"/></svg>'}];
function carSVG(placed,flow){
 var g='<svg viewBox="0 0 720 280" aria-label="'+T("السيارة","The car")+'"><path d="M30 210 Q40 150 120 135 L230 80 Q360 45 480 72 L590 118 Q690 128 700 180 L700 214 L30 214 Z" fill="#1f55e8" fill-opacity=".28" stroke="#5a8cff" stroke-width="3"/><path d="M250 88 Q360 60 470 80 L540 118 L230 120 Z" fill="#9db7d6" fill-opacity=".25"/>';
 g+='<circle cx="150" cy="222" r="40" fill="#232325" stroke="#a7bbd2" stroke-width="6"/><circle cx="570" cy="222" r="40" fill="#232325" stroke="#a7bbd2" stroke-width="6"/>';
 PARTS.forEach(function(p){var ok=placed[p.id];g+='<g class="bc-z" data-z="'+p.id+'"><rect x="'+p.x+'" y="'+p.y+'" width="'+p.w+'" height="'+p.h+'" rx="12" fill="'+(ok?p.c:"rgba(255,255,255,.06)")+'" stroke="'+(ok?p.c:"#ffd27a")+'" stroke-width="3" stroke-dasharray="'+(ok?"0":"8 6")+'"/>'+(ok?'<text x="'+(p.x+p.w/2)+'" y="'+(p.y+p.h/2+6)+'" text-anchor="middle" font-size="15" font-weight="700" fill="#0c1e37">'+MX.L({ar:p.n[0],en:p.n[1]})+'</text>':'<text x="'+(p.x+p.w/2)+'" y="'+(p.y+p.h/2+9)+'" text-anchor="middle" font-size="26" font-weight="700" fill="#ffd27a">?</text>')+'</g>'});
 if(flow){g+='<path id="bcH" d="M340 175 L520 150" stroke="#ffd166" stroke-width="5" stroke-dasharray="8 10" fill="none"><animate attributeName="stroke-dashoffset" from="36" to="0" dur=".6s" repeatCount="indefinite"/></path><path d="M635 140 L570 144" stroke="#a5b4fc" stroke-width="5" stroke-dasharray="8 10"><animate attributeName="stroke-dashoffset" from="36" to="0" dur=".6s" repeatCount="indefinite"/></path><path d="M470 150 L200 185" stroke="#ff7a45" stroke-width="5" stroke-dasharray="8 10"><animate attributeName="stroke-dashoffset" from="36" to="0" dur=".4s" repeatCount="indefinite"/></path><circle cx="20" cy="214" r="7" fill="#22b6f2"><animate attributeName="cy" from="210" to="262" dur="1.2s" repeatCount="indefinite"/><animate attributeName="opacity" from="1" to="0" dur="1.2s" repeatCount="indefinite"/></circle>'}
 return g+'</svg>'}
function build(body,api){
 var placed={},sel=null,miss=0,t0=0,ghost=null,stopped=false;
 function draw(fact){var left=PARTS.filter(function(p){return!placed[p.id]});
  body.innerHTML='<div class="gw"><div class="gtop"><span class="gpill">'+T("القطع","Parts")+' <b>'+(PARTS.length-left.length)+' / '+PARTS.length+'</b></span><span class="gpill">'+T("محاولات خاطئة","Wrong tries")+' <b>'+miss+'</b></span></div><div class="gcard gtip bc-fact" id="bcF">'+(fact||T("اسحب كل قطعة إلى مكانها في السيارة، أو المس القطعة ثم المس مكانها.","Drag each part to its place in the car, or tap a part and then tap its place."))+'</div><div class="bc-wrap"><div class="bc-car" id="bcCar">'+carSVG(placed,false)+'</div><div class="bc-tray">'+PARTS.map(function(p){return '<div class="bc-p'+(placed[p.id]?" done":"")+(sel===p.id?" sel":"")+'" data-p="'+p.id+'" role="button" tabindex="0">'+p.ic+'<span>'+MX.L({ar:p.n[0],en:p.n[1]})+'</span></div>'}).join("")+'</div></div></div>';
  body.querySelectorAll(".bc-p").forEach(function(n){n.onpointerdown=function(e){down(e,n.dataset.p)};n.onkeydown=function(e){if(e.key==="Enter"||e.key===" "){sel=n.dataset.p;draw()}}});
  body.querySelectorAll(".bc-z").forEach(function(z){z.onclick=function(){if(sel)drop(sel,z.dataset.z)}})}
 function down(e,id){if(placed[id])return;var sx=e.clientX,sy=e.clientY,moved=false,src=e.target.closest(".bc-p");
  function mv(ev){if(!moved&&Math.hypot(ev.clientX-sx,ev.clientY-sy)>8){moved=true;ghost=document.createElement("div");ghost.className="bc-ghost";ghost.innerHTML=src.querySelector("svg").outerHTML;document.body.appendChild(ghost)}if(ghost){ghost.style.left=ev.clientX+"px";ghost.style.top=ev.clientY+"px"}}
  function up(ev){removeEventListener("pointermove",mv);removeEventListener("pointerup",up);if(ghost){ghost.remove();ghost=null}
   if(!moved){sel=sel===id?null:id;draw();return}
   var hit=document.elementFromPoint(ev.clientX,ev.clientY),z=hit&&hit.closest&&hit.closest(".bc-z");if(z)drop(id,z.dataset.z)}
  addEventListener("pointermove",mv);addEventListener("pointerup",up)}
 function drop(id,zone){if(!t0)t0=Date.now();var p=PARTS.filter(function(x){return x.id===id})[0];
  if(id===zone){placed[id]=true;sel=null;draw('<b>'+MX.L({ar:p.n[0],en:p.n[1]})+':</b> '+MX.L({ar:p.f[0],en:p.f[1]}));if(Object.keys(placed).length===PARTS.length)finish()}
  else{miss++;sel=null;draw(T("ليس هنا. فكر: أين يدخل الهواء؟ وأين يخرج الماء؟","Not there. Think: where does air come in? Where does the water go out?"));var c=body.querySelector("#bcCar");c.animate&&c.animate([{transform:"translateX(-8px)"},{transform:"translateX(8px)"},{transform:"none"}],{duration:300})}}
 function finish(){body.querySelector("#bcCar").innerHTML=carSVG(placed,true);body.querySelector("#bcF").innerHTML=T("<b>السيارة جاهزة!</b> شاهد الرحلة: الهيدروجين (أصفر) والهواء (بنفسجي) يلتقيان في خلايا الوقود، والكهرباء (برتقالي) تدير المحرك، والماء يقطر من العادم.","<b>The car is ready!</b> Watch the journey: hydrogen (yellow) and air (purple) meet in the fuel cell, electricity (orange) drives the motor, and water drips from the exhaust.");
  setTimeout(function(){if(stopped)return;var stars=miss===0?3:miss<=2?2:1;
   MX.result(body,{stars:stars,title:T("بنيت سيارة الهيدروجين!","You built the hydrogen car!"),text:miss?T("أكملتها مع "+miss+" محاولات خاطئة.","You finished with "+miss+" wrong tries."):T("بلا أي خطأ!","Without a single mistake!"),
    learn:T("الهيدروجين يخرج من الخزان، ويلتقي بأكسجين الهواء في خلايا الوقود فيصنعان الكهرباء. الكهرباء تدير المحرك، والناتج الوحيد ماء يخرج من العادم.","Hydrogen leaves the tank and meets oxygen from the air in the fuel cell, making electricity. The electricity drives the motor, and the only thing left is water from the exhaust.")},api)},4500)}
 draw();
 return function(){stopped=true;if(ghost)ghost.remove()}
}

/* ================= Green or not? ================= */
var CARDS=[
 {ic:"☀",g:1,t:["كهرباء من الشمس تفصل الماء إلى هيدروجين وأكسجين","Electricity from the sun splits water into hydrogen and oxygen"],w:["أخضر! لا دخان ولا كربون، فقط شمس وماء.","Green! No smoke and no carbon, just sun and water."]},
 {ic:"🏭",g:0,t:["هيدروجين يصنع من الغاز الطبيعي ويخرج ثاني أكسيد الكربون إلى الهواء","Hydrogen made from natural gas, with the carbon dioxide let out into the air"],w:["ليس أخضر. هذا يسمى الهيدروجين الرمادي، ويطلق الكربون.","Not green. This is called grey hydrogen, and it lets out carbon."]},
 {ic:"🌬",g:1,t:["كهرباء من مزرعة رياح تفصل الماء","Electricity from a wind farm splits water"],w:["أخضر! الرياح طاقة متجددة.","Green! Wind is renewable energy."]},
 {ic:"⛏",g:0,t:["هيدروجين يصنع من الفحم","Hydrogen made from coal"],w:["ليس أخضر. الفحم يطلق كربونا كثيرا.","Not green. Coal lets out a lot of carbon."]},
 {ic:"🏜",g:1,t:["مصنع نيوم: شمس ورياح تصنع الهيدروجين من الماء","The NEOM plant: sun and wind make hydrogen from water"],w:["أخضر! هذا ما تبنيه المملكة في نيوم.","Green! This is what the Kingdom is building at NEOM."]},
 {ic:"🔌",g:0,t:["كهرباء من محطة تحرق الوقود تفصل الماء","Electricity from a fuel-burning power station splits water"],w:["ليس أخضر. الماء نظيف، لكن الكهرباء جاءت من حرق الوقود.","Not green. The water is clean, but the electricity came from burning fuel."]},
 {ic:"💧",g:1,t:["كهرباء من سد مائي تفصل الماء","Electricity from a hydropower dam splits water"],w:["أخضر! طاقة الماء المتحرك متجددة.","Green! Power from moving water is renewable."]},
 {ic:"🫧",g:0,t:["هيدروجين من الغاز الطبيعي مع حبس الكربون تحت الأرض","Hydrogen from natural gas, with the carbon trapped underground"],w:["ليس أخضر، لكنه أنظف. يسمى الهيدروجين الأزرق.","Not green, but cleaner. It is called blue hydrogen."]}];
function green(body,api){
 var deck=CARDS.slice().sort(function(){return Math.random()-.5}),i=0,ok=0,streak=0,best=0,busy=false;
 function draw(){var c=deck[i];
  body.innerHTML='<div class="gw"><div class="gtop"><span class="gpill">'+T("البطاقة","Card")+' <b>'+(i+1)+' / '+deck.length+'</b></span><span class="gpill">'+T("صحيح","Correct")+' <b>'+ok+'</b></span><span class="gpill">'+T("سلسلة","Streak")+' <b>'+streak+'</b></span></div><div class="gcard gtip">'+T("الهيدروجين <b>الأخضر</b> يصنع بطاقة متجددة دون أن يطلق كربونا. هل هذه الطريقة خضراء؟","<b>Green</b> hydrogen is made with renewable energy without letting out carbon. Is this way green?")+'</div><div class="gn-arena"><div class="gn-card" id="gnC"><span class="ic">'+c.ic+'</span>'+MX.L({ar:c.t[0],en:c.t[1]})+'</div><div class="gn-btns"><button class="gn-g" data-a="1">'+T("أخضر","Green")+'</button><button class="gn-x" data-a="0">'+T("ليس أخضر","Not green")+'</button></div><div class="gn-why" id="gnW"></div></div></div>';
  body.querySelectorAll("[data-a]").forEach(function(b){b.onclick=function(){answer(+b.dataset.a)}})}
 function answer(a){if(busy)return;busy=true;var c=deck[i],right=a===c.g,card=body.querySelector("#gnC");if(right){ok++;streak++;best=Math.max(best,streak)}else streak=0;
  card.classList.add(right?"ok":"no");body.querySelector("#gnW").innerHTML='<b>'+(right?T("صح!","Right!"):T("ليس تماما.","Not quite."))+'</b> '+MX.L({ar:c.w[0],en:c.w[1]});
  body.querySelectorAll(".gn-btns button").forEach(function(b){b.disabled=true});
  body.querySelector(".gn-btns").insertAdjacentHTML("afterend",'<button class="gbig" id="gnN">'+(i<deck.length-1?T("التالي","Next"):T("النتيجة","See result"))+'</button>');
  body.querySelector("#gnN").onclick=function(){busy=false;i++;if(i<deck.length)draw();else end()}}
 function end(){var stars=ok>=deck.length-1?3:ok>=deck.length-3?2:1;
  MX.result(body,{stars:stars,title:T(ok+" من "+deck.length+" صحيحة",ok+" out of "+deck.length+" correct"),text:T("أطول سلسلة إجابات صحيحة: "+best+".","Longest streak of right answers: "+best+"."),
   learn:T("الهيدروجين نفسه لا يطلق دخانا في السيارة، لكن طريقة صنعه مهمة. يكون أخضر عندما تأتي الكهرباء التي تفصل الماء من الشمس أو الرياح، كما في مشروع نيوم.","Hydrogen itself makes no smoke in the car, but how it is made matters. It is green when the electricity that splits the water comes from sun or wind, like at NEOM.")},api)}
 draw();
}

window.MX_GAMES=[
 {id:"build",name:{ar:"ركب السيارة",en:"Build the car"},desc:{ar:"ضع الخزان وخلايا الوقود والمحرك والعادم في أماكنها الصحيحة، ثم شاهد الرحلة.",en:"Put the tank, fuel cell, motor and exhaust in the right places, then watch the journey."},
  icon:'<svg viewBox="0 0 24 24" fill="none" stroke="#1b1204" stroke-width="2"><path d="M3 15l2-5h11l3 4h2v3H3z"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>',start:function(b,api){return build(b,api)}},
 {id:"green",name:{ar:"أخضر أم لا؟",en:"Green or not?"},desc:{ar:"قرر بسرعة: هل هذه الطريقة تصنع هيدروجينا أخضر؟",en:"Decide fast: does this way make green hydrogen?"},
  icon:'<svg viewBox="0 0 24 24" fill="none" stroke="#1b1204" stroke-width="2"><path d="M5 19C5 10 11 5 20 4c-1 9-6 15-15 15z"/><path d="M5 19l8-8"/></svg>',start:function(b,api){return green(b,api)}}
];
})();
