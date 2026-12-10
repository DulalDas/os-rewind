/* Android 7.0 Nougat skin: home, drawer and lock built to poster 12 (zipui/12.png).
   Loaded after the inline script so the shared helpers already exist. */
(function(){
  var WALL='assets/wallpapers/nougat.png';

  /* poster 12 drawer order, top row first */
  var TOP=[['recent','Recent','phone'],['messages','Messages','messaging'],['chrome','Chrome','browser'],['settings','Settings','settings']];
  var GRID=[
    ['googleapp','Google','googleapp'],['calendar','Calendar','calendar'],['gmail','Gmail','gmail'],['play','Play Store','play'],
    ['drive','','drive'],['phone','','phone'],['chrome2','','browser'],['contacts','','contacts'],
    ['maps','','maps'],['calendar2','','calendar'],['playmusic','','music'],['files','','downloads'],
    ['movies','','movies'],['now','','now'],['messenger','','messenger'],['docs','','docs'],
    ['googleapp2','','googleapp'],['hangouts','','hangouts'],['settings2','','settings'],['calculator','','calculator']
  ];

  var css=document.createElement('style');
  css.textContent=[
    '#home{background:url('+WALL+') center/cover no-repeat !important}',
    '#drawer{background:#fff !important;top:0 !important;padding-top:34px !important}',
    'body.draweropen #sb img{filter:invert(1) grayscale(1) brightness(.7) !important}',
    'body.draweropen #sb .t{color:#3a3f45 !important}',
    '#drawer .g{background:transparent !important}',
    '#drawer .g{display:block !important;padding:0 10px !important}',
    '#dtsearch{background:rgba(255,255,255,.96) !important;border-radius:29px !important;margin:8px 12px 14px !important;height:52px !important;box-shadow:0 1px 4px rgba(0,0,0,.28) !important}',
    '#dtsearch span{color:#6b7280 !important;font-size:19px !important}',
    '#dtsearch svg{fill:#6b7280 !important;width:20px !important;height:20px !important}',
    '.ngrow{display:grid;grid-template-columns:repeat(4,1fr);gap:2px 0;padding:4px 0}',
    '.ngrow.divide{border-bottom:1px solid rgba(0,0,0,.14);padding-bottom:12px;margin-bottom:8px}',
    '.ngi{text-align:center;padding:8px 0;cursor:pointer}',
    '.ngi img{width:70px !important;height:70px !important;max-width:none !important;display:block;margin:0 auto 6px;opacity:1 !important;filter:none !important}',
    '.ngi .lbl{font-size:16px;color:#3f4550;line-height:1.2}',
    '.ngi .bar{display:block;width:52px;height:10px;border-radius:4px;background:rgba(120,128,140,.35);margin:0 auto}',
    '.ngi:active{opacity:.65}',
    '#azbar{display:none !important}',
    '#dg{display:block !important;width:100% !important;padding:0 !important;background:transparent !important;opacity:1 !important}',
    '#dg .ngrow{width:100% !important;box-sizing:border-box}',
    '#drawer .g,#drawer #dg{animation:none !important;transition:none !important}'
  ].join('\n');
  document.head.appendChild(css);

  function tile(item){
    var d=document.createElement('div'); d.className='ngi';
    var html='<img src="assets/icons/'+item[0]+'.png" alt="">';
    html += item[1] ? '<span class="lbl">'+item[1]+'</span>' : '<span class="bar"></span>';
    d.innerHTML=html;
    d.onclick=function(){ try{snd('tick');}catch(e){} dclose(); openApp(item[2]); };
    return d;
  }

  function paint(){
    var g=document.getElementById('dg'); if(!g) return;
    g.innerHTML='';
    var top=document.createElement('div'); top.className='ngrow divide';
    TOP.forEach(function(i){ top.appendChild(tile(i)); });
    g.appendChild(top);
    for(var r=0;r<5;r++){
      var row=document.createElement('div'); row.className='ngrow';
      GRID.slice(r*4,r*4+4).forEach(function(i){ row.appendChild(tile(i)); });
      g.appendChild(row);
    }
  }

  function hook(){
    if(typeof build==='function'){ var _b=build; build=function(){ _b(); paint(); }; }
    paint();
  }
  function watchDrawer(){
    var dr=document.getElementById('drawer'); if(!dr) return;
    var sync=function(){ document.body.classList.toggle('draweropen', dr.classList.contains('open')); };
    new MutationObserver(sync).observe(dr,{attributes:true,attributeFilter:['class']});
    sync();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',function(){hook();watchDrawer();}); else {hook();watchDrawer();}
  window.addEventListener('load',paint);
})();
