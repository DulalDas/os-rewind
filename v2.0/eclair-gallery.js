/* Android 2.0/2.1 Gallery3D. Built to GSMArena's Nexus One (2.1) screenshots e023-e025:
   album stack of leaning white frames, "Camera (5)", the grey capsule top bar, a two-across
   photo wall with a bottom slider, and a full-bleed photo view. */
window.EclairGallery = function (host, o) {
  o = o || {};
  var L = o.lang === 'bn';
  function T(en, bn) { return L ? bn : en; }
  var el = function (t, c, h) { var d = document.createElement(t); if (c) d.className = c; if (h != null) d.innerHTML = h; return d; };
  var P = o.photos || [];
  var IMG = o.imgBase || 'assets/photos/';

  var CSS = ''
    + '.eg{position:absolute;inset:0;background:#0d0d0d;color:#fff;overflow:hidden;font-size:15px}'
    + '.eg .ground{position:absolute;inset:0;background:url(\'assets/wallpapers/eclair-streaks-p.jpg\') center/cover no-repeat;filter:blur(9px) brightness(.55) saturate(.8);transform:scale(1.08)}'
    + '.eg .title{position:absolute;left:6px;top:6px;display:flex;align-items:center;gap:7px;background:linear-gradient(#6a6a6a,#3a3a3a);border:1px solid #7d7d7d;border-radius:0 14px 14px 0;padding:5px 14px 5px 8px;font-size:14px;color:#f0f0f0;z-index:4}'
    + '.eg .cam{position:absolute;right:10px;top:6px;width:34px;height:34px;border-radius:50%;background:linear-gradient(#6a6a6a,#3a3a3a);border:1px solid #777;display:flex;align-items:center;justify-content:center;z-index:4;cursor:pointer}'
    + '.eg .cam svg{width:18px;height:18px;fill:#eee}'
    + '.eg .stack{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%);width:200px;height:160px;cursor:pointer}'
    + '.eg .stack .fr{position:absolute;background:#fff;padding:4px;box-shadow:0 2px 6px rgba(0,0,0,.5)}'
    + '.eg .stack .fr img{display:block;width:100%;height:100%;object-fit:cover}'
    + '.eg .label{position:absolute;left:-40px;right:-40px;top:100%;margin-top:14px;text-align:center;font-size:17px;color:#f4f4f4;text-shadow:0 1px 2px rgba(0,0,0,.7)}'
    + '.eg .bar{position:absolute;left:0;right:0;top:0;height:40px;background:linear-gradient(#4b4b4b,#2b2b2b);border-bottom:1px solid #111;display:flex;align-items:center;gap:8px;padding:0 10px;z-index:4}'
    + '.eg .pill{display:flex;align-items:center;gap:7px;background:linear-gradient(#8a8a8a,#5e5e5e);border:1px solid #9a9a9a;border-radius:14px;padding:4px 12px;font-size:13px;color:#fff}'
    + '.eg .pill svg{width:15px;height:15px;fill:#fff}'
    + '.eg .chev{color:#c9c9c9;font-size:16px;margin-left:2px}'
    + '.eg .spacer{flex:1}'
    + '.eg .gridbtn,.eg .stackbtn{cursor:pointer;opacity:.9}'
    + '.eg .gridbtn svg,.eg .stackbtn svg{width:17px;height:17px;fill:#eee}'
    + '.eg .sw{width:38px;height:18px;border-radius:9px;background:#8c8c8c;border:1px solid #aaa;position:relative;cursor:pointer}'
    + '.eg .sw i{position:absolute;top:1px;left:1px;width:14px;height:14px;border-radius:50%;background:#f4f4f4}'
    + '.eg .sw.on{background:#4a7ec0}'
    + '.eg .sw.on i{left:21px}'
    + '.eg .wall{position:absolute;left:0;right:0;top:40px;bottom:56px;overflow:hidden}'
    + '.eg .track{display:flex;flex-wrap:wrap;align-content:flex-start;justify-content:center;gap:12px 10px;padding:14px 10px;transition:transform .18s linear}'
    + '.eg .cell{position:relative;background:#fff;padding:3px;box-shadow:0 1px 4px rgba(0,0,0,.6);cursor:pointer}'
    + '.eg .cell img{display:block;width:100%;height:100%;object-fit:cover}'
    + '.eg .cell .play{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:26px;height:26px;border-radius:50%;background:rgba(0,0,0,.55);border:2px solid #fff;display:flex;align-items:center;justify-content:center}'
    + '.eg .cell .play:after{content:"";border-left:8px solid #fff;border-top:5px solid transparent;border-bottom:5px solid transparent;margin-left:2px}'
    + '.eg .slider{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);display:flex;align-items:center;gap:0;width:250px;height:34px;background:linear-gradient(#9a9a9a,#5f5f5f);border:1px solid #b0b0b0;border-radius:17px;z-index:5;cursor:pointer;user-select:none}'
    + '.eg .slider .ar{width:34px;text-align:center;color:#2b2b2b;font-size:13px}'
    + '.eg .slider .tk{flex:1;display:flex;justify-content:space-between;padding:0 6px}'
    + '.eg .slider .tk b{width:3px;height:3px;border-radius:50%;background:#3a3a3a;display:block}'
    + '.eg .photo{position:absolute;inset:0;background:#000;display:flex;align-items:center;justify-content:center;z-index:8}'
    + '.eg .photo img{max-width:100%;max-height:100%;object-fit:contain}'
    + '.eg .photo .chrome{position:absolute;inset:0}'
    + '.eg .photo .top2{position:absolute;left:0;right:0;top:0;height:46px;background:linear-gradient(rgba(0,0,0,.6),transparent);display:flex;align-items:center;gap:8px;padding:0 10px;font-size:13.5px;color:#f2f2f2}'
    + '.eg .photo .count{display:flex;align-items:center;gap:6px;background:linear-gradient(#8d8d8d,#5c5c5c);border:1px solid #a5a5a5;border-radius:14px;padding:3px 12px 3px 8px;font-size:13px;color:#fff}'
    + '.eg .photo .bot2{position:absolute;left:0;right:0;bottom:0;height:56px;background:linear-gradient(transparent,rgba(0,0,0,.75));display:flex;align-items:center;justify-content:space-between;padding:0 14px;font-size:14px;color:#f0f0f0}'
    + '.eg .photo .bot2 .grp{display:flex;align-items:center;gap:7px;cursor:pointer}'
    + '.eg .photo .bot2 .pill2{background:linear-gradient(#8d8d8d,#5c5c5c);border:1px solid #a5a5a5;border-radius:15px;padding:5px 14px;display:flex;align-items:center;gap:7px}'
    + '.eg .photo .bot2 span{cursor:pointer}'
    + '.eg .menu{position:absolute;left:8px;bottom:60px;background:#1e1e1e;border:1px solid #444;min-width:170px;z-index:9}'
    + '.eg .menu div{padding:10px 14px;font-size:13.5px;border-bottom:1px solid #2e2e2e;cursor:pointer;color:#eee}'
    + '.eg .menu div:last-child{border-bottom:0}'
    + '.eg .menu div:active{background:#333}';
  if (!document.getElementById('egCSS')) { var st = el('style'); st.id = 'egCSS'; st.textContent = CSS; document.head.appendChild(st); }

  var root = el('div', 'eg');
  var ground = el('div', 'ground');
  var ui = el('div', '');
  root.append(ground, ui);
  host.innerHTML = ''; host.appendChild(root);

  var state = { view: 'albums', two: true, pan: 0, idx: 0, chrome: true };
  var CELL = 176;

  var ICON_IMG = '<svg viewBox="0 0 24 24"><path d="M3 5h18v14H3zm2 2v10h14V7zM6 9l3 3 3-4 4 5H6z"/></svg>';
  var ICON_CAM = '<svg viewBox="0 0 24 24"><path d="M9 4l-1.5 2H4v14h16V6h-3.5L15 4zm3 5a4 4 0 110 8 4 4 0 010-8zm0 2a2 2 0 100 4 2 2 0 000-4z"/></svg>';
  var ICON_GRID = '<svg viewBox="0 0 24 24"><path d="M4 4h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4zM4 10h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4zM4 16h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4z"/></svg>';
  var ICON_STACK = '<svg viewBox="0 0 24 24"><path d="M7 3h11l3 3v11h-2V7l-2-2H7zM4 7h11l3 3v11H4zm2 2v10h10V9z"/></svg>';

  function layout() {
    var wallW = 360, cols = state.two ? 2 : 1;
    var cw = state.two ? 150 : 340;
    root.querySelectorAll('.cell').forEach(function (c) { c.style.width = cw + 'px'; c.style.height = (cw * 0.68) + 'px'; });
  }

  function albums() {
    ui.innerHTML = '';
    var t = el('div', 'title', ICON_IMG + '<span>Gallery</span>');
    var cam = el('div', 'cam', ICON_CAM);
    cam.onclick = function () { if (o.onCamera) o.onCamera(); else if (o.toast) o.toast('Camera'); };
    var stack = el('div', 'stack');
    P.slice(0, 3).forEach(function (p, i) {
      var fr = el('div', 'fr', '<img src="' + IMG + p + '" alt="">');
      fr.style.cssText = 'width:150px;height:112px;left:' + (10 + i * 16) + 'px;top:' + (10 + i * 14) + 'px;transform:rotate(' + (i * 5 - 6) + 'deg)';
      stack.appendChild(fr);
    });
    var label = el('div', 'label', T('Camera', 'ক্যামেরা') + ' (' + P.length + ')');
    stack.appendChild(label);
    stack.onclick = function () { state.view = 'grid'; grid(); };
    ui.append(t, cam, stack);
  }

  function grid() {
    ui.innerHTML = '';
    var bar = el('div', 'bar');
    var pill = el('div', 'pill', ICON_IMG + '<span>' + T('Camera', 'ক্যামেরা') + '</span>');
    var chev = el('div', 'chev', '&rsaquo;');
    var gb = el('div', 'gridbtn', ICON_GRID);
    gb.onclick = function () { state.two = !state.two; state.pan = 0; grid(); };
    var sw = el('div', 'sw' + (state.two ? '' : ' on'), '<i></i>');
    sw.onclick = function () { state.two = !state.two; state.pan = 0; grid(); };
    var sb = el('div', 'stackbtn', ICON_STACK);
    sb.onclick = function () { state.view = 'albums'; albums(); };
    bar.append(pill, chev, el('div', 'spacer'), gb, sw, sb);
    ui.appendChild(bar);

    var wall = el('div', 'wall');
    var track = el('div', 'track');
    P.forEach(function (p, i) {
      var cell = el('div', 'cell', '<img src="' + IMG + p + '" alt="">');
      cell.style.width = (state.two ? 150 : 340) + 'px';
      cell.style.height = Math.round((state.two ? 150 : 340) * 0.68) + 'px';
      if (p === 'p5.jpg') cell.appendChild(el('div', 'play'));
      cell.onclick = function () { state.idx = i; state.view = 'photo'; state.chrome = true; photo(); };
      track.appendChild(cell);
    });
    wall.appendChild(track);
    ui.appendChild(wall);

    var sl = el('div', 'slider');
    var dots = '';
    for (var i = 0; i < 16; i++) dots += '<b></b>';
    sl.innerHTML = '<div class="ar">&#9664;</div><div class="tk">' + dots + '</div><div class="ar">&#9654;</div>';
    var ars = sl.querySelectorAll('.ar');
    ars[0].onclick = function (e) { e.stopPropagation(); pan(-1); };
    ars[1].onclick = function (e) { e.stopPropagation(); pan(1); };
    var dragging = false, sx = 0, startPan = 0;
    function down(e) { dragging = true; sx = (e.touches ? e.touches[0].clientX : e.clientX); startPan = state.pan; }
    function move(e) {
      if (!dragging) return;
      var x = (e.touches ? e.touches[0].clientX : e.clientX);
      state.pan = Math.max(-maxPan(), Math.min(0, startPan + (x - sx) * 0.6));
      track.style.transform = 'translateX(' + state.pan + 'px)';
    }
    function up() { dragging = false; }
    sl.addEventListener('mousedown', down); sl.addEventListener('touchstart', down, { passive: true });
    window.addEventListener('mousemove', move); window.addEventListener('touchmove', move, { passive: true });
    window.addEventListener('mouseup', up); window.addEventListener('touchend', up);
    wall.addEventListener('wheel', function (e) { e.preventDefault(); pan(e.deltaY > 0 ? 1 : -1); }, { passive: false });
    ui.appendChild(sl);
    function maxPan() { var t = track.getBoundingClientRect().height; var w = wall.getBoundingClientRect().height; return Math.max(0, t - w); }
    function pan(dir) {
      state.pan = Math.max(-maxPan(), Math.min(0, state.pan - dir * (state.two ? 330 : 240)));
      track.style.transform = 'translateX(' + state.pan + 'px)';
    }
  }

  function photo() {
    ui.innerHTML = '';
    var p = el('div', 'photo', '<img src="' + IMG + P[state.idx] + '" alt="">');
    var ch = el('div', 'chrome');
    ch.innerHTML = '<div class="top2"><div class="count"><svg viewBox="0 0 24 24" style="width:15px;height:15px;fill:#fff"><path d="M9 4l-1.5 2H4v14h16V6h-3.5L15 4zm3 5a4 4 0 110 8 4 4 0 010-8z"/></svg>' + (state.idx + 1) + ' / ' + P.length + '</div></div>'
      + '<div class="bot2"><div class="grp" data-a="slide">&#9654; ' + T('Slideshow', 'স্লাইডশো') + '</div>'
      + '<div class="grp pill2" data-a="menu">&#9662; ' + T('Menu', 'মেনু') + '</div></div>';
    p.appendChild(ch);
    p.onclick = function (e) { if (e.target.closest('.grp')) return; state.chrome = !state.chrome; ch.style.display = state.chrome ? '' : 'none'; };
    ch.querySelectorAll('.grp').forEach(function (s) {
      s.onclick = function (e) {
        e.stopPropagation();
        var a = s.dataset.a;
        if (a === 'slide') { state.idx = (state.idx + 1) % P.length; photo(); }
        else if (a === 'menu') menu();
      };
    });
    ui.appendChild(p);
  }

  function menu() {
    var old = root.querySelector('.menu'); if (old) { old.remove(); return; }
    var m = el('div', 'menu');
    [['wall', T('Set as wallpaper', 'ওয়ালপেপার')], ['share', T('Share', 'শেয়ার')], ['details', T('Details', 'বিস্তারিত')]].forEach(function (r) {
      var d = el('div', '', r[1]);
      d.onclick = function () {
        m.remove();
        if (r[0] === 'wall') { if (o.onWallpaper) o.onWallpaper(IMG + P[state.idx]); }
        else if (o.toast) o.toast(r[1]);
      };
      m.appendChild(d);
    });
    root.appendChild(m);
  }

  albums();
  return { back: function () {
    if (state.view === 'photo') { state.view = 'grid'; grid(); return true; }
    if (state.view === 'grid') { state.view = 'albums'; albums(); return true; }
    if (o.onExit) o.onExit();
    return true;
  } };
};
