/* Challenges for "Where is the sun right now?": Aim the panel, Where to build? */
(function(){
"use strict";
var T=function(a,e){return MX.t(a,e)};
var css=`
.ap-scene{position:relative;border-radius:24px;overflow:hidden;background:linear-gradient(#0d3a66,#0b2a4b 60%,#081d35);touch-action:none;cursor:grab}
html[data-theme=light] .ap-scene{background:linear-gradient(#bfe3fb,#e5f3fd 65%,#f5efe2)}
.ap-scene svg{display:block;width:100%;height:auto;max-height:54vh}
.ap-ctrl{direction:ltr;display:flex;gap:12px;justify-content:center;align-items:center}
.ap-ctrl button{width:76px;height:64px;border-radius:20px;font-size:28px}
.ap-homes{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}
.ap-homes svg{width:34px;height:34px;transition:filter .2s}
.wb-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:16px}
@media(max-width:860px){.wb-grid{grid-template-columns:1fr}}
.wb-map{border-radius:24px;overflow:hidden;background:#071d35}
.wb-map svg{display:block;width:100%;height:auto}
.wb-opts{display:grid;gap:12px}
.wb-o{display:flex;gap:12px;align-items:flex-start;text-align:start;padding:14px 16px;border-radius:20px;border:2px solid var(--g-bd);background:var(--g-card);color:var(--ink);font:inherit;cursor:pointer;transition:transform .15s var(--ease),border-color .2s}
.wb-o:active{transform:scale(.98)}.wb-o.pick{border-color:#f7a83a;box-shadow:0 0 0 4px rgba(247,168,58,.25)}.wb-o.best{border-color:#3fbf6a;box-shadow:0 0 0 4px rgba(63,191,106,.25)}
.wb-o .ltr{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;font:700 20px var(--font);background:#f7a83a;color:#1b1204}
.wb-o b{display:block;font-size:19px}.wb-o .at{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
.wb-o .at span{font-size:14px;border-radius:999px;padding:2px 10px;background:rgba(255,255,255,.08);border:1px solid var(--g-bd)}
html[data-theme=light] .wb-o .at span{background:#f1f6fc}
.wb-o .why{margin-top:8px;font-size:15px;line-height:1.6;color:var(--muted)}
.wb-o .sc{margin-inline-start:auto;flex:none;font:700 22px var(--font);direction:ltr}
`;
var s=document.createElement("style");s.textContent=css;document.head.appendChild(s);

var house=function(on){return '<svg viewBox="0 0 24 24"><path d="M3 11.5L12 4l9 7.5V20H3z" fill="'+(on?"#ffd27a":"rgba(150,170,195,.3)")+'" stroke="'+(on?"#f7a83a":"rgba(150,170,195,.5)")+'" stroke-width="1.2"/><rect x="10" y="14" width="4" height="6" fill="'+(on?"#8a5a12":"rgba(60,80,105,.5)")+'"/>'+(on?'<circle cx="12" cy="10" r="1.6" fill="#fff8d8"/>':"")+'</svg>'};

/* ================= Game 1: Aim the panel ================= */
function aim(body,api){
 var raf=0,timer=0,stopped=false;
 function intro(){body.innerHTML='<div class="gw"><div class="gcard gtip">'+T("الشمس تتحرك في السماء من الشروق إلى الغروب. <b>وجه اللوح الشمسي نحو الشمس</b> طوال اليوم لتنير أكبر عدد من البيوت. انتبه للغيوم!","The sun moves across the sky from sunrise to sunset. <b>Keep the solar panel pointed at the sun</b> all day to light up as many homes as you can. Watch out for clouds!")+'<br><br>'+T("اسحب على الصورة يمينا ويسارا، أو استخدم الأزرار.","Drag across the picture left and right, or use the buttons.")+'</div><div style="text-align:center"><button class="gbig" id="apGo">'+T("ابدأ اليوم","Start the day")+'</button></div></div>';body.querySelector("#apGo").onclick=run}
 function run(){
  body.innerHTML='<div class="gw"><div class="gtop"><span class="gpill">'+T("الساعة","Time")+' <b id="apClock">6:00</b></span><span class="gpill">'+T("بيوت مضاءة الآن","Homes lit now")+' <b id="apNow">0</b></span><span class="gpill">'+T("الطاقة المجمعة","Energy collected")+' <b id="apE">0%</b></span></div><div class="ap-scene" id="apS"></div><div class="ap-homes" id="apH"></div><div class="ap-ctrl"><button class="glass mxb" id="apL" aria-label="'+T("أمل اللوح","Tilt panel")+'">◀</button><button class="glass mxb" id="apR" aria-label="'+T("أمل اللوح","Tilt panel")+'">▶</button></div></div>';
  var S=body.querySelector("#apS"),H=body.querySelector("#apH");
  S.innerHTML='<svg viewBox="0 0 800 420" aria-label="'+T("لوح شمسي والشمس","A solar panel and the sun")+'"><path d="M100 360 A300 270 0 0 1 700 360" fill="none" stroke="rgba(255,210,122,.35)" stroke-width="3" stroke-dasharray="6 8"/><g id="apSun"><circle r="46" fill="#ffd27a" opacity=".35"/><circle r="30" fill="#ffb23c"/></g><g id="apCloud" opacity="0"><ellipse cx="0" cy="0" rx="70" ry="30" fill="#e8eef5"/><ellipse cx="-38" cy="8" rx="44" ry="24" fill="#dfe7f0"/><ellipse cx="40" cy="10" rx="46" ry="22" fill="#dfe7f0"/></g><rect x="0" y="360" width="800" height="60" fill="#c99c5b"/><rect x="0" y="360" width="800" height="6" fill="#e3b977"/><rect x="394" y="300" width="12" height="62" fill="#6d737a"/><g id="apPanel" transform="translate(400 300)"><rect x="-90" y="-10" width="180" height="20" rx="4" fill="#1f55a8" stroke="#a7d3ff" stroke-width="3"/><path d="M-45 -10V10M0 -10V10M45 -10V10" stroke="#a7d3ff" stroke-width="2"/><line id="apBeam" x1="0" y1="0" x2="0" y2="0" stroke="#ffd27a" stroke-width="4" stroke-dasharray="6 6" opacity=".8"/></g></svg>';
  var sun=S.querySelector("#apSun"),cloud=S.querySelector("#apCloud"),panel=S.querySelector("#apPanel"),beam=S.querySelector("#apBeam");
  var lastLit=-1,ang=0,vel=0,t0=performance.now(),DUR=40000,E=0,Emax=0,Eflat=0,last=t0,homes=[];
  for(var i=0;i<12;i++){H.insertAdjacentHTML("beforeend",house(false))}homes=H.children;
  var CL=[[.22,.34],[.62,.72]];
  function cloudAt(t){for(var i=0;i<CL.length;i++){var a=CL[i][0],b=CL[i][1];if(t>a-.06&&t<b+.06){var m=(t-a)/(b-a);return {x:100+600*m,cover:t>a&&t<b}}}return null}
  var hold=0;
  function frame(now){if(stopped)return;var dt=Math.min(50,now-last);last=now;var t=Math.min(1,(now-t0)/DUR);
   ang=Math.max(-80,Math.min(80,ang+hold*dt*.09));
   var sx=400-300*Math.cos(Math.PI*t),sy=360-270*Math.sin(Math.PI*t);sun.setAttribute("transform","translate("+sx+" "+sy+")");
   var c=cloudAt(t);if(c){cloud.setAttribute("opacity",".95");cloud.setAttribute("transform","translate("+(c.x)+" "+(sy-6)+")")}else cloud.setAttribute("opacity","0");
   var phi=Math.atan2(sx-400,300-sy)*180/Math.PI,eff=Math.max(0,Math.cos((phi-ang)*Math.PI/180)),str=Math.sin(Math.PI*t),cov=c&&c.cover?.3:1;
   var pw=str*eff*cov;panel.setAttribute("transform","translate(400 300) rotate("+ang+")");
   beam.setAttribute("x2",String((sx-400)*.25));beam.setAttribute("y2",String((sy-300)*.25));beam.setAttribute("opacity",eff>.9?".9":"0");
   E+=pw*dt;Emax+=str*cov*dt;Eflat+=str*Math.max(0,Math.cos(phi*Math.PI/180))*cov*dt;
   var lit=Math.round(pw*12);if(lit!==lastLit){lastLit=lit;H.innerHTML=Array.from({length:12},function(_,i){return house(i<lit)}).join("")}
   var hr=6+12*t;body.querySelector("#apClock").textContent=Math.floor(hr)+":"+String(Math.floor((hr%1)*60)).padStart(2,"0");
   body.querySelector("#apNow").textContent=lit;body.querySelector("#apE").textContent=Math.round(Emax?E/Emax*100:0)+"%";
   if(t>=1){end(E/Emax,Eflat/Emax);return}raf=requestAnimationFrame(frame)}
  raf=requestAnimationFrame(frame);
  var dragX=null;S.onpointerdown=function(e){dragX=e.clientX;S.setPointerCapture(e.pointerId)};S.onpointermove=function(e){if(dragX==null)return;var w=S.clientWidth;ang=Math.max(-80,Math.min(80,ang+(e.clientX-dragX)/w*200));dragX=e.clientX};S.onpointerup=S.onpointercancel=function(){dragX=null};
  [["#apL",-1],["#apR",1]].forEach(function(b){var n=body.querySelector(b[0]);n.onpointerdown=function(e){e.preventDefault();hold=b[1]};n.onpointerup=n.onpointerleave=n.onpointercancel=function(){hold=0}});
  window.onkeydown=function(e){if(e.key==="ArrowLeft")hold=-1;if(e.key==="ArrowRight")hold=1};window.onkeyup=function(){hold=0};
 }
 function end(score,flat){window.onkeydown=window.onkeyup=null;var p=Math.round(score*100),f=Math.round(flat*100),stars=p>=85?3:p>=65?2:1;
  MX.result(body,{stars:stars,title:stars===3?T("أداء رائع!","Brilliant!"):stars===2?T("أحسنت!","Well done!"):T("بداية جيدة!","Good start!"),
   text:T("جمع لوحك <b>"+p+"%</b> من الطاقة الممكنة. لوح مسطح لا يتحرك كان سيجمع نحو <b>"+f+"%</b>.","Your panel collected <b>"+p+"%</b> of the energy it could. A flat panel that never moves would get about <b>"+f+"%</b>."),
   learn:T("اللوح الذي يواجه الشمس مباشرة ينتج كهرباء أكثر، والشمس أقوى عند الظهر وأضعف عند الشروق والغروب. لهذا تستخدم محطات كثيرة في المملكة ألواحا تدور مع الشمس من الشرق إلى الغرب. والغيوم تقلل الطاقة.","A panel facing the sun head on makes more electricity, and the sun is strongest at midday and weakest at sunrise and sunset. That is why many solar plants in the Kingdom use panels that turn with the sun from east to west. Clouds cut the energy.")},api)}
 intro();
 return function(){stopped=true;cancelAnimationFrame(raf);window.onkeydown=window.onkeyup=null}
}

/* ================= Game 2: Where to build? ================= */
var ROUNDS=[
 [{n:["ليلى","Layla"],lon:46.7,lat:22.3,sun:5,cl:0,land:"open",grid:1,why:["شمس قوية طوال السنة، وسماء صافية، وأرض مستوية واسعة قريبة من الشبكة. وفيها محطة شمسية حقيقية.","Strong sun all year, clear skies, and wide flat land close to the power grid. A real solar plant stands here."]},
  {n:["جبال أبها","Abha mountains"],lon:42.5,lat:18.2,sun:3,cl:2,land:"mount",grid:1,why:["المرتفعات الجنوبية فيها غيوم وضباب أكثر، والجبال تصعب بناء صفوف طويلة من الألواح.","The southern highlands get more clouds and fog, and mountains make long rows of panels hard to build."]},
  {n:["وسط جدة","Central Jeddah"],lon:39.18,lat:21.5,sun:4,cl:1,land:"city",grid:1,why:["الشمس جيدة، لكن المدينة مزدحمة بالمباني ولا توجد أرض واسعة لمحطة كبيرة. الأسطح تناسب الألواح الصغيرة.","Good sun, but the city is packed with buildings, so there is no wide land for a big plant. Rooftops suit small panels."]}],
 [{n:["الربع الخالي البعيد","Deep Empty Quarter"],lon:50,lat:20,sun:5,cl:0,land:"dunes",grid:0,why:["شمس ممتازة، لكن الكثبان الرملية تتحرك، والمكان بعيد جدا عن الناس والشبكة، فتضيع الكهرباء في الطريق.","Excellent sun, but the sand dunes move, and it is very far from people and the grid, so power is lost on the way."]},
  {n:["سدير","Sudair"],lon:45.58,lat:25.78,sun:5,cl:0,land:"open",grid:1,why:["شمس قوية وأرض مستوية قريبة من الرياض والشبكة. هنا تعمل إحدى أكبر محطات المملكة الشمسية.","Strong sun and flat land close to Riyadh and the grid. One of the Kingdom's biggest solar plants works here."]},
  {n:["قمة السودة","Al Soudah peak"],lon:42.37,lat:18.27,sun:3,cl:2,land:"mount",grid:0,why:["من أعلى قمم المملكة: غيوم كثيرة وطرق جبلية صعبة.","One of the Kingdom's highest peaks: lots of clouds and hard mountain roads."]}],
 [{n:["وسط الرياض","Central Riyadh"],lon:46.68,lat:24.71,sun:5,cl:0,land:"city",grid:1,why:["شمس قوية، لكن لا مكان لمحطة كبيرة بين المباني.","Strong sun, but there is no room for a big plant among the buildings."]},
  {n:["جزيرة فرسان","Farasan Island"],lon:42.1,lat:16.7,sun:4,cl:1,land:"open",grid:0,why:["أرض جزيرة صغيرة ورطوبة أعلى، وبعيدة عن شبكة البر.","A small island with more humidity, far from the mainland grid."]},
  {n:["سكاكا","Sakaka"],lon:40.05,lat:29.91,sun:4,cl:0,land:"open",grid:1,why:["سماء صافية وأرض مفتوحة قريبة من المدينة. هنا بدأت أول محطة شمسية كبيرة في المملكة عام 2020.","Clear skies and open land close to the city. The Kingdom's first big solar plant started here in 2020."]}]
];
var LAND={open:["أرض مستوية واسعة","Wide flat land"],mount:["جبال","Mountains"],city:["مدينة مزدحمة","Crowded city"],dunes:["كثبان متحركة","Moving dunes"]};
function score(o){return o.sun*3-o.cl*2+(o.land==="open"?3:o.land==="dunes"?0:-1)+(o.grid?2:0)}
function where(body,api){
 var r=0,pts=0,max=0;
 function map(opts,reveal){var G=window.SUNGEO;if(!G)return"";var C=Math.cos(24*Math.PI/180),P=function(lon,lat){return[(lon-33)*46*C,(33.5-lat)*46]};
  var g='<svg viewBox="40 40 940 790" aria-hidden="true"><rect x="0" y="0" width="1100" height="900" fill="#071d35"/>'+G.C.map(function(d){return'<path d="'+d+'" fill="#0f243c" stroke="#1d3a5a"/>'}).join("")+G.R.map(function(x){return'<path d="'+x[1]+'" fill="#3b5f86" fill-opacity=".55" stroke="rgba(170,214,245,.45)" stroke-width="1.2"/>'}).join("");
  opts.forEach(function(o,i){var p=P(o.lon,o.lat),best=reveal&&o===reveal;g+='<g><circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(best?30:22)+'" fill="'+(best?"#3fbf6a":"#f7a83a")+'" stroke="#fff" stroke-width="4"/><text x="'+p[0]+'" y="'+(p[1]+8)+'" text-anchor="middle" font-size="24" font-weight="700" fill="#1b1204">'+"ABC"[i]+'</text></g>'});
  return g+'</svg>'}
 function suns(n){return "☀".repeat(n)}
 function round(){var opts=ROUNDS[r];
  body.innerHTML='<div class="gw"><div class="gtop"><span class="gpill">'+T("الجولة","Round")+' <b>'+(r+1)+' / '+ROUNDS.length+'</b></span><span class="gpill">'+T("النقاط","Points")+' <b>'+pts+'</b></span></div><div class="gcard gtip">'+T("أنت مهندس طاقة! <b>أين تبني محطة شمسية جديدة؟</b> اقرأ البطاقات ثم اختر المكان الأفضل.","You are an energy engineer! <b>Where would you build a new solar plant?</b> Read the cards, then pick the best place.")+'</div><div class="wb-grid"><div class="wb-map">'+map(opts)+'</div><div class="wb-opts">'+opts.map(function(o,i){return'<button class="wb-o" data-i="'+i+'"><span class="ltr">'+"ABC"[i]+'</span><span style="flex:1"><b>'+MX.L({ar:o.n[0],en:o.n[1]})+'</b><span class="at"><span>'+T("الشمس","Sun")+' '+suns(o.sun)+'</span><span>'+T("الغيوم","Clouds")+' '+(o.cl?"☁".repeat(o.cl):T("لا يوجد","none"))+'</span><span>'+MX.L({ar:LAND[o.land][0],en:LAND[o.land][1]})+'</span><span>'+(o.grid?T("قريبة من الشبكة","Near the grid"):T("بعيدة عن الشبكة","Far from the grid"))+'</span></span></span></button>'}).join("")+'</div></div></div>';
  body.querySelectorAll(".wb-o").forEach(function(b){b.onclick=function(){pick(opts,+b.dataset.i)}})}
 function pick(opts,i){var sc=opts.map(score),best=opts[sc.indexOf(Math.max.apply(null,sc))],ok=opts[i]===best;max+=10;var got=Math.max(0,Math.round(sc[i]/Math.max.apply(null,sc)*10));pts+=got;
  body.querySelector(".wb-map").innerHTML=map(opts,best);
  body.querySelectorAll(".wb-o").forEach(function(b,j){var o=opts[j];b.disabled=true;b.classList.toggle("pick",j===i);b.classList.toggle("best",o===best);b.querySelector("span[style]").insertAdjacentHTML("beforeend",'<div class="why">'+MX.L({ar:o.why[0],en:o.why[1]})+'</div>');b.insertAdjacentHTML("beforeend",'<span class="sc">'+Math.max(0,Math.round(sc[j]/Math.max.apply(null,sc)*10))+'</span>')});
  body.querySelector(".gpill:nth-child(2) b").textContent=pts;
  var tip=body.querySelector(".gtip");tip.innerHTML=(ok?T("<b>اختيار ممتاز!</b> ","<b>Excellent choice!</b> "):T("<b>قريب!</b> المكان الأفضل هو "+best.n[0]+". ","<b>Close!</b> The best place is "+best.n[1]+". "))+'<button class="gbig" id="wbN" style="margin-inline-start:10px">'+(r<ROUNDS.length-1?T("الجولة التالية","Next round"):T("النتيجة","See result"))+'</button>';
  body.querySelector("#wbN").onclick=function(){r++;if(r<ROUNDS.length)round();else end()}}
 function end(){var p=pts/max,stars=p>=.9?3:p>=.7?2:1;
  MX.result(body,{stars:stars,title:T("حصلت على "+pts+" من "+max+" نقطة","You scored "+pts+" out of "+max),text:T("المهندسون يختارون مواقع المحطات بعناية، تماما كما فعلت.","Engineers choose plant sites carefully, just like you did."),
   learn:T("أفضل مكان لمحطة شمسية: شمس قوية، وسماء صافية، وأرض مستوية واسعة، وقرب من شبكة الكهرباء والناس. لهذا تنتشر محطات المملكة في الوسط والشمال مثل سدير وسكاكا وليلى.","The best place for a solar plant has strong sun, clear skies, wide flat land, and is close to the power grid and to people. That is why the Kingdom's plants spread across the centre and north, like Sudair, Sakaka and Layla.")},api)}
 round();
}

window.MX_GAMES=[
 {id:"aim",name:{ar:"وجه اللوح",en:"Aim the panel"},desc:{ar:"أمل اللوح الشمسي مع حركة الشمس من الشروق إلى الغروب لتنير البيوت.",en:"Tilt the solar panel as the sun moves from sunrise to sunset to light up homes."},
  icon:'<svg viewBox="0 0 24 24" fill="none" stroke="#1b1204" stroke-width="2"><circle cx="17" cy="6" r="3"/><path d="M3 19l7-7 4 4-7 7zM10 12l2-2M14 16l2-2"/></svg>',start:function(b,api){return aim(b,api)}},
 {id:"where",name:{ar:"أين نبني المحطة؟",en:"Where to build?"},desc:{ar:"اختر أفضل مكان لمحطة شمسية جديدة على خريطة المملكة.",en:"Pick the best place on the Kingdom's map for a new solar plant."},
  icon:'<svg viewBox="0 0 24 24" fill="none" stroke="#1b1204" stroke-width="2"><path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',start:function(b,api){return where(b,api)}}
];
})();
