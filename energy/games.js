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
 function draw(){var y=YEARS[turn],r=sim(turn),left=PTS-added.length;
  body.innerHTML='<div class="gw"><div class="gtop"><span class="gpill">'+T("السنة","Year")+' <b>'+y+'</b></span><span class="gpill">'+T("مشاريع متبقية","Projects left")+' <b>'+left+'</b></span><span class="gpill">'+T("الطاقة المتجددة","Renewables")+' <b>'+Math.round(r.share*100)+'%</b></span></div>'+
  '<div class="bg-grid"><div class="gcard"><div class="bg-build">'+["sol","win","bat","gas"].map(function(k){return '<button class="bg-b" data-k="'+k+'"'+(left?"":" disabled")+'><span class="ic" style="background:'+COL[k]+'">'+IC[k]+'</span><b>'+MX.L({ar:NAME[k][0],en:NAME[k][1]})+'</b><small>'+MX.L({ar:DESC[k][0],en:DESC[k][1]})+'</small><span class="cnt">× '+have[k]+'</span></button>'}).join("")+'</div><div style="display:flex;gap:10px;justify-content:center;margin-top:12px"><button class="gsec" id="bgU"'+(added.length?"":" disabled")+'>'+T("تراجع","Undo")+'</button><button class="gbig" id="bgRun">'+(y===2030?T("شغل سنة 2030","Run 2030"):T("شغل السنة","Run the year"))+'</button></div></div>'+
  '<div class="gcard bg-bars"><div class="bg-msg" id="bgMsg">'+msg(r)+'</div>'+bars(r)+'<div class="bg-leg"><span><i style="background:'+COL.sol+'"></i>'+T("شمس","Sun")+'</span><span><i style="background:'+COL.win+'"></i>'+T("رياح","Wind")+'</span><span><i style="background:'+COL.bat+'"></i>'+T("بطارية","Battery")+'</span><span><i style="background:'+COL.gas+'"></i>'+T("غاز","Gas")+'</span><span><i style="background:#fff;width:4px"></i>'+T("حاجة البيوت","What homes need")+'</span></div>'+
  '<div><small style="color:var(--muted)">'+T("الهدف 50% متجددة في 2030","Goal: 50% renewable in 2030")+'</small><div class="bg-gauge"><i style="width:'+(r.share*100)+'%"></i><s></s></div></div>'+city(r)+'</div></div></div>';
  body.querySelectorAll(".bg-b").forEach(function(b){b.onclick=function(){if(added.length>=PTS)return;var k=b.dataset.k;have[k]++;added.push(k);draw()}});
  body.querySelector("#bgU").onclick=function(){var k=added.pop();if(k){have[k]--;draw()}};
  body.querySelector("#bgRun").onclick=function(){run(r)}}
 function msg(r){if(!r.okNight&&!r.okDay)return T("<b>انتبه!</b> بعض البيوت ستبقى مظلمة في النهار والليل.","<b>Careful!</b> Some homes will be dark by day and by night.");
  if(!r.okDay)return T("<b>انتبه!</b> كهرباء النهار لا تكفي كل البيوت.","<b>Careful!</b> Daytime power is not enough for every home.");
  if(!r.okNight)return T("<b>انتبه!</b> في الليل لا توجد شمس، وبعض البيوت ستظلم. جرب الرياح أو البطاريات.","<b>Careful!</b> There is no sun at night and some homes will go dark. Try wind or batteries.");
  return T("كل البيوت مضاءة. الخط الأبيض هو ما تحتاجه البيوت.","Every home is lit. The white line is what homes need.")}
 function run(r){if(!r.okDay||!r.okNight)black++;lastRes=r;
  var m=body.querySelector("#bgMsg");m.innerHTML=(r.okDay&&r.okNight?T("<b>سنة ناجحة!</b> ","<b>A good year!</b> "):T("<b>انقطاع!</b> ","<b>Blackout!</b> "))+T("نسبة الطاقة المتجددة "+Math.round(r.share*100)+"%.","Renewables were "+Math.round(r.share*100)+"%.");
  body.querySelectorAll(".bg-b,#bgRun,#bgU").forEach(function(b){b.disabled=true});
  setTimeout(function(){turn++;added=[];if(turn>=YEARS.length)end();else{have.gas=Math.max(0,have.gas-1);draw();var mm=body.querySelector('#bgMsg');mm.innerHTML=T('<b>خبر:</b> أغلقت محطة غاز قديمة، والبيوت تزيد. ','<b>News:</b> an old gas plant has closed, and there are more homes. ')+mm.innerHTML}},1600)}
 function end(){var r=lastRes,p=Math.round(r.share*100),lit=r.okDay&&r.okNight,stars=(p>=50&&lit?3:p>=40&&lit?2:1);if(black>2&&stars>1)stars--;
  MX.result(body,{stars:stars,title:p>=50&&lit?T("وصلت إلى هدف 2030!","You hit the 2030 goal!"):T("وصلت إلى "+p+"% متجددة","You reached "+p+"% renewables"),
   text:T("في 2030 جاءت <b>"+p+"%</b> من الكهرباء من الشمس والرياح"+(lit?"، وكل البيوت مضاءة.":"، لكن بعض البيوت أظلمت.")+(black?" مرات الانقطاع: "+black+".":""),"In 2030, <b>"+p+"%</b> of the electricity came from sun and wind"+(lit?", and every home was lit.":", but some homes went dark.")+(black?" Blackouts: "+black+".":"")),
   learn:T("الشمس تنتج في النهار فقط، والرياح تعمل نهارا وليلا، والبطاريات تنقل طاقة الشمس إلى الليل. لهذا تبني المملكة مزيجا من المحطات الشمسية ومزارع الرياح والتخزين، وتهدف إلى أن تأتي نحو نصف الكهرباء من الطاقة المتجددة بحلول 2030.","Solar only makes power in the daytime, wind works day and night, and batteries carry the sun's energy into the night. That is why the Kingdom is building a mix of solar plants, wind farms and storage, aiming for about half its electricity from renewables by 2030.")},api)}
 intro();
}
window.MX_GAMES=[
 {id:"grid",name:{ar:"ابن شبكة 2030",en:"Build the 2030 grid"},desc:{ar:"اختر بين الشمس والرياح والبطاريات والغاز لتصل إلى 50% طاقة متجددة دون أن تظلم البيوت.",en:"Choose sun, wind, batteries and gas to reach 50% renewables without any home going dark."},
  icon:'<svg viewBox="0 0 24 24" fill="none" stroke="#1b1204" stroke-width="2"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',start:function(b,api){return grid(b,api)}}
];
})();
