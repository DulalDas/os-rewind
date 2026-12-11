/* Live clock over a baked one.
   Some era screens are the poster's own pixels, and that art has a clock and date
   printed into it (poster 7 prints "Sunday, Galaxy 15, 2011" at 12:28). Those can
   never agree with the status bar. This paints the baked bands out with the colour
   sampled from the wallpaper around them and draws a live time and date in the
   poster's own face, weight, size and colour, in exactly the same place.
   Coordinates are in the poster art's own pixels (496x915 for poster 7). */
(function(){
  var host=document.getElementById('home'); if(!host) return;
  var BW=496, BH=915;
  var spec=[
    {cls:'osrn-lc', y0:176, y1:258, size:78, weight:200, ink:'#ffffff', ls:'-1px', fmt:'time'},
    {cls:'osrn-ld', y0:274, y1:302, size:20,  weight:400, ink:'#d2ecf9', ls:'0',      fmt:'date'}
  ];
  var st=document.createElement('style');
  st.textContent='.osrn-lc,.osrn-ld{position:absolute;left:0;right:0;text-align:center;pointer-events:none;'
    +'font-family:Roboto,"Helvetica Neue",Arial,sans-serif;font-variant-numeric:tabular-nums;'
    +'z-index:2}'
    +'.osrn-lc{display:flex;align-items:center;justify-content:center}';
  document.head.appendChild(st);
  function pct(v){ return (v/BH*100)+'%'; }
  var els={};
  spec.forEach(function(s){
    var d=document.createElement('div'); d.className=s.cls;
    d.style.top=pct(s.y0); d.style.height=pct(s.y1-s.y0);
    d.style.fontSize=s.size+'px';
    d.style.fontWeight=s.weight; d.style.color=s.ink; d.style.letterSpacing=s.ls;
    /* paint the baked text out with real wallpaper pixels taken from just below the band,
       so the gradient and the wallpaper's own lines continue through the patch */
    var bg=getComputedStyle(host).backgroundImage;
    if(bg&&bg!=='none'){ d.style.backgroundImage=bg; d.style.backgroundRepeat='no-repeat';
      d.style.backgroundSize=BW+'px '+BH+'px';
      d.style.backgroundPosition='0 '+(-(s.y0+150))+'px'; }
    host.appendChild(d); els[s.fmt]=d;
  });
  function two(n){ return n<10?'0'+n:''+n; }
  var DAYS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  var MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
  function tick(){
    var d=new Date();
    var h=d.getHours(), ap=h>=12?'PM':'AM', h12=h%12; if(h12===0)h12=12;
    if(els.time) els.time.textContent=h12+':'+two(d.getMinutes())+' '+ap;
    if(els.date) els.date.textContent=DAYS[d.getDay()]+', '+MON[d.getMonth()]+' '+d.getDate()+', '+d.getFullYear();
  }
  tick(); setInterval(tick,1000);
})();
