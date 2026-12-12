/* The app drawer is the poster's own panel, not a reconstruction: the panel image is the
   background, the built grid and its chrome are hidden, and a tap is mapped to the poster
   cell under the finger. Only cells with a real screen behind them open anything; a poster
   tile with no app behind it stays part of the image and does nothing - it never gets an
   invented screen. Per page: window.OSRN_DRAWER = {img, rows:[fractions], cells:[[r,c,label,appId|null],...]} */
(function(){
  var CFG=window.OSRN_DRAWER; if(!CFG) return;
  function build(){
    var dr=document.getElementById('drawer'); if(!dr) return;
    dr.style.background='#fff url("'+CFG.img+'") 0 0/100% 100% no-repeat';
    dr.style.overflow='hidden';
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
        var cx=c[1]*0.25+0.125, cy=CFG.rows[c[0]];
        var d=Math.abs(fx-cx)+Math.abs(fy-cy)*0.8;
        if(Math.abs(fx-cx)<0.125&&Math.abs(fy-cy)<0.06&&d<bd){ bd=d; best=c; }
      });
      return best;
    }
    function handle(e){
      var r=dr.getBoundingClientRect(); if(!r.width||!r.height) return;
      var p=(e.changedTouches&&e.changedTouches[0])||e;
      var fx=(p.clientX-r.left)/r.width, fy=(p.clientY-r.top)/r.height;
      if(fx<0||fx>1||fy<0||fy>1) return;
      var cell=hitAt(fx,fy);
      if(cell){ e.preventDefault(); e.stopPropagation(); open(cell); }
    }
    dr.addEventListener('touchend',handle,true);
    dr.addEventListener('click',handle,true);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',build); else build();
})();
