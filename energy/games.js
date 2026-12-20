/* Challenge for "The Kingdom's energy across time": Build the 2030 grid */
(function(){
"use strict";
var T=function(a,e){return MX.t(a,e)};
var css=`
.bg-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px}
@media(max-width:860px){.bg-grid{grid-template-columns:1fr}}
.bg-build{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.bg-b{display:flex;flex-direction:column;align-items:center;gap:4px;padding:12px 8px;border-radius:20px;border:2px solid var(--g-bd);background:var(--g-card);color:var(--ink);font:inherit;cursor:pointer;transition:transform .14s var(--ease)}
.bg-b:active{transform:scale(.95)}.bg-b[disabled]{opacity:.4;cursor:default}
.bg-b .ic{width:54px;height:54px;border-radius:16px;display:grid;place-items:center}.bg-b .ic svg{width:34px;height:34px}
.bg-b b{font-size:17px}.bg-b small{font-size:13px;color:var(--muted);text-align:center;line-height:1.4}
.bg-b .cnt{font:700 15px var(--font);direction:ltr;border-radius:999px;padding:0 10px;background:rgba(255,255,255,.1)}
.bg-bars{display:grid;gap:14px}
.bg-row{display:grid;grid-template-columns:70px minmax(0,1fr);gap:10px;align-items:center}
.bg-track{direction:ltr;position:relative;height:42px;border-radius:12px;background:rgba(255,255,255,.06);overflow:visible;display:flex}
html[data-theme=light] .bg-track{background:#e3ecf6}
.bg-track i{display:block;height:100%;transition:width .6s var(--ease)}.bg-track i:first-child{border-radius:12px 0 0 12px}
.bg-dem{position:absolute;top:-6px;bottom:-6px;width:4px;border-radius:2px;background:#fff;box-shadow:0 0 0 2px #071427;transition:left .6s var(--ease)}
html[data-theme=light] .bg-dem{background:#0b2342;box-shadow:0 0 0 2px #fff}
.bg-leg{display:flex;flex-wrap:wrap;gap:12px;font-size:14px;color:var(--muted)}.bg-leg i{display:inline-block;width:14px;height:14px;border-radius:4px;vertical-align:-2px;margin-inline-end:6px}
.bg-gauge{height:22px;border-radius:999px;background:rgba(255,255,255,.08);position:relative;overflow:hidden}
html[data-theme=light] .bg-gauge{background:#e3ecf6}
.bg-gauge i{position:absolute;inset:0 auto 0 0;background:linear-gradient(90deg,#3fbf6a,#22b6f2);border-radius:999px;transition:width .6s var(--ease)}
.bg-gauge s{position:absolute;top:-4px;bottom:-4px;left:50%;width:3px;background:#ffd27a}
.bg-city{display:flex;gap:4px;flex-wrap:wrap;justify-content:center}.bg-city svg{width:30px;height:30px}
.bg-msg{font-size:17px;line-height:1.6;min-height:2em}.bg-msg b{color:var(--ktext)}
.bg-b[disabled]{opacity:1}.bg-b:hover{border-color:rgba(255,210,122,.6)}
.bg-b .plus{font:700 13px var(--font);color:#1b1204;background:#ffd27a;border-radius:999px;padding:2px 10px;margin-top:2px}
.bg-step{font-size:16px;line-height:1.6;margin:0 0 10px}.bg-step b{color:var(--ktext)}
.bg-slots{display:flex;gap:10px;justify-content:center;margin:0 0 12px}
.bg-slot{width:58px;height:58px;border-radius:18px;border:2px dashed rgba(255,255,255,.35);display:grid;place-items:center;background:none;padding:0;cursor:pointer;position:relative}
html[data-theme=light] .bg-slot{border-color:rgba(11,35,66,.35)}
.bg-slot.on{border-style:solid;border-color:transparent}.bg-slot.on svg{width:34px;height:34px}
.bg-slot.on::after{content:"×";position:absolute;top:-8px;inset-inline-end:-8px;width:22px;height:22px;border-radius:50%;background:#0b2342;color:#fff;font:700 15px/22px var(--font);border:2px solid #fff}
.bg-slots.shake{animation:bgshake .45s}@keyframes bgshake{20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}
.bg-need{display:grid;gap:8px;margin:4px 0 6px}.bg-need div{display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:16px;padding:8px 12px;border-radius:12px;background:rgba(255,255,255,.06)}
html[data-theme=light] .bg-need div{background:#eef3f9}
.bg-need .ok{color:#3fbf6a;font-weight:700}.bg-need .no{color:#ff7b6b;font-weight:700}.bg-need span{direction:ltr;unicode-bidi:isolate}
.bg-goals{display:grid;gap:6px;font-size:15px}.bg-goals div{display:flex;gap:8px;align-items:center}.bg-goals i{font-style:normal;font-weight:700;width:22px;text-align:center}
.gw.busy{pointer-events:none}
`;
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
var COL={sol:"#ffb23c",win:"#22b6f2",bat:"#3fbf6a",gas:"#8a93a0"};
var IC={
 sol:'<svg viewBox="0 0 24 24" fill="none" stroke="#1b1204" stroke-width="1.8"><circle cx="18" cy="5" r="2.5" fill="#fff3c4"/><path d="M3 18l3-8h12l3 8z" fill="#2f6fd0"/><path d="M8 10l-1 8M12 10v8M16 10l1 8M4.5 14h15"/></svg>',
 win:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M12 11v11M12 11l-7-4M12 11l7-4M12 11V3"/><circle cx="12" cy="11" r="1.5" fill="#fff"/></svg>',
 bat:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><rect x="4" y="6" width="15" height="12" rx="2"/><path d="M19 10h2v4h-2M9 9l-2 4h4l-2 4"/></svg>',
 gas:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M4 20V11l5 3V11l5 3V6h5v14z"/><path d="M16 4c0-1 1-2 2-2"/></svg>'};
var NAME={sol:["محطة شمسية","Solar plant"],win:["مزرعة رياح","Wind farm"],bat:["بطارية","Battery"],gas:["محطة غاز","Gas plant"]};
var DESC={sol:["+10 في النهار فقط","+10 by day only"],win:["+5 نهارا و+5 ليلا","+5 day and +5 night"],bat:["تحفظ 8 من طاقة الشمس لليل","Saves 8 of the sun's power for night"],gas:["+10 دائما، لكنها ليست متجددة","+10 always, but not renewable"]};
var YEARS=[2020,2022,2024,2026,2028,2030];
function house(on,night){return '<svg viewBox="0 0 24 24"><path d="M3 11.5L12 4l9 7.5V20H3z" fill="'+(on?(night?"#ffd27a":"#cfe3f5"):"rgba(110,125,145,.35)")+'" stroke="'+(on?"#f7a83a":"rgba(150,170,195,.5)")+'" stroke-width="1"/><rect x="10" y="14" width="4" height="6" fill="'+(on?"#8a5a12":"rgba(60,80,105,.6)")+'"/></svg>'}
function grid(body,api){
 var turn=0,have={sol:0,win:0,bat:0,gas:11},added=[],black=0,lastRes=null,PTS=3;
 function dem(k){return {day:100+8*k,night:80+6*k}}
 function sim(k){var d=dem(k),S=have.sol*10,B=have.bat*8,shift=Math.min(S,B),sd=S-shift,wd=have.win*5,wn=have.win*5;
  var renDay=Math.min(sd+wd,d.day),renNight=Math.min(wn+shift,d.night);
  var gas=have.gas*10,gasDay=Math.min(gas,d.day-renDay),gasNight=Math.min(gas,d.night-renNight);
  var solUsed=Math.min(sd,d.day),winN=Math.min(wn,d.night);
  return {d:d,day:{sol:solUsed,win:Math.max(0,renDay-solUsed),gas:gasDay,bat:0},night:{win:winN,bat:Math.max(0,renNight-winN),gas:gasNight,sol:0},
   share:(renDay+renNight)/(d.day+d.night),okDay:renDay+gasDay>=d.day-0.01,okNight:renNight+gasNight>=d.night-0.01}}
 function intro(){body.innerHTML='<div class="gw"><div class="gcard gtip">'+T("أنت مسؤول عن كهرباء المملكة من 2020 إلى 2030! كل سنتين يزيد عدد البيوت، ولك <b>3 مشاريع</b> تبنيها.<br>الهدف: أن يأتي <b>نصف الكهرباء من الطاقة المتجددة</b> في 2030، وأن تبقى <b>كل البيوت مضاءة في النهار والليل</b>.<br>تذكر: الشمس تعمل في النهار فقط!","You run the Kingdom's electricity from 2020 to 2030! Every two years more homes need power, and you get <b>3 projects</b> to build.<br>The goal: get <b>half the electricity from renewables</b> by 2030, and keep <b>every home lit by day and by night</b>.<br>Remember: the sun only works in the daytime!")+'</div><div style="text-align:center"><button class="gbig" id="bgGo">'+T("لنبدأ من 2020","Start in 2020")+'</button></div></div>';body.querySelector("#bgGo").onclick=draw}
 function bars(r){var mx=Math.max(160,r.d.day*1.15);function tr(o,dm){var keys=["sol","win","bat","gas"],h="";keys.forEach(function(k){if(o[k]>0)h+='<i style="width:'+(o[k]/mx*100)+'%;background:'+COL[k]+'"></i>'});return '<div class="bg-track">'+h+'<span class="bg-dem" style="left:calc('+(dm/mx*100)+'% - 2px)"></span></div>'}
  return '<div class="bg-row"><b>☀ '+T("نهار","Day")+'</b>'+tr(r.day,r.d.day)+'</div><div class="bg-row"><b>☾ '+T("ليل","Night")+'</b>'+tr(r.night,r.d.night)+'</div>'}
 function city(r){var n=12,dl=r.okDay?n:Math.floor(n*((r.day.sol+r.day.win+r.day.gas)/r.d.day)),nl=r.okNight?n:Math.floor(n*((r.night.win+r.night.bat+r.night.gas)/r.d.night));
  return '<div class="bg-city" aria-label="'+T("بيوت النهار","Daytime homes")+'">'+Array.from({length:n},function(_,i){return house(i<dl,false)}).join("")+'</div><div class="bg-city" aria-label="'+T("بيوت الليل","Night-time homes")+'">'+Array.from({length:n},function(_,i){return house(i<nl,true)}).join("")+'</div>'}
 function draw(){var y=YEARS[turn],r=sim(turn),left=PTS-added.length,lit=r.okDay&&r.okNight,p=Math.round(r.share*100);
  var dayHave=Math.round(r.day.sol+r.day.win+r.day.gas),nightHave=Math.round(r.night.win+r.night.bat+r.night.gas);
  var slots=[0,1,2].map(function(i){var k=added[i];return k?'<button class="bg-slot on" data-i="'+i+'" style="background:'+COL[k]+'" aria-label="'+T("إزالة","Remove")+'">'+IC[k]+'</button>':'<button class="bg-slot" data-i="'+i+'" aria-label="'+T("مكان فارغ","Empty slot")+'"></button>'}).join("");
  var step=left?T("<b>1.</b> اختر <b>"+left+"</b> "+(left===1?"مشروعا":"مشاريع")+" من البطاقات. <b>2.</b> اضغط <b>شغل السنة</b>.","<b>1.</b> Tap <b>"+left+"</b> more "+(left===1?"project":"projects")+" below. <b>2.</b> Press <b>Run the year</b>."):T("اخترت 3 مشاريع. اضغط <b>شغل السنة</b>، أو المس مشروعا في الأعلى لتغييره.","You picked 3 projects. Press <b>Run the year</b>, or tap a project above to swap it.");
  body.innerHTML='<div class="gw"><div class="gtop"><span class="gpill">'+T("السنة","Year")+' <b>'+y+'</b></span><span class="gpill">'+T("الطاقة المتجددة","Renewables")+' <b>'+p+'%</b></span><span class="gpill">'+T("الهدف","Goal")+' <b>50%</b> '+T("في 2030","by 2030")+'</span></div>'+
  '<div class="bg-grid"><div class="gcard"><p class="bg-step">'+step+'</p><div class="bg-slots" id="bgSlots">'+slots+'</div><div class="bg-build">'+["sol","win","bat","gas"].map(function(k){return '<button class="bg-b" data-k="'+k+'"><span class="ic" style="background:'+COL[k]+'">'+IC[k]+'</span><b>'+MX.L({ar:NAME[k][0],en:NAME[k][1]})+'</b><small>'+MX.L({ar:DESC[k][0],en:DESC[k][1]})+'</small><span class="cnt">'+T("لديك","You have")+' '+have[k]+'</span><span class="plus">+ '+T("أضف","Add")+'</span></button>'}).join("")+'</div><div style="display:flex;gap:10px;justify-content:center;margin-top:14px"><button class="gbig" id="bgRun">'+(y===2030?T("شغل سنة 2030","Run 2030"):T("شغل السنة","Run the year"))+'</button></div></div>'+
  '<div class="gcard bg-bars"><div class="bg-msg" id="bgMsg">'+msg(r)+'</div>'+
  '<div class="bg-need"><div><b>☀ '+T("النهار","Daytime")+'</b><span>'+dayHave+' / '+r.d.day+'</span><em class="'+(r.okDay?"ok":"no")+'" style="font-style:normal">'+(r.okDay?T("يكفي ✓","Enough ✓"):T("لا يكفي ✗","Not enough ✗"))+'</em></div><div><b>☾ '+T("الليل","Night")+'</b><span>'+nightHave+' / '+r.d.night+'</span><em class="'+(r.okNight?"ok":"no")+'" style="font-style:normal">'+(r.okNight?T("يكفي ✓","Enough ✓"):T("لا يكفي ✗","Not enough ✗"))+'</em></div></div>'+
  bars(r)+'<div class="bg-leg"><span><i style="background:'+COL.sol+'"></i>'+T("شمس","Sun")+'</span><span><i style="background:'+COL.win+'"></i>'+T("رياح","Wind")+'</span><span><i style="background:'+COL.bat+'"></i>'+T("بطارية","Battery")+'</span><span><i style="background:'+COL.gas+'"></i>'+T("غاز","Gas")+'</span><span><i style="background:#fff;width:4px;outline:1px solid #888"></i>'+T("حاجة البيوت","What homes need")+'</span></div>'+
  '<div><small style="color:var(--muted)">'+T("الطاقة المتجددة: "+p+"% من 50% المطلوبة","Renewables: "+p+"% of the 50% goal")+'</small><div class="bg-gauge"><i style="width:'+Math.min(100,r.share*100)+'%"></i><s></s></div></div>'+city(r)+'</div></div></div>';
  body.querySelectorAll(".bg-b").forEach(function(b){b.onclick=function(){if(added.length>=PTS){var sl=body.querySelector("#bgSlots");sl.classList.remove("shake");void sl.offsetWidth;sl.classList.add("shake");MX.toast(T("لديك 3 مشاريع فقط كل سنة. المس مشروعا في الأعلى لإزالته، أو اضغط شغل السنة.","You get 3 projects a year. Tap one above to remove it, or press Run the year."));return}var k=b.dataset.k;have[k]++;added.push(k);draw()}});
  body.querySelectorAll(".bg-slot.on").forEach(function(b){b.onclick=function(){var i=+b.dataset.i,k=added[i];added.splice(i,1);have[k]--;draw()}});
  body.querySelector("#bgRun").onclick=function(){run(r)}}
 function msg(r){if(!r.okNight&&!r.okDay)return T("<b>انتبه!</b> بعض البيوت ستبقى مظلمة في النهار والليل.","<b>Careful!</b> Some homes will be dark by day and by night.");
  if(!r.okDay)return T("<b>انتبه!</b> كهرباء النهار لا تكفي كل البيوت.","<b>Careful!</b> Daytime power is not enough for every home.");
  if(!r.okNight)return T("<b>انتبه!</b> في الليل لا توجد شمس، وبعض البيوت ستظلم. جرب الرياح أو البطاريات.","<b>Careful!</b> There is no sun at night and some homes will go dark. Try wind or batteries.");
  return T("كل البيوت مضاءة. الخط الأبيض هو ما تحتاجه البيوت.","Every home is lit. The white line is what homes need.")}
 function run(r){if(!r.okDay||!r.okNight)black++;lastRes=r;
  var m=body.querySelector("#bgMsg");m.innerHTML=(r.okDay&&r.okNight?T("<b>سنة ناجحة!</b> ","<b>A good year!</b> "):T("<b>انقطاع!</b> ","<b>Blackout!</b> "))+T("نسبة الطاقة المتجددة "+Math.round(r.share*100)+"%.","Renewables were "+Math.round(r.share*100)+"%.");
  body.querySelector(".gw").classList.add("busy");
  setTimeout(function(){var w=body.querySelector(".gw");if(w)w.classList.remove("busy");turn++;added=[];if(turn>=YEARS.length)end();else{have.gas=Math.max(0,have.gas-1);draw();var mm=body.querySelector('#bgMsg');mm.innerHTML=T('<b>خبر:</b> أغلقت محطة غاز قديمة، والبيوت تزيد. ','<b>News:</b> an old gas plant has closed, and there are more homes. ')+mm.innerHTML}},1600)}
 function end(){var r=lastRes,p=Math.round(r.share*100),lit=r.okDay&&r.okNight,stars=(p>=50&&lit?3:p>=40&&lit?2:1);if(black>2&&stars>1)stars--;
  MX.result(body,{stars:stars,title:p>=50&&lit?T("وصلت إلى هدف 2030!","You hit the 2030 goal!"):T("وصلت إلى "+p+"% متجددة","You reached "+p+"% renewables"),
   text:T("في 2030 جاءت <b>"+p+"%</b> من الكهرباء من الشمس والرياح"+(lit?"، وكل البيوت مضاءة.":"، لكن بعض البيوت أظلمت.")+(black?" مرات الانقطاع: "+black+".":""),"In 2030, <b>"+p+"%</b> of the electricity came from sun and wind"+(lit?", and every home was lit.":", but some homes went dark.")+(black?" Blackouts: "+black+".":"")),
   learn:T("الشمس تنتج في النهار فقط، والرياح تعمل نهارا وليلا، والبطاريات تنقل طاقة الشمس إلى الليل. لهذا تبني المملكة مزيجا من المحطات الشمسية ومزارع الرياح والتخزين، وتهدف إلى أن تأتي نحو نصف الكهرباء من الطاقة المتجددة بحلول 2030.","Solar only makes power in the daytime, wind works day and night, and batteries carry the sun's energy into the night. That is why the Kingdom is building a mix of solar plants, wind farms and storage, aiming for about half its electricity from renewables by 2030.")},api)}
 intro();
}
window.MX_GAMES=[
 {id:"grid",name:{ar:"أنشئ شبكة 2030",en:"Build the 2030 grid"},desc:{ar:"اختر بين الشمس والرياح والبطاريات والغاز لتصل إلى 50% طاقة متجددة دون أن تظلم البيوت.",en:"Choose sun, wind, batteries and gas to reach 50% renewables without any home going dark."},
  icon:'<svg viewBox="0 0 24 24" fill="none" stroke="#1b1204" stroke-width="2"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',start:function(b,api){return grid(b,api)}}
];
})();
