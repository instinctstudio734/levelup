(function(){
'use strict';
var KEY='levelup.v1';
var CATS=window.LU_CATS,XPS=window.LU_XP;
// ---- Monetization readiness (no payments, nothing blocks core features) ----
var MONET={packs:[/* future premium challenge packs: {id,titleAr,titleEn,challenges:[]} */],themes:[/* future cosmetic themes */],adSlots:{home:false,history:false}};
// ---- Build challenge list ----
var ALL=[];Object.keys(window.LU_CH).forEach(function(cat){window.LU_CH[cat].forEach(function(c){ALL.push({id:c[0],cat:cat,ar:c[1],en:c[2],dAr:c[3],dEn:c[4],min:c[5],diff:c[6],xp:XPS[c[6]]})})});
var BY={};ALL.forEach(function(c){BY[c.id]=c});
// ---- i18n ----
var T={
ar:{welcome:"أهلاً بك 👋",tag:"كل يوم تحدٍ جديد",home:"الرئيسية",cats:"الأقسام",ach:"الإنجازات",hist:"السجل",set:"الإعدادات",level:"المستوى",daily:"تحدي اليوم",random:"تحدٍ عشوائي",start:"ابدأ",complete:"أنجزت التحدي",done:"تم إنجازه",streak:"سلسلة الأيام",best:"أفضل سلسلة",days:"يوم",min:"دقيقة",xp:"نقطة",easy:"سهل",medium:"متوسط",hard:"صعب",all:"الكل",quick:"أقسام سريعة",recent:"آخر الإنجازات",seeAll:"عرض الكل",noAch:"أنجز أول تحدٍ لتحصل على أول شارة 🏅",noHist:"لا توجد تحديات منجزة بعد. ابدأ بتحدي اليوم!",share:"مشاركة الإنجاز",friend:"تحدَّ صديقاً",download:"تحميل الصورة",close:"إغلاق",lang:"اللغة",dark:"الوضع الداكن",sound:"الأصوات",notif:"إشعارات الإنجازات",notifD:"تنبيه عند فتح شارة أو ترقية مستوى",reset:"إعادة ضبط التقدم",resetD:"يحذف كل النقاط والسجل والشارات",about:"عن التطبيق",privacy:"الخصوصية",sure:"هل أنت متأكد؟",sureD:"سيتم حذف كل تقدمك نهائياً من هذا الجهاز ولا يمكن التراجع.",cancel:"إلغاء",yes:"نعم، احذف",resetDone:"تمت إعادة الضبط",levelUp:"ترقية مستوى!",reached:"وصلت إلى المستوى",unlocked:"شارة جديدة:",started:"بدأت التحدي، بالتوفيق!",finishAfter:"اضغط «أنجزت» عندما تنتهي",xpGain:"+{n} نقطة",thanks:"أحسنت!",complDone:"أنجزت التحدي",already:"أنجزت هذا التحدي سابقاً، لا نقاط إضافية.",back:"رجوع",copied:"تم نسخ الرابط",shared:"تمت المشاركة",saved:"تم حفظ الصورة",friendMsg:"أتحداك في LevelUp:",friendCard:"تحدٍّ من صديق",accept:"اقبل التحدي",challengesIn:"تحديات",completed:"منجز",totalXp:"مجموع النقاط",doneCount:"التحديات المنجزة",calendar:"تقويم الإنجاز",today:"اليوم",noPressure:"لا ضغط: تخطي يوم لا يعيدك للصفر في النقاط أو الشارات.",aboutT:"LevelUp تطبيق تحديات يومية صغيرة تبني عادات إيجابية. الإصدار 1.0.",privT:"كل بياناتك محفوظة على جهازك فقط. لا حسابات ولا خوادم ولا تتبع. عند حذف بيانات المتصفح أو إعادة الضبط يُحذف التقدم.",notifBlocked:"الإشعارات غير مسموحة من المتصفح، ستظهر التنبيهات داخل التطبيق فقط.",storeWarn:"تعذر الحفظ على هذا الجهاز",wk:["ح","ن","ث","ر","خ","ج","س"],achievements:"الإنجازات",streakBest:"أفضل",error:"حدث خطأ بسيط، حاول مرة أخرى",noResult:"لا توجد تحديات هنا",adSlot:"مساحة إعلان اختيارية",unlockedCount:"مفتوحة"},
en:{welcome:"Welcome back 👋",tag:"A new challenge every day",home:"Home",cats:"Categories",ach:"Badges",hist:"History",set:"Settings",level:"Level",daily:"Daily Challenge",random:"Random Challenge",start:"Start",complete:"Mark complete",done:"Completed",streak:"Streak",best:"Best streak",days:"days",min:"min",xp:"XP",easy:"Easy",medium:"Medium",hard:"Hard",all:"All",quick:"Quick categories",recent:"Recent badges",seeAll:"See all",noAch:"Complete your first challenge to earn a badge 🏅",noHist:"No completed challenges yet. Start with today's challenge!",share:"Share achievement",friend:"Challenge a friend",download:"Download image",close:"Close",lang:"Language",dark:"Dark mode",sound:"Sounds",notif:"Achievement alerts",notifD:"Alert when you unlock a badge or level up",reset:"Reset progress",resetD:"Deletes all XP, history and badges",about:"About",privacy:"Privacy",sure:"Are you sure?",sureD:"All your progress will be permanently deleted from this device. This can't be undone.",cancel:"Cancel",yes:"Yes, delete",resetDone:"Progress reset",levelUp:"Level up!",reached:"You reached level",unlocked:"New badge:",started:"Challenge started, good luck!",finishAfter:"Tap Complete when you're done",xpGain:"+{n} XP",thanks:"Nice work!",complDone:"Challenge complete",already:"You already completed this one, no extra XP.",back:"Back",copied:"Link copied",shared:"Shared",saved:"Image saved",friendMsg:"I challenge you on LevelUp:",friendCard:"A friend's challenge",accept:"Accept challenge",challengesIn:"challenges",completed:"done",totalXp:"Total XP",doneCount:"Completed",calendar:"Activity calendar",today:"Today",noPressure:"No pressure: skipping a day never removes your XP or badges.",aboutT:"LevelUp is a small daily challenge app that builds positive habits. Version 1.0.",privT:"All your data stays on your device. No accounts, no servers, no tracking. Clearing browser data or resetting deletes your progress.",notifBlocked:"Browser notifications are blocked; alerts will show inside the app only.",storeWarn:"Couldn't save on this device",wk:["S","M","T","W","T","F","S"],achievements:"Badges",streakBest:"Best",error:"Something went wrong, please try again",noResult:"Nothing here yet",adSlot:"Optional ad slot",unlockedCount:"unlocked"}
};
var DIFFN={1:"easy",2:"medium",3:"hard"};
var ACH=[
{id:"first",em:"🌱",ar:"البداية",en:"First Step",dAr:"أنجز أول تحدٍ",dEn:"Complete your first challenge",f:function(s){return n(s)>=1}},
{id:"c5",em:"⭐",ar:"خمسة تحديات",en:"High Five",dAr:"أنجز 5 تحديات",dEn:"Complete 5 challenges",f:function(s){return n(s)>=5}},
{id:"c10",em:"🔥",ar:"عشرة تحديات",en:"Perfect Ten",dAr:"أنجز 10 تحديات",dEn:"Complete 10 challenges",f:function(s){return n(s)>=10}},
{id:"c25",em:"🏅",ar:"25 تحدياً",en:"Quarter Century",dAr:"أنجز 25 تحدياً",dEn:"Complete 25 challenges",f:function(s){return n(s)>=25}},
{id:"c50",em:"🏆",ar:"50 تحدياً",en:"Half Hundred",dAr:"أنجز 50 تحدياً",dEn:"Complete 50 challenges",f:function(s){return n(s)>=50}},
{id:"cr3",em:"🎨",ar:"فنان صغير",en:"Little Artist",dAr:"3 تحديات إبداع",dEn:"3 Creativity challenges",f:function(s){return cc(s,"creative")>=3}},
{id:"cr10",em:"🖌️",ar:"مبدع حقيقي",en:"True Creator",dAr:"10 تحديات إبداع",dEn:"10 Creativity challenges",f:function(s){return cc(s,"creative")>=10}},
{id:"pz3",em:"🧩",ar:"محلل ألغاز",en:"Puzzle Solver",dAr:"3 تحديات ألغاز",dEn:"3 Puzzle challenges",f:function(s){return cc(s,"brain")>=3}},
{id:"pz10",em:"🧠",ar:"عقل لامع",en:"Bright Mind",dAr:"10 تحديات ألغاز",dEn:"10 Puzzle challenges",f:function(s){return cc(s,"brain")>=10}},
{id:"kn5",em:"📚",ar:"محب المعرفة",en:"Curious Mind",dAr:"5 تحديات معرفة",dEn:"5 Knowledge challenges",f:function(s){return cc(s,"knowledge")>=5}},
{id:"st3",em:"⚡",ar:"ثلاثة أيام",en:"3-Day Streak",dAr:"سلسلة 3 أيام",dEn:"3-day streak",f:function(s){return streaks(s).best>=3}},
{id:"st7",em:"🌟",ar:"أسبوع كامل",en:"Full Week",dAr:"سلسلة 7 أيام",dEn:"7-day streak",f:function(s){return streaks(s).best>=7}},
{id:"lv5",em:"🚀",ar:"المستوى 5",en:"Level 5",dAr:"اوصل للمستوى 5",dEn:"Reach level 5",f:function(s){return lvl(s.xp).level>=5}}
];
function n(s){return Object.keys(s.done).length}
function cc(s,cat){return Object.keys(s.done).filter(function(id){return BY[id]&&BY[id].cat===cat}).length}
// ---- Level math: level L needs 100 + 50*(L-1) XP to advance ----
function need(L){return 100+50*(L-1)}
function lvl(xp){var L=1,r=xp;while(r>=need(L)){r-=need(L);L++}return{level:L,into:r,need:need(L)}}
// ---- Dates ----
function key(d){var y=d.getFullYear(),m=d.getMonth()+1,dd=d.getDate();return y+"-"+(m<10?"0":"")+m+"-"+(dd<10?"0":"")+dd}
function today(){return key(new Date())}
function parse(k){var p=k.split("-");return new Date(+p[0],+p[1]-1,+p[2])}
function dayNum(d){return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)}
function streaks(s){
  var set={};s.days.forEach(function(d){set[d]=1});
  var cur=0,d=new Date();if(!set[key(d)])d.setDate(d.getDate()-1);
  while(set[key(d)]){cur++;d.setDate(d.getDate()-1)}
  var arr=s.days.slice().sort(),best=0,run=0,prev=null;
  arr.forEach(function(k){var dn=dayNum(parse(k));run=(prev!==null&&dn-prev===1)?run+1:1;prev=dn;if(run>best)best=run});
  return{cur:cur,best:Math.max(best,cur)};
}
function dailyId(s){
  var pool=ALL.filter(function(c){return !s.done[c.id]});if(!pool.length)pool=ALL;
  var d=dayNum(new Date());return pool[d%pool.length].id;
}
// ---- Icons ----
var P={home:'<path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',trophy:'<circle cx="12" cy="8" r="6"/><path d="M8.2 13.9L7 23l5-3 5 3-1.2-9.1"/>',clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',gear:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',bulb:'<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',star:'<path d="M12 2l3 7 7 .8-5.3 4.8 1.6 7.4L12 18l-6.3 4 1.6-7.4L2 9.8 9 9z"/>',book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5V22h16"/>',check:'<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',flame:'<path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10z"/>',share:'<path d="M4 12v8h16v-8M16 6l-4-4-4 4M12 2v13"/>',shuffle:'<path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',play:'<polygon points="6 3 20 12 6 21"/>',tick:'<path d="M20 6L9 17l-5-5"/>',x:'<path d="M18 6L6 18M6 6l12 12"/>',bolt:'<path d="M13 2L3 14h9l-1 8 10-12h-9z"/>',arrow:'<path d="M15 18l-6-6 6-6"/>',users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',dl:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>'};
function ic(n,fill){return '<svg viewBox="0 0 24 24" fill="'+(fill?'currentColor':'none')+'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+P[n]+'</svg>'}
function esc(x){return String(x).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
// ---- Storage ----
function makeStore(opts){
  var mem=null;
  if(opts&&opts.storage)return opts.storage;
  return{get:function(){try{return localStorage.getItem(KEY)}catch(e){return mem}},set:function(v){try{localStorage.setItem(KEY,v)}catch(e){mem=v;throw e}},del:function(){try{localStorage.removeItem(KEY)}catch(e){}mem=null}};
}
function fresh(){return{v:1,lang:"ar",theme:"dark",sound:true,notif:true,xp:0,done:{},days:[],started:{},ach:{},lastLevel:1}}
window.LUApp={mount:function(root,opts){
  var store=makeStore(opts),S;
  try{var raw=store.get();S=raw?Object.assign(fresh(),JSON.parse(raw)):fresh()}catch(e){S=fresh()}
  var view="home",sub=null,histFilter="all",calMonth=new Date(),sheet=null,booted=false,toasts=[];
  function t(k){return T[S.lang][k]}
  function title(c){return S.lang==="ar"?c.ar:c.en}
  function desc(c){return S.lang==="ar"?c.dAr:c.dEn}
  function save(){try{store.set(JSON.stringify(S))}catch(e){toast(t("storeWarn"))}}
  // ---- audio ----
  var AC=null;
  function beep(seq){if(!S.sound)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var tt=AC.currentTime;seq.forEach(function(f,i){var o=AC.createOscillator(),g=AC.createGain();o.type="sine";o.frequency.value=f;g.gain.setValueAtTime(.0001,tt+i*.11);g.gain.exponentialRampToValueAtTime(.14,tt+i*.11+.02);g.gain.exponentialRampToValueAtTime(.0001,tt+i*.11+.18);o.connect(g);g.connect(AC.destination);o.start(tt+i*.11);o.stop(tt+i*.11+.2)})}catch(e){}}
  // ---- toast / confetti ----
  function toast(msg,sys){
    toasts.push(msg);paintToasts();setTimeout(function(){toasts.shift();paintToasts()},2800);
    if(sys&&S.notif&&typeof Notification!=="undefined"&&Notification.permission==="granted"&&document.hidden){try{new Notification("LevelUp",{body:msg,icon:"icon-192.png"})}catch(e){}}
  }
  function paintToasts(){var el=root.querySelector(".lu-toasts");if(el)el.innerHTML=toasts.map(function(m){return '<div class="lu-toast">'+esc(m)+'</div>'}).join("")}
  function confetti(){var box=root.querySelector(".lu-confetti");if(!box)return;var cols=["#A3FF4F","#7C5CFF","#3BA3FF","#FF5CA8","#FFB020"],h="";for(var i=0;i<28;i++)h+='<i style="left:'+Math.random()*100+'%;background:'+cols[i%5]+';animation-delay:'+Math.random()*.4+'s;animation-duration:'+(1.2+Math.random()*.9)+'s"></i>';box.innerHTML=h;setTimeout(function(){box.innerHTML=""},2400)}
  // ---- Components ----
  function lvlCard(){var L=lvl(S.xp),p=Math.round(L.into/L.need*100);
    return '<div class="lu-card"><div class="lu-level"><div class="lu-ring" style="--p:'+p+'%"><span>'+L.level+'</span></div><div style="flex:1"><div class="lu-row"><b>'+t("level")+' '+L.level+'</b><span class="lu-mute">'+fr(L.into,L.need)+' '+t("xp")+'</span></div><div class="lu-bar"><i style="width:'+p+'%"></i></div><div class="lu-mute" style="margin-top:6px">'+S.xp+' '+t("totalXp")+'</div></div></div></div>'}
  function fr(a,b){return '<bdi dir="ltr">'+a+' / '+b+'</bdi>'}
  function diffTxt(c){return t(DIFFN[c.diff])}
  function chCard(c,opt){opt=opt||{};var cat=CATS[c.cat],done=!!S.done[c.id],st=S.started[c.id];
    var h='<div class="lu-card lu-feat" style="--cc:'+cat.color+'"><div class="lu-row"><span class="lu-tag">'+ic(cat.icon)+esc(cat[S.lang])+'</span>'+(opt.label?'<span class="lu-mute">'+opt.label+'</span>':'')+'</div>';
    h+='<div class="lu-ctitle">'+esc(title(c))+'</div><p class="lu-cdesc">'+esc(desc(c))+'</p>';
    h+='<div class="lu-meta"><span>⏱ '+c.min+' '+t("min")+'</span><span>'+diffTxt(c)+'</span><span class="lu-xp">+'+c.xp+' '+t("xp")+'</span></div>';
    if(done){h+='<div class="lu-done-badge">'+ic("tick")+t("done")+'</div><div class="lu-btns"><button class="lu-btn sec" data-a="share" data-id="'+c.id+'">'+ic("share")+t("share")+'</button><button class="lu-btn sec" data-a="friend" data-id="'+c.id+'">'+ic("users")+t("friend")+'</button></div>'}
    else{h+='<div class="lu-btns"><button class="lu-btn '+(st?'sec':'pri')+'" data-a="start" data-id="'+c.id+'"'+(st?' disabled':'')+'>'+ic("play",1)+t("start")+'</button><button class="lu-btn '+(st?'pri':'sec')+'" data-a="complete" data-id="'+c.id+'"'+(st?'':' disabled')+'>'+ic("tick")+t("complete")+'</button></div>';
      if(st)h+='<p class="lu-mute" style="margin:10px 0 0">'+t("finishAfter")+'</p>';
      h+='<div class="lu-btns" style="margin-top:10px"><button class="lu-btn sec" data-a="friend" data-id="'+c.id+'">'+ic("users")+t("friend")+'</button></div>'}
    return h+'</div>'}
  function item(c){var cat=CATS[c.cat];return '<button class="lu-item" data-a="open" data-id="'+c.id+'"><span class="lu-ic" style="--cc:'+cat.color+'">'+ic(cat.icon)+'</span><span class="t"><b>'+esc(title(c))+'</b><small>'+c.min+' '+t("min")+' · '+diffTxt(c)+' · +'+c.xp+' '+t("xp")+'</small></span>'+(S.done[c.id]?'<span class="ck">'+ic("tick")+'</span>':'')+'</button>'}
  function badge(a,got){return '<div class="lu-badge'+(got?' got':' locked')+'"><span class="em">'+a.em+'</span><b style="font-size:12px">'+(S.lang==="ar"?a.ar:a.en)+'</b><small>'+(S.lang==="ar"?a.dAr:a.dEn)+'</small></div>'}
  // ---- Views ----
  function vHome(){var sk=streaks(S),d=BY[dailyId(S)],got=ACH.filter(function(a){return S.ach[a.id]}).sort(function(a,b){return S.ach[b.id]-S.ach[a.id]}).slice(0,6);
    var h='<div class="lu-top"><div class="lu-brand"><div class="lu-logo">'+ic("bolt",1)+'</div><div><b>Level<i>Up</i></b><div class="lu-mute">'+t("tag")+'</div></div></div><span class="lu-pill">'+ic("flame",1)+sk.cur+'</span></div>';
    h+='<h2 class="lu-h">'+t("welcome")+'</h2>'+lvlCard();
    h+='<div class="lu-stats"><div class="lu-stat"><b>'+sk.cur+'</b><small>'+t("streak")+'</small></div><div class="lu-stat"><b>'+sk.best+'</b><small>'+t("best")+'</small></div><div class="lu-stat"><b>'+n(S)+'</b><small>'+t("doneCount")+'</small></div></div>';
    h+=chCard(d,{label:t("daily")});
    h+='<button class="lu-btn vio" style="width:100%;margin-bottom:6px" data-a="random">'+ic("shuffle")+t("random")+'</button>';
    h+='<div class="lu-sec"><b>'+t("quick")+'</b></div><div class="lu-chips">'+Object.keys(CATS).map(function(k){var c=CATS[k];return '<button class="lu-chip" style="--cc:'+c.color+'" data-a="cat" data-id="'+k+'"><span class="lu-ic">'+ic(c.icon)+'</span>'+esc(c[S.lang])+'</button>'}).join("")+'</div>';
    h+='<div class="lu-sec"><b>'+t("recent")+'</b><button class="lu-link" data-a="nav" data-id="ach">'+t("seeAll")+'</button></div>';
    h+=got.length?'<div class="lu-hscroll">'+got.map(function(a){return badge(a,1)}).join("")+'</div>':'<div class="lu-card lu-empty" style="margin:0"><span class="em">🏅</span>'+t("noAch")+'</div>';
    h+='<p class="lu-mute" style="margin-top:14px">'+t("noPressure")+'</p><div class="lu-slot" data-slot="home"></div>';return h}
  function vCats(){
    if(sub){var cat=CATS[sub],list=ALL.filter(function(c){return c.cat===sub}),dn=list.filter(function(c){return S.done[c.id]}).length;
      return '<button class="lu-back" data-a="catsback"><span class="lu-flip">'+ic("arrow")+'</span>'+t("back")+'</button><div class="lu-card lu-feat" style="--cc:'+cat.color+'"><span class="lu-tag">'+ic(cat.icon)+'</span><div class="lu-ctitle">'+esc(cat[S.lang])+'</div><div class="lu-mute">'+fr(dn,list.length)+' '+t("completed")+'</div><div class="lu-bar"><i style="width:'+Math.round(dn/list.length*100)+'%"></i></div></div><div class="lu-list">'+list.map(item).join("")+'</div>'}
    return '<h2 class="lu-h">'+t("cats")+'</h2><p class="lu-sub">'+ALL.length+' '+t("challengesIn")+'</p><div class="lu-grid2">'+Object.keys(CATS).map(function(k){var c=CATS[k],l=ALL.filter(function(x){return x.cat===k}),dn=l.filter(function(x){return S.done[x.id]}).length;return '<button class="lu-cat" style="--cc:'+c.color+'" data-a="cat" data-id="'+k+'"><span class="lu-ic">'+ic(c.icon)+'</span><b>'+esc(c[S.lang])+'</b><span class="lu-mute">'+fr(dn,l.length)+'</span></button>'}).join("")+'</div>'}
  function vAch(){var c=ACH.filter(function(a){return S.ach[a.id]}).length;
    return '<h2 class="lu-h">'+t("achievements")+'</h2><p class="lu-sub">'+fr(c,ACH.length)+' '+t("unlockedCount")+'</p><div class="lu-ach">'+ACH.map(function(a){return '<button data-a="badge" data-id="'+a.id+'" style="display:block">'+badge(a,!!S.ach[a.id])+'</button>'}).join("")+'</div>'}
  function vHist(){var rows=Object.keys(S.done).map(function(id){return Object.assign({id:id},S.done[id])}).filter(function(r){return BY[r.id]&&(histFilter==="all"||BY[r.id].cat===histFilter)}).sort(function(a,b){return b.t-a.t});
    var h='<h2 class="lu-h">'+t("hist")+'</h2><div class="lu-filters"><button class="'+(histFilter==="all"?'on':'')+'" data-a="hf" data-id="all">'+t("all")+'</button>'+Object.keys(CATS).map(function(k){return '<button class="'+(histFilter===k?'on':'')+'" data-a="hf" data-id="'+k+'">'+esc(CATS[k][S.lang])+'</button>'}).join("")+'</div>';
    var sk=streaks(S);
    if(histFilter==="all"){h+=calHtml(sk)}
    if(!rows.length)return h+'<div class="lu-card lu-empty"><span class="em">📭</span>'+(Object.keys(S.done).length?t("noResult"):t("noHist"))+'</div>';
    return h+'<div class="lu-list">'+rows.map(function(r){var c=BY[r.id],cat=CATS[c.cat];return '<div class="lu-item"><span class="lu-ic" style="--cc:'+cat.color+'">'+ic(cat.icon)+'</span><span class="t"><b>'+esc(title(c))+'</b><small>'+esc(cat[S.lang])+' · '+fmtDate(r.d)+'</small></span><span class="lu-xp" style="font-weight:800">+'+r.xp+'</span></div>'}).join("")+'</div>'}
  function fmtDate(k){try{return parse(k).toLocaleDateString(S.lang==="ar"?"ar-EG":"en-GB",{day:"numeric",month:"short",year:"numeric"})}catch(e){return k}}
  function calHtml(sk){var y=calMonth.getFullYear(),m=calMonth.getMonth(),first=new Date(y,m,1),dim=new Date(y,m+1,0).getDate(),set={};S.days.forEach(function(d){set[d]=1});
    var h='<div class="lu-card"><div class="lu-row" style="margin-bottom:10px"><button class="lu-pill" data-a="calp" aria-label="prev"><span class="lu-flip">'+ic("arrow")+'</span></button><b>'+first.toLocaleDateString(S.lang==="ar"?"ar-EG":"en-GB",{month:"long",year:"numeric"})+'</b><button class="lu-pill" data-a="caln" aria-label="next"><span class="lu-flip" style="display:inline-block;transform:scaleX(-1)">'+ic("arrow")+'</span></button></div><div class="lu-cal">';
    t("wk").forEach(function(w){h+='<div class="h">'+w+'</div>'});
    for(var i=0;i<first.getDay();i++)h+='<div></div>';
    for(var d=1;d<=dim;d++){var k=key(new Date(y,m,d));h+='<div class="d'+(set[k]?' on':'')+(k===today()?' today':'')+'">'+d+'</div>'}
    return h+'</div><div class="lu-row" style="margin-top:12px"><span class="lu-mute">'+t("streak")+': <b style="color:var(--lime)">'+sk.cur+'</b></span><span class="lu-mute">'+t("best")+': <b style="color:var(--lime)">'+sk.best+'</b></span></div></div>'}
  function sw(on,a){return '<button class="lu-sw'+(on?' on':'')+'" role="switch" aria-checked="'+on+'" data-a="'+a+'"></button>'}
  function vSet(){return '<h2 class="lu-h">'+t("set")+'</h2><div class="lu-card" style="margin-top:12px">'+
    '<div class="lu-set"><b>'+t("lang")+'</b><div class="lu-seg"><button class="'+(S.lang==="ar"?'on':'')+'" data-a="lang" data-id="ar">العربية</button><button class="'+(S.lang==="en"?'on':'')+'" data-a="lang" data-id="en">English</button></div></div>'+
    '<div class="lu-set"><b>'+t("dark")+'</b>'+sw(S.theme==="dark","theme")+'</div>'+
    '<div class="lu-set"><b>'+t("sound")+'</b>'+sw(S.sound,"sound")+'</div>'+
    '<div class="lu-set"><div><b>'+t("notif")+'</b><small>'+t("notifD")+'</small></div>'+sw(S.notif,"notif")+'</div></div>'+
    '<div class="lu-card"><button class="lu-set" style="width:100%;text-align:start" data-a="about"><b>'+t("about")+'</b></button><button class="lu-set" style="width:100%;text-align:start" data-a="priv"><b>'+t("privacy")+'</b></button><button class="lu-set" style="width:100%;text-align:start" data-a="reset"><div><b style="color:#ff6b86">'+t("reset")+'</b><small>'+t("resetD")+'</small></div></button></div><p class="lu-mute lu-center">LevelUp 1.0</p>'}
  function sheetHtml(){if(!sheet)return"";var s=sheet,h='<div class="lu-modal" data-a="sheetbg"><div class="lu-sheet" role="dialog">';
    if(s.type==="text")h+='<h3>'+s.title+'</h3><p>'+s.body+'</p><div class="lu-btns"><button class="lu-btn pri" data-a="closesheet">'+t("close")+'</button></div>';
    if(s.type==="reset")h+='<h3>'+t("sure")+'</h3><p>'+t("sureD")+'</p><div class="lu-btns"><button class="lu-btn sec" data-a="closesheet">'+t("cancel")+'</button><button class="lu-btn danger" data-a="doreset">'+t("yes")+'</button></div>';
    if(s.type==="challenge")h+=chCard(BY[s.id]);
    if(s.type==="done"){var c=BY[s.id];h+='<div class="lu-center"><span class="lu-big">🎉</span><h3>'+t("thanks")+'</h3><p>'+esc(title(c))+'</p>'+(s.xp?'<p class="lu-xp" style="font-size:26px;font-weight:900;margin:4px 0 14px">'+t("xpGain").replace("{n}",s.xp)+'</p>':'<p>'+t("already")+'</p>')+'<div class="lu-btns"><button class="lu-btn pri" data-a="share" data-id="'+s.id+'">'+ic("share")+t("share")+'</button><button class="lu-btn sec" data-a="closesheet">'+t("close")+'</button></div></div>'}
    if(s.type==="levelup")h+='<div class="lu-center"><span class="lu-big">🚀</span><h3 style="font-size:26px;color:var(--lime)">'+t("levelUp")+'</h3><p>'+t("reached")+' <b style="color:var(--lime);font-size:22px">'+s.level+'</b></p><div class="lu-btns"><button class="lu-btn pri" data-a="closesheet">'+t("close")+'</button></div></div>';
    if(s.type==="badge"){var a=s.a;h+='<div class="lu-center"><span class="lu-big" style="'+(s.got?'':'filter:grayscale(1);opacity:.5')+'">'+a.em+'</span><h3>'+(S.lang==="ar"?a.ar:a.en)+'</h3><p>'+(S.lang==="ar"?a.dAr:a.dEn)+'</p><div class="lu-btns">'+(s.got?'<button class="lu-btn pri" data-a="sharebadge" data-id="'+a.id+'">'+ic("share")+t("share")+'</button>':'')+'<button class="lu-btn sec" data-a="closesheet">'+t("close")+'</button></div></div>'}
    if(s.type==="card")h+='<div class="lu-center"><img src="'+s.url+'" alt="" style="width:100%;max-width:300px;border-radius:18px;margin-bottom:12px"><div class="lu-btns"><button class="lu-btn pri" data-a="cardshare">'+ic("share")+t("share")+'</button><button class="lu-btn sec" data-a="carddl">'+ic("dl")+t("download")+'</button></div><button class="lu-btn sec" style="width:100%;margin-top:10px" data-a="closesheet">'+t("close")+'</button></div>';
    if(s.type==="friend"){var c2=BY[s.id];h+='<h3>'+t("friend")+'</h3><p>'+esc(title(c2))+'</p><div class="lu-card" style="word-break:break-all;font-size:12px;direction:ltr;text-align:left">'+esc(s.url)+'</div><div class="lu-btns"><button class="lu-btn pri" data-a="fshare">'+ic("share")+t("share")+'</button><button class="lu-btn sec" data-a="fcopy">'+t("copied").split(" ")[0]+'</button></div><button class="lu-btn sec" style="width:100%;margin-top:10px" data-a="closesheet">'+t("close")+'</button>'}
    if(s.type==="invite"){var c3=BY[s.id];h+='<h3>'+t("friendCard")+'</h3>'+chCard(c3)}
    return h+'</div></div>'}
  // ---- Render ----
  var navItems=[["home","home"],["cats","grid"],["ach","trophy"],["hist","clock"],["set","gear"]];
  function render(keepScroll){
    var sc=root.querySelector(".lu-scroll"),top=sc?sc.scrollTop:0;
    root.className="lu-app"+(S.theme==="light"?" light":"");root.setAttribute("dir",S.lang==="ar"?"rtl":"ltr");root.setAttribute("lang",S.lang);
    try{document.documentElement.lang=S.lang;if(root.id==="app"){document.documentElement.dir=S.lang==="ar"?"rtl":"ltr";var tc=document.querySelector('meta[name=theme-color]');if(tc)tc.content=S.theme==="light"?"#F3F5FF":"#0B1020"}}catch(e){}
    var body;try{body=view==="home"?vHome():view==="cats"?vCats():view==="ach"?vAch():view==="hist"?vHist():vSet()}catch(e){body='<div class="lu-empty">'+t("error")+'</div>'}
    root.innerHTML='<div class="lu-toasts"></div><div class="lu-confetti"></div><div class="lu-scroll"><div class="lu-view">'+body+'</div></div><nav class="lu-nav">'+navItems.map(function(i){return '<button class="'+(view===i[0]?'on':'')+'" data-a="nav" data-id="'+i[0]+'" aria-label="'+t(i[0])+'">'+ic(i[1])+'<span>'+t(i[0])+'</span></button>'}).join("")+'</nav>'+sheetHtml();
    paintToasts();var ns=root.querySelector(".lu-scroll");if(keepScroll&&ns)ns.scrollTop=top;
  }
  // ---- Actions ----
  function checkAch(){var c=0;ACH.forEach(function(a){if(!S.ach[a.id]&&a.f(S)){S.ach[a.id]=Date.now();c++;toast(t("unlocked")+" "+a.em+" "+(S.lang==="ar"?a.ar:a.en),1)}});return c}
  function complete(id){var c=BY[id];if(!c)return;
    if(S.done[id]){sheet={type:"done",id:id,xp:0};render(1);return}
    var oldL=lvl(S.xp).level;
    S.done[id]={d:today(),xp:c.xp,t:Date.now()};S.xp+=c.xp;delete S.started[id];
    if(S.days.indexOf(today())<0)S.days.push(today());
    var newL=lvl(S.xp).level;checkAch();save();
    sheet={type:"done",id:id,xp:c.xp};beep([523,659,784]);confetti();
    if(newL>oldL){S.lastLevel=newL;save();setTimeout(function(){sheet={type:"levelup",level:newL};beep([659,784,988,1319]);render(1);confetti();if(S.notif)toast(t("levelUp")+" "+newL,1)},1600)}
    render(1)}
  function shareUrl(id){var b=location.href.split("#")[0];return b+"#c="+id+"&l="+S.lang}
  function doShare(opts){try{if(navigator.share){return navigator.share(opts).then(function(){toast(t("shared"))}).catch(function(){})}}catch(e){}return Promise.resolve(false)}
  function cardCanvas(title_,em,xp,level,sub_){
    var W=1080,H=1350,cv=document.createElement("canvas");cv.width=W;cv.height=H;var x=cv.getContext("2d"),rtl=S.lang==="ar";
    var g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,"#0B1020");g.addColorStop(.6,"#1b1f4d");g.addColorStop(1,"#2b1b6b");x.fillStyle=g;x.fillRect(0,0,W,H);
    var r=x.createRadialGradient(W/2,430,20,W/2,430,520);r.addColorStop(0,"rgba(163,255,79,.35)");r.addColorStop(1,"rgba(163,255,79,0)");x.fillStyle=r;x.fillRect(0,0,W,H);
    x.textAlign="center";x.direction=rtl?"rtl":"ltr";
    x.fillStyle="#A3FF4F";x.font="900 64px system-ui,sans-serif";x.fillText("LevelUp",W/2,130);
    x.fillStyle="rgba(255,255,255,.12)";x.beginPath();x.arc(W/2,430,230,0,7);x.fill();x.strokeStyle="#A3FF4F";x.lineWidth=8;x.stroke();
    x.font="260px system-ui,'Apple Color Emoji','Noto Color Emoji',sans-serif";x.fillStyle="#fff";x.fillText(em,W/2,520);
    x.fillStyle="#9aa6cf";x.font="600 40px system-ui,sans-serif";x.fillText(sub_,W/2,760);
    x.fillStyle="#fff";x.font="800 64px system-ui,'Noto Sans Arabic',sans-serif";
    var words=String(title_).split(" "),line="",y=850,lines=[];words.forEach(function(w){var tt=line?line+" "+w:w;if(x.measureText(tt).width>900&&line){lines.push(line);line=w}else line=tt});lines.push(line);lines.slice(0,3).forEach(function(l,i){x.fillText(l,W/2,y+i*80)});
    x.fillStyle="rgba(255,255,255,.1)";rr(x,140,1060,380,130,32);x.fill();rr(x,560,1060,380,130,32);x.fill();
    x.direction="ltr";x.fillStyle="#A3FF4F";x.font="900 62px system-ui,'Noto Sans Arabic',sans-serif";x.fillText("+"+xp+" "+t("xp"),330,1145);x.fillText(t("level")+" "+level,750,1145);
    x.fillStyle="#9aa6cf";x.font="600 34px system-ui,sans-serif";x.direction="ltr";x.fillText("#LevelUp",W/2,1290);
    return cv}
  function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
  function showCard(c,em,name,xp,sub_){var cv=cardCanvas(name,em,xp,lvl(S.xp).level,sub_);var url=cv.toDataURL("image/png");sheet={type:"card",url:url,cv:cv,name:name};render(1)}
  function dlCard(){try{var a=document.createElement("a");a.href=sheet.url;a.download="levelup-achievement.png";document.body.appendChild(a);a.click();a.remove();toast(t("saved"))}catch(e){toast(t("error"))}}
  function shCard(){try{sheet.cv.toBlob(function(b){var f=new File([b],"levelup.png",{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:"LevelUp",text:sheet.name}).catch(function(){})}else{dlCard()}})}catch(e){dlCard()}}
  var CE={sec:0};
  function act(a,id){
    switch(a){
      case"nav":view=id;sub=null;sheet=null;render();var sc=root.querySelector(".lu-scroll");if(sc)sc.scrollTop=0;break;
      case"cat":view="cats";sub=id;render();break;
      case"catsback":sub=null;render();break;
      case"open":sheet={type:"challenge",id:id};render(1);break;
      case"start":S.started[id]=Date.now();save();toast(t("started"));beep([440,587]);render(1);break;
      case"complete":complete(id);break;
      case"random":var pool=ALL.filter(function(c){return !S.done[c.id]});if(!pool.length)pool=ALL;var pick=pool[Math.floor(Math.random()*pool.length)];sheet={type:"challenge",id:pick.id};beep([392,523]);render(1);break;
      case"hf":histFilter=id;render(1);break;
      case"calp":calMonth=new Date(calMonth.getFullYear(),calMonth.getMonth()-1,1);render(1);break;
      case"caln":calMonth=new Date(calMonth.getFullYear(),calMonth.getMonth()+1,1);render(1);break;
      case"lang":S.lang=id;save();render(1);break;
      case"theme":S.theme=S.theme==="dark"?"light":"dark";save();render(1);break;
      case"sound":S.sound=!S.sound;save();if(S.sound)beep([523]);render(1);break;
      case"notif":S.notif=!S.notif;save();render(1);if(S.notif&&typeof Notification!=="undefined"&&Notification.permission==="default"){try{Notification.requestPermission().then(function(p){if(p!=="granted")toast(t("notifBlocked"))})}catch(e){}}else if(S.notif&&typeof Notification!=="undefined"&&Notification.permission==="denied")toast(t("notifBlocked"));break;
      case"about":sheet={type:"text",title:t("about"),body:esc(t("aboutT"))};render(1);break;
      case"priv":sheet={type:"text",title:t("privacy"),body:esc(t("privT"))};render(1);break;
      case"reset":sheet={type:"reset"};render(1);break;
      case"doreset":var l=S.lang,th=S.theme,so=S.sound,no=S.notif;S=fresh();S.lang=l;S.theme=th;S.sound=so;S.notif=no;save();sheet=null;view="home";render();toast(t("resetDone"));break;
      case"closesheet":sheet=null;render(1);break;
      case"sheetbg":break;
      case"badge":var ac=ACH.filter(function(x){return x.id===id})[0];sheet={type:"badge",a:ac,got:!!S.ach[id]};render(1);break;
      case"share":var c=BY[id],cat=CATS[c.cat],d=S.done[id];showCard(c,({brain:"🧠",creative:"🎨",knowledge:"📚",productivity:"✅",positive:"💚"})[c.cat],title(c),d?d.xp:c.xp,cat[S.lang]);break;
      case"sharebadge":var b=ACH.filter(function(x){return x.id===id})[0];showCard(null,b.em,S.lang==="ar"?b.ar:b.en,S.xp,S.lang==="ar"?b.dAr:b.dEn);break;
      case"cardshare":shCard();break;
      case"carddl":dlCard();break;
      case"friend":sheet={type:"friend",id:id,url:shareUrl(id)};render(1);break;
      case"fshare":var u=sheet.url,ci=BY[sheet.id];doShare({title:"LevelUp",text:t("friendMsg")+" "+title(ci),url:u}).then(function(r){if(r===false)copy(u)});break;
      case"fcopy":copy(sheet.url);break;
    }}
  function copy(u){try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(u).then(function(){toast(t("copied"))},function(){fallbackCopy(u)});return}}catch(e){}fallbackCopy(u)}
  function fallbackCopy(u){try{var ta=document.createElement("textarea");ta.value=u;ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();document.execCommand("copy");ta.remove();toast(t("copied"))}catch(e){toast(u)}}
  root.addEventListener("click",function(e){var el=e.target.closest("[data-a]");if(!el||!root.contains(el))return;if(el.getAttribute("data-a")==="sheetbg"&&e.target!==el)return;if(el.getAttribute("data-a")==="sheetbg"){sheet=null;render(1);return}
    var a=el.getAttribute("data-a"),id=el.getAttribute("data-id");try{act(a,id)}catch(err){toast(t("error"))}});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&sheet){sheet=null;render(1)}});
  // ---- boot with short skeleton, then friend-challenge hash ----
  root.innerHTML='<div class="lu-scroll"><div class="lu-view"><div class="lu-skel"></div></div></div>';
  setTimeout(function(){render();
    var m=/[#&]c=([a-z]\d\d)/.exec(location.hash||"");if(m&&BY[m[1]]){sheet={type:"invite",id:m[1]};var lm=/l=(ar|en)/.exec(location.hash);if(lm&&!localStorageHasLang()){S.lang=lm[1]}render()}
  },250);
  function localStorageHasLang(){return !!(function(){try{return store.get()}catch(e){return null}})()}
  window.LU_DEBUG={S:function(){return S},act:act,complete:complete,render:render,ALL:ALL,setState:function(x){S=Object.assign(fresh(),x);save();render()},setView:function(v){view=v;sub=null;render()}};
}};
})();
