/* OS Rewind - Android 1.6 Donut Browser.
   Built from GSMArena's Acer Liquid review (Android 1.6), screenshots 195 (address bar
   reading "Type Web address" with its dropdown), 197 (bottom button rows Go / Exit /
   Bookmarks and Windows / Refresh / More), 200 (open windows overlay with New window,
   Bookmarks, History). The museum has no internet, so pages are local. */
window.DonutBrowser = function (host, o) {
  var L = o.lang === 'bn';
  function T(en, bn) { return L ? bn : en; }
  var snd = o.tick || function () {};
  var toast = o.toast || function () {};

  if (!document.getElementById('dnb-css')) {
    var st = document.createElement('style'); st.id = 'dnb-css';
    st.textContent = [
      '.dnb{position:absolute;inset:0;background:#fff;display:flex;flex-direction:column;font-family:"Droid Sans","Roboto",Arial,sans-serif;color:#111}',
      '.dnb-top{display:flex;align-items:center;gap:6px;padding:5px 6px;background:linear-gradient(#f4f4f4,#d2d2d2);border-bottom:1px solid #7d7d7d}',
      '.dnb-fav{width:20px;height:20px;border:1px solid #8a8a8a;background:#fff;border-radius:3px;display:flex;align-items:center;justify-content:center;font-size:11px;color:#2f6dbb}',
      '.dnb-url{flex:1;height:28px;border:1px solid #8a8a8a;border-radius:4px;background:#fff;display:flex;align-items:center;padding:0 6px;font-size:13px;color:#222;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}',
      '.dnb-arrow{margin-left:auto;padding-left:6px;color:#555;font-size:11px}',
      '.dnb-page{flex:1;overflow:auto;background:#fff}',
      '.dnb-drop{position:absolute;left:0;right:0;top:38px;background:#fff;border-bottom:1px solid #999;z-index:4;max-height:70%;overflow:auto;box-shadow:0 6px 14px rgba(0,0,0,.35)}',
      '.dnb-drop .h{padding:9px 10px;font-size:13px;color:#666;border-bottom:1px solid #ddd}',
      '.dnb-drop .it{padding:9px 10px;font-size:14px;border-bottom:1px solid #eee;display:flex;gap:8px;align-items:center}',
      '.dnb-drop .it span{color:#888;font-size:11px;margin-left:auto}',
      '.dnb-bot{background:linear-gradient(#f6f6f6,#d6d6d6);border-top:1px solid #7d7d7d}',
      '.dnb-brow{display:flex;height:46px}',
      '.dnb-b{border:0;border-right:1px solid #9a9a9a;background:transparent;flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;font-size:11px;color:#111}',
      '.dnb-b:last-child{border-right:0}',
      '.dnb-b svg{width:20px;height:20px;fill:#3c3c3c}',
      '.dnb-b:active{background:rgba(0,0,0,.08)}',
      '.dnb-win{position:absolute;inset:0;background:rgba(0,0,0,.55);z-index:5;display:flex;flex-direction:column;justify-content:center;gap:12px;padding:18px}',
      '.dnb-card{background:#fff;border:1px solid #222;border-radius:3px;padding:8px;display:flex;gap:10px;align-items:center;font-size:13px}',
      '.dnb-thumb{width:56px;height:74px;border:1px solid #999;background:#f2f2f2;flex:none;display:flex;align-items:center;justify-content:center;color:#888;font-size:10px}',
      '.dnb-wrow{display:flex;background:linear-gradient(#f6f6f6,#d6d6d6);border:1px solid #7d7d7d;border-radius:3px}',
      '.dnb-museum{padding:16px 14px;font-size:14px;line-height:1.5;color:#222}',
      '.dnb-museum h1{font-size:19px;margin:0 0 4px;font-weight:normal}',
      '.dnb-museum .nav{display:flex;gap:12px;font-size:11px;letter-spacing:.5px;color:#4a6fa5;border-bottom:1px solid #ccc;padding-bottom:6px;margin-bottom:10px}',
      '.dnb-museum p{margin:0 0 10px}',
      '.dnb-museum .ln{height:9px;background:#e4e4e4;margin:6px 0}'
    ].join('\n');
    document.head.appendChild(st);
  }

  var root = document.createElement('div'); root.className = 'dnb';
  var top = document.createElement('div'); top.className = 'dnb-top';
  var page = document.createElement('div'); page.className = 'dnb-page';
  var bot = document.createElement('div'); bot.className = 'dnb-bot';
  root.appendChild(top); root.appendChild(page); root.appendChild(bot); host.appendChild(root);

  var url = 'www.osrewind.museum/1.6';
  var hist = ['www.osrewind.museum/1.6'];
  var wins = [{ t: 'OS Rewind 1.6', u: 'www.osrewind.museum/1.6' }];
  var BM = [
    ['OS Rewind - Android 1.6', 'www.osrewind.museum/1.6'],
    ['Android 1.6 highlights', 'developer.android.com/1.6'],
    ['Cupcake, page 1.5', 'www.osrewind.museum/1.5'],
    ['Eclair, page 2.0', 'www.osrewind.museum/2.0']
  ];

  var I = {
    go: '<svg viewBox="0 0 24 24"><path d="M15.5 14h-.8l-.3-.3c1-1.1 1.6-2.6 1.6-4.2C16 5.9 13.1 3 9.5 3S3 5.9 3 9.5 5.9 16 9.5 16c1.6 0 3.1-.6 4.2-1.6l.3.3v.8l5 5 1.5-1.5-5-5zm-6 0C7 14 5 12 5 9.5S7 5 9.5 5 14 7 14 9.5 12 14 9.5 14z"/></svg>',
    exit: '<svg viewBox="0 0 24 24"><path d="M18.3 5.7 12 12l6.3 6.3-1.4 1.4L10.6 13.4 4.3 19.7 2.9 18.3 9.2 12 2.9 5.7 4.3 4.3l6.3 6.3 6.3-6.3z"/></svg>',
    bm: '<svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4.5L6 21z"/></svg>',
    win: '<svg viewBox="0 0 24 24"><path d="M3 6h18v12H3zM5 8v8h14V8z"/></svg>',
    ref: '<svg viewBox="0 0 24 24"><path d="M12 5V2L7 6l5 4V7c3.3 0 6 2.7 6 6s-2.7 6-6 6-6-2.7-6-6H4c0 4.4 3.6 8 8 8s8-3.6 8-8-3.6-8-8-8z"/></svg>',
    more: '<svg viewBox="0 0 24 24"><path d="M12 4l7 8h-4v8H9v-8H5z" transform="rotate(180 12 12)"/></svg>'
  };

  function drawTop() {
    top.innerHTML = '';
    var f = document.createElement('div'); f.className = 'dnb-fav'; f.textContent = '\u2605';
    var u = document.createElement('div'); u.className = 'dnb-url'; u.textContent = url;
    var a = document.createElement('span'); a.className = 'dnb-arrow'; a.innerHTML = '&#9660;';
    u.appendChild(a);
    u.onclick = function () { snd(); addressDrop(); };
    top.appendChild(f); top.appendChild(u);
  }

  function museumPage() {
    page.innerHTML = '';
    var d = document.createElement('div'); d.className = 'dnb-museum';
    d.innerHTML = '<h1>OS Rewind</h1><div class="nav"><span>HOME</span><span>1.6</span><span>DONUT</span><span>2009</span></div>' +
      '<p><b>Android 1.6 Donut, September 2009.</b></p>' +
      '<p>' + T('An incremental release. The big visual jumps came with Cupcake before it and Eclair after it, so the phone looks much the same as 1.5. What changed is underneath: CDMA support, support for screens up to WVGA, the Quick Search Box on the home screen, a camcorder, battery use in Settings, and text to speech.', 'একটি ছোট আপডেট। বড় চেহারার পরিবর্তন এসেছিল আগের কাপকেক আর পরের এক্লেয়ারে, তাই ফোনটা ১.৫ এর মতোই দেখায়। ভেতরে বদলেছে: সিডিএমএ, ডব্লিউভিজিএ স্ক্রিন, হোম স্ক্রিনে কুইক সার্চ বক্স, ক্যামকর্ডার, সেটিংসে ব্যাটারি ব্যবহার আর টেক্সট টু স্পিচ।') + '</p>' +
      '<div class="ln"></div><div class="ln" style="width:82%"></div><div class="ln" style="width:91%"></div><div class="ln" style="width:64%"></div>' +
      '<p style="margin-top:12px;color:#666;font-size:12px">' + T('This page is stored on the phone. The museum has no internet.', 'এই পেজটা ফোনেই রাখা। মিউজিয়ামে ইন্টারনেট নেই।') + '</p>';
    page.appendChild(d);
  }

  function bookmarks() {
    page.innerHTML = '';
    var w = document.createElement('div'); w.style.background = '#fff';
    var h = document.createElement('div'); h.style.cssText = 'padding:9px 10px;font-size:13px;color:#666;border-bottom:1px solid #ddd'; h.textContent = T('Bookmarks', 'বুকমার্ক');
    w.appendChild(h);
    BM.forEach(function (b) {
      var r = document.createElement('div'); r.style.cssText = 'display:flex;gap:8px;align-items:center;padding:10px;border-bottom:1px solid #eee;font-size:14px';
      r.innerHTML = '<span style="color:#e0a300">&#9733;</span><div><div>' + b[0] + '</div><div style="font-size:11px;color:#888">' + b[1] + '</div></div>';
      r.onclick = function () { snd(); url = b[1]; hist.push(url); drawTop(); museumPage(); toast(T('Loaded from the museum', 'মিউজিয়াম থেকে লোড হয়েছে')); };
      w.appendChild(r);
    });
    page.appendChild(w);
  }

  function addressDrop() {
    if (root.querySelector('.dnb-drop')) return;
    var d = document.createElement('div'); d.className = 'dnb-drop';
    var h = document.createElement('div'); h.className = 'h'; h.textContent = T('Type Web address', 'ওয়েব ঠিকানা লেখো');
    d.appendChild(h);
    BM.slice(0, 3).forEach(function (b) {
      var it = document.createElement('div'); it.className = 'it';
      it.innerHTML = '<span style="color:#e0a300;margin:0">&#9733;</span><div>' + b[0] + '<div style="font-size:11px;color:#888">' + b[1] + '</div></div>';
      it.onclick = function () { snd(); d.remove(); url = b[1]; hist.push(url); drawTop(); museumPage(); };
      d.appendChild(it);
    });
    root.appendChild(d);
    setTimeout(function () { document.addEventListener('pointerdown', function hd(e) { if (!d.contains(e.target)) { d.remove(); document.removeEventListener('pointerdown', hd); } }); }, 0);
  }

  function windows() {
    var w = document.createElement('div'); w.className = 'dnb-win';
    wins.forEach(function (x, i) {
      var c = document.createElement('div'); c.className = 'dnb-card';
      c.innerHTML = '<div class="dnb-thumb">' + T('window', 'উইন্ডো') + '</div><div><div>' + x.t + '</div><div style="font-size:11px;color:#888">' + x.u + '</div></div>';
      c.onclick = function () { snd(); w.remove(); url = x.u; drawTop(); museumPage(); };
      w.appendChild(c);
    });
    var row = document.createElement('div'); row.className = 'dnb-wrow';
    [['New window', function () { snd(); w.remove(); wins.push({ t: 'OS Rewind 1.6', u: 'www.osrewind.museum/1.6' }); toast(T('New window opened', 'নতুন উইন্ডো খুলেছে')); }],
     ['Bookmarks', function () { snd(); w.remove(); bookmarks(); }],
     ['History', function () { snd(); w.remove(); page.innerHTML = ''; var b = document.createElement('div'); b.style.cssText = 'padding:10px;font-size:14px';
       hist.slice().reverse().forEach(function (h) { var r = document.createElement('div'); r.style.cssText = 'padding:8px 0;border-bottom:1px solid #eee'; r.textContent = h; b.appendChild(r); }); page.appendChild(b); }]
    ].forEach(function (b) {
      var e = document.createElement('button'); e.className = 'dnb-b'; e.innerHTML = b[0];
      e.onclick = b[1]; row.appendChild(e);
    });
    w.appendChild(row);
    root.appendChild(w);
  }

  function drawBot() {
    bot.innerHTML = '';
    var r1 = document.createElement('div'); r1.className = 'dnb-brow';
    [['Go', I.go, function () { snd(); museumPage(); toast(T('Reloaded from the phone', 'ফোন থেকে আবার লোড')); }],
     ['Exit', I.exit, function () { snd(); if (o.onExit) o.onExit(); else toast(T('Closing', 'বন্ধ হচ্ছে')); }],
     ['Bookmarks', I.bm, function () { snd(); bookmarks(); }]
    ].forEach(function (b) {
      var e = document.createElement('button'); e.className = 'dnb-b'; e.innerHTML = b[1] + '<span>' + T(b[0], { Go: 'যাও', Exit: 'বের হও', Bookmarks: 'বুকমার্ক' }[b[0]]) + '</span>';
      e.onclick = b[2]; r1.appendChild(e);
    });
    bot.appendChild(r1);
    var r2 = document.createElement('div'); r2.className = 'dnb-brow';
    [['Windows', I.win, function () { snd(); windows(); }],
     ['Refresh', I.ref, function () { snd(); museumPage(); toast(T('Reloaded', 'রিলোড হয়েছে')); }],
     ['More', I.more, function () { snd(); if (window.hmenu) window.hmenu(true, [
        ['ic_menu_rotate', T('Forward', 'সামনে'), function () { toast(T('No forward history', 'সামনে কিছু নেই')); }],
        ['ic_menu_add', T('Add bookmark', 'বুকমার্ক যোগ'), function () { toast(T('Bookmarked', 'বুকমার্ক হয়েছে')); }],
        ['ic_menu_search', T('Find on page', 'পেজে খোঁজো'), function () { toast(T('Museum pages are short', 'মিউজিয়ামের পেজ ছোট')); }],
        ['ic_menu_info_details', T('Page info', 'পেজের তথ্য'), function () { toast(url); }]
      ]); }]
    ].forEach(function (b) {
      var e = document.createElement('button'); e.className = 'dnb-b'; e.innerHTML = b[1] + '<span>' + T(b[0], { Windows: 'উইন্ডো', Refresh: 'রিফ্রেশ', More: 'আরও' }[b[0]]) + '</span>';
      e.onclick = b[2]; r2.appendChild(e);
    });
    bot.appendChild(r2);
  }

  drawTop(); drawBot(); museumPage();
  return {
    menu: function () { if (window.hmenu) window.hmenu(true, [['ic_menu_add', T('Add bookmark', 'বুকমার্ক যোগ'), function () { toast(T('Bookmarked', 'বুকমার্ক হয়েছে')); }]]); },
    close: function () { root.remove(); }
  };
};
