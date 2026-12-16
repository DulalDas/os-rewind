/* The app drawer is the poster's own panel, not a reconstruction: the panel image is the
   background, the built grid and its chrome are hidden, and a tap is mapped to the poster
   cell under the finger. Only cells with a real screen behind them open anything; a poster
   tile with no app behind it stays part of the image and does nothing - it never gets an
   invented screen. Per page: window.OSRN_DRAWER = {img, rows:[fractions], cells:[[r,c,label,appId|null],...]} */
(function(){
  var CFG=window.OSRN_DRAWER; if(!CFG) return;
  function build(){
    var dr=document.getElementById('drawer'); if(!dr) return;
    /* DR_COVER: some pages lay the drawer out short of the screen; pin it to the screen rect */
    dr.style.position='absolute'; dr.style.top='0'; dr.style.left='0';
    dr.style.right='auto'; dr.style.bottom='auto';
    dr.style.width='100%'; dr.style.height='100%';
    var sc=CFG.scale||1;   /* >1 pushes the panel's cut-off bottom row below the frame */
    var st=document.createElement('style'); st.id='osrn-pd-style';
    st.textContent='#drawer{background-color:#fff!important;background-image:url("'+CFG.img+'")!important;'
      +'background-size:100% '+(100*sc).toFixed(2)+'%!important;background-position:top center!important;'
      +'background-repeat:no-repeat!important;overflow:hidden!important}'
      +'#osrn-pd-fix{display:block!important;visibility:visible!important}'
      +'#osrn-pd-fix>div{display:flex!important}'
      /* the poster panel carries its own status bar, so the built one must not draw over it */
      +'body:has(#drawer.on) #sb,body:has(#drawer.on) #st{display:none!important}';
    document.head.appendChild(st);
    /* corrected label text drawn over the poster's own printed labels: the poster is the
       layout, the site's text is the spelling. Cells carry a 5th field with the correct name. */
    if(CFG.fix||CFG.labels||CFG.ph){
      var wrap=document.createElement('div'); wrap.id='osrn-pd-fix';
      wrap.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:4';
      var scl=CFG.scale||1, band=CFG.band||0.052, bh=CFG.bh||0.048;
      (CFG.cells||[]).forEach(function(c){
        var txt=CFG.labels?c[2]:c[4]; if(!txt) return;
        var cx=c[1]*0.25+0.125, ry=CFG.rows[c[0]];
        var d=document.createElement('div');
        d.style.cssText='position:absolute;left:'+(100*(cx-0.125)).toFixed(2)+'%;width:25%;'
          +'top:'+(100*((ry+band)*scl)).toFixed(2)+'%;height:'+(100*(bh*scl)).toFixed(2)+'%;'
          +'display:flex;align-items:center;justify-content:center;'
          +'background:'+(CFG.bg||'#e9edf0')+';overflow:hidden;'
          +'font:400 '+(CFG.fs||10)+'px system-ui,-apple-system,Roboto,sans-serif;color:'+(CFG.fg||'#5f6368')+';';
        d.textContent=txt;
        wrap.appendChild(d);
      });
      /* PH: the poster's search placeholder is its own lettering; patch it out and draw the site's word.
         x0/x1/y0/y1 are fractions of the panel, gh is the poster glyph height as a fraction of it. */
      if(CFG.ph){
        var p=CFG.ph, psc=CFG.scale||1, dy=(p.y1-p.y0)*psc;
        var patch=document.createElement('div');
        patch.style.cssText='position:absolute;left:'+(100*p.x0).toFixed(2)+'%;width:'+(100*(p.x1-p.x0)).toFixed(2)+'%;'
          +'top:'+(100*(p.y0*psc)).toFixed(2)+'%;height:'+(100*dy).toFixed(2)+'%;background:'+(p.bg||'#fff')+';z-index:5';
        wrap.appendChild(patch);
        var tx=document.createElement('div');
        var fs=((p.gh||0.018)/0.72)*psc*(dr.offsetHeight||500);
        tx.style.cssText='position:absolute;left:'+(100*p.tx).toFixed(2)+'%;top:'+(100*(p.y0*psc)).toFixed(2)+'%;'
          +'height:'+(100*dy).toFixed(2)+'%;display:flex;align-items:center;white-space:nowrap;z-index:6;'
          +'font:400 '+fs.toFixed(2)+'px system-ui,-apple-system,Roboto,sans-serif;color:'+(p.fg||'#6c6c6c')+';';
        tx.textContent=p.t;
        wrap.appendChild(tx);
      }
      dr.appendChild(wrap);
    }
    ['dgrid','dsearch','dsb','dhandle','dtabs','dg','wgt','dnone'].forEach(function(id){
      var e=document.getElementById(id); if(e) e.style.display='none';
    });
    var dead=[]; (CFG.cells||[]).forEach(function(c){ if(!c[3]) dead.push(c[2]); });
    window.OSRN_DRAWER_DEAD=dead;
    function open(cell){
      if(!cell||!cell[3]) return false;
      try{ if(typeof window.openApp==='function'){ window.openApp(cell[3]); return true; } }catch(e){}
      return false;
    }
    function hitAt(fx,fy){
      var best=null, bd=1e9;
      (CFG.cells||[]).forEach(function(c){
        var cx=c[1]*0.25+0.125, cy=CFG.rows[c[0]]*(CFG.scale||1);
        var d=Math.abs(fx-cx)+Math.abs(fy-cy)*0.8;
        if(Math.abs(fx-cx)<0.125&&Math.abs(fy-cy)<0.07&&d<bd){ bd=d; best=c; }
      });
      return best;
    }
    function handle(e){
      var r=dr.getBoundingClientRect(); if(!r.width||!r.height) return;
      var p=(e.changedTouches&&e.changedTouches[0])||e;
      var fx=(p.clientX-r.left)/r.width, fy=(p.clientY-r.top)/r.height;
      if(fx<0||fx>1||fy<0||fy>1) return;
      var cell=hitAt(fx,fy);
      window.__pdlast={fx:+fx.toFixed(3),fy:+fy.toFixed(3),cell:cell?cell[2]:null};
      if(cell){ e.preventDefault(); e.stopPropagation(); open(cell); }
    }
    dr.addEventListener('touchend',handle,true);
    dr.addEventListener('click',handle,true);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',build); else build();
})();
