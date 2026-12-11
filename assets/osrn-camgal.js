/* OS Rewind - Camera and Gallery for the modern eras (v11.0-v17.0).
   Both are honest reconstructions: the camera reads no sensor, it frames the era's own
   wallpaper art, and says so. Shots land at the front of the gallery for the session. */
(function(){
  if(typeof VIEWS==='undefined')return;
  var K='osrn.shots:'+location.pathname;
  function read(){try{return JSON.parse(sessionStorage.getItem(K)||'[]');}catch(e){return[];}}
  function write(a){try{sessionStorage.setItem(K,JSON.stringify(a.slice(0,12)));}catch(e){}}
  var BASE=[
    {src:'assets/wallpapers/wallpaper.jpg',t:'Wallpaper'},
    {src:'assets/wallpapers/wallpaper.jpg',t:'Home screen',z:1.35,f:'saturate(1.15) contrast(1.05)'},
    {src:'assets/wallpapers/wallpaper.jpg',t:'Lock screen',z:1.8,f:'brightness(.9) saturate(.85)'},
    {src:'assets/wallpapers/wallpaper.jpg',t:'Poster crop',z:2.4,f:'hue-rotate(18deg)'}
  ];
  function shots(){return read();}
  function toastMsg(m){try{toast(m);}catch(e){}}
  VIEWS.camera=function(){
    var z=1,flash=false;
    return '<div class="osrn-cam" style="position:absolute;inset:0;background:#000;display:flex;flex-direction:column">'
      +'<div id="osrn-vf" style="position:relative;flex:1;overflow:hidden;background:#000">'
      +'<div id="osrn-scene" style="position:absolute;inset:0;background:url(assets/wallpapers/wallpaper.jpg) center/cover no-repeat;transform:scale(1)"></div>'
      +'<div style="position:absolute;inset:0;pointer-events:none">'
      +'<div style="position:absolute;left:8%;top:10%;width:18px;height:18px;border-left:2px solid rgba(255,255,255,.9);border-top:2px solid rgba(255,255,255,.9)"></div>'
      +'<div style="position:absolute;right:8%;top:10%;width:18px;height:18px;border-right:2px solid rgba(255,255,255,.9);border-top:2px solid rgba(255,255,255,.9)"></div>'
      +'<div style="position:absolute;left:8%;bottom:10%;width:18px;height:18px;border-left:2px solid rgba(255,255,255,.9);border-bottom:2px solid rgba(255,255,255,.9)"></div>'
      +'<div style="position:absolute;right:8%;bottom:10%;width:18px;height:18px;border-right:2px solid rgba(255,255,255,.9);border-bottom:2px solid rgba(255,255,255,.9)"></div>'
      +'<div style="position:absolute;left:50%;top:50%;width:26px;height:26px;margin:-13px 0 0 -13px;border:1px solid rgba(255,255,255,.55);border-radius:50%"></div>'
      +'<div style="position:absolute;left:0;right:0;bottom:6px;text-align:center;font:500 10px/1.3 system-ui,sans-serif;color:rgba(255,255,255,.75)">Reconstruction - no camera sensor</div>'
      +'</div></div>'
      +'<div style="height:84px;display:flex;align-items:center;justify-content:space-between;padding:0 22px;background:#0b0b0d">'
      +'<button id="osrn-flash" aria-label="Flash" style="all:unset;width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#1c1c20;cursor:pointer"><svg width="20" height="20" viewBox="0 0 24 24" fill="rgba(255,255,255,.75)"><path d="M13 2 4 14h6l-1 8 9-12h-6z"/></svg></button>'
      +'<button id="osrn-shut" aria-label="Shutter" style="all:unset;width:62px;height:62px;border-radius:50%;border:3px solid rgba(255,255,255,.9);display:flex;align-items:center;justify-content:center;cursor:pointer"><span style="display:block;width:48px;height:48px;border-radius:50%;background:#fff"></span></button>'
      +'<button id="osrn-zoom" aria-label="Zoom" style="all:unset;width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#1c1c20;color:#fff;font:600 12px/1 system-ui;cursor:pointer">1x</button>'
      +'</div></div>';
  };
  function wireCam(){
    var sc=document.getElementById('osrn-scene'); if(!sc)return;
    var body=document.getElementById('abody'); if(body){body.style.background='#000';body.style.padding='0';}
    var z=1;
    var zoom=document.getElementById('osrn-zoom');
    if(zoom)zoom.onclick=function(){z=z>=2?1:z+0.5;zoom.textContent=z+'x';sc.style.transform='scale('+z+')';try{snd('tick');}catch(e){}};
    var fl=document.getElementById('osrn-flash');
    if(fl)fl.onclick=function(){fl.style.background=fl.style.background==='rgb(255, 214, 0)'?'#1c1c20':'#ffd600';try{snd('tick');}catch(e){}};
    var sh=document.getElementById('osrn-shut');
    if(sh)sh.onclick=function(){
      var a=shots(); a.unshift({src:'assets/wallpapers/wallpaper.jpg',t:'Camera shot',z:z,f:'saturate(1.1)',ts:Date.now()}); write(a);
      var w=document.getElementById('osrn-vf'); if(w){w.style.transition='opacity .08s';w.style.opacity='0.15';setTimeout(function(){w.style.opacity='1';w.style.transition='';},110);}
      try{snd('tick');}catch(e){}
      toastMsg('Saved to Gallery');
    };
  }
  VIEWS.gallery=function(){
    var list=shots().concat(BASE);
    var cells=list.map(function(p,i){
      return '<button data-i="'+i+'" style="all:unset;position:relative;aspect-ratio:1;background:url('+p.src+') center/cover no-repeat;cursor:pointer;filter:'+(p.f||'none')+'"><span style="position:absolute;inset:0;box-shadow:inset 0 0 0 1px rgba(0,0,0,.10)"></span></button>';
    }).join('');
    return '<div class="osrn-gal" style="position:absolute;inset:0;overflow:auto;background:var(--sheet,#fffbfe);color:var(--ink,#1c1b1f)">'
      +'<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2px;padding:2px">'+cells+'</div>'
      +'<div style="padding:12px 14px;font:400 11px/1.4 system-ui,sans-serif;color:var(--subtle,#49454f)">Photos from the artwork of this era. Camera shots appear here for this session only.</div></div>';
  };
  function wireGal(){
    var body=document.getElementById('abody'); if(body){body.style.background='';}
    document.querySelectorAll('.osrn-gal button[data-i]').forEach(function(b){
      b.onclick=function(){
        var list=shots().concat(BASE); var p=list[+b.getAttribute('data-i')]; if(!p)return;
        var ov=document.createElement('div');
        ov.style.cssText='position:absolute;inset:0;background:#000;z-index:80;display:flex;flex-direction:column';
        ov.innerHTML='<div style="flex:1;background:url('+p.src+') center/contain no-repeat #000"></div><div style="height:44px;display:flex;align-items:center;justify-content:space-between;padding:0 14px;color:#fff;font:500 12px system-ui">'+(p.t||'Photo')+'<span style="opacity:.7">tap to close</span></div>';
        ov.onclick=function(){ov.remove();};
        document.getElementById('appv').appendChild(ov);
        try{snd('tick');}catch(e){}
      };
    });
  }
  var _render=window.renderApp;
  window.renderApp=function(){
    _render.apply(this,arguments);
    try{
      if(APP&&APP.id==='camera')wireCam();
      if(APP&&APP.id==='gallery')wireGal();
    }catch(e){}
  };
})();
