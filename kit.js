/* Mishkat Explorers kit: language, theme, music, QR, orientation tour, challenges.
   Shared by /sun/, /energy/, /hydrogen/. Pages call MX.init({...}). */
(function(){
"use strict";
var LS={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
var q=new URLSearchParams(location.search);
var MX=window.MX={lang:(q.get("lang")==="en"||q.get("lang")==="ar")?q.get("lang"):(LS.get("mx-lang")||"ar"),
  theme:LS.get("mx-theme")||"dark",cfg:null,_lang:[],view:null};
MX.t=function(ar,en){return MX.lang==="en"?en:ar};
MX.L=function(o){return o?(MX.lang==="en"?o.en:o.ar):""};
document.documentElement.dataset.theme=MX.theme;

/* ---------- styles ---------- */
var css=`
.mxbar{display:flex;gap:8px;align-items:center;flex-wrap:nowrap}
.mxb{min-width:48px;height:48px;border-radius:14px;display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:0 12px;font:700 15px var(--font);color:var(--ink);background:var(--gl-hi),var(--gl-bg);border:1px solid var(--gl-bd);box-shadow:var(--gl-sh);cursor:pointer;transition:transform .14s var(--ease)}
.mxb:active{transform:scale(.94)}.mxb svg{width:22px;height:22px;flex:none}
.mxb.on{background:linear-gradient(180deg,rgba(34,182,242,.45),rgba(16,112,192,.3));border-color:rgba(120,205,255,.6)}
.mxb.gold{background:linear-gradient(180deg,#f7b94a,#e0901f);color:#1b1204;border:0}
.mxb.blue{background:linear-gradient(180deg,rgba(34,182,242,.5),rgba(16,112,192,.35));border-color:rgba(120,205,255,.6)}
#mxCorner{position:fixed;top:14px;inset-inline-start:14px;z-index:60}
@media(max-width:760px){.top,#app>header{flex-wrap:wrap}.top .mxbar,#app>header .mxbar{order:9;width:100%;overflow-x:auto;padding-bottom:2px}.top .tag{display:none}.guide{flex-direction:column;align-items:stretch}.guide .duo,.guide .noura{align-self:flex-start;width:auto}.mxb .lbl{display:none}.mxb{min-width:44px;height:44px;padding:0 10px}.mxbar{gap:6px}}
.mxm{position:fixed;inset:0;z-index:80;background:rgba(2,8,18,.72);display:none;place-items:center;padding:16px}.mxm.on{display:grid}
.mxc{position:relative;width:min(560px,100%);max-height:90vh;overflow:auto;background:#0c1e37;color:var(--ink);border:1px solid var(--g-bd);border-radius:24px;padding:22px;box-shadow:0 20px 60px rgba(0,0,0,.4)}
.mxc h2{margin:0 0 6px;font:700 24px/1.3 var(--font);padding-inline-end:52px}.mxc p{margin:0 0 12px;color:var(--muted)}
.mxx{position:absolute;top:14px;inset-inline-end:14px;width:44px;height:44px;border-radius:12px;font-size:22px}
.mxqr{background:#fff;border-radius:18px;padding:14px;width:min(280px,80%);margin:8px auto 12px}.mxqr svg{display:block;width:100%;height:auto}
.mxurl{direction:ltr;text-align:center;font:500 14px ui-monospace,Menlo,monospace;color:var(--muted);overflow-wrap:anywhere}
.mxgames{display:grid;gap:14px;margin-top:8px}
.mxg{display:flex;gap:14px;align-items:center;text-align:start;width:100%;padding:16px;border-radius:20px;background:linear-gradient(135deg,rgba(247,168,58,.16),rgba(34,182,242,.08));border:1px solid rgba(247,168,58,.4);color:var(--ink);font:inherit;cursor:pointer}
.mxg .ic{flex:none;width:64px;height:64px;border-radius:18px;display:grid;place-items:center;background:radial-gradient(circle at 50% 40%,#ffe2a6,#f7a83a 72%)}
.mxg .ic svg{width:36px;height:36px}.mxg b{display:block;font:700 20px/1.3 var(--font)}.mxg span{color:var(--muted);font-size:15px;line-height:1.5}
.mxg .age{display:inline-block;margin-top:6px;font-size:12px;font-weight:700;color:var(--ktext);border:1px solid currentColor;border-radius:999px;padding:1px 10px}
#mxPlay{position:fixed;inset:0;z-index:90;display:none;flex-direction:column;background:radial-gradient(1200px 800px at 60% 30%,#0e2f52,#061525 75%);color:var(--ink)}
#mxPlay.on{display:flex}
#mxPlay .ph{display:flex;align-items:center;gap:10px;padding:10px max(14px,2vw);border-bottom:1px solid var(--line)}
#mxPlay .ph h2{flex:1;margin:0;font:700 clamp(18px,2vw,24px)/1.2 var(--font)}
#mxPlay .pb{flex:1;min-height:0;overflow:auto;position:relative}
.mxspot{position:fixed;z-index:85;border:3px solid #f7a83a;border-radius:22px;box-shadow:0 0 0 9999px rgba(2,8,18,.62);pointer-events:none;transition:all .35s var(--ease)}
.mxtour{position:fixed;z-index:86;width:min(440px,calc(100vw - 28px));background:linear-gradient(180deg,#13294a,#0c1e37);color:#edf3fb;border:1px solid rgba(255,255,255,.2);border-radius:24px;padding:20px 22px;box-shadow:0 20px 50px rgba(0,0,0,.45);transition:top .35s var(--ease),left .35s var(--ease)}
.mxtour .n{color:#22b6f2;font:700 15px var(--font);direction:ltr;display:inline-block}
.mxtour h3{margin:4px 0 6px;font:700 22px/1.35 var(--font)}.mxtour p{margin:0 0 16px;color:#c9d8ea;font-size:16px;line-height:1.6}
.mxtour .row{display:flex;align-items:center;justify-content:space-between;gap:12px}
.mxtour .dots{display:flex;gap:6px}.mxtour .dots i{width:8px;height:8px;border-radius:99px;background:rgba(255,255,255,.3);transition:width .3s}.mxtour .dots i.on{width:26px;background:#f7a83a}
.mxtour .skip{background:none;border:0;color:#c9d8ea;font:500 16px var(--font);padding:8px;cursor:pointer}
.mxtour .next{min-height:52px;padding:0 28px;border:0;border-radius:999px;background:linear-gradient(180deg,#f7c25a,#f2a23a);color:#1b1204;font:700 18px var(--font);cursor:pointer}
.mxtoast{position:fixed;left:50%;bottom:28px;translate:-50% 0;z-index:95;background:#0c1e37;color:#edf3fb;border:1px solid rgba(255,255,255,.2);border-radius:999px;padding:10px 20px;font:500 15px var(--font);box-shadow:0 10px 30px rgba(0,0,0,.35);opacity:0;transition:opacity .3s;pointer-events:none}
.mxtoast.on{opacity:1}
.start .alt{display:inline-block;min-width:4.5em;transition:opacity .25s}
.en{display:none!important}
html[lang=en] [data-only=ar],html[lang=ar] [data-only=en]{display:none!important}
/* ---------- light theme ---------- */
html[data-theme=light]{color-scheme:light;--bg:#eaf1f9;--panel:#fff;--panel-2:#e3ecf6;--fg:#0b2342;--raised:#e3ecf6;--ink:#0b2342;--muted:#4a6280;--line:#cfdcea;--ktext:#b9500d;--atext:#0a6aa3;
--gl-bg:linear-gradient(180deg,#ffffff,#f1f6fc);--gl-hi:linear-gradient(transparent,transparent);--gl-bd:rgba(11,35,66,.16);--gl-sh:0 2px 8px rgba(11,35,66,.12);
--g-card:linear-gradient(165deg,#ffffff,#f5f9fd);--g-bd:rgba(11,35,66,.12);--g-sh:0 8px 24px rgba(11,35,66,.08)}
html[data-theme=light] body{background:var(--bg);color:var(--ink)}
html[data-theme=light] #attract,html[data-theme=light] #age,html[data-theme=light] #kids,html[data-theme=light] #mxPlay{background:radial-gradient(1200px 800px at 62% 35%,#ffffff,#d9e7f5 75%)!important}
html[data-theme=light] #attract h1,html[data-theme=light] #age h2{color:#0b2342!important;text-shadow:none!important}
html[data-theme=light] #attract p{color:#4a6280!important}
html[data-theme=light] .agc{color:#0b2342!important;background:#fff!important}
html[data-theme=light] .top,html[data-theme=light] #app>header{background:rgba(255,255,255,.92)!important;border-color:var(--line)!important}
html[data-theme=light] .bubble{background:#fff!important;color:#0b2342!important}
html[data-theme=light] .choices button:not(.go){color:#0b2342!important}
html[data-theme=light] .yr{color:#0b2342!important;background:#fff!important;border-color:#cfdcea!important}
html[data-theme=light] .modal .card,html[data-theme=light] .mxc,html[data-theme=light] .modal>.card{background:#fff!important;color:#0b2342!important}
html[data-theme=light] .mxg{background:linear-gradient(135deg,#fff4e2,#eaf6fd)}
html[data-theme=light] svg text[fill="#a7bbd2"]{fill:#4a6280}
html[data-theme=light] svg line[stroke="#1f3b5e"]{stroke:#d5e1ee}
html[data-theme=light] img[src="/logo.png"]{filter:brightness(0) invert(12%) sepia(55%) saturate(1900%) hue-rotate(196deg)}
html[data-theme=light] #panel{background:#fff!important}
html[data-theme=light] .bar{background:#e3ecf6}
.top:not([hidden])~.screen{top:var(--mxTop,73px)}
html[data-theme=light] .chip{background:#fff!important;color:#0b2342}
html[data-theme=light] #kid .bubble b{color:#0a6aa3}

/* ---------- shared game look ---------- */
.gw{max-width:1100px;margin:0 auto;padding:clamp(14px,2.5vw,28px);display:flex;flex-direction:column;gap:16px}
.gtop{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between}
.gpill{display:inline-flex;align-items:center;gap:8px;border-radius:999px;padding:8px 16px;background:var(--gl-hi),var(--gl-bg);border:1px solid var(--gl-bd);font:700 16px var(--font)}
.gpill b{font-size:20px;direction:ltr;unicode-bidi:isolate}
.gcard{background:var(--g-card);border:1px solid var(--g-bd);box-shadow:var(--g-sh);border-radius:24px;padding:16px 18px}
.gbig{min-height:58px;padding:0 28px;border:0;border-radius:999px;background:var(--orange);color:#fff;font:700 19px var(--font);cursor:pointer;box-shadow:0 7px 0 rgba(0,0,0,.18)}
.gbig:active{transform:translateY(5px);box-shadow:0 2px 0 rgba(0,0,0,.18)}.gbig[disabled]{opacity:.45;cursor:default}
.gsec{min-height:54px;padding:0 22px;border-radius:999px;font:700 17px var(--font);color:var(--ink);background:var(--gl-hi),var(--gl-bg);border:1px solid var(--gl-bd);cursor:pointer}
.gtip{font-size:clamp(16px,1.4vw,19px);line-height:1.6}.gtip b{color:var(--ktext)}
.gres{max-width:620px;margin:6vh auto 0;text-align:center;display:flex;flex-direction:column;gap:14px;align-items:center}
.gres .stars{display:flex;gap:10px}.gres .stars svg{width:62px;height:62px}
.gres h3{margin:0;font:700 clamp(26px,3vw,36px)/1.3 var(--font)}.gres p{margin:0;font-size:18px;line-height:1.7}
.gres .row{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:6px}
.gres .learn{background:linear-gradient(135deg,rgba(247,168,58,.18),rgba(34,182,242,.1));border:1px solid rgba(247,168,58,.4);border-radius:20px;padding:14px 18px;text-align:start}
@keyframes gpop{from{transform:scale(.6);opacity:0}}
`;
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

/* ---------- icons ---------- */
var I={
 home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 11 12 4l8.5 7"/><path d="M6 9.5V20h4.5v-5.5h3V20H18V9.5"/></svg>',
 help:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9.5"/><path d="M9.3 9.2a2.8 2.8 0 1 1 3.9 2.6c-.8.4-1.2 1-1.2 1.9v.5"/><circle cx="12" cy="17.3" r=".6" fill="currentColor"/></svg>',
 qr:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1.5"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1.5"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1.5"/><path d="M14 14h2.5v2.5H14zM18 18h2.5v2.5H18zM14 18.5h1.5M18.5 14h2"/></svg>',
 sound:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M4 9.5h3.5L12 5.5v13L7.5 14.5H4z"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>',
 mute:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M4 9.5h3.5L12 5.5v13L7.5 14.5H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>',
 moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>',
 sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>',
 game:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 8h10a4.5 4.5 0 0 1 4.4 5.5l-.8 3.3a2.3 2.3 0 0 1-3.9 1L15 16H9l-1.7 1.8a2.3 2.3 0 0 1-3.9-1l-.8-3.3A4.5 4.5 0 0 1 7 8z"/><path d="M8 11v3M6.5 12.5h3"/><circle cx="16" cy="11.5" r=".7" fill="currentColor"/><circle cx="17.5" cy="13.5" r=".7" fill="currentColor"/></svg>',
 back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'
};
MX.icons=I;

/* ---------- helpers ---------- */
function el(h){var d=document.createElement("div");d.innerHTML=h.trim();return d.firstChild}
function toast(msg){var t=document.querySelector(".mxtoast");if(!t){t=el('<div class="mxtoast" role="status"></div>');document.body.appendChild(t)}t.textContent=msg;t.classList.add("on");clearTimeout(t._t);t._t=setTimeout(function(){t.classList.remove("on")},2600)}
MX.toast=toast;
MX.i18n=function(root){(root||document).querySelectorAll("[data-ar]").forEach(function(n){var v=n.getAttribute(MX.lang==="en"?"data-en":"data-ar");if(v!=null)n.textContent=v});
 (root||document).querySelectorAll("[data-ar-label]").forEach(function(n){n.setAttribute("aria-label",MX.lang==="en"?n.getAttribute("data-en-label"):n.getAttribute("data-ar-label"))})};

/* ---------- language ---------- */
MX.setLang=function(l,silent){MX.lang=l;MX._log&&MX._log.lang(l);LS.set("mx-lang",l);var h=document.documentElement;h.lang=l;h.dir=l==="en"?"ltr":"rtl";
 try{var u=new URL(location.href);u.searchParams.set("lang",l);history.replaceState(null,"",u)}catch(e){}
 if(MX.cfg){document.title=MX.L(MX.cfg.title)}
 MX.i18n();paintBars();if(!silent)MX._lang.forEach(function(f){f(l)})};
MX.onLang=function(f){MX._lang.push(f)};

/* ---------- theme ---------- */
MX.setTheme=function(t){MX.theme=t;LS.set("mx-theme",t);document.documentElement.dataset.theme=t;paintBars();if(MX.cfg&&MX.cfg.onTheme)MX.cfg.onTheme(t)};

/* ---------- music ---------- */
var audio=null,musicOn=LS.get("mx-music")==="1";
function music(on){musicOn=on;MX._log&&MX._log.music(on);LS.set("mx-music",on?"1":"0");
 if(on){if(!audio){audio=new Audio("/music/track.mp3");audio.loop=true;audio.volume=.35;audio.addEventListener("error",function(){musicOn=false;LS.set("mx-music","0");paintBars();toast(MX.t("الموسيقى قادمة قريبا","Music is coming soon"))})}
  var p=audio.play();if(p&&p.catch)p.catch(function(){})}
 else if(audio)audio.pause();paintBars()}
document.addEventListener("pointerdown",function f(){if(musicOn&&(!audio||audio.paused))music(true);document.removeEventListener("pointerdown",f)},{once:true});

/* ---------- QR ---------- */
function shareUrl(){var u=new URL(location.origin+location.pathname);u.searchParams.set("lang",MX.lang);u.searchParams.set("src","qr");return u.href}
function loadQR(cb){if(window.qrcode)return cb();var s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js";s.onload=function(){cb()};s.onerror=function(){cb(true)};document.head.appendChild(s)}
function openQR(){MX._log&&MX._log.qr();var m=modal("mxQR");var url=shareUrl();
 m.querySelector(".mxc").innerHTML='<button class="mxx mxb" data-x aria-label="'+MX.t("إغلاق","Close")+'">×</button><h2>'+MX.t("خذ التجربة معك","Take it home")+'</h2><p>'+MX.t("امسح الرمز بكاميرا الجوال لتكمل الاستكشاف من البيت، في أي وقت.","Scan the code with a phone camera to keep exploring at home, any time.")+'</p><div class="mxqr" id="mxQRbox"></div><div class="mxurl">'+url.replace(/^https?:\/\//,"")+'</div>';
 wire(m);loadQR(function(err){var b=document.getElementById("mxQRbox");if(err||!window.qrcode){b.textContent=url;return}var qr=qrcode(0,"M");qr.addData(url);qr.make();b.innerHTML=qr.createSvgTag({cellSize:8,margin:2,scalable:true})})}

/* ---------- modal plumbing ---------- */
function modal(id){var m=document.getElementById(id);if(!m){m=el('<div class="mxm" id="'+id+'" role="dialog" aria-modal="true"><div class="mxc"></div></div>');document.body.appendChild(m);m.addEventListener("click",function(e){if(e.target===m)m.classList.remove("on")})}m.classList.add("on");return m}
function wire(m){m.querySelectorAll("[data-x]").forEach(function(b){b.onclick=function(){m.classList.remove("on")}})}
document.addEventListener("keydown",function(e){if(e.key==="Escape"){document.querySelectorAll(".mxm.on").forEach(function(m){m.classList.remove("on")});if(tourOn)endTour()}});

/* ---------- challenges ---------- */
function openGames(){MX._log&&MX._log.ch();var g=(MX.cfg&&MX.cfg.games)||[];var m=modal("mxGames");
 m.querySelector(".mxc").innerHTML='<button class="mxx mxb" data-x aria-label="'+MX.t("إغلاق","Close")+'">×</button><h2>'+MX.t("التحديات","Challenges")+'</h2><p>'+MX.t("العب وتعلم. اختر تحديا:","Play and learn. Pick a challenge:")+'</p><div class="mxgames">'+g.map(function(x,i){return '<button class="mxg" data-g="'+i+'"><span class="ic">'+(x.icon||I.game)+'</span><span><b>'+MX.L(x.name)+'</b><span>'+MX.L(x.desc)+'</span><br><span class="age">'+MX.t("من 7 إلى 15 سنة","Ages 7 to 15")+'</span></span></button>'}).join("")+'</div>';
 wire(m);m.querySelectorAll("[data-g]").forEach(function(b){b.onclick=function(){m.classList.remove("on");play(g[+b.dataset.g])}})}
var cur=null;
function play(game){MX._log&&MX._log.play(game);var p=document.getElementById("mxPlay");if(!p){p=el('<section id="mxPlay" aria-modal="true" role="dialog"><div class="ph"><h2></h2><button class="mxb" id="mxPlayX"></button></div><div class="pb"></div></section>');document.body.appendChild(p)}
 cur=game;p.querySelector("h2").textContent=MX.L(game.name);var x=p.querySelector("#mxPlayX");x.innerHTML=I.back+'<span class="lbl">'+MX.t("خروج","Exit")+'</span>';x.onclick=closePlay;
 var body=p.querySelector(".pb");body.innerHTML="";p.classList.add("on");if(cur._stop)cur._stop();cur._stop=game.start(body,{done:closePlay,again:function(){play(game)},more:function(){closePlay();openGames()}})||null}
function closePlay(){var p=document.getElementById("mxPlay");if(cur&&cur._stop){cur._stop();cur._stop=null}if(p)p.classList.remove("on");cur=null}
MX.openGames=openGames;MX.closePlay=closePlay;


/* ---------- result screen ---------- */
var STAR=function(on,i){return '<svg viewBox="0 0 24 24" style="animation:gpop .5s '+(i*.15)+'s var(--spring) both"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" fill="'+(on?"#ffc43d":"rgba(150,170,195,.35)")+'" stroke="'+(on?"#e08a10":"none")+'" stroke-width="1"/></svg>'};
MX.result=function(body,o,api){MX._log&&MX._log.res(o.stars);body.innerHTML='<div class="gres"><div class="stars">'+[0,1,2].map(function(i){return STAR(i<o.stars,i)}).join("")+'</div><h3>'+o.title+'</h3><p>'+o.text+'</p>'+(o.learn?'<div class="learn"><b>'+MX.t("ماذا تعلمنا؟","What did we learn?")+'</b><br>'+o.learn+'</div>':"")+'<div class="row"><button class="gbig" data-r="again">'+MX.t("العب مرة أخرى","Play again")+'</button><button class="gsec" data-r="more">'+MX.t("تحديات أخرى","More challenges")+'</button><button class="gsec" data-r="done">'+MX.t("العودة للاستكشاف","Back to exploring")+'</button></div></div>';
 body.querySelectorAll("[data-r]").forEach(function(b){b.onclick=function(){api[b.dataset.r]()}})};

/* ---------- orientation tour ---------- */
var tourOn=false,tSteps=[],tI=0,spot=null,card=null;
MX.tour=function(view,force){var all=MX.cfg&&MX.cfg.tour;if(!all||!all[view])return;var key="mx-tour-"+MX.cfg.id+"-"+view;if(!force&&LS.get(key))return;LS.set(key,"1");tSteps=all[view];tI=0;tourOn=true;MX._log&&MX._log.tour("shown");
 if(!spot){spot=el('<div class="mxspot" aria-hidden="true"></div>');card=el('<div class="mxtour" role="dialog" aria-live="polite"></div>');document.body.appendChild(spot);document.body.appendChild(card)}
 spot.style.display=card.style.display="block";setTimeout(drawTour,60)};
function drawTour(){var s=tSteps[tI],t=s.sel?document.querySelector(s.sel):null,r=t&&t.getBoundingClientRect(),vw=innerWidth,vh=innerHeight;
 if(!r||!r.width){r={left:vw/2-1,top:vh/2-1,width:2,height:2};spot.style.opacity=0}else spot.style.opacity=1;
 var pad=8;spot.style.left=(r.left-pad)+"px";spot.style.top=(r.top-pad)+"px";spot.style.width=(r.width+pad*2)+"px";spot.style.height=(r.height+pad*2)+"px";
 var n=tSteps.length,last=tI===n-1;
 card.innerHTML='<span class="n">'+(tI+1)+' / '+n+'</span><h3>'+MX.L(s.t)+'</h3><p>'+MX.L(s.d)+'</p><div class="row"><button class="next">'+(last?MX.t("يلا نبدأ","Let's go"):MX.t("التالي","Next"))+'</button><span class="dots">'+tSteps.map(function(_,i){return '<i class="'+(i===tI?"on":"")+'"></i>'}).join("")+'</span><button class="skip">'+MX.t("تخطي","Skip")+'</button></div>';
 card.querySelector(".next").onclick=function(){if(last){MX._log&&MX._log.tour("completed");endTour()}else{tI++;drawTour()}};card.querySelector(".skip").onclick=function(){MX._log&&MX._log.tour("skipped");endTour()};
 var cw=card.offsetWidth,ch=card.offsetHeight,big=r.height>vh*.55,top;
 if(big)top=Math.min(vh-ch-16,Math.max(16,r.top+r.height/2-ch/2));else if(r.top+r.height+pad+ch+24<vh)top=r.top+r.height+pad+14;else top=Math.max(16,r.top-pad-ch-14);
 var left=Math.min(vw-cw-14,Math.max(14,r.left+r.width/2-cw/2));card.style.top=top+"px";card.style.left=left+"px";card.querySelector(".next").focus()}
function endTour(){tourOn=false;if(spot){spot.style.display=card.style.display="none"}}
addEventListener("resize",function(){if(tourOn)drawTour()});

/* ---------- toolbars ---------- */
var bars=[];
function bar(full){var b=el('<div class="mxbar"></div>');
 var h='';
 if(!MX.cfg||MX.cfg.id!=="hub")h+='<button class="mxb" data-a="home">'+I.home+(full?'<span class="lbl"></span>':'')+'</button>';
 if(full)h+='<button class="mxb gold" data-a="games">'+I.game+'<span class="lbl">'+'</span></button>';
 h+='<button class="mxb" data-a="lang"></button><button class="mxb" data-a="theme"></button><button class="mxb blue" data-a="music"></button>';
 if(full)h+='<button class="mxb" data-a="qr">'+I.qr+'</button><button class="mxb" data-a="tour">'+I.help+'</button>';
 b.innerHTML=h;b.addEventListener("click",function(e){var a=e.target.closest("[data-a]");if(!a)return;var k=a.dataset.a;
  if(k==="home"){var u=new URL(location.origin+"/");u.searchParams.set("lang",MX.lang);if(FROM==="QR")u.searchParams.set("src","qr");location.href=u.href}else if(k==="lang")MX.setLang(MX.lang==="ar"?"en":"ar");else if(k==="theme")MX.setTheme(MX.theme==="dark"?"light":"dark");else if(k==="music")music(!musicOn);
  else if(k==="qr")openQR();else if(k==="games")openGames();else if(k==="tour"&&MX.view)MX.tour(MX.view,true)});
 bars.push(b);return b}
function paintBars(){bars.forEach(function(b){b.querySelectorAll("[data-a]").forEach(function(a){var k=a.dataset.a;
 if(k==="home"){var l=a.querySelector(".lbl");if(l)l.textContent=MX.t("الرئيسية","Home");a.setAttribute("aria-label",MX.t("العودة إلى قائمة المستكشفات","Back to all explorers"))}
 else if(k==="lang"){a.textContent=MX.lang==="ar"?"EN":"ع";a.setAttribute("aria-label",MX.lang==="ar"?"English":"العربية")}
 else if(k==="theme"){a.innerHTML=MX.theme==="dark"?I.moon:I.sun;a.setAttribute("aria-label",MX.t("الوضع الفاتح أو الداكن","Light or dark mode"))}
 else if(k==="music"){a.innerHTML=musicOn?I.sound:I.mute;a.classList.toggle("blue",musicOn);a.setAttribute("aria-label",MX.t("الموسيقى","Music"))}
 else if(k==="games"){a.querySelector(".lbl").textContent=MX.t("التحديات","Challenges");a.setAttribute("aria-label",MX.t("التحديات","Challenges"))}
 else if(k==="qr")a.setAttribute("aria-label",MX.t("خذ التجربة معك","Take it home"));
 else if(k==="tour")a.setAttribute("aria-label",MX.t("كيف أستخدم التجربة؟","How to use this"))})})}

/* ---------- alternating start button ---------- */
MX.startLang=function(){return MX._sl||MX.lang};
function startBtn(b){if(!b)return;var w=["ar","en"],i=0;MX._sl="ar";b.innerHTML='<span class="alt">ابدأ</span>';var s=b.firstChild;
 setInterval(function(){i=1-i;s.style.opacity=0;setTimeout(function(){MX._sl=w[i];s.textContent=w[i]==="ar"?"ابدأ":"Start";s.style.opacity=1},250)},1800)}

/* ---------- init ---------- */
MX.init=function(cfg){MX.cfg=cfg;
 var top=document.querySelector(cfg.header||".top");if(top){var b=bar(true);var anchor=top.querySelector(cfg.before||"#howBtn");if(anchor)top.insertBefore(b,anchor);else top.appendChild(b)}
 var corner=el('<div id="mxCorner"></div>');corner.appendChild(bar(false));document.body.appendChild(corner);
 var vis=function(){corner.style.display=(cfg.cornerVisible?cfg.cornerVisible():(top&&top.hidden))?"block":"none"};
 if(top)new MutationObserver(vis).observe(top,{attributes:true,attributeFilter:["hidden"]});MX.refreshCorner=vis;vis();
 startBtn(document.querySelector(cfg.start||"#startBtn"));
 if(top&&window.ResizeObserver)new ResizeObserver(function(){if(top.offsetHeight)document.documentElement.style.setProperty("--mxTop",top.offsetHeight+"px")}).observe(top);
 MX.setLang(MX.lang,true);paintBars();watchAttract()};
MX.enter=function(view){MX.view=view;MX._log&&MX._log.age(view);setTimeout(function(){MX.tour(view)},500)};
/* ---------- visitor log (Google Sheet), offline queue ---------- */
var LOG_URL=(window.MX_LOG_URL||"https://script.google.com/macros/s/AKfycbxri0v7MPvyQ3bL4jUJu6i6Mp_tZRtW2j3eZodi9yKukWavpx-uV3kLz4l1bDZ-r27N/exec").trim(),LOG_ON=/^https:\/\/script\.google(usercontent)?\.com\//.test(LOG_URL),LVER="2026-12-20";
var QK="mx-visit-queue-v1",V=null,flushing=false,Q=new URLSearchParams(location.search);
var qGet=function(){try{return JSON.parse(localStorage.getItem(QK))||[]}catch(e){return[]}},qPut=function(a){try{localStorage.setItem(QK,JSON.stringify(a.slice(-800)))}catch(e){}};
var DEV=(matchMedia("(pointer:coarse)").matches&&Math.min(screen.width,screen.height)<820)?"phone":"screen",FROM=Q.get("src")==="qr"?"QR":"direct";
function vNew(){var c=MX.cfg||{};if(!c.id)return;V={id:Date.now().toString(36)+Math.random().toString(36).slice(2,7),t0:Date.now(),last:Date.now(),lang0:MX.startLang(),lang:MX.startLang(),age:"",ageSw:0,touch:0,tour:"",music:0,qr:0,ch:0,games:[],story:0}}
function vEnd(how){if(!V)return;var v=V;V=null;if(v.touch<2&&!v.age)return;var c=MX.cfg||{},ex=(c.title&&c.title.en)||c.id;
 var fin=v.games.filter(function(g){return g.done}),best=fin.reduce(function(m,g){return Math.max(m,g.stars)},0);
 var rec={id:v.id,explorer:ex,dev:DEV,from:FROM,start:v.t0,end:v.last,min:Math.round((v.last-v.t0)/600)/100,lang0:v.lang0,lang:v.lang,langSw:v.lang!==v.lang0?1:0,
  age:v.age||"not chosen",ageSw:v.ageSw,touch:v.touch,theme:MX.theme,tour:v.tour||"not shown",music:v.music,qr:v.qr,ch:v.ch,gN:v.games.length,gDone:fin.length,best:fin.length?best:"",story:v.story,how:how,ver:LVER,
  games:v.games.map(function(g){return{game:g.name,start:g.t0,sec:Math.round(((g.t1||v.last)-g.t0)/1000),done:g.done,stars:g.done?g.stars:"",lang:g.lang,age:v.age||"not chosen"}})};
 var q=qGet();q.push(rec);qPut(q);flush()}
function flush(){if(!LOG_ON||flushing||!navigator.onLine)return;var q=qGet();if(!q.length)return;flushing=true;var batch=q.slice(0,40);
 fetch(LOG_URL,{method:"POST",mode:"no-cors",keepalive:batch.length<12,headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({visits:batch})})
  .then(function(){var ids={};batch.forEach(function(b){ids[b.id]=1});qPut(qGet().filter(function(r){return!ids[r.id]}))}).catch(function(){}).then(function(){flushing=false})}
addEventListener("online",flush);setInterval(flush,90000);setTimeout(flush,4000);
addEventListener("pagehide",function(){vEnd("left")});
addEventListener("pointerdown",function(e){var a=document.getElementById("attract");if(a&&a.contains(e.target)){vEnd("new");vNew();return}if(!V)return;V.touch++;V.last=Date.now()},{capture:true,passive:true});
function watchAttract(){var a=document.getElementById("attract");if(!a)return;new MutationObserver(function(){if(a.classList.contains("on")&&V)vEnd(V.last-Date.now()<-60000?"idle":"back to start")}).observe(a,{attributes:true,attributeFilter:["class"]})}
MX.mark=function(k){if(!V)return;if(k==="story")V.story=1};
var L_={
 lang:function(l){if(V)V.lang=l},
 age:function(view){if(!V)return;var a=view==="kids"?"under 15":view==="adults"?"15 and over":"";if(!a)return;if(V.age&&V.age!==a)V.ageSw++;V.age=a},
 tour:function(st){if(V&&(st!=="shown"||!V.tour))V.tour=st},
 music:function(on){if(V&&on)V.music=1},qr:function(){if(V)V.qr=1},ch:function(){if(V)V.ch++},
 play:function(g){if(V)V.games.push({name:(g.name&&g.name.en)||g.id,t0:Date.now(),done:0,stars:0,lang:MX.lang})},
 res:function(stars){if(!V||!V.games.length)return;var g=V.games[V.games.length-1];if(!g.done){g.done=1;g.stars=stars||0;g.t1=Date.now()}}};
MX._log=L_;

})();
