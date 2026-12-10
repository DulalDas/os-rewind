/* OS Rewind - Android 7.0 Nougat: the three screens the page was missing.

   The drawer's shared wiring table points every tile at a builder by name, and four
   of those names were never built for this page: Phone, Chrome, Docs and Photos. The
   click threw and the drawer stayed open on home. These four are written here in the same
   Nougat language as the page's other interiors (white app bar, Roboto, #212121 on
   white, the 56px bar under the status strip), reusing the .ng classes that
   nougat-apps.js already defines so nothing here invents a second look.

   Reference for the shapes: GSMArena's Android 7.0 Nougat review, pages 2 and 3
   (gsmarena.com/android_v70_nougat-review-1491p2.php and -p3.php) - the white Phone
   app with its speed-dial and call-history tabs, and the Chrome 51 toolbar with the
   rounded URL field. Interiors are hand-built markup; no screenshots are pasted in. */
(function () {
  var el = function (t, c, h) { var d = document.createElement(t); if (c) d.className = c; if (h != null) d.innerHTML = h; return d; };

  /* The page's shared .ng sheet is injected lazily by nougat-apps.js, only when one of
     its own screens opens, so a screen that runs first would come up unstyled. These
     base rules are the same ones that sheet carries, repeated here so these three
     stand on their own; whichever sheet loads second wins with the same values. */
  var CSS = ''
    + '.ng{position:absolute;inset:0;display:flex;flex-direction:column;background:#fff;color:#212121;font-family:Roboto,Arial,sans-serif;overflow:hidden}'
    + '.ng .nbar{flex:0 0 auto;height:56px;display:flex;align-items:center;padding:0 8px;gap:6px;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.18);position:relative;z-index:3}'
    + '.ng .nbar.blue{background:#1976d2;color:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3)}'
    + '.ng .nbar .ti{flex:1;font-size:20px;font-weight:500}'
    + '.ng .nbar .ic{width:40px;height:40px;display:flex;align-items:center;justify-content:center;cursor:pointer;border-radius:20px}'
    + '.ng .nbar .ic:active{background:rgba(0,0,0,.08)}'
    + '.ng .nbar svg{width:22px;height:22px;fill:#5f6368}'
    + '.ng .nbody{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch}'
    + '.ng .mrow{display:flex;align-items:center;gap:14px;padding:12px 16px;cursor:pointer;background:#fff;border-bottom:1px solid #f0f0f0}'
    + '.ng .mrow:active{background:#f2f2f2}'
    + '.ng .mav{width:42px;height:42px;border-radius:21px;flex:0 0 42px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:17px;font-weight:500}'
    + '.ng .mmid{flex:1;min-width:0}'
    + '.ng .mnm{font-size:16px;color:#202124}'
    + '.ng .msn{font-size:13px;color:#80868b;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '.ng .mtm{font-size:12px;color:#9aa0a6}'
    + '.ng .fab{position:absolute;right:18px;bottom:18px;width:56px;height:56px;border-radius:28px;background:#1a73e8;box-shadow:0 3px 8px rgba(0,0,0,.3);display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:4}'
    + '.ng .fab svg{width:26px;height:26px;fill:#fff}'
    + '.ng .tabs{display:flex;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.12);position:relative;z-index:2}'
    + '.ng .tab{flex:1;text-align:center;padding:14px 0 12px;font-size:13px;font-weight:500;letter-spacing:.6px;color:#5f6368;text-transform:uppercase;cursor:pointer;border-bottom:2px solid transparent}'
    + '.ng .tab.on{color:#1a73e8;border-bottom-color:#1a73e8}'
    + '.ng .dial{display:flex;flex-direction:column;align-items:center;padding:6px 0 0}'
    + '.ng .dnum{font-size:30px;font-weight:300;color:#202124;height:42px;letter-spacing:1px}'
    + '.ng .dsub{font-size:12px;color:#5f6368;margin-bottom:10px;height:14px}'
    + '.ng .pad{display:grid;grid-template-columns:repeat(3,1fr);gap:2px;width:280px}'
    + '.ng .dkey{height:58px;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:29px;cursor:pointer;font-size:24px;color:#202124;line-height:1}'
    + '.ng .dkey:active{background:#e8eaed}'
    + '.ng .dkey small{font-size:9px;letter-spacing:1.6px;color:#5f6368;margin-top:3px}'
    + '.ng .call{width:56px;height:56px;border-radius:28px;background:#1e8e3e;display:flex;align-items:center;justify-content:center;margin:12px auto 0;cursor:pointer}'
    + '.ng .call svg{width:26px;height:26px;fill:#fff}'
    + '.ng .cbar{display:flex;align-items:center;gap:8px;padding:8px 10px;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.2);position:relative;z-index:2}'
    + '.ng .curl{flex:1;height:34px;border-radius:17px;background:#f1f3f4;display:flex;align-items:center;padding:0 12px;font-size:13px;color:#3c4043;white-space:nowrap;overflow:hidden}'
    + '.ng .curl .lk{color:#202124}'
    + '.ng .ctab{width:24px;height:24px;border:2px solid #5f6368;border-radius:3px;display:flex;align-items:center;justify-content:center;font-size:12px;color:#5f6368}'
    + '.ng .cprog{height:2px;background:#1a73e8;width:42%;position:relative;z-index:2}'
    + '.ng .art{padding:14px 16px 28px}'
    + '.ng .art h1{font-size:21px;font-weight:400;color:#202124;margin:0 0 6px;line-height:1.25}'
    + '.ng .art .meta{font-size:12px;color:#5f6368;margin-bottom:14px}'
    + '.ng .art h2{font-size:15px;font-weight:500;color:#202124;margin:18px 0 6px}'
    + '.ng .art p{font-size:13.5px;color:#3c4043;line-height:1.55;margin:0}'
    + '.ng .site{background:#3f51b5;color:#fff;font-size:13px;padding:9px 16px}'
    + '.ng .doc{display:flex;align-items:center;gap:14px;padding:13px 16px;border-bottom:1px solid #f0f0f0;cursor:pointer;background:#fff}'
    + '.ng .doc:active{background:#f2f2f2}'
    + '.ng .doc .dg{width:26px;height:34px;flex:0 0 26px;background:#1a73e8;border-radius:2px;position:relative}'
    + '.ng .doc .dg:after{content:"";position:absolute;left:5px;top:7px;right:5px;height:2px;background:#fff;box-shadow:0 5px 0 #fff,0 10px 0 #fff,0 15px 0 #fff}'
    + '.ng .doc .dn{font-size:15px;color:#202124}'
    + '.ng .doc .ds{font-size:12px;color:#80868b;margin-top:3px}'
    + '.ng .phead{font-size:13px;color:#5f6368;padding:12px 16px 8px}'
    + '.ng .pgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:2px;padding:0 2px}'
    + '.ng .pcell{position:relative;padding-top:100%;cursor:pointer}'
    + '.ng .pcell:active{opacity:.75}'
    + '.ng .pthumb{width:42px;height:42px;flex:0 0 42px;border-radius:4px}';

  var st = document.createElement('style');
  st.textContent = CSS;
  document.head.appendChild(st);

  var ICON = {
    dots: '<svg viewBox="0 0 24 24"><path d="M12 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm0 6a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm0 6a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/></svg>',
    search: '<svg viewBox="0 0 24 24"><path d="M15.5 14h-.8l-.3-.3a6.5 6.5 0 1 0-.7.7l.3.3v.8l5 5 1.5-1.5-5-5zm-6 0A4.5 4.5 0 1 1 14 9.5 4.5 4.5 0 0 1 9.5 14z"/></svg>',
    back: '<svg viewBox="0 0 24 24"><path d="M20 11H7.8l5.6-5.6L12 4l-8 8 8 8 1.4-1.4L7.8 13H20z"/></svg>',
    pad: '<svg viewBox="0 0 24 24"><path d="M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z"/></svg>',
    call: '<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.4 0 .8-.2 1z"/></svg>',
    inb: '<svg viewBox="0 0 24 24"><path d="M20 5H4v14h16zM7 8h10v2H7zm0 4h10v2H7z"/></svg>',
    outb: '<svg viewBox="0 0 24 24"><path d="M9 7l3-3 3 3h-2v7h-2V7zM5 13h2v6h10v-6h2v8H5z"/></svg>',
    missed: '<svg viewBox="0 0 24 24"><path d="M9 7l3-3 3 3h-2v7h-2V7zM5 13h2v6h10v-6h2v8H5z" opacity=".35"/></svg>'
  };

  function act(host, svg, fn, label) {
    var d = el('div', 'ic', svg);
    d.title = label || '';
    d.onclick = function (e) { e.stopPropagation(); if (window.snd) snd('tick'); fn(); };
    host.appendChild(d);
    return d;
  }

  function shell(b, opts) {
    opts = opts || {};
    var root = el('div', 'ng');
    var bar = el('div', 'nbar' + (opts.blue ? ' blue' : ''));
    var body = el('div', 'nbody');
    root.append(bar, body);
    b.appendChild(root);
    return { root: root, bar: bar, body: body };
  }

  /* Phone and Chrome are the shared builders (shared/material-apps.js) driven with
     Nougat's own numbers; the wrappers are at the bottom of this file. */

  /* ---------- Docs: the document list ---------- */
  function docs(b) {
    $('at').style.display = 'none'; $('ab').style.top = '34px'; $('ab').style.bottom = '56px';
    var s = shell(b);
    var DOCS = [
      ['Bike service notes', 'Rafi shared it with you \u00b7 2 Dec', ''],
      ['Pizza order list', 'You opened it \u00b7 28 Nov', ''],
      ['Museum checklist', 'You opened it \u00b7 21 Nov', ''],
      ['Rent receipts', 'Mom shared it with you \u00b7 14 Nov', '']
    ];
    s.bar.innerHTML = '';
    s.bar.append(el('div', 'ti', 'Docs'), act(s.bar, ICON.search, function () { toast('Search documents'); }, 'Search'),
      act(s.bar, ICON.dots, function () { toast('Sort by, Offline'); }, 'More'));
    s.body.innerHTML = '';
    DOCS.forEach(function (d) {
      var r = el('div', 'doc');
      r.append(el('div', 'dg'), el('div', '', '<div class="dn">' + d[0] + '</div><div class="ds">' + d[1] + '</div>'));
      r.onclick = function () { if (window.snd) snd('tick'); toast('Opening \u201c' + d[0] + '\u201d'); };
      s.body.appendChild(r);
    });
    var fab = el('div', 'fab', '<svg viewBox="0 0 24 24"><path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z"/></svg>');
    fab.title = 'New document';
    fab.onclick = function () { if (window.snd) snd('tick'); toast('New document'); };
    s.root.appendChild(fab);
    back = function () { show('home'); };
  }

  /* ---------- Photos: the 2016 grid, sample tiles only ---------- */
  function photos(b) {
    $('at').style.display = 'none'; $('ab').style.top = '34px'; $('ab').style.bottom = '56px';
    var s = shell(b);
    s.bar.append(el('div', 'ti', 'Photos'),
      act(s.bar, ICON.search, function () { toast('Search photos'); }, 'Search'),
      act(s.bar, ICON.dots, function () { toast('Select, Layout, Settings'); }, 'More'));
    s.body.appendChild(el('div', 'phead', 'Museum samples \u00b7 offline reconstruction'));
    var grid = el('div', 'pgrid');
    [['#4285f4', '#34a853'], ['#ea4335', '#fbbc05'], ['#7b1fa2', '#26a69a'],
     ['#0288d1', '#01579b'], ['#e64a19', '#f57c00'], ['#388e3c', '#7cb342'],
     ['#5e35b1', '#3949ab'], ['#00897b', '#00acc1'], ['#6d4c41', '#8d6e63']].forEach(function (c, i) {
      var t = el('div', 'pcell');
      t.style.background = 'linear-gradient(135deg,' + c[0] + ',' + c[1] + ')';
      t.title = 'Sample photo ' + (i + 1);
      t.onclick = function () { if (window.snd) snd('tick'); toast('Sample photo \u00b7 offline museum'); };
      grid.appendChild(t);
    });
    s.body.appendChild(grid);
    s.body.appendChild(el('div', 'phead', 'Albums'));
    [['Camera', '12 items', '#1a73e8'], ['Screenshots', '4 items', '#188038'], ['Downloads', '3 items', '#c5221f']].forEach(function (a) {
      var r = el('div', 'mrow'), th = el('div', 'pthumb');
      th.style.background = a[2];
      r.append(th, el('div', 'mmid', '<div class="mnm">' + a[0] + '</div><div class="msn">' + a[1] + '</div>'));
      r.onclick = function () { if (window.snd) snd('tick'); toast(a[0] + ' \u00b7 ' + a[1] + ' (sample)'); };
      s.body.appendChild(r);
    });
    back = function () { show('home'); };
  }

  /* ---------- Files: the Nougat storage browser behind the drawer's folder tile ---------- */
  function files(b) {
    $('at').style.display = 'none'; $('ab').style.top = '34px'; $('ab').style.bottom = '56px';
    var s = shell(b);
    s.bar.append(el('div', 'ti', 'Files'),
      act(s.bar, ICON.search, function () { toast('Search files'); }, 'Search'),
      act(s.bar, ICON.dots, function () { toast('Sort by, Show internal storage'); }, 'More'));
    var head = el('div', 'phead', 'Internal storage \u00b7 11.4 GB free of 29.1 GB');
    s.body.appendChild(head);
    [['Downloads', '6 files', '#1a73e8'], ['Images', '128 files', '#188038'],
     ['Videos', '9 files', '#c5221f'], ['Audio', '34 files', '#f29900'],
     ['Documents', '12 files', '#7b1fa2']].forEach(function (a) {
      var r = el('div', 'mrow'), th = el('div', 'pthumb');
      th.style.background = a[2];
      r.append(th, el('div', 'mmid', '<div class="mnm">' + a[0] + '</div><div class="msn">' + a[1] + '</div>'));
      r.onclick = function () { if (window.snd) snd('tick'); toast(a[0] + ' \u00b7 ' + a[1] + ' (sample)'); };
      s.body.appendChild(r);
    });
    back = function () { show('home'); };
  }

  /* ---------- Phone and Chrome: the shared builders, Nougat numbers ----------
     Same implementation as Android 10 and Lollipop; the 2016 differences are data:
     the white 56px bar, the 17px rounded address field, the green call button, the
     blue keypad FAB. Reference: GSMArena's Android 7.0 Nougat review, pages 2 and 3. */
  var NG = {
    theme: {bg:'#fff',fg:'#212121',bar:'#fff',input:'#f1f3f4',dim:'#80868b',acc:'#1a73e8',line:'#f0f0f0',rad:'17px'},
    vars: {'--lfont':'15px Roboto,Arial,sans-serif','--lbarH':'56px','--lbarPad':'0 4px 0 14px','--lbarGap':'0px',
      '--lbarshadow':'0 1px 3px rgba(0,0,0,.18)','--ltitle':'20px','--lrowpad':'12px 16px','--lrowgap':'14px',
      '--lnm':'16px','--lsub':'13px','--ltime':'12px','--ltab':'13px','--ltt':'uppercase','--lls':'.6px',
      '--ltabshadow':'0 1px 2px rgba(0,0,0,.12)','--lkeyh':'58px','--lkeyr':'29px','--lpadw':'280px',
      '--lnum':'24px','--lnumtxt':'30px','--lnumwt':'300','--lkeylet':'9px','--lkeyls':'1.6px',
      '--lcall':'#1e8e3e','--lcallw':'56px','--lcallr':'28px','--lfabc':'#1a73e8','--lfab':'56px',
      '--lfabr':'18px','--lfabb':'18px','--lav':'42px','--lavfont':'17px','--ric':'#5f6368',
      '--lurl':'13px','--lurlh':'34px','--rurlfg':'#3c4043','--lartpad':'14px 16px 28px',
      '--lh1':'21px','--lh2':'15px','--lp':'13.5px'},
    icons: true, notify: toast, addressEditable: false, progress: true,
    site: 'Android', addressHost: 'android.com', addressPath: '/nougat', tabsCount: '3',
    headline: 'Android 7.0 Nougat is here',
    phoneTabs: ['Speed dial', 'Call history'],
    calls: [['Rafi','Mobile','10:04','#1e88e5','inb'],['Mom','Mobile','9:30','#43a047','missed'],
            ['Pizza House','Work','8:08','#e53935','outb'],['Tamim','Mobile','Yesterday','#8e24aa','inb'],
            ['Dee Dee','Home','Yesterday','#ad1457','inb']],
    articleHTML: '<h1>Android 7.0 Nougat is here</h1><div class="meta">August 22, 2016</div>' +
      '<p>Nougat starts rolling out today to Nexus devices, and it brings a few things people have been asking for since the first phones.</p>' +
      '<h2>Two apps at once</h2><p>Hold the overview button and the screen splits, so a map and a message can sit side by side. Drag the divider to change how much room each one gets.</p>' +
      '<h2>Quick switch</h2><p>Double-tap overview to jump back to the app you were in before, without hunting through the stack.</p>' +
      '<h2>Bundled notifications</h2><p>Messages from one app fold into a single card, and a reply can be typed straight into the notification without opening anything.</p>' +
      '<h2>Doze on the go</h2><p>The battery saving that used to need the phone lying still now works in a pocket too, when the phone is not being carried.</p>'
  };
  function sharedApp(b, build) {
    $('at').style.display = 'none';
    b.style.cssText = 'top:34px;bottom:56px;overflow:hidden;background:#fff';
    var goBack = build(b, NG);
    back = function () { if (!goBack()) show('home'); };
  }
  B.phone = B.phone2 = function (b) { sharedApp(b, RewindMaterial.phone); };
  B.chrome = B.chrome2 = function (b) { sharedApp(b, RewindMaterial.chrome); };
  B.docs = docs;
  B.photos = photos;
  B.files = files;
})();
