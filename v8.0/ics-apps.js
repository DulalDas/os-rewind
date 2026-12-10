/* Android 4.0 Ice Cream Sandwich apps for poster 7.
   Built from the real ICS screenshots in GSMArena's Samsung Galaxy Nexus review
   (gsmarena.com/samsung_galaxy_nexus-review-699), screenshots s001-s020 in /downloads/refs/gn:
   the black status bar, the holo action bar with the blue accent, the People app's blue header
   and contact list, Gmail's Inbox list, and the browser's page thumbnails. */
window.ICS = (function () {
  var el = function (t, c, h) { var d = document.createElement(t); if (c) d.className = c; if (h != null) d.innerHTML = h; return d; };
  var CSS = ''
    + '.i{position:absolute;inset:0;display:flex;flex-direction:column;background:#000;color:#e8eef4;font-family:Roboto,"DroidSans",Arial,sans-serif;overflow:hidden}'
    + '.i .bar{flex:0 0 auto;height:56px;background:#0f1419;border-bottom:1px solid #1e2833;display:flex;align-items:center;padding:0 10px;gap:6px}'
    + '.i .bar .ti{flex:1;font-size:21px;color:#e8eef4}'
    + '.i .bar .ac{width:40px;height:40px;display:flex;align-items:center;justify-content:center;cursor:pointer}'
    + '.i .bar svg{width:22px;height:22px;fill:#a8b8c8}'
    + '.i .body{flex:1;overflow-y:auto}'
    + '.i .foot{flex:0 0 auto;height:52px;background:#0f1419;border-top:1px solid #1e2833;display:flex;align-items:center}'
    + '.i .foot .fb{flex:1;height:100%;display:flex;align-items:center;justify-content:center;gap:7px;font-size:14px;color:#c8d4e0;cursor:pointer}'
    + '.i .foot .fb:active{background:#1a222c}'
    + '.i .foot svg{width:18px;height:18px;fill:#9fb0c0}'
    /* people */
    + '.i .phead{background:#1a5f8a;padding:10px 12px}'
    + '.i .phead .sr{display:flex;align-items:center;gap:8px;background:rgba(255,255,255,.16);border-radius:3px;height:40px;padding:0 10px}'
    + '.i .phead .sr input{flex:1;background:none;border:0;outline:none;color:#fff;font-family:inherit;font-size:16px}'
    + '.i .phead .sr input::placeholder{color:#d3e2ee}'
    + '.i .phead svg{width:20px;height:20px;fill:#e8f2fa}'
    + '.i .prow{display:flex;align-items:center;gap:12px;padding:11px 14px;border-bottom:1px solid #1b222a;cursor:pointer}'
    + '.i .prow:active{background:#141b22}'
    + '.i .pav{width:42px;height:42px;border-radius:21px;flex:0 0 42px;display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:700;color:#0b1116}'
    + '.i .pnm{font-size:17px;color:#eef3f8}'
    + '.i .psub{font-size:13px;color:#8b9aa8;margin-top:2px}'
    + '.i .pdet{padding:18px 16px;text-align:center;background:#0d1218;border-bottom:1px solid #1b222a}'
    + '.i .pdet .pav{width:96px;height:96px;border-radius:48px;font-size:38px;margin:0 auto 10px}'
    + '.i .pdet .n{font-size:23px;color:#fff}'
    + '.i .pdet .s{font-size:14px;color:#8b9aa8;margin-top:4px}'
    + '.i .pact{display:flex;justify-content:center;gap:26px;margin-top:14px}'
    + '.i .pact div{width:56px;height:56px;border-radius:28px;background:#1b3d52;display:flex;align-items:center;justify-content:center;cursor:pointer}'
    + '.i .pact div:active{background:#245a78}'
    + '.i .pact svg{width:26px;height:26px;fill:#8fd0f0}'
    + '.i .pinfo{padding:12px 16px;font-size:15px;color:#c8d4e0;border-bottom:1px solid #1b222a}'
    + '.i .pinfo b{display:block;font-size:12px;color:#7d8b99;letter-spacing:1px;margin-bottom:3px;font-weight:400}'
    /* gmail */
    + '.i .grow2{display:flex;gap:11px;padding:12px 14px;border-bottom:1px solid #1b222a;cursor:pointer;align-items:flex-start}'
    + '.i .grow2:active{background:#141b22}'
    + '.i .gav2{width:38px;height:38px;border-radius:19px;flex:0 0 38px;display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:700;color:#0b1116}'
    + '.i .gm2{flex:1;min-width:0}'
    + '.i .gfrom2{font-size:16px;color:#eef3f8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '.i .gsub2{font-size:14px;color:#b9c6d2;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '.i .gsnip2{font-size:13px;color:#7d8b99;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '.i .gdate2{font-size:12px;color:#7d8b99;flex:0 0 auto}'
    + '.i .gun2{color:#fff;font-weight:700}'
    + '.i .gconv2{background:#f2f4f6;color:#111;flex:1;overflow-y:auto}'
    + '.i .gch2{padding:12px 14px;background:#e4e8ec;border-bottom:1px solid #c6ccd2}'
    + '.i .gch2 b{font-size:17px;display:block}'
    + '.i .gch2 span{font-size:13px;color:#5a646e}'
    + '.i .gmsg2{padding:12px 14px;border-bottom:1px solid #dfe3e7;font-size:14px;line-height:1.5}'
    + '.i .gmsg2 .h{font-size:13px;color:#5a646e;margin-bottom:5px}'
    + '.i .grep2{display:flex;gap:8px;padding:10px;background:#e4e8ec;border-top:1px solid #c6ccd2}'
    + '.i .grep2 input{flex:1;height:38px;border:1px solid #aab2ba;border-radius:3px;background:#fff;color:#111;font-family:inherit;font-size:14px;padding:0 8px}'
    + '.i .send2{height:38px;padding:0 16px;border:0;border-radius:3px;background:#2a6f9e;color:#fff;font-family:inherit;font-size:14px;cursor:pointer}'
    + '.i .comp2{padding:14px;background:#f2f4f6;color:#111;flex:1;overflow-y:auto}'
    + '.i .comp2 label{display:block;font-size:12px;color:#5a646e;margin:10px 0 4px}'
    + '.i .comp2 input,.i .comp2 textarea{width:100%;border:1px solid #aab2ba;border-radius:3px;font-family:inherit;font-size:14px;padding:8px}'
    + '.i .comp2 textarea{height:140px;resize:none}'
    + '.i .comp2 .send2{width:100%;margin-top:14px;height:42px}'
    /* browser */
    + '.i .burl{flex:0 0 auto;display:flex;align-items:center;gap:8px;padding:8px 10px;background:#0f1419;border-bottom:1px solid #1e2833}'
    + '.i .burl .f{flex:1;height:36px;border-radius:3px;background:#1b2530;border:1px solid #26333f;display:flex;align-items:center;padding:0 9px;font-size:14px;color:#c8d4e0;cursor:text;overflow:hidden;white-space:nowrap}'
    + '.i .burl .f b{color:#7d8b99;font-weight:400}'
    + '.i .burl .go{width:34px;height:34px;display:flex;align-items:center;justify-content:center;cursor:pointer}'
    + '.i .burl svg{width:18px;height:18px;fill:#9fb0c0}'
    + '.i .prog{height:3px;background:transparent}.i .prog i{display:block;height:3px;width:0;background:#33b5e5;transition:width .3s linear}'
    + '.i .bpage{flex:1;overflow-y:auto;background:#fff;color:#111;padding:14px}'
    + '.i .bpage h1{font-size:20px;font-weight:400;margin-bottom:8px}'
    + '.i .bpage .r{border-top:1px solid #e3e3e3;padding:10px 0;font-size:14px;color:#1a0dab}'
    + '.i .bpage .r small{display:block;color:#0b6b3a;font-size:12px;margin-top:2px}'
    + '.i .bpage .r p{color:#444;font-size:13px;margin-top:4px;line-height:1.45}'
    + '.i .btabs{display:flex;gap:8px;padding:10px;background:#0f1419;border-top:1px solid #1e2833;overflow-x:auto}'
    + '.i .btabs div{width:64px;height:44px;border-radius:3px;background:#1b2530 center/cover;border:1px solid #2b3a48;cursor:pointer;flex:0 0 64px}'
    + '.i .btabs div.on{border-color:#33b5e5}';
  if (!document.getElementById('iCSS')) { var st = document.createElement('style'); st.id = 'iCSS'; st.textContent = CSS; document.head.appendChild(st); }
  function now(off) { var d = new Date(Date.now() - (off || 0) * 60000); var h = d.getHours() % 12 || 12, m = ('0' + d.getMinutes()).slice(-2); return h + ':' + m; }
  function shell() { var r = el('div', 'i'); var bar = el('div', 'bar'); var body = el('div', 'body'); r.append(bar, body); return { root: r, bar: bar, body: body }; }
  function act(html, fn) { var d = el('div', 'ac', html); d.onclick = fn; return d; }
  var BACK = '<svg viewBox="0 0 24 24"><path d="M15.5 3.5L7 12l8.5 8.5 1.4-1.4L9.8 12l7.1-7.1z"/></svg>';
  var SEARCH = '<svg viewBox="0 0 24 24"><path d="M10 2a8 8 0 1 0 4.9 14.3l5 5 1.4-1.4-5-5A8 8 0 0 0 10 2zm0 2a6 6 0 1 1 0 12 6 6 0 0 1 0-12z"/></svg>';
  var PLUS = '<svg viewBox="0 0 24 24"><path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z"/></svg>';
  var REFRESH = '<svg viewBox="0 0 24 24"><path d="M12 5V2L7 6l5 4V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7z"/></svg>';
  var PENCIL = '<svg viewBox="0 0 24 24"><path d="M3 17.2l11-11 3.8 3.8-11 11H3zM14.5 4.5l1.8-1.8a1.4 1.4 0 0 1 2 0l2 2a1.4 1.4 0 0 1 0 2l-1.8 1.8z"/></svg>';
  var PHONEIC = '<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.4 0 .8-.2 1z"/></svg>';
  var MSGIC = '<svg viewBox="0 0 24 24"><path d="M3 4h18v12H8l-5 4z"/></svg>';
  return { el: el, now: now, shell: shell, act: act, BACK: BACK, SEARCH: SEARCH, PLUS: PLUS, REFRESH: REFRESH, PENCIL: PENCIL, PHONEIC: PHONEIC, MSGIC: MSGIC };
})();
/* app builders: each takes (host, o) with o = {lang, tick, toast, onExit} */
window.ICS.builders = (function () {
  var I = window.ICS, el = I.el, now = I.now;
  var L, T;
  function init(o) { L = o.lang === 'bn'; T = function (en, bn) { return L ? bn : en; }; }

  /* ---- People (from s015/s016: blue header, search, contact rows) ---- */
  function people(host, o) {
    init(o);
    var C = [
      { n: 'Dexter Labs', a: '#2f6fb5', s: T('Available', 'উপলব্ধ'), ph: '555-0170', em: 'dexter@labs.example' },
      { n: 'Duck Dodgers', a: '#5d8f22', s: T('Mobile', 'মোবাইল'), ph: '555-0142', em: 'duck@example.com' },
      { n: 'Emily Anders', a: '#b8302a', s: T('Mobile', 'মোবাইল'), ph: '555-0155', em: 'emily@example.com' },
      { n: 'Invisible Man', a: '#8a6f22', s: T('Home', 'বাড়ি'), ph: '555-0111', em: 'man@example.com' },
      { n: 'Mom', a: '#c8622a', s: T('Home', 'বাড়ি'), ph: '555-0101', em: 'mom@example.com' },
      { n: 'Rafi', a: '#2f8f7a', s: T('Mobile', 'মোবাইল'), ph: '555-0134', em: 'rafi@example.com' },
      { n: 'Tamim', a: '#7a4fb5', s: T('Work', 'কাজ'), ph: '555-0177', em: 'tamim@example.com' }
    ];
    var sh = I.shell(); host.appendChild(sh.root);
    var q = '';
    function av(c, n, big) { var d = el('div', 'pav', n[0]); d.style.background = c; return d; }
    function bar() {
      sh.bar.innerHTML = '';
      sh.bar.appendChild(el('div', 'ti', T('People', 'পিপল')));
      sh.bar.appendChild(I.act(I.PLUS, function () { o.tick(); o.toast(T('New contact', 'নতুন কন্টাক্ট')); }));
    }
    function list() {
      bar(); sh.body.className = 'body'; sh.body.innerHTML = '';
      var hd = el('div', 'phead');
      var sr = el('div', 'sr', I.SEARCH + '<input placeholder="' + T('Find contacts', 'কন্টাক্ট খোঁজো') + '">');
      var inp = sr.querySelector('input'); inp.value = q;
      inp.oninput = function () { q = inp.value.toLowerCase(); rows(); };
      hd.appendChild(sr); sh.body.appendChild(hd);
      var holder = el('div'); sh.body.appendChild(holder);
      function rows() {
        holder.innerHTML = '';
        C.filter(function (c) { return !q || c.n.toLowerCase().indexOf(q) >= 0; }).forEach(function (c) {
          var r = el('div', 'prow');
          r.append(av(c.a, c.n));
          var m = el('div'); m.append(el('div', 'pnm', c.n), el('div', 'psub', c.s));
          r.append(m);
          r.onclick = function () { o.tick(); detail(c); };
          holder.appendChild(r);
        });
        if (!holder.childElementCount) { var e = el('div', 'pinfo', T('No contacts match.', 'কোনো কন্টাক্ট মেলেনি।')); holder.appendChild(e); }
      }
      rows();
    }
    function detail(c) {
      bar(); sh.body.className = 'body'; sh.body.innerHTML = '';
      var d = el('div', 'pdet');
      d.append(av(c.a, c.n), el('div', 'n', c.n), el('div', 's', c.s));
      var act = el('div', 'pact');
      var call = el('div', '', I.PHONEIC), msg = el('div', '', I.MSGIC);
      call.onclick = function () { o.tick(); o.toast(T('Calling ', 'কল করা হচ্ছে ') + c.n); };
      msg.onclick = function () { o.tick(); o.toast(T('Message to ', 'মেসেজ যাচ্ছে ') + c.n); };
      act.append(call, msg); d.appendChild(act);
      sh.body.appendChild(d);
      sh.body.appendChild(el('div', 'pinfo', '<b>' + T('PHONE', 'ফোন') + '</b>' + c.ph));
      sh.body.appendChild(el('div', 'pinfo', '<b>' + T('EMAIL', 'ইমেইল') + '</b>' + c.em));
      var foot = el('div', 'foot');
      var fb = el('div', 'fb', T('Back to contacts', 'কন্টাক্টে ফিরে যাও'));
      fb.onclick = function () { o.tick(); list(); };
      foot.appendChild(fb); sh.root.appendChild(foot);
    }
    list();
    return { back: function () { if (sh.root.querySelector('.foot')) { list(); return true; } o.onExit && o.onExit(); return true; } };
  }

  /* ---- Gmail (from s006/s007: Inbox list, holo header) ---- */
  function gmail(host, o) {
    init(o);
    var M = [
      { f: 'gsmarena team', a: '#b8302a', s: T('Your weekly digest', 'সাপ্তাহিক ডাইজেস্ট'), p: T('The phones that made the week', 'সপ্তাহের ফোনগুলো'), t: 'Dec 27', u: 1,
        m: [{ f: 'gsmarena team', t: 'Dec 27', b: T('The phones that made the week, and the ones that did not.', 'সপ্তাহের ফোনগুলো, আর যেগুলো পারল না।') }] },
      { f: 'Facebook', a: '#3b5998', s: T('You have notifications pending', 'তোমার নোটিফিকেশন বাকি আছে'), p: T('DeePak Chowdhary sent you a friend request', 'দীপক চৌধুরী তোমাকে ফ্রেন্ড রিকোয়েস্ট পাঠিয়েছেন'), t: 'Dec 27', u: 1,
        m: [{ f: 'Facebook', t: 'Dec 27', b: T('DeePak Chowdhary sent you a friend request and 3 other people you may know.', 'দীপক চৌধুরী ফ্রেন্ড রিকোয়েস্ট পাঠিয়েছেন, আরও তিনজনকে চিনতে পারো।') }] },
      { f: 'Rafi', a: '#5d8f22', s: T('Bike service on Friday', 'শুক্রবার বাইকের সার্ভিস'), p: T('The workshop has a slot at 10', 'ওয়ার্কশপে ১০টায় স্লট আছে'), t: 'Dec 26', u: 0,
        m: [{ f: 'Rafi', t: 'Dec 26', b: T('The workshop has a slot at 10 on Friday, shall I book it?', 'শুক্রবার ১০টায় স্লট আছে, বুক করব?') }] },
      { f: 'Pizza House', a: '#c8622a', s: T('Order #4821 is on the way', 'অর্ডার #৪৮২১ আসছে'), p: T('Left the kitchen at 9:52', '৯:৫২-এ বেরিয়েছে'), t: 'Dec 25', u: 0,
        m: [{ f: 'Pizza House', t: 'Dec 25', b: T('Order #4821 left the kitchen at 9:52 and reaches you in 25 minutes.', 'অর্ডার #৪৮২১ ৯:৫২-এ বেরিয়েছে, ২৫ মিনিটে পৌঁছাবে।') }] }
    ];
    var sh = I.shell(); host.appendChild(sh.root);
    var view = 'list', open = 0;
    function head() {
      sh.bar.innerHTML = '';
      if (view !== 'list') sh.bar.appendChild(I.act(I.BACK, function () { o.tick(); list(); }));
      sh.bar.appendChild(el('div', 'ti', view === 'compose' ? T('Compose', 'লেখো') : T('Inbox', 'ইনবক্স')));
      if (view === 'list') {
        sh.bar.appendChild(I.act(I.REFRESH, function () { o.tick(); o.toast(T('Inbox updated', 'ইনবক্স আপডেট হলো')); }));
        sh.bar.appendChild(I.act(I.PENCIL, function () { o.tick(); compose(); }));
      }
      if (view === 'conv') sh.bar.appendChild(I.act(I.PENCIL, function () { o.tick(); compose(); }));
    }
    function list() {
      view = 'list'; head();
      var f = sh.root.querySelector('.foot'); if (f) f.remove();
      sh.body.className = 'body'; sh.body.innerHTML = '';
      M.forEach(function (m, i) {
        var r = el('div', 'grow2');
        var a = el('div', 'gav2', m.f[0]); a.style.background = m.a;
        var meta = el('div', 'gm2');
        meta.append(el('div', 'gfrom2' + (m.u ? ' gun2' : ''), m.f), el('div', 'gsub2' + (m.u ? ' gun2' : ''), m.s), el('div', 'gsnip2', m.p));
        r.append(a, meta, el('div', 'gdate2', m.t));
        r.onclick = function () { o.tick(); m.u = 0; open = i; conv(i); };
        sh.body.appendChild(r);
      });
    }
    function conv(i) {
      view = 'conv'; open = i; head();
      var m = M[i];
      sh.body.className = 'gconv2'; sh.body.innerHTML = '';
      sh.body.appendChild(el('div', 'gch2', '<b>' + m.s + '</b><span>' + m.f + ' · ' + m.t + '</span>'));
      m.m.forEach(function (x) { sh.body.appendChild(el('div', 'gmsg2', '<div class="h">' + x.f + ' · ' + x.t + '</div>' + x.b)); });
      var rp = el('div', 'grep2');
      var inp = el('input'); inp.placeholder = T('Reply', 'উত্তর দাও');
      var send = el('button', 'send2', T('Send', 'পাঠাও'));
      send.onclick = function () {
        if (!inp.value.trim()) { o.toast(T('Write something first', 'আগে কিছু লেখো')); return; }
        o.tick(); m.m.push({ f: 'Me', t: now(0), b: inp.value.trim() }); m.p = inp.value.trim();
        o.toast(T('Reply sent', 'উত্তর পাঠানো হলো')); conv(i);
      };
      rp.append(inp, send); sh.body.appendChild(rp);
    }
    function compose() {
      view = 'compose'; head();
      var f = sh.root.querySelector('.foot'); if (f) f.remove();
      sh.body.className = 'comp2'; sh.body.innerHTML = '';
      var to = el('input'), su = el('input'), tx = el('textarea');
      tx.placeholder = T('Compose mail', 'মেইল লেখো');
      var send = el('button', 'send2', T('Send', 'পাঠাও'));
      send.onclick = function () {
        if (!to.value.trim()) { o.toast(T('Add a recipient', 'প্রাপক দাও')); return; }
        o.tick();
        M.unshift({ f: to.value.trim(), a: '#2f6fb5', s: su.value.trim() || T('(no subject)', '(বিষয় নেই)'), p: tx.value.trim(), t: now(0), u: 0, m: [{ f: 'Me', t: now(0), b: tx.value.trim() }] });
        o.toast(T('Message sent', 'মেসেজ পাঠানো হলো')); list();
      };
      sh.body.append(el('label', '', T('To', 'কাকে')), to, el('label', '', T('Subject', 'বিষয়')), su, el('label', '', T('Message', 'বার্তা')), tx, send);
    }
    list();
    return { back: function () { if (view === 'list') { o.onExit && o.onExit(); return true; } list(); return true; } };
  }

  /* ---- Browser (from s004: holo chrome, page thumbnails) ---- */
  function browser(host, o) {
    init(o);
    var PAGES = {
      google: { u: 'www.google.com', t: T('Google', 'গুগল'), rows: [[T('Android 4.0 Ice Cream Sandwich', 'অ্যান্ড্রয়েড ৪.০ আইস ক্রিম স্যান্ডউইচ'), 'www.android.com', T('The phone, rebuilt around you. Holo UI, People, and a browser with real tabs.', 'ফোন, তোমাকে ঘিরে নতুন করে। হোলো UI, পিপল, আর ট্যাব সহ ব্রাউজার।')],
        [T('Galaxy Nexus review', 'গ্যালাক্সি নেক্সাস রিভিউ'), 'www.gsmarena.com', T('The first phone with Android 4.0, and the screen that set the bar.', 'অ্যান্ড্রয়েড ৪.০ সহ প্রথম ফোন, আর সেই স্ক্রিন।')],
        [T('Android on Wikipedia', 'উইকিপিডিয়ায় অ্যান্ড্রয়েড'), 'en.wikipedia.org', T('Android 4.0 was released in December 2011 and ran on phones well into 2013.', 'অ্যান্ড্রয়েড ৪.০ ২০১১-র ডিসেম্বরে এল, ২০১৩ পর্যন্ত ফোনে চলেছে।')]] },
      android: { u: 'www.android.com', t: 'Android 4.0', rows: [[T('A single UI for phones and tablets', 'ফোন আর ট্যাবলেটে এক UI'), 'www.android.com', T('Holo, the People app, and a task switcher with real thumbnails.', 'হোলো, পিপল অ্যাপ, আর থাম্বনেইল সহ টাস্ক সুইচার।')]] }
    };
    var sh = I.shell(); host.appendChild(sh.root);
    var key = 'google';
    function head() {
      sh.bar.innerHTML = '';
      sh.bar.appendChild(el('div', 'ti', T('Browser', 'ব্রাউজার')));
      sh.bar.appendChild(I.act(I.REFRESH, function () { o.tick(); load(key); }));
    }
    function load(k) {
      key = k; head();
      var url = el('div', 'burl');
      var f = el('div', 'f', '<b>' + PAGES[k].u + '</b>');
      var go = el('div', 'go', I.REFRESH);
      go.onclick = function () { o.tick(); load(k); };
      url.append(f, go);
      var prog = el('div', 'prog', '<i></i>');
      sh.body.className = 'body'; sh.body.innerHTML = '';
      var page = el('div', 'bpage');
      var p = PAGES[k];
      page.appendChild(el('h1', '', p.t));
      p.rows.forEach(function (r) { page.appendChild(el('div', 'r', r[0] + '<small>' + r[1] + '</small><p>' + r[2] + '</p>')); });
      var tabs = el('div', 'btabs');
      Object.keys(PAGES).forEach(function (kk) {
        var t = el('div', (kk === k ? 'on' : '')); t.style.background = kk === 'google' ? '#dfe6ee' : '#c9d8e4';
        t.onclick = function () { o.tick(); load(kk); };
        tabs.appendChild(t);
      });
      sh.root.insertBefore(url, sh.body);
      sh.root.insertBefore(prog, sh.body);
      sh.body.appendChild(page);
      sh.root.appendChild(tabs);
      var i = prog.querySelector('i');
      i.style.width = '0%';
      setTimeout(function () { i.style.width = '70%'; }, 30);
      setTimeout(function () { i.style.width = '100%'; }, 420);
      setTimeout(function () { i.style.opacity = 0; }, 900);
    }
    load('google');
    return { back: function () { o.onExit && o.onExit(); return true; } };
  }
  return { people: people, gmail: gmail, browser: browser };
})();

/* extra holo apps: Play Store, Maps, Email, Downloads, Calendar, Music,
   plus holo versions of Calculator, Camera, Clock and Settings */
window.ICS.more = (function () {
  var I = window.ICS, el = I.el, now = I.now, L, T;
  function init(o) { L = o.lang === 'bn'; T = function (en, bn) { return L ? bn : en; }; }
  var STAR = '<svg viewBox="0 0 24 24" width="13" height="13"><path d="M12 2l3 6.6 7 .9-5 4.8 1.3 7-6.3-3.5L5.7 21 7 14.3 2 9.5l7-.9z"/></svg>';
  function stars(n) { var d = el('div'); d.style.cssText = 'display:flex;gap:2px;margin-top:4px'; for (var i = 0; i < 5; i++) { var s = el('span', '', STAR); s.style.fill = i < n ? '#f2c231' : '#4a5560'; s.style.lineHeight = '0'; d.appendChild(s); } return d; }
  function row(host, onTap) { var r = el('div', 'grow2'); if (onTap) r.onclick = onTap; host.appendChild(r); return r; }
  function av(col, l) { var a = el('div', 'gav2', l); a.style.background = col; return a; }

  /* Play Store */
  function play(host, o) {
    init(o);
    var A = [
      { n: 'Angry Birds', d: 'Rovio', c: '#c8302a', s: 4, p: T('Free', 'ফ্রি'), t: T('Launch birds at the pigs and knock their towers down.', 'পাখি ছুড়ে শূকরের দুর্গ ভাঙো।') },
      { n: 'WhatsApp', d: 'WhatsApp Inc.', c: '#4a9e4a', s: 4, p: T('Free', 'ফ্রি'), t: T('Messages and photos over your data connection.', 'ডেটা কানেকশনে মেসেজ আর ছবি।') },
      { n: 'SwiftKey X', d: 'TouchType', c: '#2f6fb5', s: 5, p: '₹199', t: T('A keyboard that learns how you write.', 'তুমি কীভাবে লেখো তা শেখে এমন কীবোর্ড।') },
      { n: 'Fruit Ninja', d: 'Halfbrick', c: '#d4732a', s: 4, p: '₹120', t: T('Slice fruit with a swipe.', 'আঙুল টেনে ফল কাটো।') }
    ];
    var sh = I.shell(); host.appendChild(sh.root);
    function head(t2, back) {
      sh.bar.innerHTML = '';
      if (back) sh.bar.appendChild(I.act(I.BACK, back));
      sh.bar.appendChild(el('div', 'ti', t2));
      sh.bar.appendChild(I.act(I.SEARCH, function () { o.tick(); o.toast(T('Search Play Store', 'প্লে স্টোরে খোঁজো')); }));
    }
    function list() {
      head('Play Store'); sh.body.className = 'body'; sh.body.innerHTML = '';
      A.forEach(function (a) {
        var r = row(sh.body, function () { o.tick(); det(a); });
        r.append(av(a.c, a.n[0]));
        var m = el('div', 'gm2'); m.append(el('div', 'gfrom2', a.n), el('div', 'gsnip2', a.d)); m.appendChild(stars(a.s));
        r.append(m, el('div', 'gdate2', a.p));
      });
    }
    function det(a) {
      head(a.n, function () { o.tick(); list(); });
      sh.body.className = 'body'; sh.body.innerHTML = '';
      var d = el('div'); d.style.cssText = 'padding:16px';
      var top = el('div'); top.style.cssText = 'display:flex;gap:14px;align-items:center';
      var ic = av(a.c, a.n[0]); ic.style.cssText = 'width:72px;height:72px;border-radius:12px;font-size:30px';
      var meta = el('div'); meta.append(el('div', '', '<b style="font-size:20px">' + a.n + '</b>'), el('div', 'gsnip2', a.d)); meta.appendChild(stars(a.s));
      top.append(ic, meta);
      var btn = el('button', 'send2', a.p === T('Free', 'ফ্রি') ? T('Install', 'ইনস্টল') : T('Buy ', 'কিনো ') + a.p);
      btn.style.cssText = 'width:100%;height:46px;margin-top:16px;border:0;border-radius:4px;background:#2a6f9e;color:#fff;font-family:inherit;font-size:16px;cursor:pointer';
      var bar = el('div'); bar.style.cssText = 'height:8px;background:#1b2530;border-radius:4px;margin-top:12px;overflow:hidden';
      var fill = el('i'); fill.style.cssText = 'display:block;height:100%;width:0;background:#33b5e5';
      bar.appendChild(fill);
      btn.onclick = function () {
        o.tick(); var p = 0;
        var iv = setInterval(function () { p += 10; fill.style.width = p + '%'; if (p >= 100) { clearInterval(iv); btn.textContent = T('Installed', 'ইনস্টলড'); o.toast(a.n + ' ' + T('installed', 'ইনস্টল হলো')); } }, 90);
      };
      var txt = el('div'); txt.style.cssText = 'font-size:14px;color:#b9c6d2;line-height:1.5;margin-top:16px'; txt.textContent = a.t;
      d.append(top, btn, bar, txt); sh.body.appendChild(d);
    }
    list();
    return { back: function () { if (sh.bar.querySelector('.ac')) { list(); return true; } o.onExit && o.onExit(); return true; } };
  }

  /* Maps */
  function maps(host, o) {
    init(o);
    var sh = I.shell(); host.appendChild(sh.root);
    sh.bar.innerHTML = '';
    sh.bar.appendChild(el('div', 'ti', T('Maps', 'ম্যাপস')));
    sh.bar.appendChild(I.act(I.SEARCH, function () { o.tick(); o.toast(T('Search Maps', 'ম্যাপসে খোঁজো')); }));
    var map = el('div'); map.style.cssText = 'flex:1;position:relative;overflow:hidden;background:#e8e4d2';
    var layer = el('div'); layer.style.cssText = 'position:absolute;inset:0;transform-origin:50% 50%;transition:transform .2s ease';
    function add(cls, l, t, w, h, col) { var d = el('div'); d.style.cssText = 'position:absolute;left:' + l + ';top:' + t + ';width:' + w + ';height:' + h + ';background:' + col; layer.appendChild(d); return d; }
    add('', '0', '0', '100%', '100%', '#efeade');
    add('', '0', '64%', '100%', '36%', '#a9d3ee');
    add('', '7%', '11%', '20%', '17%', '#cfe0b8');
    add('', '64%', '71%', '24%', '15%', '#cfe0b8');
    for (var gx = 8; gx < 100; gx += 13) add('', gx + '%', '0', '4px', '64%', '#ffffff');
    for (var gy = 7; gy < 64; gy += 10) add('', '0', gy + '%', '100%', '4px', '#ffffff');
    add('', '0', '32%', '100%', '11px', '#ffffff');
    add('', '46%', '0', '11px', '100%', '#ffffff');
    var pin = el('div', '', '<svg viewBox="0 0 24 24" width="30" height="30"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z" fill="#d33b2c"/></svg>');
    pin.style.cssText = 'position:absolute;left:52%;top:34%;margin-left:-15px;cursor:pointer';
    var me = el('div'); me.style.cssText = 'position:absolute;left:31%;top:55%;width:16px;height:16px;border-radius:8px;background:#2b6fd4;border:3px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,.5);cursor:pointer';
    layer.append(pin, me); map.appendChild(layer);
    var zoom = el('div'); zoom.style.cssText = 'position:absolute;right:10px;top:10px;display:flex;flex-direction:column;gap:8px';
    ['+', '&minus;'].forEach(function (s, i) {
      var b = el('div', '', s); b.style.cssText = 'width:42px;height:42px;border-radius:4px;background:rgba(15,20,25,.9);border:1px solid #2b3a48;color:#dfe7ef;display:flex;align-items:center;justify-content:center;font-size:22px;cursor:pointer';
      b.onclick = function () { o.tick(); sc = Math.max(0.7, Math.min(2.4, sc + (i ? -0.35 : 0.35))); layer.style.transform = 'scale(' + sc + ')'; };
      zoom.appendChild(b);
    });
    map.appendChild(zoom);
    var sc = 1;
    var bub = null;
    pin.onclick = function () {
      o.tick();
      if (bub) { bub.remove(); bub = null; return; }
      bub = el('div', '', '<b>' + T('Pizza House', 'পিজ্জা হাউস') + '</b><div style="font-size:12px;color:#9fb0c0;margin-top:3px">' + T('2.1 km · 24 min by road', '২.১ কিমি · ২৪ মিনিট') + '</div>');
      bub.style.cssText = 'position:absolute;left:12px;right:60px;bottom:12px;background:rgba(15,20,25,.95);border:1px solid #2b3a48;border-radius:4px;padding:10px 12px;font-size:15px;color:#e8eef4;cursor:pointer';
      bub.onclick = function () { o.tick(); o.toast(T('Directions started', 'ডিরেকশন শুরু হলো')); };
      map.appendChild(bub);
    };
    me.onclick = function () { o.tick(); o.toast(T('You are here', 'তুমি এখানে আছো')); };
    sh.body.style.display = 'none';
    sh.root.insertBefore(map, sh.body);
    var foot = el('div', 'foot');
    [T('Directions', 'ডিরেকশন'), T('Places', 'জায়গা'), T('My location', 'আমার লোকেশন')].forEach(function (lb, i) {
      var b = el('div', 'fb', lb);
      b.onclick = function () { o.tick(); o.toast(i === 0 ? T('Directions started', 'ডিরেকশন শুরু হলো') : i === 1 ? T('Places near you', 'কাছের জায়গা') : T('Centred on you', 'তোমার জায়গায় আনা হলো')); };
      foot.appendChild(b);
    });
    sh.root.appendChild(foot);
    return { back: function () { o.onExit && o.onExit(); return true; } };
  }

  /* Email */
  function email(host, o) {
    init(o);
    var M = [
      { f: 'Office', c: '#2f6fb5', s: T('Shift roster for next week', 'পরের সপ্তাহের শিফট'), p: T('Attached is the roster, please confirm', 'রোস্টার সংযুক্ত, কনফার্ম করো'), t: 'Dec 27', u: 1 },
      { f: 'Bank', c: '#5d8f22', s: T('Statement ready', 'স্টেটমেন্ট তৈরি'), p: T('Your statement is available', 'তোমার স্টেটমেন্ট তৈরি'), t: 'Dec 27', u: 1 },
      { f: 'Rafi', c: '#c8622a', s: T('Bike service', 'বাইকের সার্ভিস'), p: T('The workshop said Friday', 'ওয়ার্কশপ বলেছে শুক্রবার'), t: 'Dec 26', u: 0 }
    ];
    var sh = I.shell(); host.appendChild(sh.root); var open = -1;
    function head() {
      sh.bar.innerHTML = '';
      if (open >= 0) sh.bar.appendChild(I.act(I.BACK, function () { o.tick(); open = -1; list(); }));
      sh.bar.appendChild(el('div', 'ti', T('Email', 'ইমেইল')));
      if (open < 0) sh.bar.appendChild(I.act(I.REFRESH, function () { o.tick(); o.toast(T('Inbox updated', 'ইনবক্স আপডেট হলো')); }));
    }
    function list() {
      head(); sh.body.className = 'body'; sh.body.innerHTML = '';
      M.forEach(function (m, i) {
        var r = row(sh.body, function () { o.tick(); m.u = 0; open = i; msg(i); });
        r.append(av(m.c, m.f[0]));
        var mm = el('div', 'gm2'); mm.append(el('div', 'gfrom2' + (m.u ? ' gun2' : ''), m.f), el('div', 'gsub2', m.s), el('div', 'gsnip2', m.p));
        r.append(mm, el('div', 'gdate2', m.t));
      });
    }
    function msg(i) {
      head(); sh.body.className = 'gconv2'; sh.body.innerHTML = '';
      var m = M[i];
      sh.body.appendChild(el('div', 'gch2', '<b>' + m.s + '</b><span>' + m.f + ' · ' + m.t + '</span>'));
      sh.body.appendChild(el('div', 'gmsg2', '<div class="h">' + m.f + '</div>' + m.p + '. ' + T('Sent from the office account.', 'অফিস অ্যাকাউন্ট থেকে পাঠানো।')));
      var rp = el('div', 'grep2'); var inp = el('input'); inp.placeholder = T('Reply', 'উত্তর দাও');
      var s = el('button', 'send2', T('Send', 'পাঠাও'));
      s.onclick = function () { if (!inp.value.trim()) { o.toast(T('Write something first', 'আগে কিছু লেখো')); return; } o.tick(); o.toast(T('Reply sent', 'উত্তর পাঠানো হলো')); inp.value = ''; };
      rp.append(inp, s); sh.body.appendChild(rp);
    }
    list();
    return { back: function () { if (open >= 0) { open = -1; list(); return true; } o.onExit && o.onExit(); return true; } };
  }

  /* Downloads */
  function downloads(host, o) {
    init(o);
    var F = [[T('Holiday photo', 'ছুটির ছবি'), 'IMG_20111228_1042.jpg', '2.4 MB'], [T('Roster', 'রোস্টার'), 'roster-week-52.pdf', '180 KB'],
      [T('Song', 'গান'), 'track-04.mp3', '4.1 MB'], [T('App backup', 'অ্যাপ ব্যাকআপ'), 'backup-1226.zip', '12 MB']];
    var sh = I.shell(); host.appendChild(sh.root);
    sh.bar.innerHTML = ''; sh.bar.appendChild(el('div', 'ti', T('Downloads', 'ডাউনলোড')));
    sh.bar.appendChild(I.act(I.SEARCH, function () { o.tick(); o.toast(T('Search downloads', 'ডাউনলোডে খোঁজো')); }));
    sh.body.className = 'body';
    F.forEach(function (f, i) {
      var r = row(sh.body, function () { o.tick(); o.toast(f[0] + ' ' + T('opened', 'খোলা হলো')); });
      var a = av('#2b3a48', String(i + 1)); a.style.color = '#cfe0f0';
      var m = el('div', 'gm2'); m.append(el('div', 'gfrom2', f[0]), el('div', 'gsnip2', f[1]));
      r.append(a, m, el('div', 'gdate2', f[2]));
    });
    return { back: function () { o.onExit && o.onExit(); return true; } };
  }

  /* Calendar */
  function calendar(host, o) {
    init(o);
    var sh = I.shell(); host.appendChild(sh.root);
    var mth = 11, yr = 2011;
    function head() {
      sh.bar.innerHTML = '';
      sh.bar.appendChild(el('div', 'ti', T('Calendar', 'ক্যালেন্ডার')));
      sh.bar.appendChild(I.act(I.PLUS, function () { o.tick(); o.toast(T('New event', 'নতুন ইভেন্ট')); }));
    }
    function draw() {
      head(); sh.body.className = 'body'; sh.body.innerHTML = '';
      var names = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
      var hd = el('div'); hd.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:12px 14px;background:#12202b';
      var prev = el('div', '', '&lsaquo;'), next = el('div', '', '&rsaquo;');
      [prev, next].forEach(function (b) { b.style.cssText = 'width:36px;height:36px;display:flex;align-items:center;justify-content:center;font-size:24px;color:#8fd0f0;cursor:pointer'; });
      prev.onclick = function () { o.tick(); mth--; if (mth < 0) { mth = 11; yr--; } draw(); };
      next.onclick = function () { o.tick(); mth++; if (mth > 11) { mth = 0; yr++; } draw(); };
      hd.append(prev, el('div', '', '<b style="font-size:18px">' + names[mth] + ' ' + yr + '</b>'), next);
      var g = el('div'); g.style.cssText = 'display:grid;grid-template-columns:repeat(7,1fr);gap:1px;padding:8px;background:#0b1015';
      ['S', 'M', 'T', 'W', 'T', 'F', 'S'].forEach(function (d2) { var c = el('div', '', d2); c.style.cssText = 'text-align:center;font-size:12px;color:#7d8b99;padding:6px 0'; g.appendChild(c); });
      var first = new Date(yr, mth, 1).getDay(), days = new Date(yr, mth + 1, 0).getDate();
      for (var i = 0; i < first; i++) g.appendChild(el('div'));
      for (var d3 = 1; d3 <= days; d3++) {
        var c2 = el('div', '', String(d3));
        c2.style.cssText = 'aspect-ratio:1/1;display:flex;align-items:center;justify-content:center;font-size:15px;color:#dfe7ef;background:#0f151b;cursor:pointer';
        if (d3 === 15) { c2.style.background = '#1d5c7f'; c2.style.color = '#fff'; }
        (function (dd) { c2.onclick = function () { o.tick(); o.toast(names[mth] + ' ' + dd); }; })(d3);
        g.appendChild(c2);
      }
      sh.body.append(hd, g);
    }
    draw();
    return { back: function () { o.onExit && o.onExit(); return true; } };
  }

  /* Music */
  function music(host, o) {
    init(o);
    var T2 = [[T('Lake at dawn', 'ভোরের হ্রদ'), '3:42'], [T('Canyon drive', 'ক্যানিয়ন ড্রাইভ'), '4:05'], [T('Grass blades', 'ঘাসের পাতা'), '2:58']];
    var sh = I.shell(); host.appendChild(sh.root);
    var playing = -1;
    function head() {
      sh.bar.innerHTML = '';
      sh.bar.appendChild(el('div', 'ti', T('Music', 'মিউজিক')));
      sh.bar.appendChild(I.act(I.SEARCH, function () { o.tick(); o.toast(T('Search music', 'গানে খোঁজো')); }));
    }
    function draw() {
      head(); sh.body.className = 'body'; sh.body.innerHTML = '';
      var art = el('div'); art.style.cssText = 'height:180px;margin:16px;border-radius:6px;background:linear-gradient(160deg,#2b6f9e,#123047)';
      sh.body.appendChild(art);
      T2.forEach(function (t2, i) {
        var r = row(sh.body, function () { o.tick(); playing = i; draw(); });
        var a = av(playing === i ? '#2a6f9e' : '#1b2530', playing === i ? '&#9654;' : '&#9835;'); a.style.color = '#cfe0f0';
        var m = el('div', 'gm2'); m.append(el('div', 'gfrom2', t2[0]), el('div', 'gsnip2', playing === i ? T('Playing', 'চলছে') : T('Album', 'অ্যালবাম')));
        r.append(a, m, el('div', 'gdate2', t2[1]));
      });
    }
    draw();
    return { back: function () { o.onExit && o.onExit(); return true; } };
  }

  /* holo Calculator */
  function calculator(host, o) {
    init(o);
    var sh = I.shell(); host.appendChild(sh.root);
    sh.bar.innerHTML = ''; sh.bar.appendChild(el('div', 'ti', T('Calculator', 'ক্যালকুলেটর')));
    var out = el('div'); out.style.cssText = 'padding:16px;text-align:right;font-size:34px;color:#8fd0f0;min-height:70px;word-break:break-all';
    var g = el('div'); g.style.cssText = 'display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:8px';
    var x = '';
    ['C', '(', ')', '/', '7', '8', '9', '*', '4', '5', '6', '-', '1', '2', '3', '+', '0', '.', 'del', '='].forEach(function (k) {
      var b = el('button', '', k === 'del' ? '&#9003;' : k);
      b.style.cssText = 'height:58px;border:1px solid #1b222a;border-radius:4px;background:#101820;color:#e8eef4;font-family:inherit;font-size:20px;cursor:pointer';
      if ('/*-+'.indexOf(k) >= 0) b.style.color = '#8fd0f0';
      if (k === '=') b.style.background = '#2a6f9e';
      b.onclick = function () {
        o.tick();
        if (k === 'C') x = '';
        else if (k === 'del') x = x.slice(0, -1);
        else if (k === '=') { try { if (!/^[0-9+\-*/().\s]+$/.test(x)) throw 0; x = String(Math.round(Function('"use strict";return (' + x + ')')() * 1e10) / 1e10); } catch (e) { x = ''; out.textContent = 'Error'; return; } }
        else x += k;
        out.textContent = x || '0';
      };
      g.appendChild(b);
    });
    sh.body.append(out, g);
    return { back: function () { o.onExit && o.onExit(); return true; } };
  }

  /* holo Camera */
  function camera(host, o) {
    init(o);
    var sh = I.shell(); host.appendChild(sh.root);
    sh.bar.innerHTML = ''; sh.bar.appendChild(el('div', 'ti', T('Camera', 'ক্যামেরা')));
    var vf = el('div'); vf.style.cssText = 'flex:1;margin:10px;border-radius:6px;background:linear-gradient(160deg,#2b4a63,#0d1a24);position:relative';
    var fl = el('div'); fl.style.cssText = 'position:absolute;inset:0;background:#fff;opacity:0;transition:opacity .3s';
    vf.appendChild(fl);
    var bar = el('div'); bar.style.cssText = 'height:90px;display:flex;align-items:center;justify-content:center;gap:26px;background:#0b1015';
    var mode = el('button', '', T('Video', 'ভিডিও')); mode.style.cssText = 'height:44px;padding:0 16px;border:1px solid #2b3a48;border-radius:4px;background:#101820;color:#c8d4e0;font-family:inherit;font-size:14px;cursor:pointer';
    var shutter = el('button', ''); shutter.style.cssText = 'width:66px;height:66px;border-radius:33px;border:3px solid #cfe0f0;background:radial-gradient(circle,#33b5e5 0 58%,#0b1015 59%);cursor:pointer';
    var vid = false;
    mode.onclick = function () { o.tick(); vid = !vid; mode.textContent = vid ? T('Photo', 'ছবি') : T('Video', 'ভিডিও'); };
    shutter.onclick = function () {
      o.tick();
      if (vid) { o.toast(T('Recording started', 'রেকর্ডিং শুরু')); return; }
      fl.style.opacity = '.9'; setTimeout(function () { fl.style.transition = 'opacity .4s'; fl.style.opacity = '0'; }, 60);
      o.toast(T('Photo saved to Gallery', 'ছবি গ্যালারিতে সেভ হলো'));
    };
    bar.append(mode, shutter);
    sh.root.insertBefore(vf, sh.body);
    sh.root.appendChild(bar);
    return { back: function () { o.onExit && o.onExit(); return true; } };
  }

  /* holo Clock */
  function clock(host, o) {
    init(o);
    var sh = I.shell(); host.appendChild(sh.root);
    sh.bar.innerHTML = ''; sh.bar.appendChild(el('div', 'ti', T('Clock', 'ঘড়ি')));
    var big = el('div'); big.style.cssText = 'padding:26px 0 10px;text-align:center;font-size:64px;font-weight:200;color:#e8eef4;letter-spacing:-2px';
    var dt = el('div'); dt.style.cssText = 'text-align:center;font-size:15px;color:#8b9aa8;margin-bottom:18px';
    var wrap = el('div'); wrap.style.cssText = 'padding:0 18px';
    var inp = el('input'); inp.type = 'time'; inp.style.cssText = 'width:100%;height:46px;border:1px solid #2b3a48;border-radius:4px;background:#101820;color:#e8eef4;font-family:inherit;font-size:18px;padding:0 10px';
    var set = el('button', 'send2', T('Set alarm', 'অ্যালার্ম দাও'));
    set.style.cssText = 'width:100%;height:46px;margin-top:12px;border:0;border-radius:4px;background:#2a6f9e;color:#fff;font-family:inherit;font-size:16px;cursor:pointer';
    var state = el('div'); state.style.cssText = 'margin-top:14px;font-size:14px;color:#9fb0c0;text-align:center';
    function upd() { var d = new Date(); var h = d.getHours() % 12 || 12; big.textContent = h + ':' + ('0' + d.getMinutes()).slice(-2); dt.textContent = d.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' }); }
    set.onclick = function () { if (!inp.value) { o.toast(T('Pick a time first', 'আগে সময় বাছো')); return; } o.tick(); S.alarm = inp.value; o.toast(T('Alarm set for ', 'অ্যালার্ম ') + inp.value); state.textContent = T('Alarm ', 'অ্যালার্ম ') + inp.value + ' · ' + T('on', 'চালু'); };
    wrap.append(inp, set, state);
    sh.body.append(big, dt, wrap);
    upd(); var iv = setInterval(upd, 1000);
    return { back: function () { clearInterval(iv); o.onExit && o.onExit(); return true; } };
  }

  /* holo Settings */
  function settings(host, o) {
    init(o);
    var sh = I.shell(); host.appendChild(sh.root);
    sh.bar.innerHTML = ''; sh.bar.appendChild(el('div', 'ti', T('Settings', 'সেটিংস')));
    var rows = [[T('Wi-Fi', 'ওয়াই-ফাই'), 'OS Rewind Wireless'], [T('Bluetooth', 'ব্লুটুথ'), T('Off', 'বন্ধ')],
      [T('Data usage', 'ডেটা ব্যবহার'), '1.2 GB'], [T('Sound', 'সাউন্ড'), T('Ringtone, volume', 'রিংটোন, ভলিউম')],
      [T('Display', 'ডিসপ্লে'), T('Brightness, wallpaper', 'উজ্জ্বলতা, ওয়ালপেপার')], [T('Storage', 'স্টোরেজ'), '12 GB'],
      [T('Battery', 'ব্যাটারি'), '82%'], [T('Apps', 'অ্যাপস'), T('Downloaded, running', 'ডাউনলোড, চলছে')],
      [T('Accounts', 'অ্যাকাউন্ট'), '2'], [T('About phone', 'ফোন সম্পর্কে'), 'Android 4.0']];
    sh.body.className = 'body';
    rows.forEach(function (r) {
      var d = row(sh.body, function () { o.tick(); o.toast(r[0]); });
      var m = el('div', 'gm2'); m.append(el('div', 'gfrom2', r[0]), el('div', 'gsnip2', r[1]));
      d.append(m);
      var chev = el('div', '', '&rsaquo;'); chev.style.cssText = 'color:#5d6b78;font-size:20px'; d.appendChild(chev);
    });
    return { back: function () { o.onExit && o.onExit(); return true; } };
  }

  return { play: play, maps: maps, email: email, downloads: downloads, calendar: calendar, music: music,
    calculator: calculator, camera: camera, clock: clock, settings: settings };
})();

/* Poster 7's remaining drawer apps: Drive, Latitude, Earth, Google+, Foursquare,
   Bookmark, Flash Player, GetJar, ASTRO and the benchmark tools. Each has a drawn
   icon in assets/icons/ and a simple working interior in the ICS holo style. */
(function () {
  var I = window.ICS, M = I.more, el = I.el, L;
  function T(en, bn) { return L ? bn : en; }
  function init(o) { L = o.lang === 'bn'; }
  function page(host, o, cfg) {
    init(o);
    var sh = I.shell(); host.appendChild(sh.root);
    var open = -1, note = null;
    function head() {
      sh.bar.innerHTML = '';
      if (open >= 0) sh.bar.appendChild(I.act(I.BACK, function () { o.tick(); open = -1; draw(); }));
      sh.bar.appendChild(el('div', 'ti', open >= 0 ? cfg.items[open][0] : cfg.title));
      if (open < 0) sh.bar.appendChild(I.act(I.SEARCH, function () { o.tick(); o.toast(cfg.search || T('Search', 'সার্চ')); }));
    }
    function draw() {
      head(); sh.body.className = 'body'; sh.body.innerHTML = '';
      if (open < 0) {
        cfg.items.forEach(function (it, i) {
          var d = el('div', 'grow2');
          var a = el('div', 'gav2', it[0].charAt(0)); a.style.background = it[2] || cfg.colour || '#2a6a9a';
          var m = el('div', 'gm2'); m.append(el('div', 'gfrom2', it[0]), el('div', 'gsnip2', it[1]));
          d.append(a, m);
          d.onclick = function () { o.tick(); open = i; draw(); };
          sh.body.appendChild(d);
        });
        if (cfg.note) { var n = el('div', 'grow2'); n.style.cursor = 'default'; n.append(el('div', 'gm2', '<div class="gsnip2">' + cfg.note + '</div>')); sh.body.appendChild(n); }
        return;
      }
      var it = cfg.items[open];
      var big = el('div', 'grow2'); big.style.cssText = 'cursor:default;display:block;padding:16px 14px';
      var av = el('div', 'gav2', it[0].charAt(0)); av.style.cssText = 'width:64px;height:64px;border-radius:32px;font-size:26px;background:' + (it[2] || cfg.colour || '#2a6a9a');
      big.append(av, el('div', 'gfrom2', it[0]), el('div', 'gsnip2', it[1]));
      (cfg.detail ? cfg.detail(it) : []).forEach(function (l) {
        var r = el('div', '', '<div class="gsnip2" style="margin-top:6px">' + l + '</div>');
        big.appendChild(r);
      });
      sh.body.appendChild(big);
      var btn = el('div', 'grow2'); btn.style.cssText = 'justify-content:center;cursor:pointer;color:#7fd0f0;font-size:16px';
      btn.textContent = cfg.cta ? cfg.cta(it) : T('Open', 'খোলো');
      var done = false;
      btn.onclick = function () {
        o.tick();
        if (cfg.onCta) { cfg.onCta(it, btn, o); return; }
        done = !done; btn.textContent = done ? T('Done', 'হয়ে গেছে') : (cfg.cta ? cfg.cta(it) : T('Open', 'খোলো'));
        o.toast(done ? T('Saved', 'সেভ হয়েছে') : T('Undone', 'বাতিল'));
      };
      sh.body.appendChild(btn);
    }
    draw();
    return { back: function () { if (open >= 0) { open = -1; draw(); return true; } o.onExit && o.onExit(); return true; } };
  }

  M.drive = function (host, o) {
    return page(host, o, {
      title: T('Drive', 'ড্রাইভ'), colour: '#3f7f4f',
      items: [[T('Quarterly report.docx', 'কোয়ার্টারলি রিপোর্ট.docx'), T('Edited today · 240 KB', 'আজ এডিট · ২৪০ KB'), '#3f7f4f'],
        [T('Poster scans', 'পোস্টার স্ক্যান'), T('Folder · 12 items', 'ফোল্ডার · ১২ আইটেম'), '#4a6fa5'],
        [T('OS Rewind budget.xlsx', 'OS Rewind বাজেট.xlsx'), T('Edited 3 days ago · 88 KB', '৩ দিন আগে · ৮৮ KB'), '#3f7f4f'],
        [T('Nexus photos', 'নেক্সাস ফটো'), T('Folder · 64 items', 'ফোল্ডার · ৬৪ আইটেম'), '#a5603a']],
      detail: function (it) { return [T('Shared with 2 people', '২ জনের সাথে শেয়ার করা'), T('Stored in My Drive', 'My Drive-এ রাখা')]; }
    });
  };
  M.latitude = function (host, o) {
    return page(host, o, {
      title: T('Latitude', 'ল্যাটিটিউড'), colour: '#3f8fbf', search: T('Find a friend', 'বন্ধু খোঁজো'),
      items: [[T('Rupa', 'রূপা'), T('Salt Lake, 2 km away', 'সল্টলেক, ২ কিমি দূরে'), '#c2586a'],
        [T('Sujit', 'সুজিৎ'), T('Park Street, 6 km away', 'পার্ক স্ট্রিট, ৬ কিমি দূরে'), '#4a9e4a'],
        [T('Ma', 'মা'), T('Behala, 11 km away', 'বেহালা, ১১ কিমি দূরে'), '#b07a2a']],
      detail: function (it) { return [T('Last seen 4 minutes ago', '৪ মিনিট আগে দেখা'), T('Sharing until I turn it off', 'আমি বন্ধ না করা পর্যন্ত শেয়ার হচ্ছে')]; },
      cta: function () { return T('Show on map', 'ম্যাপে দেখাও'); },
      onCta: function (it, btn, o) { o.toast(T('Opening Maps', 'ম্যাপস খুলছে')); }
    });
  };
  M.earth = function (host, o) {
    init(o);
    var sh = I.shell(); host.appendChild(sh.root);
    sh.bar.innerHTML = ''; sh.bar.appendChild(el('div', 'ti', T('Earth', 'আর্থ')));
    sh.bar.appendChild(I.act(I.SEARCH, function () { o.tick(); o.toast(T('Search the globe', 'গ্লোবে খোঁজো')); }));
    sh.body.className = 'body';
    var g = el('div'); g.style.cssText = 'position:relative;height:300px;background:radial-gradient(circle at 34% 30%,#4f9ad4,#1c5f96 55%,#0b2c48);overflow:hidden';
    var land = el('div'); land.style.cssText = 'position:absolute;inset:0;background:radial-gradient(ellipse at 30% 40%,rgba(110,175,110,.85) 0 18%,transparent 19%),radial-gradient(ellipse at 66% 62%,rgba(110,175,110,.85) 0 15%,transparent 16%),radial-gradient(ellipse at 50% 20%,rgba(140,190,140,.7) 0 9%,transparent 10%)';
    g.appendChild(land);
    var places = [[T('Kolkata', 'কলকাতা'), '22.57N 88.36E'], [T('Tokyo', 'টোকিও'), '35.68N 139.69E'], [T('London', 'লন্ডন'), '51.50N 0.12W']];
    var i = 0;
    var lbl = el('div'); lbl.style.cssText = 'position:absolute;left:10px;bottom:10px;font-size:15px;color:#eaf4ff';
    lbl.textContent = places[0][0] + ' · ' + places[0][1];
    g.appendChild(lbl); sh.body.appendChild(g);
    places.forEach(function (p) {
      var d = el('div', 'grow2'); var m = el('div', 'gm2'); m.append(el('div', 'gfrom2', p[0]), el('div', 'gsnip2', p[1]));
      d.append(m); d.onclick = function () { o.tick(); i = (i + 1) % places.length; lbl.textContent = p[0] + ' · ' + p[1]; land.style.transform = 'rotate(' + (i * 40) + 'deg)'; o.toast(p[0]); };
      sh.body.appendChild(d);
    });
    return { back: function () { o.onExit && o.onExit(); return true; } };
  };
  M.googleplus = function (host, o) {
    return page(host, o, {
      title: T('Google+', 'গুগল+'), colour: '#c8402f',
      items: [[T('Rupa Das', 'রূপা দাস'), T('Finally got the Nexus. Jelly Bean is smooth.', 'অবশেষে নেক্সাস। জেলি বিন মসৃণ।'), '#c2586a'],
        [T('Sujit Roy', 'সুজিৎ রায়'), T('Poster set framed and up on the wall.', 'পোস্টার সেট ফ্রেম করে দেয়ালে দিলাম।'), '#4a9e4a'],
        [T('Android Developers', 'অ্যান্ড্রয়েড ডেভেলপারস'), T('Holo is the new look for apps.', 'হলো অ্যাপের নতুন চেহারা।'), '#2f6fb5']],
      detail: function (it) { return [T('Shared publicly', 'সবার সাথে শেয়ার'), T('3 comments', '৩টি কমেন্ট')]; },
      cta: function () { return '+1'; }
    });
  };
  M.foursquare = function (host, o) {
    return page(host, o, {
      title: T('Foursquare', 'ফোরস্কোয়ার'), colour: '#2f7fbf', search: T('Search places', 'জায়গা খোঁজো'),
      items: [[T('Coffee House', 'কফি হাউস'), T('College Street · 300 m', 'কলেজ স্ট্রিট · ৩০০ মি'), '#2f7fbf'],
        [T('Blue Sky Cafe', 'ব্লু স্কাই ক্যাফে'), T('Park Street · 2 km', 'পার্ক স্ট্রিট · ২ কিমি'), '#4a9e4a'],
        [T('Science City', 'সায়েন্স সিটি'), T('Bypass · 9 km', 'বাইপাস · ৯ কিমি'), '#a5603a']],
      detail: function (it) { return [T('Tips: 12 · Check-ins: 480', 'টিপস: ১২ · চেক-ইন: ৪৮০')]; },
      cta: function () { return T('Check in', 'চেক ইন'); }
    });
  };
  M.bookmark = function (host, o) {
    return page(host, o, {
      title: T('Bookmarks', 'বুকমার্ক'), colour: '#b07a2a',
      items: [['developer.android.com', T('Design · Holo', 'ডিজাইন · হলো'), '#4a9e4a'],
        ['gsmarena.com', T('Samsung Galaxy Nexus review', 'স্যামসাং গ্যালাক্সি নেক্সাস রিভিউ'), '#2f6fb5'],
        ['os-rewind', T('Local museum notes', 'মিউজিয়ামের নোট'), '#a5603a']],
      detail: function (it) { return [T('Saved in Browser', 'ব্রাউজারে সেভ করা')]; },
      cta: function () { return T('Open', 'খোলো'); },
      onCta: function (it, btn, o) { o.tick(); o.toast(T('Opening in Browser', 'ব্রাউজারে খুলছে')); }
    });
  };
  M.flash = function (host, o) {
    return page(host, o, {
      title: T('Flash Player', 'ফ্ল্যাশ প্লেয়ার'), colour: '#b0302a',
      items: [[T('Allow plug-ins', 'প্লাগ-ইন চালু'), T('On demand', 'চাহিদা অনুযায়ী'), '#b0302a'],
        [T('Clear local storage', 'লোকাল স্টোরেজ মুছো'), T('0 KB used', '০ KB ব্যবহৃত'), '#4a5560'],
        [T('Version', 'ভার্সন'), '11.1.115.17', '#4a5560']],
      detail: function (it) { return [T('Set by the browser, not this screen', 'ব্রাউজার থেকেই নিয়ন্ত্রিত')]; }
    });
  };
  M.getjar = function (host, o) {
    return page(host, o, {
      title: 'GetJar', colour: '#c8742a',
      items: [[T('Snake 2', 'সাপ ২'), T('Free · 240 KB', 'ফ্রি · ২৪০ KB'), '#4a9e4a'],
        [T('Chess Free', 'দাবা ফ্রি'), T('Free · 1.1 MB', 'ফ্রি · ১.১ MB'), '#2f6fb5'],
        [T('TubeMate', 'টিউবমেট'), T('Free · 900 KB', 'ফ্রি · ৯০০ KB'), '#b0302a']],
      detail: function (it) { return [T('Downloaded 1M+ times', '১০ লাখ+ বার ডাউনলোড')]; },
      cta: function () { return T('Download', 'ডাউনলোড'); }
    });
  };
  M.astro = function (host, o) {
    init(o);
    var sh = I.shell(); host.appendChild(sh.root);
    var path = ['sdcard'], open = -1;
    var tree = { sdcard: [[T('DCIM', 'DCIM'), T('Folder', 'ফোল্ডার')], [T('Download', 'ডাউনলোড'), T('Folder', 'ফোল্ডার')], [T('os-rewind.txt', 'os-rewind.txt'), T('2 KB text', '২ KB টেক্সট')]] };
    function draw() {
      sh.bar.innerHTML = '';
      if (path.length > 1) sh.bar.appendChild(I.act(I.BACK, function () { o.tick(); path.pop(); draw(); }));
      sh.bar.appendChild(el('div', 'ti', path[path.length - 1]));
      sh.bar.appendChild(I.act(I.SEARCH, function () { o.tick(); o.toast(T('Search files', 'ফাইল খোঁজো')); }));
      sh.body.className = 'body'; sh.body.innerHTML = '';
      (tree[path[path.length - 1]] || []).forEach(function (f) {
        var d = el('div', 'grow2'); var a = el('div', 'gav2', f[0].charAt(0)); a.style.background = /Folder/.test(f[1]) ? '#c8a02a' : '#4a6fa5';
        var m = el('div', 'gm2'); m.append(el('div', 'gfrom2', f[0]), el('div', 'gsnip2', f[1]));
        d.append(a, m);
        d.onclick = function () { o.tick(); if (tree[f[0]]) { path.push(f[0]); draw(); } else o.toast(T('No viewer for this file', 'এই ফাইল দেখার অ্যাপ নেই')); };
        sh.body.appendChild(d);
      });
    }
    tree['DCIM'] = [[T('IMG_20120712_1048.jpg', 'IMG_20120712_1048.jpg'), T('1.8 MB image', '১.৮ MB ছবি')], [T('VID_20120712_1052.mp4', 'VID_20120712_1052.mp4'), T('12 MB video', '১২ MB ভিডিও')]];
    tree['Download'] = [[T('poster-08.jpg', 'poster-08.jpg'), T('640 KB image', '৬৪০ KB ছবি')]];
    draw();
    return { back: function () { if (path.length > 1) { path.pop(); draw(); return true; } o.onExit && o.onExit(); return true; } };
  };
  function bench(title, unit) {
    return function (host, o) {
      init(o);
      var sh = I.shell(); host.appendChild(sh.root);
      sh.bar.innerHTML = ''; sh.bar.appendChild(el('div', 'ti', title));
      sh.body.className = 'body';
      var big = el('div'); big.style.cssText = 'padding:26px 16px;text-align:center;color:#dfe9f2;font-size:15px';
      var val = el('div'); val.style.cssText = 'font-size:56px;font-weight:200;color:#7fd0f0;margin:6px 0';
      val.textContent = '--';
      var sub = el('div', '', T('Tap Run to benchmark this device', 'বেঞ্চমার্ক করতে Run চাপো'));
      var run = el('div', 'grow2'); run.style.cssText = 'justify-content:center;cursor:pointer;color:#7fd0f0;font-size:17px';
      run.textContent = T('Run benchmark', 'বেঞ্চমার্ক চালাও');
      var busy = false;
      run.onclick = function () {
        if (busy) return; busy = true; o.tick(); var n = 0; val.textContent = '0';
        var iv = setInterval(function () {
          n += 7; val.textContent = String(n * 9);
          if (n >= 100) { clearInterval(iv); busy = false; val.textContent = unit === 'pi' ? '1820' : '3140'; sub.textContent = T('Nexus-class result · finished in 8 s', 'নেক্সাস-মানের ফল · ৮ সেকেন্ডে শেষ'); o.toast(T('Benchmark complete', 'বেঞ্চমার্ক শেষ')); }
        }, 90);
      };
      big.append(val, sub); sh.body.append(big, run);
      return { back: function () { o.onExit && o.onExit(); return true; } };
    };
  }
  M.benchpi = bench('BenchmarkPi', 'pi');
  M.cfbench = bench('CF-Bench', 'cf');
})();
