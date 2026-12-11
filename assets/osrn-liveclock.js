/* Live clock panel over a baked one.
   Poster 7's home art has a clock and date printed into its pixels ("12:28" and
   "Sunday, Galaxy 15, 2011"), so it can never agree with the live status bar.
   Rather than patch that text out - which leaves visible rectangles - this covers
   the whole clock area with one deliberate translucent panel, in the era's own
   material, and draws the live time and date on it, like a clock widget sitting
   on the wallpaper. Coordinates are in the poster art's own pixels. */
(function(){
  var host=document.getElementById('home'); if(!host) return;
  var BW=496, BH=915;
  var P={top:168, bottom:306, inset:26, radius:26};
  var st=document.createElement('style');
  st.textContent='.osrn-lcp{position:absolute;display:flex;flex-direction:column;align-items:center;'
    +'justify-content:center;gap:6px;z-index:2;pointer-events:none;box-sizing:border-box;'
    +'background:rgba(9,26,40,.46);border:1px solid rgba(180,225,250,.16);'
    +'-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);'
    +'box-shadow:0 10px 30px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.06)}'
    +'.osrn-lcp .t{font:200 78px/1 Roboto,"Helvetica Neue",Arial,sans-serif;color:#fff;letter-spacing:-1px;font-variant-numeric:tabular-nums}'
    +'.osrn-lcp .d{font:400 20px/1 Roboto,"Helvetica Neue",Arial,sans-serif;color:#d2ecf9}';
  document.head.appendChild(st);
  var p=document.createElement('div'); p.className='osrn-lcp';
  p.style.top=(P.top/BH*100)+'%'; p.style.height=((P.bottom-P.top)/BH*100)+'%';
  p.style.left=(P.inset/BW*100)+'%'; p.style.right=(P.inset/BW*100)+'%';
  p.style.borderRadius=(P.radius/BW*100)+'%';
  var t=document.createElement('div'); t.className='t';
  var d=document.createElement('div'); d.className='d';
  p.appendChild(t); p.appendChild(d); host.appendChild(p);
  function two(n){ return n<10?'0'+n:''+n; }
  var DAYS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  var MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
  function tick(){
    var n=new Date(), h=n.getHours(), ap=h>=12?'PM':'AM', h12=h%12; if(h12===0) h12=12;
    t.textContent=h12+':'+two(n.getMinutes())+' '+ap;
    d.textContent=DAYS[n.getDay()]+', '+MON[n.getMonth()]+' '+n.getDate()+', '+n.getFullYear();
  }
  tick(); setInterval(tick,1000);
})();
