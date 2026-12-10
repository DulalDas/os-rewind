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

  /* ---------- Phone: Material dialer ---------- */
  function phone(b) {
    var s = frame(b, { title: 'Phone', acts: [[ICO.search, function () { toast('Search contacts'); }, '#5f6368', 'Search'], [ICO.more, function () { toast('Call settings'); }, '#5f6368', 'More']] });
    var CALLS = [
      ['Rafi', 'Mobile', '10:04', '#1e88e5', 1],
      ['Mom', 'Mobile', '9:30', '#43a047', 0],
      ['Pizza House', 'Work', '8:08', '#e53935', 2],
      ['Tamim', 'Mobile', 'Yesterday', '#8e24aa', 1],
      ['Dee Dee', 'Home', 'Yesterday', '#ad1457', 1]
    ];
    function history() {
      s.body.innerHTML = '';
      var tabs = el('div');
      tabs.style.cssText = 'display:flex;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.12);position:relative;z-index:2';
      ['Speed dial', 'Call history'].forEach(function (n, i) {
        var t = el('div', '', n);
        t.style.cssText = 'flex:1;text-align:center;padding:14px 0 12px;font-size:13px;font-weight:500;letter-spacing:.6px;text-transform:uppercase;cursor:pointer;border-bottom:2px solid ' +
          (i ? '#1a73e8' : 'transparent') + ';color:' + (i ? '#1a73e8' : '#5f6368');
        t.onclick = function () { if (window.snd) snd('tick'); toast(i ? 'Call history' : 'Speed dial'); };
        tabs.appendChild(t);
      });
      s.body.appendChild(tabs);
      CALLS.forEach(function (c) {
        var r = el('div');
        r.style.cssText = 'display:flex;align-items:center;gap:14px;padding:12px 16px;border-bottom:1px solid #f0f0f0;cursor:pointer';
        var av = el('div', '', c[0][0]);
        av.style.cssText = 'width:42px;height:42px;border-radius:21px;flex:0 0 42px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:17px;background:' + c[3];
        var mid = el('div', '', '<div style="font-size:16px;color:#202124">' + c[0] + '</div><div style="font-size:13px;color:#80868b;margin-top:2px">' + c[1] + '</div>');
        mid.style.flex = '1';
        var when = el('div', '', c[2]);
        when.style.cssText = 'font-size:12px;color:#9aa0a6';
        var g = el('div', '', '<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.4 0 .8-.2 1z"/></svg>');
        g.style.cssText = 'width:22px;height:22px;flex:0 0 22px;opacity:' + (c[4] === 0 ? '.45' : '.6');
        g.querySelector('svg').style.cssText = 'width:20px;height:20px;fill:#5f6368';
        r.append(av, mid, when, g);
        r.onclick = function () { if (window.snd) snd('tick'); toast('Calling ' + c[0] + ' \u2026'); };
        s.body.appendChild(r);
      });
      var old = b.querySelector('.llfab'); if (old) old.remove();
      var f = fab(b, '#1a73e8', ICO.pad, keypad);
      f.className = 'llfab';
    }
    function keypad() {
      s.body.innerHTML = '';
      var wrap = el('div');
      wrap.style.cssText = 'display:flex;flex-direction:column;align-items:center;padding:8px 0 0';
      var num = el('div', '');
      num.style.cssText = 'font-size:30px;font-weight:300;height:42px;letter-spacing:1px;color:#202124';
      var sub = el('div', 'Enter a number');
      sub.style.cssText = 'font-size:12px;color:#5f6368;margin-bottom:10px;height:14px';
      wrap.append(num, sub);
      var pad = el('div');
      pad.style.cssText = 'display:grid;grid-template-columns:repeat(3,1fr);gap:2px;width:280px';
      [['1', ''], ['2', 'ABC'], ['3', 'DEF'], ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'],
       ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ'], ['*', ''], ['0', '+'], ['#', '']].forEach(function (k) {
        var d = el('div', 'llkey', k[0] + (k[1] ? '<small>' + k[1] + '</small>' : ''));
        d.style.cssText = 'height:58px;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:29px;cursor:pointer;font-size:24px;color:#202124;line-height:1';
        d.querySelector('small') && (d.querySelector('small').style.cssText = 'font-size:9px;letter-spacing:1.6px;color:#5f6368;margin-top:3px');
        d.onclick = function () {
          if (window.snd) snd('tick');
          if (num.textContent.length < 14) num.textContent += k[0];
          sub.textContent = num.textContent ? 'Add to contact' : 'Enter a number';
        };
        pad.appendChild(d);
      });
      wrap.appendChild(pad);
      var call = el('div', '', ICO.call);
      call.style.cssText = 'width:56px;height:56px;border-radius:28px;background:#1e8e3e;display:flex;align-items:center;justify-content:center;margin:12px auto 0;cursor:pointer';
      call.querySelector('svg').style.cssText = 'width:26px;height:26px;fill:#fff';
      call.onclick = function () {
        if (!num.textContent) { toast('Enter a number first'); return; }
        if (window.snd) snd('tick');
        toast('Calling ' + num.textContent + ' \u2026');
      };
      wrap.appendChild(call);
      s.body.appendChild(wrap);
      var old = b.querySelector('.llfab'); if (old) old.remove();
    }
    history();
    back = function () { if (s.body.querySelector('.llkey')) { history(); return; } show('home'); };
  }

  /* ---------- Chrome 39: the Material toolbar ---------- */
  function chrome(b) {
    var s = frame(b, { title: 'Chrome', bg: '#fff' });
    s.bar.innerHTML = '';
    s.bar.style.padding = '0 8px';
    var url = el('div', '', '<span style="color:#202124">android.com</span>/lollipop');
    url.style.cssText = 'flex:1;height:34px;border-radius:4px;background:#f1f3f4;display:flex;align-items:center;padding:0 12px;font-size:13px;color:#5f6368;white-space:nowrap;overflow:hidden';
    url.onclick = function () { if (window.snd) snd('tick'); toast('Search or type URL'); };
    var tabs = el('div', '', '3');
    tabs.style.cssText = 'width:24px;height:24px;border:2px solid #5f6368;border-radius:3px;display:flex;align-items:center;justify-content:center;font-size:12px;color:#5f6368;margin:0 10px';
    tabs.onclick = function () { if (window.snd) snd('tick'); toast('3 tabs'); };
    s.bar.append(url, tabs);
    act(s.bar, ICO.more, function () { toast('New tab, Bookmarks, History'); }, '#5f6368', 'More');
    var prog = el('div');
    prog.style.cssText = 'flex:0 0 auto;height:2px;background:#1a73e8;width:42%';
    b.insertBefore(prog, s.body);
    var site = el('div', 'Android', '');
    site.textContent = 'Android';
    site.style.cssText = 'background:#3f51b5;color:#fff;font-size:13px;padding:9px 16px';
    s.body.appendChild(site);
    var art = el('div');
    art.style.cssText = 'padding:14px 16px 28px';
    art.innerHTML =
      '<div style="font-size:21px;color:#202124;line-height:1.25;margin-bottom:6px">Android 5.0 Lollipop is here</div>' +
      '<div style="font-size:12px;color:#5f6368;margin-bottom:14px">November 3, 2014</div>' +
      '<p style="font-size:13.5px;color:#3c4043;line-height:1.55;margin:0">Lollipop introduced Material Design across Android phones and tablets.</p>' +
      '<div style="font-size:15px;color:#202124;margin:18px 0 6px">Material design</div>' +
      '<p style="font-size:13.5px;color:#3c4043;line-height:1.55;margin:0">Flat colour, real depth, and motion that explains where a tap came from. Buttons answer under the finger with a ripple instead of a highlight.</p>' +
      '<div style="font-size:15px;color:#202124;margin:18px 0 6px">Notifications on the lock screen</div>' +
      '<p style="font-size:13.5px;color:#3c4043;line-height:1.55;margin:0">Notifications can appear on the lock screen. The owner controls which notification details are visible.</p>' +
      '<div style="font-size:15px;color:#202124;margin:18px 0 6px">ART</div>' +
      '<p style="font-size:13.5px;color:#3c4043;line-height:1.55;margin:0">Lollipop made ART the default Android runtime.</p>';
    s.body.appendChild(art);
    back = function () { show('home'); };
  }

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

  /* ---------- wiring ---------- */
  B.phone = phone;
  B.phone2 = phone;
  B.chrome = chrome;
  B.chrome2 = chrome;
  B.translate = translate;
  B.spotify = spotify;
  B.youtube = youtube;
  B.drive = drive;
  B.photos = photos;
  B.appsfolder = apps;
  /* the poster carries two Calculator tiles; the second is the same app */
  B.calculator2 = B.calculator;
})();
