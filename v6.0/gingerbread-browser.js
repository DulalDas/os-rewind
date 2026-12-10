/* Android 2.3 Gingerbread Browser.
   Chrome built from the real Gingerbread browser screenshots in GSMArena's Google Nexus S review,
   page "Camera, connectivity, web browser" (gsmarena sshots 001-009 and 024): the light grey top
   bar with a white rounded address field, the favicon box, the square bookmark button on the right
   and the thin green progress line, plus the Bookmarks / Most visited / History tabs and the dark
   overflow menu (New window, Bookmarks, Windows, Refresh, Forward, More). Gingerbread's browser has
   no bottom toolbar, so this build has none. */
window.GingerbreadBrowser = function (host, o) {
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
    + '.gb{position:absolute;inset:0;background:#fff;display:flex;flex-direction:column;font-family:"DroidSans",Arial,sans-serif;overflow:hidden}'
    /* address bar */
    + '.gb .bar{flex:0 0 auto;background:#f4f4f4;border-bottom:1px solid #b6b6b6;padding:7px 7px;display:flex;align-items:center;gap:7px;transition:margin-top .18s ease}'
    + '.gb.hidebar .bar{margin-top:-56px}'
    + '.gb .url{flex:1;display:flex;align-items:center;gap:8px;background:#fff;border:1px solid #b9b9b9;border-radius:4px;padding:6px 8px;box-shadow:inset 0 1px 2px rgba(0,0,0,.10);overflow:hidden;min-height:38px}'
    + '.gb .fav{width:17px;height:17px;flex:0 0 17px;border:1px solid #9c9c9c;background:#f0f0f0;position:relative}'
    + '.gb .fav:after{content:"";position:absolute;left:4px;top:4px;width:7px;height:7px;border-radius:50%;background:#b9b9b9}'
    + '.gb .url span{font-size:19px;color:#1a1a1a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '.gb .url span.ph{color:#9a9a9a}'
    + '.gb .star{width:44px;height:40px;flex:0 0 44px;background:#fff;border:1px solid #b9b9b9;border-radius:4px;display:flex;align-items:center;justify-content:center;font-size:23px;color:#8f8f8f;cursor:pointer}'
    + '.gb .star.on{color:#e0a300}'
    + '.gb .prog{flex:0 0 4px;height:4px;background:#e8e8e8;position:relative;overflow:hidden}'
    + '.gb .prog i{position:absolute;left:0;top:0;bottom:0;width:0;background:#8cc63f;transition:width .45s ease}'
    /* start page */
    + '.gb .start{flex:1;overflow-y:auto;background:#fff}'
    + '.gb .start h2{font-size:31px;font-weight:700;color:#1a1a1a;padding:12px 14px 10px}'
    + '.gb .mgrid{display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:max-content;align-content:start;gap:12px 12px;padding:0 12px 12px}'
    + '.gb .mt{cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:7px}'
    + '.gb .mt .fr{width:100%;height:120px;flex:0 0 auto;border:1px solid #d8d8d8;background:#fff;overflow:hidden;box-shadow:0 1px 2px rgba(0,0,0,.10);padding:7px 7px 5px;box-sizing:border-box}'
    + '.gb .mt .lb{font-size:20px;color:#222;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}'
    + '.gb .mt:active .fr{border-color:#8cc63f}'
    + '.gb .mv{display:flex;flex-direction:column;gap:3px;height:100%;overflow:hidden;background:#fff}'
    + '.gb .mv .mhdr{flex:0 0 auto;height:15px;display:flex;align-items:center;gap:3px;padding:0 4px;font-size:8px;font-weight:700;letter-spacing:.3px;color:#fff;overflow:hidden}'
    + '.gb .mv .mwm{flex:0 0 auto;text-align:center;font-size:13px;font-weight:700;letter-spacing:-.3px;line-height:1.05;padding:1px 0 0}'
    + '.gb .mv .mbox{flex:0 0 auto;border:1px solid #c6c6c6;border-radius:7px;height:11px;display:flex;align-items:center;padding:0 4px;background:#fff}'
    + '.gb .mv .ml{height:2px;background:#d6d6d6;border-radius:1px;flex:0 0 auto}'
    + '.gb .mv .ml.blue{background:#9db8e8}'
    + '.gb .mv .mrow{display:flex;gap:3px;align-items:flex-start;flex:0 0 auto}'
    + '.gb .mv .mcol{display:flex;flex-direction:column;gap:2px;flex:1;min-width:0}'
    + '.gb .mv .mimg{flex:0 0 auto;background:#dfe4e8;border-radius:1px;position:relative;overflow:hidden}'
    + '.gb .mv .mav{width:10px;height:10px;flex:0 0 10px;background:#dfe4e8;border-radius:1px}'
    + '.gb .mv .msq{background:#e7e7e7;border-radius:1px;flex:1}'
    + '.gb .mv .mplay{position:absolute;left:50%;top:50%;margin:-6px 0 0 -5px;width:0;height:0;border-left:10px solid #e0392b;border-top:7px solid transparent;border-bottom:7px solid transparent}'
    + '.gb .mv .msun{position:absolute;right:7px;top:6px;width:15px;height:15px;border-radius:50%;background:#ffd451;box-shadow:0 0 0 3px rgba(255,212,81,.35)}'
    + '.gb .mv .mtemp{position:absolute;left:7px;top:7px;color:#fff;font-size:15px;font-weight:700;line-height:1}'
    + '.gb .mv .msmile{height:4px;border-bottom:2px solid #ff9900;border-radius:0 0 9px 9px;width:66%;margin:0 auto}'
    + '.gb .mv .mnav{margin-top:auto;display:flex;gap:2px;border-top:1px solid #ebebeb;padding-top:2px;flex:0 0 auto}'
    + '.gb .mv .mnav i{flex:1;height:2px;background:#e0e0e0;border-radius:1px}'
    /* page */
    + '.gb .page{flex:1;overflow-y:auto;background:#fff;-webkit-overflow-scrolling:touch}'
    + '.gb .wrap{padding:10px 12px 24px;font-size:17px;color:#222;line-height:1.4}'
    + '.gb .wrap h1{font-size:23px;margin:6px 0 8px;color:#111;font-weight:700}'
    + '.gb .wrap p{margin:0 0 10px}'
    + '.gb .mast{background:#f0f0f0;border-bottom:1px solid #cfcfcf;padding:8px 12px;font-size:15px;color:#444;display:flex;gap:12px;font-weight:700}'
    + '.gb .item{display:flex;gap:10px;border-bottom:1px solid #e2e2e2;padding:11px 0}'
    + '.gb .thumb{width:64px;height:50px;flex:0 0 64px;background:linear-gradient(140deg,#9fb6c9,#6d879c)}'
    + '.gb .t{font-size:17px;color:#0b4fa8;font-weight:700;line-height:1.25}'
    + '.gb .m{font-size:14px;color:#777;margin-top:3px}'
    + '.gb .p{font-size:15px;color:#333;margin-top:4px}'
    + '.gb .big{font-size:52px;font-weight:700;color:#333;text-align:center;margin:16px 0 6px}'
    + '.gb .q{display:flex;align-items:center;border:1px solid #b9b9b9;border-radius:4px;padding:8px 10px;color:#8a8a8a;font-size:17px;margin-bottom:14px}'
    + '.gb .zoom{position:absolute;left:5px;top:120px;display:flex;flex-direction:column;gap:7px;opacity:0;transition:opacity .3s}'
    + '.gb .zoom.on{opacity:1}'
    + '.gb .zoom div{width:38px;height:38px;border-radius:50%;background:rgba(190,190,190,.9);border:1px solid #8f8f8f;display:flex;align-items:center;justify-content:center;font-size:22px;color:#2a2a2a;cursor:pointer}'
    /* bottom toolbar */
    + '.gb .tool{flex:0 0 76px;background:linear-gradient(#3c3c3c,#232323);border-top:1px solid #101010;display:flex;align-items:stretch}'
    + '.gb .tool div{flex:1;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#d8d8d8}'
    + '.gb .tool div+div{border-left:1px solid #1a1a1a}'
    + '.gb .tool svg{width:36px;height:36px;fill:#d8d8d8}'
    + '.gb .tool .dis{cursor:default}'
    + '.gb .tool .dis svg{fill:#6c6c6c}'
    + '.gb .tool div:active:not(.dis){background:#141414}'
    /* menus */
    + '.gb .menu{position:absolute;left:0;right:0;bottom:76px;background:#1f1f1f;border-top:1px solid #444;z-index:9}'
    + '.gb .menu div{padding:13px 16px;font-size:17px;color:#eee;border-bottom:1px solid #2c2c2c;cursor:pointer}'
    + '.gb .menu div:last-child{border-bottom:0}'
    + '.gb .find{position:absolute;left:0;right:0;top:0;background:#e9e9e9;border-bottom:1px solid #9a9a9a;padding:7px;display:flex;gap:7px;z-index:8}'
    + '.gb .find input{flex:1;font-family:inherit;font-size:16px;padding:6px 8px;border:1px solid #9c9c9c;border-radius:4px}'
    + '.gb .find button{font-family:inherit;font-size:16px;padding:6px 12px;border:1px solid #9c9c9c;border-radius:4px;background:#f2f2f2}'
    + '.gb .hit{background:#fdf3a8}'
    /* Gingerbread chrome */
    + '.gb .bar{background:#e9e9e9;border-bottom:1px solid #9e9e9e;padding:8px}'
    + '.gb.hidebar .bar{margin-top:-62px}'
    + '.gb .url{border-radius:3px;border:1px solid #a8a8a8;min-height:42px;box-shadow:none}'
    + '.gb .url span{font-size:18px;color:#2b2b2b}'
    + '.gb .fav{width:20px;height:20px;flex:0 0 20px;background:#fff;border:1px solid #8f8f8f}'
    + '.gb .fav:after{left:5px;top:5px;width:8px;height:8px;border-radius:0;background:#b33a2f}'
    + '.gb .star{width:46px;height:44px;border-radius:3px;border:1px solid #a8a8a8;background:#fff}'
    + '.gb .star svg{width:24px;height:24px;fill:#8f8f8f}'
    + '.gb .star.on svg{fill:#8cc63f}'
    + '.gb .prog{height:3px;flex:0 0 3px;background:#dedede}'
    + '.gb .tabs{display:flex;background:#3c3c3c;border-bottom:1px solid #1b1b1b;flex:0 0 auto}'
    + '.gb .tabs div{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;padding:9px 0 8px;color:#cfcfcf;font-size:13px;cursor:pointer;border-right:1px solid #2b2b2b}'
    + '.gb .tabs div:last-child{border-right:0}'
    + '.gb .tabs div.on{background:#5d5d5d;color:#fff}'
    + '.gb .tabs div svg{width:22px;height:22px;fill:currentColor}'
    + '.gb .start{flex:1;overflow-y:auto;background:#e6e6e6;padding:10px}'
    + '.gb .list{background:#000}'
    + '.gb .li{display:flex;align-items:center;gap:10px;padding:11px 12px;border-bottom:1px solid #242424;color:#fff;cursor:pointer}'
    + '.gb .li .fav2{width:26px;height:26px;flex:0 0 26px;background:#fff;border:1px solid #555;position:relative}'
    + '.gb .li .fav2:after{content:"";position:absolute;left:7px;top:7px;width:10px;height:10px;background:#b33a2f}'
    + '.gb .li .t{flex:1;min-width:0}'
    + '.gb .li .t b{display:block;font-weight:400;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '.gb .li .t i{font-style:normal;color:#9a9a9a;font-size:12.5px}'
    + '.gb .li .bst{color:#c9a227;font-size:17px}'
    + '.gb .menu{position:absolute;left:auto;bottom:auto;right:8px;top:62px;background:#3c3c3c;border:1px solid #101010;box-shadow:0 4px 10px rgba(0,0,0,.65);min-width:196px;z-index:9}'
    + '.gb .menu div{padding:11px 14px;color:#f2f2f2;font-size:16px;border-bottom:1px solid #4d4d4d;cursor:pointer}'
    + '.gb .menu div:last-child{border-bottom:0}'
    + '.gb .menu div.dis{color:#7a7a7a}'
    + '.gb .menu div:active{background:#555}'
    + '.gb .res{margin-top:14px}'
    + '.gb .res .rt{color:#1a4b9c;font-size:18px;font-weight:700}'
    + '.gb .res .ru{color:#2f7d32;font-size:14px;margin:1px 0 3px}'
    + '.gb .res .rb{color:#333;font-size:16px;line-height:1.35}';

  if (!document.getElementById('gbCSS')) { var st = el('style'); st.id = 'gbCSS'; st.textContent = CSS; document.head.appendChild(st); }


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
        + '<p style="margin-top:10px">' + T('Web  Images  Places  More', 'ওয়েব  ছবি  জায়গা  আরও') + '</p>'
        + [
          ['Android 2.3 Gingerbread', 'www.android.com/gingerbread', 'Gingerbread refined the dark theme, brought a new keyboard, NFC support and better power management to phones from the Nexus S onward.'],
          ['Nexus S - Android 2.3', 'www.google.com/nexus', 'The first phone to ship with Gingerbread, built with Samsung and sold unlocked from December 2010.'],
          ['Gingerbread on Wikipedia', 'en.wikipedia.org/wiki/Android_Gingerbread', 'Android 2.3 was released in December 2010 and ran on phones well into 2012.']
        ].map(function (r) {
          return '<div class="res"><div class="rt">' + r[0] + '</div><div class="ru">' + r[1] + '</div><div class="rb">' + r[2] + '</div></div>';
        }).join('');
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

  var root = el('div', 'gb');
  var bar = el('div', 'bar');
  var url = el('div', 'url', '<div class="fav"></div><span class="ph"></span>');
  var urlSpan = url.querySelector('span');
  var star = el('div', 'star', '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M6 2h12v20l-6-5-6 5z"/></svg>');
  bar.append(url, star);
  var prog = el('div', 'prog', '<i></i>');
  var progFill = prog.querySelector('i');
  var tabs = el('div', 'tabs');
  var start = el('div', 'start');
  var page = el('div', 'page');
  root.append(bar, prog, tabs, start, page);
  host.innerHTML = ''; host.appendChild(root);

  var view = 'start', tab = 'most', cur = null, bookmarks = {}, menuEl = null;

  function runProg() {
    progFill.style.transition = 'none'; progFill.style.width = '0';
    progFill.style.opacity = '1';
    setTimeout(function () { progFill.style.transition = 'width .4s ease'; progFill.style.width = '100%'; }, 20);
    setTimeout(function () { progFill.style.transition = 'opacity .3s ease'; progFill.style.opacity = '0'; }, 900);
  }
  function setUrl(txt, ph) {
    urlSpan.textContent = txt;
    urlSpan.className = ph ? 'ph' : '';
  }

  var TABS = [
    ['bookmarks', T('Bookmarks', 'বুকমার্ক'), '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M6 2h12v20l-6-5-6 5z"/></svg>'],
    ['most', T('Most visited', 'বেশি দেখা'), '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 4h7v7H4zm9 0h7v7h-7zM4 13h7v7H4zm9 0h7v7h-7z"/></svg>'],
    ['history', T('History', 'হিস্টরি'), '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M12 3a9 9 0 1 0 9 9h-2a7 7 0 1 1-7-7v3l4-4-4-4zm-1 5v5l4 2 .8-1.6-3.3-1.7V8z"/></svg>']
  ];

  function paintTabs() {
    tabs.innerHTML = '';
    TABS.forEach(function (t) {
      var d = el('div', tab === t[0] ? 'on' : '', t[2] + '<span>' + t[1] + '</span>');
      d.onclick = function () { tab = t[0]; paintTabs(); renderStart(); };
      tabs.appendChild(d);
    });
  }

  function renderStart() {
    start.innerHTML = '';
    if (tab === 'most') {
      var g = el('div', 'mgrid');
      SITES.forEach(function (s) {
        var t = el('div', 'mt', '<div class="fr">' + miniPage(s) + '</div><div class="lb">' + s.n + '</div>');
        t.onclick = function () { openSite(s); };
        g.appendChild(t);
      });
      start.appendChild(g);
    } else {
      var list = el('div', 'list');
      SITES.slice(0, tab === 'bookmarks' ? 5 : 7).forEach(function (s, i) {
        var row = el('div', 'li', '<div class="fav2"></div><div class="t"><b>' + s.n + '</b><i>' + s.u + '</i></div>'
          + (tab === 'bookmarks' ? '<div class="bst">&#9733;</div>' : ''));
        row.onclick = function () { openSite(s); };
        list.appendChild(row);
      });
      start.appendChild(list);
    }
  }

  function openSite(s) {
    cur = s;
    view = 'page';
    start.style.display = 'none';
    tabs.style.display = 'none';
    page.style.display = '';
    page.scrollTop = 0;
    page.innerHTML = sitePage(s);
    setUrl(s.u, false);
    star.classList.toggle('on', !!bookmarks[s.n]);
    root.classList.remove('hidebar');
    runProg();
  }

  function showStart(which) {
    view = 'start';
    cur = null;
    if (which) tab = which;
    root.classList.remove('hidebar');
    start.style.display = '';
    tabs.style.display = '';
    page.style.display = 'none';
    page.innerHTML = '';
    setUrl(T('Search or type URL', 'খোঁজো বা URL লেখো'), true);
    star.classList.remove('on');
    progFill.style.transition = 'none'; progFill.style.width = '0';
    paintTabs();
    renderStart();
  }

  function closeMenu() { if (menuEl) { menuEl.remove(); menuEl = null; } }

  function openMenu(items, top) {
    closeMenu();
    menuEl = el('div', 'menu');
    menuEl.style.top = (top || 62) + 'px';
    items.forEach(function (it) {
      var d = el('div', it.dis ? 'dis' : '', it.label);
      d.onclick = function (ev) {
        ev.stopPropagation();
        if (it.dis) return;
        closeMenu();
        it.run();
      };
      menuEl.appendChild(d);
    });
    root.appendChild(menuEl);
  }

  function mainMenu() {
    openMenu([
      { label: T('New window', 'নতুন উইন্ডো'), run: function () { if (o.toast) o.toast(T('New window', 'নতুন উইন্ডো')); } },
      { label: T('Bookmarks', 'বুকমার্ক'), run: function () { showStart('bookmarks'); } },
      { label: T('Windows', 'উইন্ডো'), run: function () { if (o.toast) o.toast(T('1 window', '১টি উইন্ডো')); } },
      { label: T('Refresh', 'রিফ্রেশ'), run: function () { if (cur) openSite(cur); else runProg(); } },
      { label: T('Forward', 'ফরোয়ার্ড'), dis: true, run: function () {} },
      { label: T('More', 'আরও'), run: function () { moreMenu(); } }
    ]);
  }

  function moreMenu() {
    openMenu([
      { label: T('Add bookmark', 'বুকমার্ক যোগ'), run: function () { if (cur) { bookmarks[cur.n] = true; star.classList.add('on'); } } },
      { label: T('Find on page', 'পেজে খোঁজো'), run: function () { if (o.toast) o.toast(T('Find on page', 'পেজে খোঁজো')); } },
      { label: T('Select text', 'টেক্সট বাছো'), run: function () { if (o.toast) o.toast(T('Select text', 'টেক্সট বাছো')); } },
      { label: T('Page info', 'পেজের তথ্য'), run: function () { if (o.toast) o.toast(cur ? cur.u : ''); } },
      { label: T('Share page', 'পেজ শেয়ার'), run: function () { if (o.toast) o.toast(T('Share page', 'পেজ শেয়ার')); } },
      { label: T('Downloads', 'ডাউনলোড'), run: function () { if (o.toast) o.toast(T('No downloads', 'কোনো ডাউনলোড নেই')); } },
      { label: T('Settings', 'সেটিংস'), run: function () { if (o.toast) o.toast(T('Settings', 'সেটিংস')); } }
    ], 62);
  }

  url.onclick = function () {
    if (view === 'page') { showStart(); }
  };
  star.onclick = function (ev) {
    ev.stopPropagation();
    if (!cur) { showStart('bookmarks'); return; }
    if (bookmarks[cur.n]) delete bookmarks[cur.n]; else bookmarks[cur.n] = true;
    star.classList.toggle('on', !!bookmarks[cur.n]);
  };
  root.addEventListener('click', function (e) { if (menuEl && !menuEl.contains(e.target)) closeMenu(); });
  page.addEventListener('scroll', function () {
    if (page.scrollTop > 24) root.classList.add('hidebar');
    else root.classList.remove('hidebar');
  });

  function menu() { if (menuEl) { closeMenu(); return true; } mainMenu(); return true; }
  function back() {
    if (menuEl) { closeMenu(); return true; }
    if (view === 'page') { showStart(); return true; }
    if (tab !== 'most') { showStart('most'); return true; }
    if (o.onExit) o.onExit();
    return true;
  }

  showStart('most');
  return { menu: menu, back: back };
};
