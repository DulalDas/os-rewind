/* One control per era page: it floats on the phone's bottom bezel while the page is
   showing its lock screen, and pressing it does the whole job in one gesture - ask for
   full screen, turn on the site's own full screen mode, and leave the visitor on the
   lock screen with the era's tap-to-unlock ready. */
(function(){
  var doc=document;
  function phone(){ return doc.querySelector('.phone'); }
  function lockEl(){ return doc.getElementById('lock'); }
  function lockShown(){
    var l=lockEl(); if(!l) return false;
    var b=l.getBoundingClientRect(), cs=getComputedStyle(l);
    if(cs.display==='none'||+cs.opacity<0.05) return false;
    return b.width>20&&b.height>20;
  }
  var btn=null, started=false;
  function place(){
    if(!btn) return;
    var ph=phone(); if(!ph) return;
    var r=ph.getBoundingClientRect();
    btn.style.top=Math.round(r.bottom-38)+'px';
    var show=!started && lockShown() && !doc.body.classList.contains('osrn-fs');
    btn.classList.toggle('on',show);
  }
  function start(){
    if(started) return; started=true;
    try{ var el=doc.documentElement;
      if(el.requestFullscreen){ var p=el.requestFullscreen(); if(p&&p.catch)p.catch(function(){}); }
      else if(el.webkitRequestFullscreen){ el.webkitRequestFullscreen(); }
    }catch(e){}
    try{ var f=doc.getElementById('osrn-fsw');
      if(f && !doc.body.classList.contains('osrn-fs')) f.click(); }catch(e){}
    btn.classList.remove('on');
    try{ if(typeof window.show==='function') window.show('lock'); }catch(e){}
  }
  function build(){
    if(doc.getElementById('osrn-live')) return;
    btn=doc.createElement('button');
    btn.id='osrn-live'; btn.type='button'; btn.textContent='Live preview';
    btn.setAttribute('aria-label','Live preview: start the simulation in full screen');
    btn.addEventListener('click',function(e){ e.preventDefault(); e.stopPropagation(); start(); });
    btn.addEventListener('touchend',function(e){ e.preventDefault(); e.stopPropagation(); start(); },{passive:false});
    doc.body.appendChild(btn);
    place(); setInterval(place,300);
    addEventListener('resize',place); addEventListener('scroll',place,true);
    if(doc.body.classList.contains('osrn-fs')) btn.classList.remove('on');
  }
  if(doc.readyState==='loading') doc.addEventListener('DOMContentLoaded',build); else build();
})();
