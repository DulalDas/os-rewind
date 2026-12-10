/* OS Rewind - Android 1.6 Donut Gallery.
   Built from GSMArena's Acer Liquid review (Android 1.6), screenshots 052 (thumbnail
   grid: four columns, white-bordered tiles on black) and 038 (photo viewer menu:
   Zoom, Rotate image, View image). */
window.DonutGallery = function (host, o) {
  var L = o.lang === 'bn';
  function T(en, bn) { return L ? bn : en; }
  var snd = o.tick || function () {};
  var toast = o.toast || function () {};
  var PH = o.photos || [];

  if (!document.getElementById('dng-css')) {
    var st = document.createElement('style'); st.id = 'dng-css';
    st.textContent = [
      '.dng{position:absolute;inset:0;background:#000;display:flex;flex-direction:column;font-family:"Droid Sans","Roboto",Arial,sans-serif;color:#000}',
      '.dng-bar{height:44px;background:linear-gradient(#f7f7f7,#c9c9c9);border-bottom:1px solid #6f6f6f;display:flex;align-items:center;padding:0 12px;font-size:17px;color:#111}',
      '.dng-bar b{font-weight:normal;flex:1;text-align:center;margin-left:-20px}',
      '.dng-bar .back{width:26px;height:26px;border:1px solid #8c8c8c;border-radius:4px;background:linear-gradient(#fdfdfd,#d6d6d6);display:flex;align-items:center;justify-content:center;font-size:15px}',
      '.dng-grid{flex:1;overflow:auto;background:#000;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:max-content;align-content:start;gap:3px;padding:3px}',
      '.dng-t{position:relative;padding-top:100%;border:2px solid #fff;box-sizing:border-box;overflow:hidden}',
      '.dng-t i{position:absolute;inset:0;background-size:cover;background-position:center;display:block}',
      '.dng-t.v::after{content:"";position:absolute;right:5px;bottom:5px;width:0;height:0;border-left:8px solid transparent;border-right:8px solid transparent;border-top:11px solid #fff;transform:rotate(-90deg);z-index:2}',
      '.dng-view{position:absolute;inset:0;background:#000;display:flex;flex-direction:column;z-index:3}',
      '.dng-ph{flex:1;background-size:contain;background-repeat:no-repeat;background-position:center}',
      '.dng-foot{height:52px;background:linear-gradient(#e9e9e9,#c2c2c2);border-top:1px solid #6f6f6f;display:flex;align-items:center;justify-content:space-around}',
      '.dng-foot button{border:1px solid #8c8c8c;background:linear-gradient(#fdfdfd,#dcdcdc);border-radius:4px;font-size:13px;padding:6px 14px;color:#111}',
      '.dng-note{position:absolute;left:0;right:0;bottom:58px;text-align:center;color:#ddd;font-size:12px;letter-spacing:.4px}'
    ].join('\n');
    document.head.appendChild(st);
  }

  var root = document.createElement('div'); root.className = 'dng';
  var bar = document.createElement('div'); bar.className = 'dng-bar';
  var grid = document.createElement('div'); grid.className = 'dng-grid';
  root.appendChild(bar); root.appendChild(grid); host.appendChild(root);

  function head(title, withBack) {
    bar.innerHTML = '';
    if (withBack) {
      var b = document.createElement('div'); b.className = 'back'; b.innerHTML = '&#9664;';
      b.onclick = function () { snd(); if (o.onExit) o.onExit(); };
      bar.appendChild(b);
    }
    var t = document.createElement('b'); t.textContent = title; bar.appendChild(t);
  }

  function viewer(src, name, isVideo) {
    snd();
    var v = document.createElement('div'); v.className = 'dng-view';
    var p = document.createElement('div'); p.className = 'dng-ph'; p.style.backgroundImage = 'url("' + src + '")';
    var f = document.createElement('div'); f.className = 'dng-foot';
    var share = document.createElement('button'); share.textContent = T('Share', 'শেয়ার');
    share.onclick = function () { snd(); toast(T('No app to share with in the museum', 'মিউজিয়ামে শেয়ার করার অ্যাপ নেই')); };
    var setw = document.createElement('button'); setw.textContent = T('Set as wallpaper', 'ওয়ালপেপার');
    setw.onclick = function () { snd(); if (o.onWallpaper) o.onWallpaper(src); };
    var del = document.createElement('button'); del.textContent = T('Delete', 'মুছো');
    del.onclick = function () { snd(); toast(T('Read-only in the museum', 'মিউজিয়ামে শুধু দেখা যায়')); };
    var back2 = document.createElement('button'); back2.textContent = T('Back', 'ফিরে');
    back2.onclick = function () { snd(); v.remove(); };
    f.appendChild(share); f.appendChild(setw); f.appendChild(del); f.appendChild(back2);
    var note = document.createElement('div'); note.className = 'dng-note'; note.textContent = name;
    v.appendChild(p); v.appendChild(note); v.appendChild(f);
    if (isVideo) { var pl = document.createElement('div'); pl.style.cssText = 'position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);width:54px;height:54px;border-radius:27px;background:rgba(0,0,0,.55);border:2px solid #fff;color:#fff;display:flex;align-items:center;justify-content:center;font-size:22px'; pl.innerHTML = '&#9654;'; v.appendChild(pl); }
    root.appendChild(v);
    v.onclick = function (e) { if (e.target === v || e.target === p) { v.remove(); } };
  }

  function gridView() {
    head(T('Gallery', 'গ্যালারি'), true);
    grid.innerHTML = '';
    grid.style.display = 'grid';
    PH.forEach(function (p, i) {
      var d = document.createElement('div'); d.className = 'dng-t';
      d.innerHTML = '<i style="background-image:url(\'' + p.src + '\')"></i>';
      d.onclick = function () { viewer(p.src, p.name, false); };
      grid.appendChild(d);
    });
    (o.videos || []).forEach(function (p) {
      var d = document.createElement('div'); d.className = 'dng-t v';
      d.innerHTML = '<i style="background-image:url(\'' + p.src + '\')"></i>';
      d.onclick = function () { viewer(p.src, p.name, true); };
      grid.appendChild(d);
    });
  }

  gridView();
  return {
    menu: function () {
      if (!window.hmenu) return;
      window.hmenu(true, [
        ['ic_menu_zoom', T('Zoom', 'জুম'), function () { toast(T('Tap a picture to open it', 'ছবিতে চাপ দিলে খুলবে')); }],
        ['ic_menu_rotate', T('Rotate image', 'ঘোরাও'), function () { toast(T('Open a picture first', 'আগে ছবি খোলো')); }],
        ['ic_menu_view', T('View image', 'ছবি দেখো'), function () { toast(T('Tap a picture to open it', 'ছবিতে চাপ দিলে খুলবে')); }]
      ]);
    },
    close: function () { root.remove(); }
  };
};
