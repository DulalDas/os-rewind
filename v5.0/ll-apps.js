/* OS Rewind - Android 5.0 Lollipop: the screens this page was missing.

   The drawer's shared wiring table points every tile at a builder by name, and this
   page never shipped seven of them: Chrome, Translate, Spotify, YouTube, Drive,
   Photos and Phone. A tile pointing at a name with no builder throws, the drawer
   closes, and the visitor lands on home. These are written here, in Material, with
   the same 56px bar and 56px navigation strip the page's own Lollipop interiors use.

   Reference for the shapes: GSMArena's Nexus 6 review (review-1164), Android 5.0
   screenshots, and the Lollipop-era Google apps of 2014-15. Interiors are hand-built
   markup; no screenshots are pasted in. */
(function () {
  var el = function (t, c, h) { var d = document.createElement(t); if (c) d.className = c; if (h != null) d.innerHTML = h; return d; };

  var ICO = {
    search: '<svg viewBox="0 0 24 24"><path d="M15.5 14h-.8l-.3-.3a6.5 6.5 0 1 0-.7.7l.3.3v.8l5 5 1.5-1.5-5-5zm-6 0A4.5 4.5 0 1 1 14 9.5 4.5 4.5 0 0 1 9.5 14z"/></svg>',
    menu: '<svg viewBox="0 0 24 24"><path d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>',
    more: '<svg viewBox="0 0 24 24"><path d="M12 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm0 6a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm0 6a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/></svg>',
    back: '<svg viewBox="0 0 24 24"><path d="M20 11H7.8l5.6-5.6L12 4l-8 8 8 8 1.4-1.4L7.8 13H20z"/></svg>',
    pad: '<svg viewBox="0 0 24 24"><path d="M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z"/></svg>',
    call: '<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.4 0 .8-.2 1z"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
    mic: '<svg viewBox="0 0 24 24"><path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11z"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z"/></svg>'
  };

  function act(host, svg, fn, colour, label) {
    var d = el('div', '', svg);
    d.title = label || '';
    d.style.cssText = 'padding:0 10px;line-height:0;cursor:pointer';
    d.querySelector('svg').style.cssText = 'width:22px;height:22px;fill:' + (colour || '#5f6368');
    d.onclick = function (e) { e.stopPropagation(); if (window.snd) snd('tick'); fn(); };
    host.appendChild(d);
    return d;
  }

  /* Material app frame: 56px bar, scrolling body, no page chrome behind it. */
  function frame(b, o) {
    o = o || {};
    $('at').style.display = 'none';
    b.innerHTML = '';
    b.style.cssText = 'top:34px;bottom:56px;display:flex;flex-direction:column;overflow:hidden;background:' + (o.bg || '#fff') + ';color:' + (o.fg || '#212121') + ';font-family:Roboto,Arial,sans-serif';
    var bar = el('div');
    bar.style.cssText = 'flex:0 0 auto;height:56px;display:flex;align-items:center;padding:0 4px 0 14px;background:' + (o.bar || '#fff') +
      ';color:' + (o.fg || '#212121') + ';box-shadow:0 2px 4px rgba(0,0,0,.18);position:relative;z-index:2';
    var t = el('div', '', o.title || '');
    t.style.cssText = 'font-size:20px;font-weight:500;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis';
    bar.appendChild(t);
    (o.acts || []).forEach(function (a) { act(bar, a[0], a[1], a[2], a[3]); });
    b.appendChild(bar);
    var body = el('div');
    body.style.cssText = 'flex:1;min-height:0;overflow-y:auto;position:relative;background:' + (o.bg || '#fff');
    b.appendChild(body);
    return { bar: bar, body: body, title: t };
  }

  function fab(b, colour, svg, fn, bottom) {
    var f = el('div', '', svg);
    f.style.cssText = 'position:absolute;right:18px;bottom:' + (bottom || 18) + 'px;width:56px;height:56px;border-radius:28px;background:' + colour +
      ';box-shadow:0 3px 8px rgba(0,0,0,.3);display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:5';
    f.querySelector('svg').style.cssText = 'width:26px;height:26px;fill:#fff';
    f.onclick = function (e) { e.stopPropagation(); if (window.snd) snd('tick'); fn(); };
    b.appendChild(f);
    return f;
  }

  /* Phone and Chrome are the shared builders (shared/material-apps.js) driven with
     Lollipop's own numbers; the wrappers are at the bottom of this file. */

  /* ---------- Translate ---------- */
  function translate(b) {
    var s = frame(b, { title: 'Translate', bar: '#4285f4', fg: '#fff', acts: [[ICO.menu, function () { toast('History, Saved, Offline'); }, '#fff', 'Menu']] });
    var langs = el('div');
    langs.style.cssText = 'display:flex;align-items:center;gap:8px;padding:10px 14px;background:#f5f5f5;border-bottom:1px solid #e0e0e0;font-size:13px;color:#202124';
    langs.innerHTML = '<span style="flex:1">English</span><span style="color:#5f6368">\u21c4</span><span style="flex:1;text-align:right">Bengali</span>';
    s.body.appendChild(langs);
    var inp = el('div', '');
    inp.style.cssText = 'padding:16px 16px 10px;border-bottom:1px solid #e0e0e0;min-height:92px;font-size:17px;color:#9aa0a6;line-height:1.4';
    inp.textContent = 'Type or speak to translate';
    var mike = el('div', '', ICO.mic);
    mike.style.cssText = 'position:absolute;right:18px;top:96px;width:44px;height:44px;border-radius:22px;background:#4285f4;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.25)';
    mike.querySelector('svg').style.cssText = 'width:22px;height:22px;fill:#fff';
    mike.onclick = function () { if (window.snd) snd('tick'); toast('Listening \u2026'); };
    s.body.appendChild(inp);
    s.body.appendChild(mike);
    var out = el('div', '');
    out.style.cssText = 'padding:16px;font-size:17px;color:#202124;line-height:1.45';
    out.innerHTML = '<div style="font-size:13px;color:#5f6368;margin-bottom:8px">Bengali</div>' +
      '<div>অ্যান্ড্রয়েড ৫.০ ললিপপ</div>' +
      '<div style="margin-top:14px;font-size:13px;color:#5f6368">\u09e7\u09e6:\u09e6\u09ee</div>';
    s.body.appendChild(out);
    inp.onclick = function () { if (window.snd) snd('tick'); toast('Type to translate'); };
    back = function () { show('home'); };
  }

  /* ---------- Spotify ---------- */
  function spotify(b) {
    var s = frame(b, { title: 'Your Library', bar: '#121212', fg: '#fff', bg: '#121212',
      acts: [[ICO.search, function () { toast('Search'); }, '#fff', 'Search'], [ICO.more, function () { toast('Settings'); }, '#fff', 'More']] });
    s.body.style.color = '#fff';
    var head = el('div', '', 'Recently played');
    head.style.cssText = 'padding:14px 16px 8px;font-size:13px;letter-spacing:1px;text-transform:uppercase;color:#b3b3b3';
    s.body.appendChild(head);
    [['Discovery', 'Daft Punk \u00b7 2001', '#c62828'], ['Random Access Memories', 'Daft Punk \u00b7 2013', '#37474f'],
     ['Morning Beats', 'Playlist \u00b7 42 songs', '#1db954'], ['Bengali Classics', 'Playlist \u00b7 68 songs', '#8e24aa']].forEach(function (a) {
      var r = el('div');
      r.style.cssText = 'display:flex;align-items:center;gap:14px;padding:10px 16px;cursor:pointer';
      var art = el('div', '');
      art.style.cssText = 'width:52px;height:52px;flex:0 0 52px;background:' + a[2] + ';display:flex;align-items:center;justify-content:center';
      art.innerHTML = '<svg viewBox="0 0 24 24" style="width:22px;height:22px;fill:rgba(255,255,255,.85)"><path d="M8 5v14l11-7z"/></svg>';
      var mid = el('div', '', '<div style="font-size:15px;color:#fff">' + a[0] + '</div><div style="font-size:12px;color:#b3b3b3;margin-top:3px">' + a[1] + '</div>');
      mid.style.flex = '1';
      r.append(art, mid);
      r.onclick = function () { if (window.snd) snd('tick'); toast('Playing ' + a[0]); };
      s.body.appendChild(r);
    });
    fab(b, '#1db954', ICO.play, function () { toast('Playing your library'); });
    back = function () { show('home'); };
  }

  /* ---------- YouTube ---------- */
  function youtube(b) {
    var s = frame(b, { title: 'YouTube', bar: '#c62828', fg: '#fff',
      acts: [[ICO.search, function () { toast('Search videos'); }, '#fff', 'Search'], [ICO.more, function () { toast('Account, Settings'); }, '#fff', 'More']] });
    [['Android 5.0 Lollipop review', 'Museum sample video', '#283593', '12:41'],
     ['Material design in motion', 'Museum sample video', '#00695c', '6:18'],
     ['Nexus 6 unboxing', 'Museum sample video', '#4e342e', '9:02'],
     ['Battery life on Lollipop', 'Museum sample video', '#37474f', '14:55']].forEach(function (v) {
      var r = el('div');
      r.style.cssText = 'cursor:pointer';
      var th = el('div', '');
      th.style.cssText = 'position:relative;height:170px;background:' + v[2] + ';display:flex;align-items:center;justify-content:center';
      th.innerHTML = '<svg viewBox="0 0 24 24" style="width:52px;height:52px;fill:rgba(255,255,255,.85)"><path d="M8 5v14l11-7z"/></svg>';
      var dur = el('div', '', v[3]);
      dur.style.cssText = 'position:absolute;right:10px;bottom:8px;background:rgba(0,0,0,.75);color:#fff;font-size:12px;padding:1px 5px;border-radius:2px';
      th.appendChild(dur);
      var meta = el('div', '', '<div style="font-size:15px;color:#212121;line-height:1.3">' + v[0] + '</div><div style="font-size:12px;color:#80868b;margin-top:4px">' + v[1] + '</div>');
      meta.style.cssText += 'padding:10px 14px 16px';
      r.append(th, meta);
      r.onclick = function () { if (window.snd) snd('tick'); toast('Playing \u201c' + v[0] + '\u201d'); };
      s.body.appendChild(r);
    });
    back = function () { show('home'); };
  }

  /* ---------- Drive ---------- */
  function drive(b) {
    var s = frame(b, { title: 'Drive', acts: [[ICO.search, function () { toast('Search Drive'); }, '#5f6368', 'Search'], [ICO.more, function () { toast('Sort by, Offline'); }, '#5f6368', 'More']] });
    var head = el('div', '', 'My Drive');
    head.style.cssText = 'padding:14px 16px 6px;font-size:13px;letter-spacing:.6px;text-transform:uppercase;color:#5f6368';
    s.body.appendChild(head);
    [['Bike service notes', 'Document \u00b7 edited 2 Dec', '#4285f4', 'doc'],
     ['Museum checklist', 'Spreadsheet \u00b7 edited 28 Nov', '#0f9d58', 'sheet'],
     ['Poster exports', 'Folder \u00b7 14 files', '#f4b400', 'folder'],
     ['Rent receipts', 'PDF \u00b7 4 Dec', '#db4437', 'pdf']].forEach(function (f) {
      var r = el('div');
      r.style.cssText = 'display:flex;align-items:center;gap:14px;padding:12px 16px;border-bottom:1px solid #f0f0f0;cursor:pointer';
      var ic = el('div', '');
      ic.style.cssText = 'width:26px;height:32px;flex:0 0 26px;background:' + f[2] + ';border-radius:2px';
      var mid = el('div', '', '<div style="font-size:15px;color:#202124">' + f[0] + '</div><div style="font-size:12px;color:#80868b;margin-top:3px">' + f[1] + '</div>');
      mid.style.flex = '1';
      r.append(ic, mid);
      r.onclick = function () { if (window.snd) snd('tick'); toast('Opening \u201c' + f[0] + '\u201d'); };
      s.body.appendChild(r);
    });
    fab(b, '#0f9d58', ICO.plus, function () { toast('New file'); });
    back = function () { show('home'); };
  }

  /* ---------- Photos ---------- */
  function photos(b) {
    var s = frame(b, { title: 'Photos', bg: '#fff', acts: [[ICO.search, function () { toast('Search photos'); }, '#5f6368', 'Search'], [ICO.more, function () { toast('Select, Settings'); }, '#5f6368', 'More']] });
    var head = el('div', '', 'On this device');
    head.style.cssText = 'padding:12px 14px 8px;font-size:13px;letter-spacing:.6px;text-transform:uppercase;color:#5f6368';
    s.body.appendChild(head);
    var grid = el('div');
    grid.style.cssText = 'display:grid;grid-template-columns:repeat(4,1fr);gap:2px;padding:0 2px 20px';
    var tiles = [['#455a64', 'Diwali'], ['#6d4c41', 'Bike'], ['#2e7d32', 'Garden'], ['#37474f', 'Rooftop'],
                 ['#5d4037', 'Market'], ['#00796b', 'River'], ['#7b1fa2', 'Evening'], ['#c62828', 'Poster'],
                 ['#283593', 'Screen'], ['#00838f', 'Street'], ['#4e342e', 'Tea'], ['#827717', 'Road'],
                 ['#37474f', 'Office'], ['#455a64', 'Clouds'], ['#1b5e20', 'Park'], ['#ad1457', 'Cousins']];
    tiles.forEach(function (t) {
      var d = el('div', '');
      d.style.cssText = 'aspect-ratio:1;background:' + t[0] + ';cursor:pointer;display:flex;align-items:flex-end;justify-content:flex-start';
      d.onclick = function () { if (window.snd) snd('tick'); toast(t[1]); };
      grid.appendChild(d);
    });
    s.body.appendChild(grid);
    back = function () { show('home'); };
  }

  /* App management: a Lollipop-style screen for the poster tile labeled Apps.
     Its icon is not identified; this is a museum interpretation of the label. */
  function apps(b) {
    var s = frame(b, { title: 'Apps', bar: '#00796b', fg: '#fff' });
    var tabs = el('div');
    tabs.style.cssText = 'display:flex;background:#00796b;color:#fff';
    s.bar.after(tabs);
    var groups = [['Chrome','Drive','Gmail','Spotify','YouTube'], ['Google Play services','Messages','Settings'], ['Calculator','Calendar','Chrome','Drive','Gmail','Hangouts','Messages','Photos','Settings']];
    function list(i) {
      Array.from(tabs.children).forEach(function(t,k){t.style.borderBottomColor = i === k ? '#fff' : 'transparent';});
      s.body.replaceChildren();
      groups[i].forEach(function(name){
        var r = el('button','',name);
        r.style.cssText = 'display:block;width:100%;border:0;border-bottom:1px solid #e0e0e0;background:#fff;color:#212121;text-align:left;padding:17px;font:inherit;cursor:pointer';
        r.onclick = function(){toast(name + ' · Sample app');};
        s.body.appendChild(r);
      });
    }
    ['Downloaded','Running','All'].forEach(function(label,i){
      var t = el('button','',label);
      t.style.cssText = 'flex:1;padding:14px 0;border:0;border-bottom:2px solid transparent;background:none;color:inherit;text-transform:uppercase;cursor:pointer';
      t.onclick = function(){list(i);}; tabs.appendChild(t);
    });
    list(0);
    back = function(){show('home');};
  }

  /* ---------- Phone and Chrome: the shared builders, Lollipop numbers ----------
     One implementation in shared/material-apps.js. Everything that differs in 2014 is
     data here: the white 56px bar with its shadow, the 4px grey address field, the
     green call button, the blue keypad FAB, the uppercase tabs. Reference: GSMArena's
     Nexus 6 review (review-1164p6 and -p9). */
  var LL = {
    theme: {bg:'#fff',fg:'#212121',bar:'#fff',input:'#f1f3f4',dim:'#80868b',acc:'#1a73e8',line:'#f0f0f0',rad:'4px'},
    vars: {'--lfont':'15px Roboto,Arial,sans-serif','--lbarH':'56px','--lbarPad':'0 4px 0 14px','--lbarGap':'0px',
      '--lbarshadow':'0 2px 4px rgba(0,0,0,.18)','--ltitle':'20px','--lrowpad':'12px 16px','--lrowgap':'14px',
      '--lnm':'16px','--lsub':'13px','--ltime':'12px','--ltab':'13px','--ltt':'uppercase','--lls':'.6px',
      '--ltabshadow':'0 1px 2px rgba(0,0,0,.12)','--lkeyh':'58px','--lkeyr':'29px','--lpadw':'280px',
      '--lnum':'24px','--lnumtxt':'30px','--lnumwt':'300','--lkeylet':'9px','--lkeyls':'1.6px',
      '--lcall':'#1e8e3e','--lcallw':'56px','--lcallr':'28px','--lfabc':'#1a73e8','--lfab':'56px',
      '--lfabr':'18px','--lfabb':'18px','--lav':'42px','--lavfont':'17px','--ric':'#5f6368',
      '--lurl':'13px','--lurlh':'34px','--lartpad':'14px 16px 28px','--lh1':'21px','--lh2':'15px','--lp':'13.5px'},
    icons: true, notify: toast, addressEditable: false, progress: true,
    site: 'Android', addressHost: 'android.com', addressPath: '/lollipop', tabsCount: '3',
    headline: 'Android 5.0 Lollipop is here',
    phoneTabs: ['Speed dial', 'Call history'],
    calls: [['Rafi','Mobile','10:04','#1e88e5','inb'],['Mom','Mobile','9:30','#43a047','missed'],
            ['Pizza House','Work','8:08','#e53935','outb'],['Tamim','Mobile','Yesterday','#8e24aa','inb'],
            ['Dee Dee','Home','Yesterday','#ad1457','inb']],
    articleHTML: '<h1>Android 5.0 Lollipop is here</h1><div class="meta">November 3, 2014</div>' +
      '<p>Lollipop introduced Material Design across Android phones and tablets.</p>' +
      '<h2>Material design</h2><p>Flat colour, real depth, and motion that explains where a tap came from. Buttons answer under the finger with a ripple instead of a highlight.</p>' +
      '<h2>Notifications on the lock screen</h2><p>Notifications can appear on the lock screen. The owner controls which notification details are visible.</p>' +
      '<h2>ART</h2><p>Lollipop made ART the default Android runtime.</p>'
  };
  function sharedApp(b, build) {
    $('at').style.display = 'none';
    b.style.cssText = 'top:34px;bottom:56px;overflow:hidden;background:#fff';
    var goBack = build(b, LL);
    back = function () { if (!goBack()) show('home'); };
  }
  B.phone = B.phone2 = function (b) { sharedApp(b, RewindMaterial.phone); };
  B.chrome = B.chrome2 = function (b) { sharedApp(b, RewindMaterial.chrome); };

  /* ---------- wiring ---------- */
  B.translate = translate;
  B.spotify = spotify;
  B.youtube = youtube;
  B.drive = drive;
  B.photos = photos;
  B.appsfolder = apps;
  /* the poster carries two Calculator tiles; the second is the same app */
  B.calculator2 = B.calculator;
})();
