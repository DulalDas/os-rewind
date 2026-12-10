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
      { f: 'Facebook', a: '#3b5998', s: T('You have notifications pending', 'তোমার নোটিফিকেশন বাকি আছে'), p: T('DeePak Chowdhary added you on Google+', 'দীপক চৌধুরী গুগল+ এ যোগ করেছেন'), t: 'Dec 27', u: 1,
        m: [{ f: 'Facebook', t: 'Dec 27', b: T('DeePak Chowdhary added you on Google+ and 3 other people you may know.', 'দীপক চৌধুরী গুগল+ এ যোগ করেছেন, আরও তিনজনকে চিনতে পারো।') }] },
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
