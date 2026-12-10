/* OS Rewind - shared app screens, one layer for every era.
   Each page wires its drawer icons into OSApps.open(); the era supplies its own palette.
   Screens are real UI, not pictures: rows toggle, lists scroll, sub-screens navigate, the map pans. */
(function () {
  'use strict';
  var CSS = ''
    + '.osa{position:absolute;inset:0;display:flex;flex-direction:column;background:var(--bg,#101010);color:var(--fg,#eee);font-size:var(--fs,15px);overflow:hidden;text-align:left}'
    + '.osa .hdr{flex:0 0 auto;padding:9px 14px;font-size:var(--hfs,17px);font-weight:700;background:var(--hdrbg,rgba(255,255,255,.08));border-bottom:1px solid var(--line,#2a2a2a);display:flex;align-items:center;gap:10px}'
    + '.osa .hdr .bk{cursor:pointer;font-weight:700;padding:2px 8px 2px 0}'
    + '.osa .lst{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch}'
    + '.osa .row{display:flex;align-items:center;gap:12px;padding:13px 14px;border-bottom:1px solid var(--line,#232323);cursor:pointer;line-height:1.25}'
    + '.osa .row:active{background:var(--press,rgba(255,255,255,.08))}'
    + '.osa .row .sub{display:block;font-size:.78em;color:var(--dim,#9aa0a6);margin-top:3px}'
    + '.osa .row .gr{margin-left:auto;color:var(--dim,#9aa0a6);font-size:.85em}'
    + '.osa .row .gr.on{color:var(--acc,#8cc63f);font-weight:700}'
    + '.osa .row .ic{width:26px;height:26px;flex:0 0 26px;border-radius:var(--rad,4px);background:var(--icbg,rgba(255,255,255,.12));display:flex;align-items:center;justify-content:center;font-size:14px}'
    + '.osa .sw{margin-left:auto;width:44px;height:24px;border-radius:12px;background:#3a3a3a;position:relative;flex:0 0 44px;transition:background .15s}'
    + '.osa .sw i{position:absolute;top:2px;left:2px;width:20px;height:20px;border-radius:50%;background:#bbb;transition:left .15s}'
    + '.osa .sw.on{background:var(--acc,#8cc63f)}'
    + '.osa .sw.on i{left:22px;background:#fff}'
    + '.osa .note{padding:12px 14px;font-size:.8em;color:var(--dim,#8b9096);line-height:1.45;border-top:1px solid var(--line,#232323)}'
    + '.osa .av{width:42px;height:42px;flex:0 0 42px;border-radius:50%;background:var(--acc,#5b8def);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:17px}'
    + '.osa .big{padding:22px 16px;display:flex;flex-direction:column;align-items:center;gap:8px}'
    + '.osa .big .av{width:88px;height:88px;flex:0 0 88px;font-size:34px}'
    + '.osa .big .nm{font-size:1.35em;font-weight:700}'
    + '.osa .big .no{color:var(--dim,#9aa0a6)}'
    + '.osa .btns{display:flex;gap:10px;padding:6px 16px 18px;justify-content:center;flex-wrap:wrap}'
    + '.osa .b{padding:10px 18px;border-radius:var(--rad,4px);background:var(--acc,#3f7ad6);color:#fff;border:none;font:inherit;font-weight:600;cursor:pointer}'
    + '.osa .b.gh{background:transparent;border:1px solid var(--line,#3a3a3a);color:var(--fg,#eee)}'
    + '.osa .mapwrap{flex:1;position:relative;overflow:hidden;background:#e8e3d4;touch-action:none}'
    + '.osa .mapwrap svg{position:absolute;left:0;top:0;will-change:transform}'
    + '.osa .pin{position:absolute;left:50%;top:50%;transform:translate(-50%,-100%);font-size:30px;line-height:1;pointer-events:none;filter:drop-shadow(0 2px 3px rgba(0,0,0,.4))}'
    + '.osa .zoomer{position:absolute;right:10px;bottom:14px;display:flex;flex-direction:column;gap:6px}'
    + '.osa .zoomer button{width:38px;height:38px;border-radius:6px;border:1px solid #b9b2a0;background:#fff;color:#222;font-size:20px;font-weight:700;cursor:pointer}'
    + '.osa .sbar{position:absolute;left:10px;bottom:16px;background:rgba(255,255,255,.9);color:#333;font-size:11px;padding:3px 8px;border-radius:4px}'
    + '.osa .search{flex:0 0 auto;display:flex;gap:8px;padding:8px 10px;background:var(--hdrbg,rgba(255,255,255,.08));border-bottom:1px solid var(--line,#2a2a2a)}'
    + '.osa .search input{flex:1;min-width:0;padding:8px 10px;border-radius:4px;border:1px solid #8b8b8b;background:#fff;color:#111;font:inherit;font-size:.9em}'
    + '.osa .mi{display:flex;align-items:center;gap:12px;padding:12px 14px;border-bottom:1px solid var(--line,#232323)}'
    + '.osa .mi .nm{font-weight:600}'
    + '.osa .mi .meta{font-size:.78em;color:var(--dim,#9aa0a6);margin-top:2px}'
    + '.osa .mi .b{margin-left:auto;padding:7px 14px;font-size:.85em}'
    + '.osa .empty{padding:28px 16px;color:var(--dim,#9aa0a6);text-align:center;line-height:1.5}';
  function inject() {
    if (document.getElementById('osa-css')) return;
    var s = document.createElement('style'); s.id = 'osa-css'; s.textContent = CSS;
    document.head.appendChild(s);
  }
  function el(tag, cls, html) { var d = document.createElement(tag); if (cls) d.className = cls; if (html != null) d.innerHTML = html; return d; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function initials(n) { return String(n).split(/\s+/).map(function (w) { return w[0] || ''; }).join('').slice(0, 2).toUpperCase(); }
  function hash(n) { var h = 0; for (var i = 0; i < n.length; i++) h = (h * 31 + n.charCodeAt(i)) | 0; return Math.abs(h); }
  var PALETTE = ['#4a90d9', '#7cb342', '#e0803a', '#9c6bd0', '#3fa89b', '#c2544a'];

  var api = { stack: [], root: null, opts: null, back: null };

  function rootEl(host, o) {
    inject();
    api.opts = o || {};
    host.innerHTML = '';
    var r = el('div', 'osa');
    var t = api.opts.theme || {};
    ['bg', 'fg', 'line', 'acc', 'dim', 'hdrbg', 'press', 'rad', 'fs', 'hfs', 'icbg'].forEach(function (k) {
      if (t[k]) r.style.setProperty('--' + k, t[k]);
    });
    host.appendChild(r);
    api.root = r; api.stack = [];
    return r;
  }

  function frame(root, title, body, backFn) {
    root.innerHTML = '';
    var isRoot = api.stack.length <= 1;
    if (isRoot && api.opts.setTitle && title) api.opts.setTitle(title);
    if (title && !isRoot) {
      var h = el('div', 'hdr');
      if (backFn) { var b = el('span', 'bk', '&#8249;'); b.onclick = function () { backFn(); }; h.appendChild(b); }
      h.appendChild(el('span', '', esc(title)));
      root.appendChild(h);
    }
    root.appendChild(body);
  }

  function push(screen) { api.stack.push(screen); screen.render(); }
  function pop() {
    if (api.stack.length > 1) { api.stack.pop(); api.stack[api.stack.length - 1].render(); return true; }
    return false;
  }
  api.back = function () { return pop(); };

  function row(icon, label, sub, right, onclick) {
    var r = el('div', 'row');
    if (icon) r.appendChild(el('div', 'ic', icon));
    var box = el('div', '', '<span>' + esc(label) + '</span>' + (sub ? '<span class="sub">' + esc(sub) + '</span>' : ''));
    box.style.flex = '1';
    r.appendChild(box);
    if (right) { var g = el('div', 'gr' + (right === 'on' ? ' on' : ''), right === 'on' ? '&#10003;' : right); r.appendChild(g); }
    if (onclick) r.onclick = onclick;
    return r;
  }
  function toggle(label, sub, get, set) {
    var r = el('div', 'row');
    var box = el('div', '', '<span>' + esc(label) + '</span>' + (sub ? '<span class="sub">' + esc(sub) + '</span>' : ''));
    box.style.flex = '1'; r.appendChild(box);
    var sw = el('div', 'sw' + (get() ? ' on' : ''), '<i></i>');
    r.appendChild(sw);
    r.onclick = function () { set(!get()); sw.classList.toggle('on', !!get()); if (api.opts.tick) api.opts.tick(); };
    return r;
  }

  /* ---------------- settings ---------------- */
  api.eraIcons = function (base) {
    var m = {};
    [['wireless', 'wireless'], ['call', 'call'], ['sound', 'sound_display'], ['security', 'security'],
     ['apps', 'applications'], ['sync', 'sync'], ['privacy', 'privacy'], ['storage', 'storage'],
     ['datetime', 'date_time'], ['language', 'language'], ['about', 'about']].forEach(function (p) {
      m[p[0]] = base + '/' + p[1] + '.png';
    });
    return m;
  };

  api.settings = function (host, o) {
    var root = rootEl(host, o);
    var S = o.state || {};
    if (!S.set) S.set = {};
    var st = S.set;
    var L = o.lang === 'bn';
    function T(en, bn) { return L ? bn : en; }
    function screen(title, build) {
      return {
        render: function () {
          var lst = el('div', 'lst'); build(lst);
          frame(root, title, lst, function () { if (!pop()) { if (o.onExit) o.onExit(); } });
        }
      };
    }
    function leaf(title, rows) { return screen(title, function (lst) { rows(lst); }); }

    var list = screen(T('Settings', 'সেটিংস'), function (lst) {
      var items = [
        ['&#9737;', T('Wireless & networks', 'ওয়্যারলেস ও নেটওয়ার্ক'), function () { push(wireless); }, 'wireless'],
        ['&#9742;', T('Call settings', 'কল সেটিংস'), function () { push(calls); }, 'call'],
        ['&#9835;', T('Sound & display', 'সাউন্ড ও ডিসপ্লে'), function () { push(sound); }, 'sound'],
        ['&#9906;', T('Location & security', 'লোকেশন ও সিকিউরিটি'), function () { push(security); }, 'security'],
        ['&#9638;', T('Applications', 'অ্যাপ্লিকেশন'), function () { push(apps); }, 'apps'],
        ['&#8635;', T('Accounts & sync', 'অ্যাকাউন্ট ও সিঙ্ক'), function () { push(sync); }, 'sync'],
        ['&#9673;', T('Privacy', 'প্রাইভেসি'), function () { push(privacy); }, 'privacy'],
        ['&#9783;', T('SD card & phone storage', 'SD কার্ড ও ফোন স্টোরেজ'), function () { push(storage); }, 'storage'],
        ['&#9200;', T('Date & time', 'তারিখ ও সময়'), function () { push(datetime); }, 'datetime'],
        ['&#127760;', T('Select language', 'ভাষা বাছাই'), function () { push(language); }, 'language'],
        ['&#8505;', T('About phone', 'ফোন সম্পর্কে'), function () { push(about); }, 'about']
      ];
      items.forEach(function (it) {
        var ic = (it[3] && o.icons && o.icons[it[3]]) ? '<img src="' + o.icons[it[3]] + '" style="width:26px;height:26px" alt="">' : it[0];
        lst.appendChild(row(ic, it[1], null, null, it[2]));
      });
    });

    var wireless = leaf(T('Wireless & networks', 'ওয়্যারলেস ও নেটওয়ার্ক'), function (lst) {
      lst.appendChild(toggle(T('Wi-Fi', 'ওয়াই-ফাই'), st.wifi ? T('Connected to OS Rewind', 'কানেক্টেড') : T('Turn on Wi-Fi', 'চালু করো'), function () { return !!st.wifi; }, function (v) { st.wifi = v; }));
      lst.appendChild(toggle(T('Bluetooth', 'ব্লুটুথ'), st.bt ? T('Discoverable', 'দেখা যাচ্ছে') : T('Not visible', 'দেখা যাচ্ছে না'), function () { return !!st.bt; }, function (v) { st.bt = v; }));
      lst.appendChild(toggle(T('Mobile network', 'মোবাইল নেটওয়ার্ক'), T('3G · 236 kbps', '৩জি · ২৩৬ kbps'), function () { return st.mobile !== false; }, function (v) { st.mobile = v; }));
      lst.appendChild(toggle(T('Airplane mode', 'ফ্লাইট মোড'), null, function () { return !!st.air; }, function (v) { st.air = v; }));
    });
    var calls = leaf(T('Call settings', 'কল সেটিংস'), function (lst) {
      lst.appendChild(row('&#9742;', T('Voicemail service', 'ভয়েসমেইল সার্ভিস'), T('Carrier', 'ক্যারিয়ার'), null, function () { if (o.toast) o.toast(T('Provided by the carrier', 'ক্যারিয়ার প্রদত্ত')); }));
      lst.appendChild(row('&#9993;', T('Voicemail settings', 'ভয়েসমেইল সেটিংস'), '555-0100'));
      lst.appendChild(toggle(T('Fixed Dialing Numbers', 'ফিক্সড ডায়ালিং'), null, function () { return !!st.fdn; }, function (v) { st.fdn = v; }));
    });
    var sound = leaf(T('Sound & display', 'সাউন্ড ও ডিসপ্লে'), function (lst) {
      lst.appendChild(row('&#9835;', T('Ringer volume', 'রিংগার ভলিউম'), T('About three quarters', 'প্রায় তিন-চতুর্থাংশ'), null, function () {
        var v = (st.vol == null ? 3 : st.vol) % 5; st.vol = v;
        if (o.toast) o.toast(T('Ringer volume', 'রিংগার ভলিউম') + ': ' + (v + 1) + '/5');
        push(sound);
      }));
      lst.appendChild(toggle(T('Phone vibrate', 'ফোন ভাইব্রেট'), null, function () { return !!st.vib; }, function (v) { st.vib = v; }));
      lst.appendChild(toggle(T('Silent mode', 'সাইলেন্ট মোড'), null, function () { return !!st.silent; }, function (v) { st.silent = v; }));
      lst.appendChild(row('&#9834;', T('Ringtone', 'রিংটোন'), st.ring || 'Ring_Classic', null, function () {
        st.ring = (st.ring === 'Ring_Classic' ? 'Ring_Digital' : 'Ring_Classic');
        if (o.toast) o.toast(st.ring); push(sound);
      }));
      lst.appendChild(row('&#128444;', T('Wallpaper', 'ওয়ালপেপার'), null, null, function () { push(wallpaper); }));
    });
    var wallpaper = screen(T('Wallpaper', 'ওয়ালপেপার'), function (lst) {
      var grid = el('div'); grid.style.cssText = 'display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:12px';
      (o.wallpapers || []).forEach(function (u, i) {
        var d = el('div');
        d.style.cssText = 'padding-top:66%;border-radius:4px;background:url("' + u + '") center/cover;cursor:pointer;outline:' + (o.wallIndex === i ? '3px solid var(--acc,#8cc63f)' : '1px solid rgba(0,0,0,.35)');
        d.onclick = function () { if (o.onWall) o.onWall(i); push(wallpaper); };
        grid.appendChild(d);
      });
      lst.appendChild(grid);
      lst.appendChild(el('div', 'note', T('Tap a picture to set it as the wallpaper.', 'ছবিতে চাপ দিলে ওয়ালপেপার সেট হবে।')));
    });
    var security = leaf(T('Location & security', 'লোকেশন ও সিকিউরিটি'), function (lst) {
      lst.appendChild(toggle(T('Use GPS satellites', 'জিপিএস স্যাটেলাইট'), T('Locate to street level', 'রাস্তা পর্যন্ত লোকেশন'), function () { return st.gps !== false; }, function (v) { st.gps = v; }));
      lst.appendChild(toggle(T('Use wireless networks', 'ওয়্যারলেস নেটওয়ার্ক'), null, function () { return st.netloc !== false; }, function (v) { st.netloc = v; }));
      lst.appendChild(row('&#128274;', T('Set unlock pattern', 'আনলক প্যাটার্ন সেট করো'), T('Required to unlock the phone', 'ফোন খুলতে লাগবে'), null, function () { if (o.onLockPattern) o.onLockPattern(); }));
      lst.appendChild(toggle(T('Visible passwords', 'পাসওয়ার্ড দৃশ্যমান'), null, function () { return !!st.vispw; }, function (v) { st.vispw = v; }));
    });
    var apps = screen(T('Applications', 'অ্যাপ্লিকেশন'), function (lst) {
      lst.appendChild(row('&#9878;', T('Manage applications', 'অ্যাপ ম্যানেজ করো'), null, null, function () { push(manage); }));
      lst.appendChild(toggle(T('Unknown sources', 'অজানা সোর্স'), T('Allow install of non-Market apps', 'মার্কেটের বাইরের অ্যাপ'), function () { return !!st.unknown; }, function (v) { st.unknown = v; }));
      lst.appendChild(row('&#9881;', T('Development', 'ডেভেলপমেন্ট'), null, null, function () { if (o.toast) o.toast(T('USB debugging off', 'ইউএসবি ডিবাগিং বন্ধ')); }));
    });
    var manage = screen(T('Manage applications', 'অ্যাপ ম্যানেজ করো'), function (lst) {
      (o.apps || []).forEach(function (a) {
        lst.appendChild(row('&#9632;', a[1] || a[0], a[0], null, function () { push(appInfo(a)); }));
      });
    });
    function appInfo(a) {
      return screen(a[1] || a[0], function (lst) {
        lst.appendChild(row('&#9632;', T('Version', 'ভার্সন'), o.era ? 'OS Rewind ' + o.era : '1.0'));
        lst.appendChild(row('&#9632;', T('Total size', 'মোট সাইজ'), (1 + (hash(a[0]) % 40) / 10).toFixed(1) + ' MB'));
        lst.appendChild(row('&#9632;', T('Clear data', 'ডেটা মুছো'), null, null, function () { if (o.toast) o.toast(T('Data cleared', 'ডেটা মুছে গেছে')); }));
        lst.appendChild(row('&#9632;', T('Force stop', 'জোর করে বন্ধ'), null, null, function () { if (o.toast) o.toast(T('Stopped', 'বন্ধ হয়েছে')); }));
      });
    }
    var sync = leaf(T('Accounts & sync', 'অ্যাকাউন্ট ও সিঙ্ক'), function (lst) {
      lst.appendChild(toggle(T('Background data', 'ব্যাকগ্রাউন্ড ডেটা'), null, function () { return st.bgdata !== false; }, function (v) { st.bgdata = v; }));
      lst.appendChild(toggle(T('Auto-sync', 'অটো-সিঙ্ক'), null, function () { return st.autosync !== false; }, function (v) { st.autosync = v; }));
      lst.appendChild(row('&#64;', 'rafi.ahmed@gmail.com', T('Contacts, Calendar', 'কন্টাক্ট, ক্যালেন্ডার'), null, function () { if (o.toast) o.toast(T('Synced just now', 'এখনই সিঙ্ক হয়েছে')); }));
    });
    var privacy = leaf(T('Privacy', 'প্রাইভেসি'), function (lst) {
      lst.appendChild(toggle(T('Back up my data', 'ডেটা ব্যাকআপ'), null, function () { return st.backup !== false; }, function (v) { st.backup = v; }));
      lst.appendChild(row('&#9888;', T('Factory data reset', 'ফ্যাক্টরি ডেটা রিসেট'), T('Erase all data on the phone', 'ফোনের সব ডেটা মুছবে'), null, function () {
        if (o.onReset) o.onReset(); else if (o.toast) o.toast(T('Reset cancelled', 'রিসেট বাতিল'));
      }));
    });
    var storage = leaf(T('SD card & phone storage', 'SD কার্ড ও ফোন স্টোরেজ'), function (lst) {
      lst.appendChild(row('&#128190;', T('SD card', 'এসডি কার্ড'), T('Total 1.90 GB · Available 1.24 GB', 'মোট ১.৯০ জিবি · খালি ১.২৪ জিবি')));
      lst.appendChild(row('&#128190;', T('Internal phone storage', 'ফোনের স্টোরেজ'), T('Available 62 MB', 'খালি ৬২ এমবি')));
      lst.appendChild(row('&#9888;', T('Format SD card', 'এসডি কার্ড ফরম্যাট'), null, null, function () { if (o.toast) o.toast(T('Formatting needs a real card', 'ফরম্যাটের জন্য আসল কার্ড লাগবে')); }));
    });
    var datetime = leaf(T('Date & time', 'তারিখ ও সময়'), function (lst) {
      lst.appendChild(toggle(T('24-hour format', '২৪ ঘণ্টা ফরম্যাট'), null, function () { return !!st.h24; }, function (v) { st.h24 = v; if (o.onTimeFormat) o.onTimeFormat(v); }));
      lst.appendChild(toggle(T('Automatic', 'স্বয়ংক্রিয়'), T('Use network time', 'নেটওয়ার্কের সময়'), function () { return st.auto !== false; }, function (v) { st.auto = v; }));
      lst.appendChild(row('&#128197;', T('Select time zone', 'টাইম জোন'), o.tz || 'Asia/Calcutta'));
      lst.appendChild(row('&#9200;', T('Set time', 'সময় সেট করো'), o.nowText || ''));
    });
    var language = leaf(T('Select language', 'ভাষা বাছাই'), function (lst) {
      [['en', 'English'], ['bn', 'বাংলা']].forEach(function (p) {
        lst.appendChild(row(null, p[1], null, o.lang === p[0] ? 'on' : null, function () {
          if (o.onLang && o.lang !== p[0]) { o.onLang(p[0]); return; }
          pop();
        }));
      });
    });
    var about = leaf(T('About phone', 'ফোন সম্পর্কে'), function (lst) {
      var A = o.about || {};
      [['Model', A.model || 'OS Rewind One'], ['Android version', A.version || o.era || '1.0'],
      ['Build number', A.build || 'museum'], ['Kernel version', A.kernel || '2.6.25'], ['Baseband version', A.baseband || 'n/a']]
        .forEach(function (p) {
          var rr = row(null, T(p[0], p[0]), p[1]);
          if (p[0] === 'Android version' && o.onEgg) {
            var taps = 0;
            rr.onclick = function () {
              taps++;
              if (taps >= 5) { taps = 0; o.onEgg(); }
              else if (taps >= 2 && o.toast) o.toast(T('Tap again', 'আরও চাপ দাও') + ' ' + (5 - taps));
            };
          }
          lst.appendChild(rr);
        });
      lst.appendChild(row('&#128267;', T('Battery use', 'ব্যাটারি ব্যবহার'), null, null, function () {
        push(screen(T('Battery use', 'ব্যাটারি ব্যবহার'), function (l2) {
          [['Screen', 64], ['Cell standby', 18], ['Phone idle', 10], ['Android System', 8]].forEach(function (b) {
            l2.appendChild(row(null, b[0], b[1] + '%'));
          });
        }));
      }));
    });

    list.render();
    api.stack = [list];
    if (o.start === 'wallpaper') push(wallpaper);
    if (o.onBack) o.onBack(function () { return pop(); });
    return { back: function () { return pop(); } };
  };

  /* ---------------- contacts ---------------- */
  api.contacts = function (host, o) {
    var root = rootEl(host, o);
    var L = o.lang === 'bn';
    var list = o.contacts || [];
    function screen(title, build) {
      return { render: function () { var lst = el('div', 'lst'); build(lst); frame(root, title, lst, function () { if (!pop() && o.onExit) o.onExit(); }); } };
    }
    function detail(c) {
      return screen(c.name, function (lst) {
        var big = el('div', 'big', '<div class="av" style="background:' + c.color + '">' + esc(initials(c.name)) + '</div><div class="nm">' + esc(c.name) + '</div><div class="no">' + esc(c.number) + '</div>');
        lst.appendChild(big);
        var btns = el('div', 'btns');
        var call = el('button', 'b', L ? 'কল' : 'Call');
        call.onclick = function () { if (o.onCall) o.onCall(c.number, c.name); };
        var msg = el('button', 'b gh', L ? 'মেসেজ' : 'Message');
        msg.onclick = function () { if (o.onMessage) o.onMessage(c); };
        btns.append(call, msg);
        lst.appendChild(btns);
        lst.appendChild(row('&#9993;', L ? 'ইমেইল' : 'Email', c.email || (c.name.split(' ')[0].toLowerCase() + '@gmail.com')));
        lst.appendChild(row('&#127968;', L ? 'ঠিকানা' : 'Address', L ? 'সেভ করা নেই' : 'Not saved'));
        lst.appendChild(row('&#9834;', L ? 'রিংটোন' : 'Ringtone', L ? 'ডিফল্ট' : 'Default'));
      });
    }
    var main = screen(L ? 'কন্টাক্ট' : 'Contacts', function (lst) {
      if (!list.length) { lst.appendChild(el('div', 'empty', L ? 'কোনো কন্টাক্ট নেই' : 'No contacts')); return; }
      list.forEach(function (c) {
        var r = el('div', 'row');
        r.appendChild(el('div', 'av', esc(initials(c.name)))).style.background = c.color;
        var box = el('div', '', '<span>' + esc(c.name) + '</span><span class="sub">' + esc(c.number) + '</span>');
        box.style.flex = '1'; r.appendChild(box);
        r.onclick = function () { if (o.tick) o.tick(); push(detail(c)); };
        lst.appendChild(r);
      });
    });
    main.render(); api.stack = [main];
    return { back: function () { return pop(); } };
  };

  /* ---------------- maps ---------------- */
  api.maps = function (host, o) {
    var root = rootEl(host, o);
    var L = o.lang === 'bn';
    var x = -40, y = -40, z = 1;
    var wrap = el('div', 'mapwrap');
    var svgNS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', '900'); svg.setAttribute('height', '900'); svg.setAttribute('viewBox', '0 0 900 900');
    function add(tag, attrs) { var e = document.createElementNS(svgNS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); svg.appendChild(e); return e; }
    add('rect', { x: 0, y: 0, width: 900, height: 900, fill: '#e9e4d6' });
    for (var i = 0; i < 9; i++) {
      add('rect', { x: i * 100 + 18, y: 0, width: 64, height: 900, fill: '#f6f3ea' });
      add('rect', { x: 0, y: i * 100 + 18, width: 900, height: 64, fill: '#f6f3ea' });
    }
    add('path', { d: 'M0 330 Q260 300 460 360 T900 340', stroke: '#9fc7e8', 'stroke-width': 46, fill: 'none' });
    add('path', { d: 'M0 330 Q260 300 460 360 T900 340', stroke: '#c9e2f4', 'stroke-width': 30, fill: 'none' });
    add('rect', { x: 60, y: 560, width: 250, height: 190, fill: '#cfe3bd' });
    add('rect', { x: 560, y: 90, width: 240, height: 150, fill: '#cfe3bd' });
    add('path', { d: 'M0 700 L900 640', stroke: '#f0d79a', 'stroke-width': 26, fill: 'none' });
    add('path', { d: 'M420 0 L470 900', stroke: '#f0d79a', 'stroke-width': 22, fill: 'none' });
    ['MG Road', 'Park Street', 'Lake View', 'Station Rd', 'Market Sq'].forEach(function (nm, k) {
      var t = add('text', { x: 120 + (k % 3) * 260, y: 150 + k * 130, fill: '#8a8375', 'font-size': 15, 'font-family': 'sans-serif' });
      t.textContent = nm;
    });
    wrap.appendChild(svg);
    var pin = el('div', 'pin');
    pin.style.cssText = 'position:absolute;left:50%;top:50%;width:22px;height:22px;margin:-24px 0 0 -11px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:#d8352a;box-shadow:0 2px 5px rgba(0,0,0,.45);pointer-events:none';
    var pinDot = el('div'); pinDot.style.cssText = 'position:absolute;left:7px;top:7px;width:8px;height:8px;border-radius:50%;background:#fff';
    pin.appendChild(pinDot); wrap.appendChild(pin);
    var zoom = el('div', 'zoomer');
    var zi = el('button', '', '+'), zo = el('button', '', '&#8722;');
    zoom.append(zi, zo); wrap.appendChild(zoom);
    wrap.appendChild(el('div', 'sbar', L ? '৫০০ মি' : '500 m'));
    function apply() { svg.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + z + ')'; svg.style.transformOrigin = '0 0'; }
    zi.onclick = function () { z = Math.min(3, z + .35); apply(); };
    zo.onclick = function () { z = Math.max(.55, z - .35); apply(); };
    var drag = null;
    wrap.addEventListener('pointerdown', function (e) { if (e.target.closest('.zoomer')) return; drag = { x: e.clientX - x, y: e.clientY - y }; wrap.setPointerCapture(e.pointerId); });
    wrap.addEventListener('pointermove', function (e) { if (!drag) return; x = e.clientX - drag.x; y = e.clientY - drag.y; apply(); });
    wrap.addEventListener('pointerup', function () { drag = null; });
    var bar = el('div', 'search');
    var inp = el('input'); inp.placeholder = L ? 'জায়গা খোঁজো' : 'Search Maps';
    var go = el('button', 'b', L ? 'খোঁজো' : 'Search');
    go.onclick = function () {
      var q = inp.value.trim(); if (!q) return;
      var k = hash(q.toLowerCase());
      x = -80 - (k % 220); y = -60 - (k % 180); z = 1.5; apply();
      pin.title = q;
      if (o.toast) o.toast(q);
    };
    bar.append(inp, go);
    var note = el('div', 'note', L ? 'অফলাইন পুনর্নির্মাণ: এই জাদুঘরে আসল ম্যাপ ডেটা নেই, তাই রাস্তাগুলো আঁকা। টেনে সরানো যায়, জুম করা যায়।'
      : 'Offline reconstruction: the museum holds no real map data, so the streets are drawn. Drag to pan, use + and - to zoom.');
    var body = el('div'); body.style.cssText = 'flex:1;display:flex;flex-direction:column;min-height:0';
    body.append(bar, wrap, note);
    root.innerHTML = ''; root.appendChild(body);
    apply();
    return { back: function () { return false; } };
  };

  /* ---------------- market / play ---------------- */
  api.market = function (host, o) {
    var root = rootEl(host, o);
    var L = o.lang === 'bn';
    var items = o.items || [];
    var installed = o.installed || {};
    var bar = el('div', 'search');
    var inp = el('input'); inp.placeholder = L ? 'অ্যাপ খোঁজো' : 'Search Market';
    bar.appendChild(inp);
    var lst = el('div', 'lst');
    function render() {
      var q = inp.value.trim().toLowerCase();
      lst.innerHTML = '';
      items.filter(function (a) { return !q || a.name.toLowerCase().indexOf(q) >= 0; }).forEach(function (a) {
        var r = el('div', 'mi');
        r.appendChild(el('div', 'av', esc(initials(a.name)))).style.background = PALETTE[hash(a.name) % PALETTE.length];
        var box = el('div', '', '<div class="nm">' + esc(a.name) + '</div><div class="meta">' + esc(a.dev || 'OS Rewind') + ' &middot; ' + esc(a.size || '1.2 MB') + '</div>');
        box.style.flex = '1'; r.appendChild(box);
        var b = el('button', 'b', installed[a.name] ? (L ? 'ইনস্টলড' : 'Installed') : (L ? 'ইনস্টল' : 'Install'));
        if (installed[a.name]) b.classList.add('gh');
        b.onclick = function () {
          installed[a.name] = true; b.textContent = L ? 'ইনস্টলড' : 'Installed'; b.classList.add('gh');
          if (o.onInstall) o.onInstall(a);
          if (o.toast) o.toast(a.name + ' ' + (L ? 'ইনস্টল হয়েছে' : 'installed'));
        };
        r.appendChild(b);
        lst.appendChild(r);
      });
      if (!lst.children.length) lst.appendChild(el('div', 'empty', L ? 'কিছু পাওয়া যায়নি' : 'No apps found'));
    }
    inp.oninput = render;
    var body = el('div'); body.style.cssText = 'flex:1;display:flex;flex-direction:column;min-height:0';
    body.append(bar, lst);
    root.innerHTML = ''; root.appendChild(body);
    render();
    return { back: function () { return false; } };
  };

  /* ---------------- generic list app (inbox, files, downloads, news) ---------------- */
  api.list = function (host, o) {
    var root = rootEl(host, o);
    var lst = el('div', 'lst');
    (o.items || []).forEach(function (it) {
      lst.appendChild(row(it.icon || null, it.title, it.sub, it.right || null, function () {
        if (o.toast) o.toast(it.title);
      }));
    });
    if (!lst.children.length) lst.appendChild(el('div', 'empty', o.empty || 'Nothing here yet'));
    root.innerHTML = ''; root.appendChild(lst);
    return { back: function () { return false; } };
  };

  window.OSApps = api;
})();
