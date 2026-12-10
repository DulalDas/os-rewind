/* Android 2.2 Froyo Browser.
   Chrome checked against the real Android 2.2 screenshots in GSMArena's LG Optimus One P500
   review (gsmarena_069-079: white address bar with favicon and star, page chrome, the
   Bookmarks / Most visited / History tabs, the Windows list and the More menu).
   The start page layout follows the owner's corrected Froyo reference: empty address bar on a
   start page, "Most visited" heading, three-across grid of mobile-page thumbnails with the site
   name under each, and a bottom bar with back, forward, new window and menu. That reference is
   an approximation, not a shipped screenshot. */
window.FroyoBrowser = function (host, o) {
  o = o || {};
  var L = o.lang === 'bn';
  function T(en, bn) { return L ? bn : en; }
  var el = function (t, c, h) { var d = document.createElement(t); if (c) d.className = c; if (h != null) d.innerHTML = h; return d; };

  var SITES = [
    { n: 'Google', u: 'www.google.com', c: '#4285f4', k: 'search' },
    { n: 'YouTube', u: 'm.youtube.com', c: '#c4302b', k: 'list' },
    { n: 'Wikipedia', u: 'en.m.wikipedia.org', c: '#3a3a3a', k: 'article' },
    { n: 'Facebook', u: 'm.facebook.com', c: '#3b5998', k: 'feed' },
    { n: 'Yahoo!', u: 'm.yahoo.com', c: '#7b0099', k: 'list' },
    { n: 'Android', u: 'www.android.com', c: '#7ab800', k: 'article' },
    { n: 'BBC News', u: 'm.bbc.co.uk/news', c: '#a01e28', k: 'news' },
    { n: 'Weather', u: 'm.weather.com', c: '#1b5fa8', k: 'weather' },
    { n: 'Amazon', u: 'www.amazon.com', c: '#c45500', k: 'shop' }
  ];

  var CSS = ''
    + '.eb{position:absolute;inset:0;background:#fff;display:flex;flex-direction:column;font-family:"DroidSans",Arial,sans-serif;overflow:hidden}'
    /* address bar */
    + '.eb .bar{flex:0 0 auto;background:#f4f4f4;border-bottom:1px solid #b6b6b6;padding:7px 7px;display:flex;align-items:center;gap:7px;transition:margin-top .18s ease}'
    + '.eb.hidebar .bar{margin-top:-56px}'
    + '.eb .url{flex:1;display:flex;align-items:center;gap:8px;background:#fff;border:1px solid #b9b9b9;border-radius:4px;padding:6px 8px;box-shadow:inset 0 1px 2px rgba(0,0,0,.10);overflow:hidden;min-height:38px}'
    + '.eb .fav{width:17px;height:17px;flex:0 0 17px;border:1px solid #9c9c9c;background:#f0f0f0;position:relative}'
    + '.eb .fav:after{content:"";position:absolute;left:4px;top:4px;width:7px;height:7px;border-radius:50%;background:#b9b9b9}'
    + '.eb .url span{font-size:19px;color:#1a1a1a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '.eb .url span.ph{color:#9a9a9a}'
    + '.eb .star{width:44px;height:40px;flex:0 0 44px;background:#fff;border:1px solid #b9b9b9;border-radius:4px;display:flex;align-items:center;justify-content:center;font-size:23px;color:#8f8f8f;cursor:pointer}'
    + '.eb .star.on{color:#e0a300}'
    + '.eb .prog{flex:0 0 4px;height:4px;background:#e8e8e8;position:relative;overflow:hidden}'
    + '.eb .prog i{position:absolute;left:0;top:0;bottom:0;width:0;background:#8cc63f;transition:width .45s ease}'
    /* start page */
    + '.eb .start{flex:1;overflow-y:auto;background:#fff}'
    + '.eb .start h2{font-size:31px;font-weight:700;color:#1a1a1a;padding:12px 14px 10px}'
    + '.eb .mgrid{display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:max-content;align-content:start;gap:12px 12px;padding:0 12px 12px}'
    + '.eb .mt{cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:7px}'
    + '.eb .mt .fr{width:100%;height:120px;flex:0 0 auto;border:1px solid #d8d8d8;background:#fff;overflow:hidden;box-shadow:0 1px 2px rgba(0,0,0,.10);padding:7px 7px 5px;box-sizing:border-box}'
    + '.eb .mt .lb{font-size:20px;color:#222;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}'
    + '.eb .mt:active .fr{border-color:#8cc63f}'
    + '.eb .mv{display:flex;flex-direction:column;gap:3px;height:100%;overflow:hidden}'
    + '.eb .mv .mh{font-size:9px;font-weight:700;letter-spacing:.2px;line-height:1.1;margin-bottom:1px}'
    + '.eb .mv .ml{height:3px;background:#cdcdcd;border-radius:2px}'
    + '.eb .mv .ml.ms{width:62%}'
    + '.eb .mv .mi{height:26px;background:#e2e8ee;border-radius:2px;border:1px solid #d2d9df}'
    + '.eb .mv .mb{border:1px solid #d6d6d6;border-radius:2px;padding:2px;display:flex;flex-direction:column;gap:2px}'
    + '.eb .mv .mr{display:flex;gap:3px;align-items:flex-start}'
    + '.eb .mv .mq{width:18px;height:15px;background:#e2e8ee;flex:0 0 18px;border:1px solid #d2d9df}'
    + '.eb .mv .mn{margin-top:auto;display:flex;gap:2px;border-top:1px solid #e6e6e6;padding-top:3px}'
    + '.eb .mv .mn i{flex:1;height:3px;background:#dedede;border-radius:1px}'
    /* page */
    + '.eb .page{flex:1;overflow-y:auto;background:#fff;-webkit-overflow-scrolling:touch}'
    + '.eb .wrap{padding:10px 12px 24px;font-size:17px;color:#222;line-height:1.4}'
    + '.eb .wrap h1{font-size:23px;margin:6px 0 8px;color:#111;font-weight:700}'
    + '.eb .wrap p{margin:0 0 10px}'
    + '.eb .mast{background:#f0f0f0;border-bottom:1px solid #cfcfcf;padding:8px 12px;font-size:15px;color:#444;display:flex;gap:12px;font-weight:700}'
    + '.eb .item{display:flex;gap:10px;border-bottom:1px solid #e2e2e2;padding:11px 0}'
    + '.eb .thumb{width:64px;height:50px;flex:0 0 64px;background:linear-gradient(140deg,#9fb6c9,#6d879c)}'
    + '.eb .t{font-size:17px;color:#0b4fa8;font-weight:700;line-height:1.25}'
    + '.eb .m{font-size:14px;color:#777;margin-top:3px}'
    + '.eb .p{font-size:15px;color:#333;margin-top:4px}'
    + '.eb .big{font-size:52px;font-weight:700;color:#333;text-align:center;margin:16px 0 6px}'
    + '.eb .q{display:flex;align-items:center;border:1px solid #b9b9b9;border-radius:4px;padding:8px 10px;color:#8a8a8a;font-size:17px;margin-bottom:14px}'
    + '.eb .zoom{position:absolute;left:5px;top:120px;display:flex;flex-direction:column;gap:7px;opacity:0;transition:opacity .3s}'
    + '.eb .zoom.on{opacity:1}'
    + '.eb .zoom div{width:38px;height:38px;border-radius:50%;background:rgba(190,190,190,.9);border:1px solid #8f8f8f;display:flex;align-items:center;justify-content:center;font-size:22px;color:#2a2a2a;cursor:pointer}'
    /* bottom toolbar */
    + '.eb .tool{flex:0 0 76px;background:linear-gradient(#3c3c3c,#232323);border-top:1px solid #101010;display:flex;align-items:stretch}'
    + '.eb .tool div{flex:1;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#d8d8d8}'
    + '.eb .tool div+div{border-left:1px solid #1a1a1a}'
    + '.eb .tool svg{width:36px;height:36px;fill:#d8d8d8}'
    + '.eb .tool .dis{cursor:default}'
    + '.eb .tool .dis svg{fill:#6c6c6c}'
    + '.eb .tool div:active:not(.dis){background:#141414}'
    /* menus */
    + '.eb .menu{position:absolute;left:0;right:0;bottom:76px;background:#1f1f1f;border-top:1px solid #444;z-index:9}'
    + '.eb .menu div{padding:13px 16px;font-size:17px;color:#eee;border-bottom:1px solid #2c2c2c;cursor:pointer}'
    + '.eb .menu div:last-child{border-bottom:0}'
    + '.eb .find{position:absolute;left:0;right:0;top:0;background:#e9e9e9;border-bottom:1px solid #9a9a9a;padding:7px;display:flex;gap:7px;z-index:8}'
    + '.eb .find input{flex:1;font-family:inherit;font-size:16px;padding:6px 8px;border:1px solid #9c9c9c;border-radius:4px}'
    + '.eb .find button{font-family:inherit;font-size:16px;padding:6px 12px;border:1px solid #9c9c9c;border-radius:4px;background:#f2f2f2}'
    + '.eb .hit{background:#fdf3a8}';
  if (!document.getElementById('ebCSS')) { var st = el('style'); st.id = 'ebCSS'; st.textContent = CSS; document.head.appendChild(st); }

  var ICON = {
    back: '<svg viewBox="0 0 24 24"><path d="M15.5 4.5L7 12l8.5 7.5 1.4-1.6L10.1 12l6.8-5.9z"/></svg>',
    fwd: '<svg viewBox="0 0 24 24"><path d="M8.5 4.5L17 12l-8.5 7.5-1.4-1.6L13.9 12 7.1 6.1z"/></svg>',
    win: '<svg viewBox="0 0 24 24"><path d="M4 5h16v14H4zm2 2v10h12V7zm5 1.5h2v2.2h2.2v2H13v2.2h-2v-2.2H8.8v-2H11z"/></svg>',
    menu: '<svg viewBox="0 0 24 24"><path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"/></svg>'
  };

  var root = el('div', 'eb');

  /* address bar + progress */
  var bar = el('div', 'bar');
  var url = el('div', 'url', '<div class="fav"></div><span class="ph">' + T('Search or type URL', 'খোঁজো বা URL লেখো') + '</span>');
  var star = el('div', 'star', '&#9733;');
  star.onclick = function () {
    if (!cur) return;
    star.classList.toggle('on');
    if (o.toast) o.toast(star.classList.contains('on') ? T('Bookmarked', 'বুকমার্ক হয়েছে') : T('Bookmark removed', 'বুকমার্ক মুছে'));
  };
  bar.append(url, star);
  var prog = el('div', 'prog', '<i></i>');
  var progFill = prog.querySelector('i');

  /* start page */
  var start = el('div', 'start');
  start.appendChild(el('h2', '', T('Most visited', 'সবচেয়ে বেশি দেখা')));
  var mgrid = el('div', 'mgrid');
  SITES.forEach(function (s) {
    var t = el('div', 'mt');
    var fr = el('div', 'fr');
    fr.innerHTML = miniPage(s);
    t.append(fr, el('div', 'lb', s.n));
    t.onclick = function () { if (o.tick) o.tick(); openSite(s); };
    mgrid.appendChild(t);
  });
  start.appendChild(mgrid);

  /* page view */
  var page = el('div', 'page');
  var zoom = el('div', 'zoom', '<div data-z="in">+</div><div data-z="out">&minus;</div>');

  /* bottom toolbar */
  var tool = el('div', 'tool');
  var bBack = el('div', 'dis', ICON.back);
  var bFwd = el('div', 'dis', ICON.fwd);
  var bWin = el('div', '', ICON.win);
  var bMenu = el('div', '', ICON.menu);
  tool.append(bBack, bFwd, bWin, bMenu);

  root.append(bar, prog, start, page, zoom, tool);
  host.innerHTML = ''; host.appendChild(root);

  var cur = null;      // site object when a page is open
  var lastSite = null; // for the forward arrow

  function miniPage(s) {
    var out = ['<div class="mv"><div class="mh" style="color:' + s.c + '">' + s.n + '</div>'];
    var used = 2;
    if (s.k === 'search') {
      out.push('<div class="mb"><div class="ml" style="width:82%"></div></div>');
      used += 4;
    } else if (s.k === 'list') {
      out.push('<div class="mi"></div>');
      used += 4;
      for (var i = 0; i < 2; i++) {
        out.push('<div class="mr"><div class="mq"></div><div style="flex:1"><div class="ml"></div><div class="ml ms" style="margin-top:3px"></div></div></div>');
        used += 3;
      }
    } else if (s.k === 'article') {
      out.push('<div class="ml" style="width:88%"></div><div class="ml"></div><div class="ml ms"></div>');
      used += 3;
    } else if (s.k === 'feed') {
      out.push('<div class="mb"><div class="ml" style="width:58%"></div><div class="ml"></div><div class="ml ms"></div></div>');
      used += 5;
    } else if (s.k === 'news') {
      out.push('<div class="mi"></div>');
      used += 5;
    } else if (s.k === 'weather') {
      out.push('<div style="font-size:15px;font-weight:700;line-height:1;color:' + s.c + '">24&deg;</div>');
      used += 3;
    } else {
      out.push('<div class="mi"></div>');
      used += 5;
    }
    var n = 0;
    while (used < 12) { out.push('<div class="l' + (n % 3 === 1 ? ' s' : '') + '"></div>'); used++; n++; }
    out.push('<div class="mn"><i></i><i></i><i></i></div>');
    return out.join('') + '</div>';
  }

  function sitePage(s) {
    var h = '<div class="mast">' + s.n + '</div><div class="wrap">';
    if (s.k === 'search') {
      h += '<div class="q">' + T('Search', 'খোঁজো') + '</div>'
        + '<div class="t">' + s.n + '</div><div class="m">' + s.u + '</div>'
        + '<p style="margin-top:10px">' + T('Web  Images  Places  More', 'ওয়েব  ছবি  জায়গা  আরও') + '</p>';
    } else if (s.k === 'article') {
      h += '<h1>' + (s.n === 'Android' ? 'Android 2.2' : 'Featured article') + '</h1>'
        + '<p>' + T('Android 2.2 (Froyo) brought a faster JavaScript engine, Wi-Fi hotspot tethering and support for Adobe Flash Player 10.1 to phones that had shipped with Eclair.', 'অ্যান্ড্রয়েড ২.২ (ফ্রোয়ো) দ্রুত জাভাস্ক্রিপ্ট ইঞ্জিন, ওয়াই-ফাই হটস্পট আর অ্যাডোবি ফ্ল্যাশ প্লেয়ার ১০.১ নিয়ে এসেছিল।') + '</p>'
        + '<p>' + T('The launcher, the phone app and the browser were all reworked, and the whole system moved to a dark theme with green highlights.', 'লঞ্চার, ফোন অ্যাপ আর ব্রাউজার নতুন করে লেখা হয়েছিল, আর পুরো সিস্টেম গাঢ় থিমে সবুজ রঙে এসেছিল।') + '</p>'
        + '<p>' + T('Phones that shipped with it included the Nexus S, the HTC Desire HD and the LG Optimus One. It was the last release before the tablet and phone builds were pulled back together in 3.0.', 'যে ফোনগুলো এটি নিয়ে এসেছিল তার মধ্যে নেক্সাস এস, এইচটিসি ডিজায়ার এইচডি আর এলজি অপ্টিমাস ওয়ান ছিল।') + '</p>'
        + '<p>' + T('Flash support arrived in stages through 2010 and was gone again two years later.', 'ফ্ল্যাশ সাপোর্ট ২০১০ জুড়ে ধাপে ধাপে এসেছিল, আর দুই বছর পরেই বন্ধ হয়ে যায়।') + '</p>';
    } else if (s.k === 'news') {
      h += '<h1>' + T('Top stories', 'প্রধান খবর') + '</h1>';
      [['Phone makers line up for Gingerbread', '9 December 2010'],
       ['Nexus S goes on sale in the US', '16 December 2010'],
       ['Flash 10.1 arrives on Android', '7 December 2010']].forEach(function (r) {
        h += '<div class="item"><div class="thumb"></div><div><div class="t">' + r[0] + '</div><div class="m">' + r[1] + '</div></div></div>';
      });
    } else if (s.k === 'weather') {
      h += '<h1>Kolkata</h1><div class="big">24&deg;</div>'
        + '<p>' + T('Partly cloudy, 24 degrees, wind 8 km/h', 'আংশিক মেঘলা, ২৪ ডিগ্রি, বাতাস ৮ কিমি/ঘণ্টা') + '</p>';
    } else {
      h += '<h1>' + s.n + '</h1>';
      [['Featured this week', 'Read more'], ['New arrivals', 'See all'], ['Best sellers', 'Browse']].forEach(function (r) {
        h += '<div class="item"><div class="thumb"></div><div><div class="t">' + r[0] + '</div><div class="m">' + r[1] + '</div></div></div>';
      });
    }
    return h + '</div>';
  }

  function runProg() {
    progFill.style.transition = 'none';
    progFill.style.width = '0';
    setTimeout(function () {
      progFill.style.transition = 'width .45s ease';
      progFill.style.width = '100%';
    }, 20);
  }

  function showStart() {
    cur = null;
    root.classList.remove('hidebar');
    start.style.display = '';
    page.style.display = 'none';
    zoom.classList.remove('on');
    url.querySelector('span').className = 'ph';
    url.querySelector('span').textContent = T('Search or type URL', 'খোঁজো বা URL লেখো');
    star.classList.remove('on');
    bBack.classList.add('dis');
    bFwd.classList.toggle('dis', !lastSite);
    progFill.style.transition = 'none';
    progFill.style.width = '0';
  }

  function openSite(s) {
    cur = s;
    lastSite = s;
    start.style.display = 'none';
    page.style.display = '';
    root.classList.remove('hidebar');
    page.scrollTop = 0;
    page.innerHTML = sitePage(s);
    url.querySelector('span').className = '';
    url.querySelector('span').textContent = s.u;
    star.classList.remove('on');
    bBack.classList.remove('dis');
    bFwd.classList.add('dis');
    runProg();
    showZoom();
  }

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
      var wrapEl = page.querySelector('.wrap');
      if (!wrapEl) return;
      var cur2 = parseFloat(wrapEl.style.fontSize || 17);
      var next = d === 'in' ? Math.min(28, cur2 + 1.5) : Math.max(12, cur2 - 1.5);
      wrapEl.style.fontSize = next + 'px';
      showZoom();
    };
  });

  bBack.onclick = function () {
    if (menuEl) { menuEl.remove(); menuEl = null; return; }
    if (cur) { showStart(); return; }
    if (o.onExit) o.onExit();
  };
  bFwd.onclick = function () {
    if (cur || !lastSite) return;
    openSite(lastSite);
  };
  bWin.onclick = function () {
    if (menuEl) { menuEl.remove(); menuEl = null; }
    lastSite = null;
    showStart();
    if (o.toast) o.toast(T('New window', 'নতুন উইন্ডো'));
  };
  bMenu.onclick = function () { menu(); };

  var menuEl = null;
  function menu() {
    if (menuEl) { menuEl.remove(); menuEl = null; return; }
    menuEl = el('div', 'menu');
    var rows = [];
    if (cur) {
      rows = [[T('Add bookmark', 'বুকমার্ক'), function () { star.classList.add('on'); if (o.toast) o.toast(T('Bookmarked', 'বুকমার্ক হয়েছে')); }],
              [T('Find on page', 'পেজে খোঁজো'), find],
              [T('Page info', 'পেজের তথ্য'), function () { if (o.toast) o.toast(cur.u + ' \u00b7 2010'); }],
              [T('Most visited', 'সবচেয়ে বেশি দেখা'), showStart]];
    } else {
      rows = [[T('Most visited', 'সবচেয়ে বেশি দেখা'), showStart],
              [T('Bookmarks', 'বুকমার্ক'), showStart],
              [T('History', 'হিস্টরি'), function () { if (o.toast) o.toast(T('History is empty', 'হিস্টরি খালি')); }]];
    }
    rows.push([T('Settings', 'সেটিংস'), function () { if (o.toast) o.toast(T('Browser settings', 'ব্রাউজার সেটিংস')); }]);
    rows.forEach(function (r) {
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
      page.querySelectorAll('.t,.p,h1,.wrap p').forEach(function (n) { if (n.textContent.toLowerCase().indexOf(q.toLowerCase()) >= 0) n.classList.add('hit'); });
    };
    f.querySelector('button').onclick = function () {
      page.querySelectorAll('.hit').forEach(function (h) { h.classList.remove('hit'); });
      f.remove();
    };
  }

  showStart();

  return {
    back: function () {
      if (menuEl) { menuEl.remove(); menuEl = null; return true; }
      var f = root.querySelector('.find'); if (f) { f.remove(); return true; }
      if (cur) { showStart(); return true; }
      if (o.onExit) o.onExit();
      return true;
    },
    menu: menu
  };
};
