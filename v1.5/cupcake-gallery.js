/* Android 1.5 Cupcake Gallery.
   Built to GSMArena's HTC Magic (1.5 Cupcake) screenshots:
   m17 - albums screen: two-column grid of white-framed 2x2 photo mosaics stacked like
         sheets, a camera / film / folder badge on each tile, the album name under it;
   m18 - the Cupcake bottom menu bar: Capture picture / Capture video / Settings;
   m26 - album grid: black ground, three columns of white-framed thumbnails, back arrow
         in the title bar;
   b129 - the 1.5 photo chrome: a light bar under the picture with a zoom slider.
   Every control acts: album, thumbnail, photo, zoom slider, bottom menu, back. */
window.CupcakeGallery = function (host, o) {
  o = o || {};
  var L = o.lang === 'bn';
  function T(en, bn) { return L ? bn : en; }
  function el(t, c, h) { var d = document.createElement(t); if (c) d.className = c; if (h != null) d.innerHTML = h; return d; }
  var snd = o.tick || function () {};
  var toast = o.toast || function () {};
  var PH = o.photos || [];
  var WALL = o.wallpapers || [];

  var ALBUMS = [
    { name: T('All pictures', 'সব ছবি'), n: PH.length, kind: 'pic', items: PH },
    { name: T('All videos', 'সব ভিডিও'), n: 0, kind: 'vid', items: [] },
    { name: T('100MSDCF', '100MSDCF'), n: PH.slice(0, 5).length, kind: 'folder', items: PH.slice(0, 5) },
    { name: T('My video clips', 'আমার ভিডিও'), n: 0, kind: 'folder', items: [] },
    { name: T('Camera', 'ক্যামেরা'), n: 6, kind: 'pic', items: PH.slice(0, 6) },
    { name: T('Downloads', 'ডাউনলোড'), n: 3, kind: 'folder', items: PH.slice(6, 9) }
  ];

  var IC = {
    cam: '<svg viewBox="0 0 24 24"><path d="M9 4h6l1.6 2H22v14H2V6h5.4zM12 8.5A5 5 0 1012 18.5 5 5 0 0012 8.5zm0 2a3 3 0 110 6 3 3 0 010-6z"/></svg>',
    film: '<svg viewBox="0 0 24 24"><path d="M2 5h20v14H2zm2 2v2h3V7zm0 4v2h3v-2zm0 4v2h3v-2zm16-8h-3v2h3zm0 4h-3v2h3zm0 4h-3v2h3zM9 7v10h6V7z"/></svg>',
    fold: '<svg viewBox="0 0 24 24"><path d="M2 6h7l2 2h11v11H2z"/></svg>',
    wrench: '<svg viewBox="0 0 24 24"><path d="M15 2a6 6 0 00-5.6 8.2L3 16.6V21h4.4l6.4-6.4A6 6 0 1015 2zm1.5 3.5a1.5 1.5 0 110 3 1.5 1.5 0 010-3z"/></svg>',
    back: '<svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8z"/></svg>'
  };

  var CSS = ''
    + '.cg{position:absolute;left:0;right:0;top:0;bottom:0;background:#000;color:#fff;display:flex;flex-direction:column;'
    + 'font-family:"DroidSans",Arial,sans-serif;overflow:hidden}'
    + '.cg .gbar{height:46px;flex:0 0 46px;background:linear-gradient(#e2e2e2,#b4b4b4 55%,#9a9a9a);border-bottom:1px solid #5e5e5e;'
    + 'display:flex;align-items:center;justify-content:center;color:#1c1c1c;font-size:24px;font-weight:700;position:relative}'
    + '.cg .gbar .bk{position:absolute;left:6px;top:0;width:44px;height:46px;display:flex;align-items:center;justify-content:center;cursor:pointer}'
    + '.cg .gbar .bk svg{width:26px;height:26px;fill:#2a2a2a}'
    + '.cg .gbody{position:relative;flex:1;overflow-y:auto;background:#000}'
    + '.cg .albums{display:grid;grid-template-columns:1fr 1fr;gap:20px 22px;padding:14px 26px 18px}'
    + '.cg .alb{cursor:pointer}'
    + '.cg .mosaic{position:relative;margin:0 10px 0 2px}'
    + '.cg .sheet{position:absolute;left:0;right:0;top:0;bottom:0;background:#fff;border-radius:2px}'
    + '.cg .sheet.s2{transform:translate(5px,5px)}'
    + '.cg .sheet.s3{transform:translate(9px,9px);background:#e9e9e9}'
    + '.cg .frame{position:relative;background:#fff;border-radius:2px;padding:6px;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:3px;aspect-ratio:1}'
    + '.cg .frame i{display:block;background:#0a0a0a center/cover no-repeat}'
    + '.cg .badge{position:absolute;right:-6px;bottom:-6px;width:54px;height:46px;background:#fff;border-radius:2px;display:flex;align-items:center;justify-content:center}'
    + '.cg .badge svg{width:36px;height:36px;fill:#2b2b2b}'
    + '.cg .lab{text-align:center;font-size:25px;margin-top:11px;color:#fff;line-height:1.2}'
    + '.cg .mbar{flex:0 0 auto;display:flex;background:linear-gradient(#f2f2f2,#cfcfcf 60%,#bdbdbd);border-top:1px solid #6e6e6e}'
    + '.cg .mbar div{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;padding:9px 2px 8px;color:#2c2c2c;font-size:17px;cursor:pointer;border-right:1px solid #a8a8a8}'
    + '.cg .mbar div:last-child{border-right:0}'
    + '.cg .mbar div:active{background:#c3c3c3}'
    + '.cg .mbar svg{width:36px;height:36px;fill:#333}'
    + '.cg .grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:8px}'
    + '.cg .cell{background:#fff;padding:3px;cursor:pointer}'
    + '.cg .cell img{width:100%;aspect-ratio:1;object-fit:cover;display:block;background:#0a0a0a}'
    + '.cg .view{position:absolute;inset:0;background:#000;display:flex;flex-direction:column}'
    + '.cg .view .ph{flex:1;background:#000 center/contain no-repeat;cursor:pointer}'
    + '.cg .view .bar{flex:0 0 auto;height:66px;background:linear-gradient(#e6e6e6,#b9b9b9);border-top:1px solid #5e5e5e;display:flex;align-items:center;gap:10px;padding:0 12px}'
    + '.cg .view .bar .zp{width:40px;height:40px;border-radius:6px;border:1px solid #8d8d8d;background:linear-gradient(#fbfbfb,#d5d5d5);color:#222;font-size:26px;line-height:1;cursor:pointer;font-family:inherit}'
    + '.cg .view .bar .trk{flex:1;height:14px;border-radius:7px;background:#8e8e8e;box-shadow:inset 0 1px 2px rgba(0,0,0,.45);position:relative;cursor:pointer}'
    + '.cg .view .bar .kn{position:absolute;top:-6px;width:26px;height:26px;border-radius:50%;background:linear-gradient(#fdfdfd,#c3c3c3);border:1px solid #7a7a7a;margin-left:-13px}'
    + '.cg .view .nav{position:absolute;top:0;bottom:66px;width:64px;display:flex;align-items:center;justify-content:center;cursor:pointer;color:rgba(255,255,255,.0)}';

  var root = el('div', 'cg');
  var stl = el('style'); stl.textContent = CSS; root.appendChild(stl);
  var tbar = el('div', 'gbar');
  var bd = el('div', 'gbody');
  var mbar = el('div', 'mbar');
  root.append(tbar, bd, mbar);
  host.appendChild(root);

  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]; }); }

  function title(t, showBack, onBack) {
    tbar.innerHTML = '';
    if (showBack) {
      var bk = el('div', 'bk', IC.back);
      bk.onclick = function () { snd(); onBack(); };
      tbar.appendChild(bk);
    }
    tbar.appendChild(el('span', '', esc(t)));
  }

  function albums() {
    title(T('Gallery', 'গ্যালারি'), false);
    mbar.style.display = 'flex';
    mbar.innerHTML = '';
    [[IC.cam, T('Capture picture', 'ছবি তুলুন'), function () { toast(T('Camera is not in this exhibit', 'এই ঘরে ক্যামেরা নেই')); }],
    [IC.film, T('Capture video', 'ভিডিও তুলুন'), function () { toast(T('Camera is not in this exhibit', 'এই ঘরে ক্যামেরা নেই')); }],
    [IC.wrench, T('Settings', 'সেটিংস'), function () { toast(T('Gallery settings', 'গ্যালারি সেটিংস')); }]
    ].forEach(function (it) {
      var d = el('div', '', '<span>' + it[0] + '</span>' + esc(it[1]));
      d.onclick = function () { snd(); it[2](); };
      mbar.appendChild(d);
    });
    bd.innerHTML = '';
    var g = el('div', 'albums');
    ALBUMS.forEach(function (a) {
      var c = el('div', 'alb');
      var mos = el('div', 'mosaic');
      mos.append(el('div', 'sheet s3'), el('div', 'sheet s2'), el('div', 'sheet'));
      var fr = el('div', 'frame');
      var items = a.items.length ? a.items : [null, null, null, null];
      for (var i = 0; i < 4; i++) {
        var cell = el('i');
        if (items[i]) cell.style.backgroundImage = 'url(assets/photos/' + items[i] + ')';
        fr.appendChild(cell);
      }
      var badge = el('div', 'badge', a.kind === 'pic' ? IC.cam : (a.kind === 'vid' ? IC.film : IC.fold));
      fr.appendChild(badge);
      mos.appendChild(fr);
      c.appendChild(mos);
      c.appendChild(el('div', 'lab', esc(a.name) + ' (' + a.n + ')'));
      c.onclick = function () { snd(); if (!a.items.length) { toast(T('No items in this album', 'এই অ্যালবামে কিছু নেই')); return; } openAlbum(a); };
      g.appendChild(c);
    });
    bd.appendChild(g);
  }

  function openAlbum(a) {
    title(a.name + ' (' + a.n + ')', true, albums);
    mbar.style.display = 'none';
    bd.innerHTML = '';
    var g = el('div', 'grid3');
    a.items.forEach(function (p) {
      var c = el('div', 'cell');
      var im = el('img'); im.src = 'assets/photos/' + p;
      c.appendChild(im);
      c.onclick = function () { snd(); view(a.items, a.items.indexOf(p)); };
      g.appendChild(c);
    });
    bd.appendChild(g);
  }

  var zoom = 1;
  function view(items, idx) {
    title(T('Gallery', 'গ্যালারি'), true, function () { albums(); });
    mbar.style.display = 'none';
    bd.innerHTML = '';
    var v = el('div', 'view');
    var ph = el('div', 'ph');
    var bar = el('div', 'bar');
    var minus = el('button', 'zp', '&minus;');
    var plus = el('button', 'zp', '+');
    var trk = el('div', 'trk');
    var kn = el('div', 'kn');
    trk.appendChild(kn);
    bar.append(minus, trk, plus);
    var prev = el('div', 'nav'); prev.style.left = '0'; prev.innerHTML = '<svg viewBox="0 0 24 24" width="34" height="34" fill="#fff" opacity=".75"><path d="M15 4l-8 8 8 8z"/></svg>';
    var next = el('div', 'nav'); next.style.right = '0'; next.innerHTML = '<svg viewBox="0 0 24 24" width="34" height="34" fill="#fff" opacity=".75"><path d="M9 4l8 8-8 8z"/></svg>';
    v.append(ph, prev, next, bar);

    function paint() {
      ph.style.backgroundImage = 'url(assets/photos/' + items[idx] + ')';
      ph.style.backgroundSize = (zoom === 1 ? 'contain' : (zoom * 100) + '%');
      kn.style.left = Math.round(((zoom - 1) / 2) * 100) + '%';
    }
    function setZ(z) { zoom = Math.max(1, Math.min(3, Math.round(z * 4) / 4)); paint(); }
    minus.onclick = function () { snd(); setZ(zoom - 0.25); };
    plus.onclick = function () { snd(); setZ(zoom + 0.25); };
    trk.onclick = function (e) {
      var r = trk.getBoundingClientRect();
      setZ(1 + Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * 2);
    };
    prev.onclick = function () { snd(); idx = (idx - 1 + items.length) % items.length; setZ(1); };
    next.onclick = function () { snd(); idx = (idx + 1) % items.length; setZ(1); };
    ph.onclick = function () { snd(); bar.style.display = bar.style.display === 'none' ? 'flex' : 'none'; };
    bd.appendChild(v);
    setZ(1);
  }

  albums();

  return {
    menu: function () {
      if (!window.hmenu) return;
      window.hmenu(true, [
        ['ic_menu_camera', T('Capture picture', 'ছবি তুলুন'), function () { toast(T('Camera is not in this exhibit', 'এই ঘরে ক্যামেরা নেই')); }],
        ['ic_menu_gallery', T('Show all pictures', 'সব ছবি'), function () { openAlbum(ALBUMS[0]); }],
        ['ic_menu_preferences', T('Settings', 'সেটিংস'), function () { toast(T('Gallery settings', 'গ্যালারি সেটিংস')); }]
      ], T('Gallery', 'গ্যালারি'));
    },
    close: function () { root.remove(); }
  };
};
