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
    + '.eb .mv{display:flex;flex-direction:column;gap:3px;height:100%;overflow:hidden;background:#fff}'
    + '.eb .mv .mhdr{flex:0 0 auto;height:15px;display:flex;align-items:center;gap:3px;padding:0 4px;font-size:8px;font-weight:700;letter-spacing:.3px;color:#fff;overflow:hidden}'
    + '.eb .mv .mwm{flex:0 0 auto;text-align:center;font-size:13px;font-weight:700;letter-spacing:-.3px;line-height:1.05;padding:1px 0 0}'
    + '.eb .mv .mbox{flex:0 0 auto;border:1px solid #c6c6c6;border-radius:7px;height:11px;display:flex;align-items:center;padding:0 4px;background:#fff}'
    + '.eb .mv .ml{height:2px;background:#d6d6d6;border-radius:1px;flex:0 0 auto}'
    + '.eb .mv .ml.blue{background:#9db8e8}'
    + '.eb .mv .mrow{display:flex;gap:3px;align-items:flex-start;flex:0 0 auto}'
    + '.eb .mv .mcol{display:flex;flex-direction:column;gap:2px;flex:1;min-width:0}'
    + '.eb .mv .mimg{flex:0 0 auto;background:#dfe4e8;border-radius:1px;position:relative;overflow:hidden}'
    + '.eb .mv .mav{width:10px;height:10px;flex:0 0 10px;background:#dfe4e8;border-radius:1px}'
    + '.eb .mv .msq{background:#e7e7e7;border-radius:1px;flex:1}'
    + '.eb .mv .mplay{position:absolute;left:50%;top:50%;margin:-6px 0 0 -5px;width:0;height:0;border-left:10px solid #e0392b;border-top:7px solid transparent;border-bottom:7px solid transparent}'
    + '.eb .mv .msun{position:absolute;right:7px;top:6px;width:15px;height:15px;border-radius:50%;background:#ffd451;box-shadow:0 0 0 3px rgba(255,212,81,.35)}'
    + '.eb .mv .mtemp{position:absolute;left:7px;top:7px;color:#fff;font-size:15px;font-weight:700;line-height:1}'
    + '.eb .mv .msmile{height:4px;border-bottom:2px solid #ff9900;border-radius:0 0 9px 9px;width:66%;margin:0 auto}'
    + '.eb .mv .mnav{margin-top:auto;display:flex;gap:2px;border-top:1px solid #ebebeb;padding-top:2px;flex:0 0 auto}'
    + '.eb .mv .mnav i{flex:1;height:2px;background:#e0e0e0;border-radius:1px}'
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

  /* Each Most visited tile is a small drawn mobile page in the site's own colours,
     so the start page reads as nine previews rather than nine empty boxes. */
  function miniPage(s) {
    var A = [];
    function L(w, c) { A.push('<div class="ml' + (c ? ' ' + c : '') + '" style="width:' + w + '%"></div>'); }
    function hdr(bg, label, fg) {
      A.push('<div class="mhdr" style="background:' + bg + (fg ? ';color:' + fg : '') + '">' + label + '</div>');
    }
    function img(h, bg, play) {
      A.push('<div class="mimg" style="height:' + h + 'px' + (bg ? ';background:' + bg : '') + '">' + (play ? '<div class="mplay"></div>' : '') + '</div>');
    }
    function row(h, lines) {
      var r = '<div class="mrow"><div class="mav" style="height:' + h + 'px"></div><div class="mcol">';
      lines.forEach(function (w) { r += '<div class="ml" style="width:' + w + '%"></div>'; });
      return r + '</div></div>';
    }
    if (s.n === 'Google') {
      A.push('<div class="mwm"><span style="color:#4285f4">G</span><span style="color:#db4437">o</span><span style="color:#f4b400">o</span><span style="color:#4285f4">g</span><span style="color:#0f9d58">l</span><span style="color:#db4437">e</span></div>');
      A.push('<div class="mbox"><div class="ml" style="width:58%"></div></div>');
      A.push('<div class="mrow"><div class="msq" style="height:13px"></div><div class="msq" style="height:13px"></div><div class="msq" style="height:13px"></div></div>');
      [['#9db8e8', 72], ['', 100], ['', 88], ['#9db8e8', 64], ['', 94], ['', 76]].forEach(function (r) { L(r[1], r[0] ? 'blue' : ''); });
    } else if (s.n === 'YouTube') {
      hdr('#1c1c1c', '<span style="display:inline-block;width:0;height:0;border-left:6px solid #e0392b;border-top:4px solid transparent;border-bottom:4px solid transparent"></span>YouTube');
      img(34, '#2b2b2b', true);
      L(84); L(58);
      A.push(row(10, [88, 62]));
      A.push(row(10, [78, 54]));
      A.push(row(10, [92, 60]));
    } else if (s.n === 'Wikipedia') {
      A.push('<div class="mhdr" style="background:#f2f2f2;color:#333;font-family:Georgia,serif;font-size:10px">W</div>');
      L(74); L(100); L(96); L(88);
      img(26, '#e3e6e9');
      L(100); L(92); L(97); L(70);
    } else if (s.n === 'Facebook') {
      hdr('#3b5998', '<span style="font-size:11px;line-height:1">f</span>facebook');
      A.push('<div class="mimg" style="height:15px;background:#eceff5"></div>');
      A.push(row(10, [86, 58]));
      A.push(row(10, [92, 66]));
      A.push(row(10, [74, 50]));
    } else if (s.n === 'Yahoo!') {
      hdr('#7b0099', 'YAHOO!');
      img(30, '#e6e2ee');
      L(90, 'blue'); L(74); L(96, 'blue'); L(82); L(88, 'blue'); L(60);
    } else if (s.n === 'Android') {
      hdr('#7ab800', 'android');
      A.push('<div class="mimg" style="height:30px;background:#eef4e0"><div style="position:absolute;left:50%;top:6px;margin-left:-9px;width:18px;height:13px;border-radius:9px 9px 3px 3px;background:#a5c93a"></div><div style="position:absolute;left:50%;top:20px;margin-left:-11px;width:22px;height:2px;background:#a5c93a;border-radius:1px"></div></div>');
      L(80); L(94); L(66);
      A.push('<div class="mrow"><div class="msq" style="height:12px"></div><div class="msq" style="height:12px"></div></div>');
      L(88); L(52);
    } else if (s.n === 'BBC News') {
      hdr('#bb1919', 'BBC NEWS');
      img(30, '#e4e0e0');
      L(96, 'blue'); L(84, 'blue'); L(100); L(90); L(72);
    } else if (s.n === 'Weather') {
      A.push('<div class="mimg" style="height:44px;background:linear-gradient(#5b9bd5,#2e6da4)"><div class="msun"></div><div class="mtemp">24&deg;</div><div style="position:absolute;left:7px;bottom:5px;color:#fff;font-size:7px;letter-spacing:.4px">SUNNY</div></div>');
      L(62); L(48);
      A.push(row(9, [70, 44]));
      A.push(row(9, [64, 40]));
      A.push(row(9, [72, 46]));
    } else {
      hdr('#232f3e', 'amazon');
      A.push('<div class="mbox" style="border-radius:3px;height:10px"><div class="ml" style="width:52%"></div></div>');
      A.push('<div class="mrow"><div class="msq" style="height:22px"></div><div class="msq" style="height:22px"></div></div>');
      L(58, ''); L(34, '');
      A.push('<div class="mrow"><div class="msq" style="height:22px"></div><div class="msq" style="height:22px"></div></div>');
      A.push('<div class="msmile" style="background:none"></div>');
    }
    A.push('<div class="mnav"><i></i><i></i><i></i></div>');
    return '<div class="mv">' + A.join('') + '</div>';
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
