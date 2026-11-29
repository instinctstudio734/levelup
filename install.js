(function(){
var dp=null,standalone=window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone;
if(standalone)return;
var bar=document.createElement('div');
bar.id='lu-install';
bar.setAttribute('dir','rtl');
bar.style.cssText='position:fixed;left:12px;right:12px;bottom:76px;z-index:99999;background:#151c33;color:#fff;border:1px solid #a3e635;border-radius:16px;padding:12px 14px;display:none;align-items:center;gap:10px;font-family:inherit;box-shadow:0 8px 30px rgba(0,0,0,.5)';
bar.innerHTML='<img src="icon-192.png" width="40" height="40" style="border-radius:10px"><div style="flex:1;font-size:14px;line-height:1.4"><b>LevelUp</b><div id="lu-msg" style="opacity:.8;font-size:12px"></div></div><button id="lu-btn" style="background:#a3e635;color:#0B1020;border:0;border-radius:12px;padding:10px 14px;font-weight:700;font-size:14px;display:none">تنزيل التطبيق</button><button id="lu-x" aria-label="إغلاق" style="background:none;border:0;color:#fff;font-size:20px">×</button>';
function add(){document.body.appendChild(bar);}
if(document.body)add();else document.addEventListener('DOMContentLoaded',add);
var msg=function(t){bar.querySelector('#lu-msg').textContent=t};
var btn=function(){return bar.querySelector('#lu-btn')};
bar.querySelector('#lu-x').onclick=function(){bar.style.display='none'};
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();dp=e;msg('ثبّته على موبايلك زي أي تطبيق');btn().style.display='block';bar.style.display='flex';});
btn().onclick=function(){if(!dp)return;dp.prompt();dp.userChoice.then(function(){dp=null;bar.style.display='none'});};
window.addEventListener('appinstalled',function(){bar.style.display='none'});
var ua=navigator.userAgent;
if(/iphone|ipad|ipod/i.test(ua)){setTimeout(function(){msg('على آيفون: اضغط زر المشاركة ثم "إضافة إلى الشاشة الرئيسية"');bar.style.display='flex';},1200);}
else{setTimeout(function(){if(!dp){msg('من قائمة المتصفح (⋮) اختر "تثبيت التطبيق" أو "إضافة إلى الشاشة الرئيسية"');bar.style.display='flex';}},4000);}
})();
