/* OS Rewind - Android 2.2 Froyo Gallery (the 3D gallery).
   Built from TechRadar's Android 2.2 hands-on screenshots: t03 (the curved fan of
   white-framed photo cards over a blurred backdrop, Gallery pill top left, camera
   button top right) and t01 (the zoom overlay with the 1.5x / 7.5x scale slider). */
window.FroyoGallery3D = function (host, o) {
  var L = o.lang === 'bn';
  function T(en, bn) { return L ? bn : en; }
  var snd = o.tick || function () {};
  var toast = o.toast || function () {};
  var P = o.photos || [];
  var cur = 0;

  if (!document.getElementById('fyg-css')) {
    var st = document.createElement('style'); st.id = 'fyg-css';
    st.textContent = [
      '.fyg{position:absolute;inset:0;background:#000;overflow:hidden;font-family:"Droid Sans",Roboto,Arial,sans-serif;color:#fff}',
      '.fyg-bg{position:absolute;inset:-40px;background-size:cover;background-position:center;filter:blur(18px) brightness(.45);transition:background-image .3s}',
      '.fyg-pill{position:absolute;left:10px;top:10px;z-index:4;background:rgba(40,40,40,.75);border:1px solid #666;border-radius:16px;padding:5px 14px;font-size:13px;color:#eee}',
      '.fyg-cam{position:absolute;right:10px;top:9px;z-index:4;width:34px;height:30px;border-radius:6px;background:rgba(40,40,40,.75);border:1px solid #666;display:flex;align-items:center;justify-content:center}',
      '.fyg-cam svg{width:18px;height:18px;fill:#e8e8e8}',
      '.fyg-fan{position:absolute;inset:0;z-index:2}',
      '.fyg-card{position:absolute;left:50%;top:46%;width:118px;height:92px;margin:-46px 0 0 -59px;border:3px solid #fff;background-size:cover;background-position:center;box-shadow:0 4px 12px rgba(0,0,0,.65);transition:transform .28s,left .28s,top .28s,opacity .28s}',
      '.fyg-card.sel{box-shadow:0 8px 22px rgba(0,0,0,.8)}',
      '.fyg-full{position:absolute;inset:0;background:#000;z-index:6;display:flex;flex-direction:column}',
      '.fyg-img{flex:1;background-size:contain;background-repeat:no-repeat;background-position:center}',
      '.fyg-bar{height:46px;background:linear-gradient(#2c2c2c,#141414);border-top:1px solid #444;display:flex;align-items:center;justify-content:space-around}',
      '.fyg-bar button{background:linear-gradient(#3c3c3c,#242424);border:1px solid #555;border-radius:4px;color:#eee;font-size:12px;padding:6px 12px}',
      '.fyg-zoom{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:7;background:rgba(20,20,20,.88);border:1px solid #555;border-radius:6px;padding:12px 14px;display:flex;flex-direction:column;gap:8px;font-size:12px;color:#ddd}',
      '.fyg-zoom .row{display:flex;align-items:center;gap:8px}',
      '.fyg-zoom input{width:150px}'
    ].join('\n');
    document.head.appendChild(st);
  }

  var root = document.createElement('div'); root.className = 'fyg';
  var bg = document.createElement('div'); bg.className = 'fyg-bg';
  var pill = document.createElement('div'); pill.className = 'fyg-pill'; pill.textContent = T('Gallery', 'গ্যালারি');
  var cam = document.createElement('div'); cam.className = 'fyg-cam';
  cam.innerHTML = '<svg viewBox="0 0 24 24"><path d="M9 3l-1.5 2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3.5L15 3H9zm3 5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11zm0 2a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z"/></svg>';
  cam.onclick = function () { snd(); if (o.onCamera) o.onCamera(); else toast(T('Camera', 'ক্যামেরা')); };
  var fan = document.createElement('div'); fan.className = 'fyg-fan';
  root.appendChild(bg); root.appendChild(fan); root.appendChild(pill); root.appendChild(cam); host.appendChild(root);

  var cards = [];
  P.forEach(function (p, i) {
    var c = document.createElement('div'); c.className = 'fyg-card';
    c.style.backgroundImage = 'url("' + p + '")';
    c.onclick = function () { snd(); if (i === cur) open(i); else { cur = i; layout(); } };
    fan.appendChild(c); cards.push(c);
  });

  function layout() {
    bg.style.backgroundImage = 'url("' + (P[cur] || '') + '")';
    cards.forEach(function (c, i) {
      var d = i - cur;
      var ang = Math.max(-40, Math.min(40, d * 9));
      var x = -d * 62;
      var y = Math.min(120, d * d * 9);
      var sc = Math.max(.55, 1 - Math.abs(d) * .09);
      c.style.transform = 'translate(' + x + 'px,' + y + 'px) rotate(' + ang + 'deg) scale(' + sc + ')';
      c.style.opacity = Math.abs(d) > 5 ? 0 : 1;
      c.style.zIndex = 20 - Math.abs(d);
      c.classList.toggle('sel', d === 0);
    });
  }

  function open(i) {
    var v = document.createElement('div'); v.className = 'fyg-full';
    var img = document.createElement('div'); img.className = 'fyg-img'; img.style.backgroundImage = 'url("' + P[i] + '")';
    var bar = document.createElement('div'); bar.className = 'fyg-bar';
    var z = document.createElement('button'); z.textContent = T('Zoom', 'জুম');
    z.onclick = function () { snd(); zoomOverlay(v); };
    var sh = document.createElement('button'); sh.textContent = T('Share', 'শেয়ার');
    sh.onclick = function () { snd(); toast(T('Nothing to share with in the museum', 'মিউজিয়ামে শেয়ার করার অ্যাপ নেই')); };
    var wp = document.createElement('button'); wp.textContent = T('Set as wallpaper', 'ওয়ালপেপার');
    wp.onclick = function () { snd(); if (o.onWallpaper) o.onWallpaper(P[i]); };
    var bk = document.createElement('button'); bk.textContent = T('Back', 'ফিরে');
    bk.onclick = function () { snd(); v.remove(); };
    bar.appendChild(z); bar.appendChild(sh); bar.appendChild(wp); bar.appendChild(bk);
    v.appendChild(img); v.appendChild(bar); root.appendChild(v);
    v.onclick = function (e) { if (e.target === v || e.target === img) v.remove(); };
  }

  function zoomOverlay(v) {
    if (v.querySelector('.fyg-zoom')) return;
    var z = document.createElement('div'); z.className = 'fyg-zoom';
    z.innerHTML = '<div class="row"><span>1.5x</span><input type="range" min="1.5" max="7.5" step="0.5" value="1.5"><span class="val">1.5x</span></div><div class="row" style="justify-content:flex-end"><button>Done</button></div>';
    var rng = z.querySelector('input'), val = z.querySelector('.val');
    rng.oninput = function () { val.textContent = rng.value + 'x'; snd(); };
    z.querySelector('button').onclick = function () { z.remove(); };
    v.appendChild(z);
  }

  layout();
  return {
    menu: function () {
      if (!window.hmenu) return;
      window.hmenu(true, [
        ['ic_menu_gallery', T('Show all pictures', 'সব ছবি'), function () { cur = 0; layout(); }],
        ['ic_menu_camera', T('Camera', 'ক্যামেরা'), function () { if (o.onCamera) o.onCamera(); }]
      ]);
    },
    close: function () { root.remove(); }
  };
};
