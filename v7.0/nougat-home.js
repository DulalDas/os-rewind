/* Android 7.0 Nougat home screen, built to poster 12 (zipui/12.png):
   small Google pill top-left, weather chip top-right, four icons low above the dock,
   chevron under them, four-icon dock. Loaded after nougat-apps.js. */
(function(){
  var WALL='assets/wallpapers/nougat.png';
  var ROW=[['maps','Maps',false],['settings','Settings',true],['photos','Photos',true],['play','Play Store',false]];
  var DOCK=[['phone','phone'],['messaging','messaging'],['chrome','chrome'],['camera','camera']];

  var css=document.createElement('style');
  css.textContent=[
    '#wsearch,#wclock,#homeclock,#jclock,#dots,#hgoogle,#hplay,#shortcuts,#botbar,#wpow{display:none !important}',
    '#hbg{background:url('+WALL+') center/cover no-repeat !important;opacity:1 !important;filter:none !important}',
    '#livebg{display:none !important}',
    '#ngh{position:absolute;inset:0;pointer-events:none;z-index:4}',
    '#ngh .pill{position:absolute;left:-14px;top:90px;width:140px;height:51px;border-radius:26px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.22);display:flex;align-items:center;justify-content:center;pointer-events:auto;cursor:pointer}',
    '#ngh .pill img{width:36px;height:36px;margin-left:24px}',
    '#ngh .wx{position:absolute;right:18px;top:84px;display:flex;align-items:center;color:#fff;font:400 37px/1 Roboto,Arial,sans-serif}',
    '#ngh .wx .cl{position:relative;width:46px;height:32px;margin-right:8px}',
    '#ngh .wx .cl i{position:absolute;background:#fff;display:block}',
    '#ngh .wx .cl .sun{width:17px;height:17px;border-radius:50%;background:#ffd54f;left:26px;top:0}',
    '#ngh .wx .cl .b{left:0;top:15px;width:37px;height:15px;border-radius:8px}',
    '#ngh .wx .cl .c1{left:7px;top:4px;width:19px;height:19px;border-radius:50%}',
    '#ngh .wx .cl .c2{left:21px;top:8px;width:15px;height:15px;border-radius:50%}',
    '#ngh .wxbar{position:absolute;right:24px;top:144px;width:104px;height:9px;border-radius:5px;background:rgba(255,255,255,.62)}',
    '#ngh .bottom{position:absolute;left:0;right:0;bottom:56px;display:flex;flex-direction:column}',
    '#ngh .row{display:flex;justify-content:space-around;align-items:flex-start;margin:0 4px 16px}',
    '#ngh .ic{width:96px;text-align:center;pointer-events:auto;cursor:pointer}',
    '#ngh .ic img{width:66px;height:66px;display:block;margin:0 auto}',
    '#ngh .ic .bar{display:block;width:54px;height:10px;border-radius:5px;background:rgba(255,255,255,.62);margin:14px auto 0}',
    '#ngh .chev{text-align:center;pointer-events:auto;cursor:pointer;margin-bottom:12px}',
    '#ngh .chev svg{width:30px;height:16px;fill:none;stroke:rgba(255,255,255,.92);stroke-width:3;stroke-linecap:round}',
    '#ngh .dock{height:64px;background:rgba(255,255,255,.12);display:flex;justify-content:space-around;align-items:center}',
    '#ngh .dock img{width:46px;height:46px;pointer-events:auto;cursor:pointer}'
  ].join('\n');
  document.head.appendChild(css);

  function go(id){return function(){try{snd('tick');}catch(e){}try{openApp(id);}catch(e){}};}

  function paint(){
    var home=document.getElementById('home'); if(!home) return;
    var old=document.getElementById('ngh'); if(old) old.remove();
    var d=document.createElement('div'); d.id='ngh';
    var h='<div class="pill" title="Google"><img src="assets/icons/g_mark.png" alt=""></div>';
    h+='<div class="wx"><span class="cl"><i class="sun"></i><i class="b"></i><i class="c1"></i><i class="c2"></i></span>24&deg;</div>';
    h+='<div class="wxbar"></div><div class="bottom"><div class="row">';
    ROW.forEach(function(it,i){
      h+='<div class="ic" data-i="'+i+'"><img src="assets/icons/'+it[0]+'.png" alt="">'+(it[2]?'<span class="bar"></span>':'')+'</div>';
    });
    h+='</div><div class="chev"><svg viewBox="0 0 26 14"><path d="M3 11 13 3l10 8"/></svg></div><div class="dock">';
    DOCK.forEach(function(it,i){ h+='<img data-d="'+i+'" src="assets/icons/'+it[0]+'.png" alt="">'; });
    h+='</div></div>';
    d.innerHTML=h;
    home.appendChild(d);
    d.querySelectorAll('.ic').forEach(function(el,i){ el.onclick=go(ROW[i][0]); });
    d.querySelectorAll('.dock img').forEach(function(el,i){ el.onclick=go(DOCK[i][1]); });
    d.querySelector('.pill').onclick=go('googleapp');
    d.querySelector('.chev').onclick=function(){ try{snd('tick');}catch(e){} try{window.dopen?dopen():document.getElementById('drawer').classList.add('open');}catch(e){} };
  }
  function hook(){
    if(typeof build==='function'){ var _b=build; build=function(){ _b(); paint(); }; }
    paint();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',hook); else hook();
  window.addEventListener('load',paint);
})();
