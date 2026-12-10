/* Android 2.0/2.1 Browser. Built to GSMArena's Nexus One (2.1) screenshots g045 and g050 (address
   bar with favicon, URL and star), g046 and g047 (bar gone once the page is scrolled). */
window.EclairBrowser = function (host, o) {
  o = o || {};
  var L = o.lang === 'bn';
  function T(en, bn) { return L ? bn : en; }
  var el = function (t, c, h) { var d = document.createElement(t); if (c) d.className = c; if (h != null) d.innerHTML = h; return d; };
  var HOME = o.home || 'http://www.gsmarena.com/';

  var CSS = ''
    + '.eb{position:absolute;inset:0;background:#fff;display:flex;flex-direction:column;font-family:"DroidSans",Arial,sans-serif;overflow:hidden}'
    + '.eb .bar{flex:0 0 auto;background:linear-gradient(#e9e9e9,#cfcfcf);border-bottom:1px solid #9a9a9a;padding:6px 6px;display:flex;align-items:center;gap:6px;transition:margin-top .18s ease}'
    + '.eb.hidebar .bar{margin-top:-46px}'
    + '.eb .url{flex:1;display:flex;align-items:center;gap:6px;background:#fbfbfb;border:1px solid #9c9c9c;border-radius:6px;padding:5px 8px;box-shadow:inset 0 1px 2px rgba(0,0,0,.18);overflow:hidden}'
    + '.eb .fav{width:14px;height:14px;flex:0 0 14px;background:#c94a2e;position:relative}'
    + '.eb .fav:after{content:"";position:absolute;left:2px;top:3px;border-left:5px solid #fff;border-top:3px solid transparent;border-bottom:3px solid transparent}'
    + '.eb .url span{font-size:13.5px;color:#1a1a1a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '.eb .star{width:34px;height:32px;flex:0 0 34px;background:linear-gradient(#f4f4f4,#cfcfcf);border:1px solid #9c9c9c;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:17px;color:#6a6a6a;cursor:pointer}'
    + '.eb .star.on{color:#e0a300}'
    + '.eb .page{flex:1;overflow-y:auto;background:#fff;-webkit-overflow-scrolling:touch}'
    + '.eb .wrap{padding:8px 8px 24px;font-size:14px;color:#222;line-height:1.35}'
    + '.eb .mast{background:#f0f0f0;border-bottom:1px solid #cfcfcf;padding:6px 8px;font-size:11px;color:#555;display:flex;gap:10px}'
    + '.eb h1{font-size:19px;margin:8px 0 4px;color:#111;font-weight:700}'
    + '.eb .lead{color:#333;font-size:13.5px}'
    + '.eb .item{display:flex;gap:8px;border-bottom:1px solid #e2e2e2;padding:9px 0}'
    + '.eb .thumb{width:54px;height:44px;flex:0 0 54px;background:linear-gradient(140deg,#9fb6c9,#6d879c)}'
    + '.eb .t{font-size:13.5px;color:#0b4fa8;font-weight:700;line-height:1.25}'
    + '.eb .m{font-size:11px;color:#777;margin-top:2px}'
    + '.eb .p{font-size:12.5px;color:#333;margin-top:3px}'
    + '.eb .zoom{position:absolute;left:4px;top:110px;display:flex;flex-direction:column;gap:6px;opacity:0;transition:opacity .3s}'
    + '.eb .zoom.on{opacity:1}'
    + '.eb .zoom div{width:34px;height:34px;border-radius:50%;background:rgba(190,190,190,.85);border:1px solid #8f8f8f;display:flex;align-items:center;justify-content:center;font-size:20px;color:#2a2a2a;cursor:pointer}'
    + '.eb .menu{position:absolute;left:0;right:0;bottom:0;background:#1f1f1f;border-top:1px solid #444;z-index:9}'
    + '.eb .menu div{padding:11px 14px;font-size:13.5px;color:#eee;border-bottom:1px solid #2c2c2c;cursor:pointer}'
    + '.eb .menu div:last-child{border-bottom:0}'
    + '.eb .find{position:absolute;left:0;right:0;top:0;background:#e9e9e9;border-bottom:1px solid #9a9a9a;padding:6px;display:flex;gap:6px;z-index:8}'
    + '.eb .find input{flex:1;font-family:inherit;font-size:13px;padding:5px 7px;border:1px solid #9c9c9c;border-radius:5px}'
    + '.eb .find button{font-family:inherit;font-size:13px;padding:5px 10px;border:1px solid #9c9c9c;border-radius:5px;background:#f2f2f2}'
    + '.eb .hit{background:#fdf3a8}';
  if (!document.getElementById('ebCSS')) { var st = el('style'); st.id = 'ebCSS'; st.textContent = CSS; document.head.appendChild(st); }

  var root = el('div', 'eb');
  var bar = el('div', 'bar');
  var url = el('div', 'url', '<div class="fav"></div><span>' + HOME.replace(/^https?:\/\//, '') + '</span>');
  var star = el('div', 'star', '&#9733;');
  star.onclick = function () { star.classList.toggle('on'); if (o.toast) o.toast(star.classList.contains('on') ? T('Bookmarked', 'বুকমার্ক হয়েছে') : T('Bookmark removed', 'বুকমার্ক মুছে')); };
  bar.append(url, star);
  var page = el('div', 'page');
  var zoom = el('div', 'zoom', '<div data-z="in">+</div><div data-z="out">&minus;</div>');
  root.append(bar, page, zoom);
  host.innerHTML = ''; host.appendChild(root);

  var scale = 1;
  var CONTENT = '<div class="mast"><span>Home</span><span>News</span><span>Reviews</span><span>Videos</span><span>Phone finder</span></div>'
    + '<div class="wrap"><h1>HTC at the Mobile World Congress 2010</h1>'
    + '<div class="lead">HTC were the last major manufacturer to announce their new handsets at this year\'s MWC. As it turns out, the wait was more than worth it.</div>'
    + '<div class="item"><div class="thumb"></div><div><div class="t">Windows Marketplace update brings several requested features</div><div class="m">23 February, comments (7)</div><div class="p">An important update to Windows Marketplace was pushed out and brings some useful new features.</div></div></div>'
    + '<div class="item"><div class="thumb"></div><div><div class="t">Nokia X10 has QWERTY keyboard, AMOLED touchscreen, rumor says</div><div class="m">22 February, comments (177)</div><div class="p">Nokia didn\'t put up much of a show at the MWC.</div></div></div>'
    + '<div class="item"><div class="thumb"></div><div><div class="t">Microsoft\'s own Windows Phone 7 device will be made by Asus?</div><div class="m">19 February, comments (90)</div><div class="p">Windows Mobile is reborn. We all met the new Windows Phone 7.</div></div></div>'
    + '<div class="item"><div class="thumb"></div><div><div class="t">Sony Ericsson X10 mini and X10 mini pro hands-on</div><div class="m">18 February, comments (54)</div><div class="p">Two tiny phones with very different ideas about typing.</div></div></div>'
    + '<div class="item"><div class="thumb"></div><div><div class="t">Samsung Wave S8500 preview</div><div class="m">16 February, comments (32)</div><div class="p">The first bada phone, and a very good looking one.</div></div></div>'
    + '<div class="item"><div class="thumb"></div><div><div class="t">HTC Desire, Legend and HD mini all announced</div><div class="m">16 February, comments (210)</div><div class="p">All fine full-touch phones with sleek design.</div></div></div>'
    + '<div class="item"><div class="thumb"></div><div><div class="t">HTC Legend review: unibody aluminium</div><div class="m">15 February, comments (64)</div><div class="p">The Legend is the Hero reborn in a single block of metal.</div></div></div>'
    + '<div class="item"><div class="thumb"></div><div><div class="t">Acer beTouch E400 and E110 hands-on</div><div class="m">14 February, comments (12)</div><div class="p">Two budget phones with Android and a friendly price.</div></div></div>'
    + '<div class="item"><div class="thumb"></div><div><div class="t">ZTE shows the Bingo, a 99 pound Android phone</div><div class="m">13 February, comments (28)</div><div class="p">Cheap, cheerful and running Eclair.</div></div></div>'
    + '<div class="item"><div class="thumb"></div><div><div class="t">Quadruple SIM phone spotted in Barcelona</div><div class="m">12 February, comments (41)</div><div class="p">Four cards, one handset, no explanation.</div></div></div>'
    + '<div class="item"><div class="thumb"></div><div><div class="t">Samsung Galaxy S gets a launch date</div><div class="m">11 February, comments (150)</div><div class="p">The Super AMOLED flagship is coming in June.</div></div></div>'
    + '<div class="item"><div class="thumb"></div><div><div class="t">Motorola Backflip arrives at AT&amp;T</div><div class="m">10 February, comments (19)</div><div class="p">A QWERTY flip with MotoBlur on top.</div></div></div></div>';
  page.innerHTML = CONTENT;

  var lastTop = 0;
  page.addEventListener('scroll', function () {
    var t = page.scrollTop;
    if (t > 30 && t > lastTop) root.classList.add('hidebar');
    else if (t < lastTop - 4) root.classList.remove('hidebar');
    if (t !== lastTop) showZoom();
    lastTop = t;
  });

  var ztimer = null;
  function showZoom() {
    zoom.classList.add('on');
    clearTimeout(ztimer);
    ztimer = setTimeout(function () { zoom.classList.remove('on'); }, 1800);
  }
  zoom.querySelectorAll('div').forEach(function (b) {
    b.onclick = function () {
      var d = b.getAttribute('data-z');
      scale = d === 'in' ? Math.min(1.6, scale + 0.1) : Math.max(0.8, scale - 0.1);
      page.style.fontSize = (14 * scale).toFixed(1) + 'px';
      page.querySelectorAll('.wrap').forEach(function (w) { w.style.fontSize = (14 * scale).toFixed(1) + 'px'; });
      showZoom();
    };
  });

  var menuEl = null;
  function menu() {
    if (menuEl) { menuEl.remove(); menuEl = null; return; }
    menuEl = el('div', 'menu');
    [[T('Back', 'পিছনে'), function () { page.scrollTop = Math.max(0, page.scrollTop - 240); }],
     [T('Forward', 'সামনে'), function () { page.scrollTop = Math.min(page.scrollHeight, page.scrollTop + 240); }],
     [T('Add bookmark', 'বুকমার্ক'), function () { star.classList.add('on'); if (o.toast) o.toast(T('Bookmarked', 'বুকমার্ক হয়েছে')); }],
     [T('Find on page', 'পেজে খোঁজো'), find],
     [T('Page info', 'পেজের তথ্য'), function () { if (o.toast) o.toast(HOME + ' \u00b7 2010'); }],
     [T('Settings', 'সেটিংস'), function () { if (o.toast) o.toast(T('Browser settings', 'ব্রাউজার সেটিংস')); }]
    ].forEach(function (r) {
      var d = el('div', '', r[0]);
      d.onclick = function (e) { e.stopPropagation(); menuEl.remove(); menuEl = null; r[1](); };
      menuEl.appendChild(d);
    });
    root.appendChild(menuEl);
  }

  function find() {
    var f = el('div', 'find', '<input placeholder="' + T('Find on page', 'পেজে খোঁজো') + '"><button>' + T('Done', 'ঠিক আছে') + '</button>');
    root.appendChild(f);
    var inp = f.querySelector('input');
    inp.focus();
    inp.oninput = function () {
      page.querySelectorAll('.hit').forEach(function (h) { h.classList.remove('hit'); });
      var q = inp.value.trim(); if (q.length < 2) return;
      page.querySelectorAll('.t,.p,.lead').forEach(function (n) { if (n.textContent.toLowerCase().indexOf(q.toLowerCase()) >= 0) n.classList.add('hit'); });
    };
    f.querySelector('button').onclick = function () {
      page.querySelectorAll('.hit').forEach(function (h) { h.classList.remove('hit'); });
      f.remove();
    };
  }

  showZoom();
  return { back: function () {
    if (menuEl) { menuEl.remove(); menuEl = null; return true; }
    var f = root.querySelector('.find'); if (f) { f.remove(); return true; }
    if (o.onExit) o.onExit();
    return true;
  }, menu: menu };
};
