/* OS Rewind - Android 10 (2019), poster 15 -> v10.0

   Geometry. The poster's screen measures 497 x 1017 poster px per panel, y 606..1622, at
   x 139 / 776 / 1412 (frame highlight centres 636.5 apart). Ratio 2.046, which is the poster's
   own drawing and is what this page matches. Canvas 480 x 982, factor F = 480/497 = 0.9658.
   Every position below is the poster's own pixel coordinate times F, so the numbers can be
   re-derived from the poster without guessing.

   Icons are cut from the poster itself (assets/ten-home, assets/ten-drawer), never drawn. */
(function () {
  var F = 0.9658, $ = function (i) { return document.getElementById(i); };
  var cv = $('cv'), home = $('home'), lock = $('lock'), drawer = $('drawer');
  if (!cv || !home || !lock || !drawer) return;

  var css = document.createElement('style');
  css.textContent = [
    "@font-face{font-family:'RobotoTen';src:url(assets/fonts/RobotoVar.woff2) format('woff2');font-weight:100 900}",
    "#tenhome{position:absolute;left:0;top:0;width:var(--cw);height:var(--ch);z-index:6}",
    "#tenhome .ti{position:absolute;cursor:pointer;-webkit-tap-highlight-color:transparent}",
    "#tenhome .ti:active{filter:brightness(.8)}",
    "#tenhome .tap{position:absolute;cursor:pointer;z-index:7}",
    "#drawer{background:#1f2024!important;overflow:hidden!important}",
    /* this release's chrome: the gesture pill, not Pie's three buttons. The pill is the way out. */
    "#cv #app.on~#navb,#cv #navb{display:none!important}",
    "#tenpill{position:absolute;left:50%;margin-left:-56px;bottom:6px;width:113px;height:12px;background:url(assets/ten-drawer/navpill.png) 0 0/113px 12px no-repeat;z-index:74;pointer-events:none}",
    "#tenpillhit{position:absolute;left:50%;margin-left:-100px;bottom:0;width:200px;height:28px;z-index:75;cursor:pointer}",
    "#tendrawer .rail{position:absolute;left:471.3px;top:139.1px;width:9.7px;height:71.5px;pointer-events:none}",
    "#piepill,#piegrid,#piediv,#pierail{display:none!important}",
    "#drawer::before{content:none!important;display:none!important}",
    "#tendrawer{position:absolute;left:0;top:0;width:var(--cw);height:var(--ch);z-index:81;overflow:hidden}",
    "#tendrawer .sb{position:absolute;left:0;top:0;width:var(--cw);height:46px;pointer-events:none}",
    "#tendrawer .pill{position:absolute;cursor:pointer}",
    "#tendrawer .pill:active{filter:brightness(1.25)}",
    "#tendrawer .card{position:absolute;border-radius:15px;background:#36393e}",
    "#tendrawer .tct{position:absolute;font-family:'RobotoTen',Roboto,Arial,sans-serif;font-weight:400;color:#e8eaed;line-height:1;white-space:nowrap}",
    "#tendrawer .see{position:absolute;font-family:'RobotoTen',Roboto,Arial,sans-serif;font-weight:500;color:#a9c6e6;line-height:1;cursor:pointer}",
    "#tendrawer .div{position:absolute;height:1px;background:#414246}",
    "#tendrawer .tc{position:absolute;text-align:center;cursor:pointer;-webkit-tap-highlight-color:transparent}",
    "#tendrawer .tc img{display:block}",
    "#tendrawer .tc:active img{filter:brightness(.78)}",
    "#tendrawer .tc span{position:absolute;left:-18px;right:-18px;text-align:center;white-space:normal;line-height:1.12;font-family:'RobotoTen',Roboto,Arial,sans-serif;font-weight:400;color:#fff}",
    "#tendrawer .nav{position:absolute;left:0;bottom:0;width:var(--cw);height:53px;pointer-events:none}",
    "#app .tnone{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:#121316;color:#e8eaed;font-family:'RobotoTen',Roboto,Arial,sans-serif}",
    "#app .tnone b{font-size:26px;font-weight:500}",
    "#app .tnone span{font-size:15px;color:#9aa0a6}"
  ].join('\n');
  document.head.appendChild(css);

  /* the Pie pass left invisible hotspots on the lock and home at Pie coordinates; they would
     fire the wrong app here, so they go before ours arrive */
  [home, lock].forEach(function (p) {
    Array.prototype.slice.call(p.children).forEach(function (c) {
      if (c.tagName === 'DIV' && (c.getAttribute('style') || '').indexOf('z-index:65') > -1) c.remove();
    });
  });

  function mk(parent, cls, st) {
    var d = document.createElement('div');
    if (cls) d.className = cls;
    if (st) d.style.cssText = st;
    parent.appendChild(d);
    return d;
  }
  function tap(parent, l, t, w, h, fn, title) {
    var d = mk(parent, 'tap', 'position:absolute;left:' + l + 'px;top:' + t + 'px;width:' + w + 'px;height:' + h + 'px');
    if (title) d.title = title;
    d.onclick = function (e) { e.stopPropagation(); snd('tick'); fn(); };
    return d;
  }
  function open(id) { try { openApp(id); } catch (e) { toast(t('na')); } }

  /* ---------- home: the poster's own icons, cut, placed at the poster's own coordinates ---------- */
  var hl = mk(home, '', ''); hl.id = 'tenhome';
  var HOME = [
    ['folder', 'appsfolder', 33, 64.5, 689],
    ['camera', 'camera', 33, 153.5, 689],
    ['google', 'gsearch', 31, 340.5, 691],
    ['playstore', 'play', 31, 433.5, 691],
    ['phone', 'phone', 31, 62.5, 838],
    ['messages', 'messaging', 31, 155.5, 838],
    ['play', 'play', 31, 248, 838],
    ['chrome', 'chrome', 31, 343, 838],
    ['camera_d', 'camera', 31, 433.5, 838]
  ];
  HOME.forEach(function (h) {
    var half = h[2], sz = 2 * half * F;
    var d = mk(hl, 'ti', 'left:' + ((h[3] - half) * F) + 'px;top:' + ((h[4] - half) * F) + 'px;width:' + sz + 'px;height:' + sz + 'px');
    d.title = h[1];
    var im = document.createElement('img');
    im.src = 'assets/ten-home/' + h[0] + '.png';
    im.style.cssText = 'width:100%;height:100%;display:block';
    d.appendChild(im);
    d.onclick = function (e) { e.stopPropagation(); snd('tick'); open(h[1]); };
  });

  /* ---------- lock: three cards the poster drew, each opening the app that posted it ---------- */
  tap(lock, 0, 0, 480, 640, unlock, 'Unlock');
  tap(lock, 8, 300, 464, 88, function () { open('messaging'); }, 'Just Then');
  tap(lock, 8, 386, 464, 88, function () { open('gmail'); }, 'Alletant on');
  tap(lock, 8, 472, 464, 88, function () { open('alarmclock'); }, 'Minimal me to message');

  /* ---------- drawer: the poster's sheet rebuilt live from its own pieces ---------- */
  var dr = mk(drawer, '', ''); dr.id = 'tendrawer';
  var sb = document.createElement('img');
  sb.className = 'sb'; sb.src = 'assets/ten-drawer/sb.png'; dr.appendChild(sb);

  var pill = document.createElement('img');
  pill.className = 'pill'; pill.src = 'assets/ten-drawer/pill.png';
  pill.style.cssText = 'left:' + (25 * F) + 'px;top:' + (64 * F) + 'px;width:' + (446 * F) + 'px;height:' + (59 * F) + 'px';
  pill.title = 'Search apps';
  pill.onclick = function (e) { e.stopPropagation(); snd('tick'); toast('Search apps'); };
  dr.appendChild(pill);

  var sc = mk(dr, '', 'position:absolute;left:0;top:0;width:var(--cw);height:var(--ch);overflow-y:auto;overflow-x:hidden;scrollbar-width:none');
  sc.style.setProperty('scrollbar-width','none');
  var card = mk(sc, 'card', 'left:' + (15 * F) + 'px;top:' + (150 * F) + 'px;width:' + (467 * F) + 'px;height:' + (176 * F) + 'px');
  var ct = mk(sc, 'tct', 'left:' + (36 * F) + 'px;top:' + (169 * F - 0.13 * 19) + 'px;font-size:19px');
  ct.textContent = 'Smart app recommendations';
  var see = mk(sc, 'see', 'right:' + ((480 - 458 * F)) + 'px;top:' + (170 * F - 0.13 * 16) + 'px;font-size:16px');
  see.textContent = 'See All';
  see.onclick = function (e) { e.stopPropagation(); snd('tick'); toast('See All'); };
  mk(sc, 'div', 'left:' + (26 * F) + 'px;top:' + (347 * F) + 'px;width:' + (445 * F) + 'px');

  var CARD = [['c1', 'gsearch', 'Google'], ['c2', 'play', 'Play Store'], ['c3', 'asimaps', 'Maps'],
              ['c4', 'gnews', 'Google News'], ['c5', 'microsoft', 'Microsoft']];
  var COLS = [33.25, 126, 218.75, 311.5, 404.25];
  CARD.forEach(function (c, i) {
    var cx = COLS[i] + 30, cy = 242, half = 33;
    var d = mk(sc, 'tc', 'left:' + ((cx - half) * F) + 'px;top:' + ((cy - half) * F) + 'px;width:' + (66 * F) + 'px');
    var im = document.createElement('img');
    im.src = 'assets/ten-drawer/' + c[0] + '.png';
    im.style.cssText = 'width:' + (66 * F) + 'px;height:' + (66 * F) + 'px;margin:0 auto';
    var sp = document.createElement('span');
    sp.textContent = c[2]; sp.style.fontSize = '16px';
    sp.style.marginTop = ((287 - 209) * F - 66 * F - 0.13 * 16) + 'px';
    if (c[1] === 'gnews') {
      sp.style.left = '0'; sp.style.right = '0';
      sp.replaceChildren(document.createTextNode('Google'), document.createElement('br'), document.createTextNode('News'));
    }
    d.append(im, sp);
    d.title = c[2];
    d.onclick = function (e) { e.stopPropagation(); snd('tick'); open(c[1]); };
  });

  /* Labels corrected where the poster's icon clearly names a real app (parent-approved list).
     The icons themselves are untouched: they are the poster's own cut pixels.
     Unresolved icons keep the poster's label: Springs (purple stack), Sounds (grey antenna),
     Christibaer (pale crescent), St Neonts (hexagon stack). */
  var NAMES = [['Gmail', 'gmail'], ['Gmail', 'gmail'], ['Calendar', 'calendar'], ['Contacts', 'contacts'], ['Springs', 'springs'],
               ['Sounds', 'sounds'], ['Messenger', 'messenger'], ['YouTube Music', 'ytmusic'], ['Chrome', 'chrome'], ['Play Music', 'music'],
               ['Maps', 'maps'], ['Google Translate', 'translate'], ['Play Games', 'playgames'], ['YouTube', 'youtube'], ['Messages', 'messaging'],
               ['Sheets', 'sheets'], ['Play Movies', 'movies'], ['Drive', 'drive'], ['Christibaer', 'christibaer'], ['Home', 'googlehome'],
               ['Photos', 'photos'], ['Play Store', 'play'], ['Calendar', 'calendar'], ['Settings', 'settings'], ['St Neonts', 'stneonts']];
  for (var j = 0; j < 5; j++) {
    for (var i = 0; i < 5; i++) {
      var k = j * 5 + i, nmn = NAMES[k];
      var cx2 = COLS[i] + 30, cy2 = 379 + 132 * j + 30, half2 = 33;
      var cell = mk(sc, 'tc', 'left:' + ((cx2 - half2) * F) + 'px;top:' + ((cy2 - half2) * F) + 'px;width:' + (66 * F) + 'px');
      var im2 = document.createElement('img');
      im2.src = 'assets/ten-drawer/t' + ('0' + (k + 1)).slice(-2) + '.png';
      im2.style.cssText = 'width:' + (66 * F) + 'px;height:' + (66 * F) + 'px';
      var sp2 = document.createElement('span');
      sp2.textContent = nmn[0];
      sp2.style.cssText = 'font-size:16px;margin-top:' + ((453 - 376) * F - 66 * F - 0.13 * 16) + 'px;';
      cell.append(im2, sp2);
      cell.title = nmn[0];
      cell.onclick = (function (id) { return function (e) { e.stopPropagation(); snd('tick'); open(id); }; })(nmn[1]);
    }
  }

  /* ---------- apps this poster names that no earlier page has a builder for ---------- */
  var EXTRA = [['gnews', 'Google News'], ['gsearch', 'Google'], ['springs', 'Springs'], ['sounds', 'Sounds'], ['messon', 'Messon'],
               ['banano', 'Banano'], ['news', 'News'], ['clocks', 'Clocks'], ['sone', 'Sone'],
               ['voider', 'Play Voider'], ['christibaer', 'Christibaer'], ['allsports', 'All Sports'],
               ['slot', 'Play Slot'], ['stneonts', 'St Neonts'], ['asimaps', 'Asi Maps'], ['microsoft', 'Microsoft'],
               /* corrected labels whose app has no builder yet: these four are waiting on the
                  parameterised builders, and until then they show the notice */
               ['ytmusic', 'YouTube Music'], ['playgames', 'Play Games'], ['sheets', 'Sheets'], ['googlehome', 'Home']];
  EXTRA.forEach(function (e) {
    if (!APPS.some(function (a) { return a[0] === e[0]; })) APPS.push([e[0], e[1], e[1]]);
  });
  function notice(a) {
    return function (b) {
      b.innerHTML = '<div class="tnone"><b>' + (S.lang === 'bn' ? a[2] : a[1]) + '</b><span>' + t('na') + '</span></div>';
    };
  }
  APPS.forEach(function (a) {
    if (!B[a[0]]) { B[a[0]] = notice(a); return; }
    /* builders carried over from the earlier pages throw against this page's DOM; the tile
       still has to open its own window and say so, never fall through to nothing */
    var f = B[a[0]];
    B[a[0]] = function (b) {
      try { f(b); } catch (e) { b.innerHTML = ''; notice(a)(b); }
    };
  });

  var rail = document.createElement('img');
  rail.className = 'rail'; rail.src = 'assets/ten-drawer/rail.png'; dr.appendChild(rail);

  (function () {
    var row = 379 + 132 * 5;
    ['Settings'].forEach(function (nmn, i) {
      var cx = COLS[i] + 30, cy = row + 30, half = 33;
      var cell = mk(sc, 'tc', 'left:' + ((cx - half) * F) + 'px;top:' + ((cy - half) * F) + 'px;width:' + (66 * F) + 'px');
      var im = document.createElement('img');
      im.src = 'assets/ten-drawer/t-settings.png';
      im.style.cssText = 'width:' + (66 * F) + 'px;height:' + (66 * F) + 'px';
      var sp = document.createElement('span');
      sp.textContent = nmn;
      sp.style.cssText = 'font-size:16px;margin-top:' + ((453 - 376) * F - 66 * F - 0.13 * 16) + 'px;';
      cell.append(im, sp);
      cell.title = nmn;
      cell.onclick = function (e) { e.stopPropagation(); snd('tick'); open('settings'); };
    });
  })();

  /* The poster's bottom dock strip (nav.png) carries the poster's own garbled labels
     ("Play Slot", "St Neonts") baked into the pixels, and it sat on top of the drawer's
     last row. Dropped: the same five icons are already cut clean (t21..t25) and the
     drawer's last row now shows them with their corrected labels. Android 10 has no
     dock bar under the drawer anyway; the gesture pill is drawn by #tenpill. */

  /* app screens: the pill at the bottom is home */
  var appLayer = $('app');
  if (appLayer) {
    var pill2 = document.createElement('div'); pill2.id = 'tenpill'; appLayer.appendChild(pill2);
    var hit = document.createElement('div'); hit.id = 'tenpillhit'; hit.title = 'Home';
    hit.onclick = function (e) { e.stopPropagation(); snd('tick'); show('home'); };
    appLayer.appendChild(hit);
  }

  window.tenDrawer = function () { snd('tick'); drawer.classList.add('open'); home.classList.add('dopen'); };
  tap(hl, 24, 838, 432, 56, window.tenDrawer, 'All apps');
  tap(hl, 0, 900, 480, 82, window.tenDrawer, 'All apps');
})();
