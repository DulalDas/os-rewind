/* Android 2.3 Gingerbread: Android Market, Gmail, Maps and Email.
   The interiors follow the Gingerbread apps as they appear in GSMArena's Google Nexus S
   review (gsmarena.com/google_nexus_s-review-565p.php): the dark title bars, Market's green
   Apps / Games / My apps tabs and list rows, Gmail's conversation list and compose screen,
   Maps' zoom and layer controls over a drawn street map, and Email's combined inbox.
   Every icon and every piece of map art here is drawn for this page; none of it is
   Google's shipped artwork. */
window.GingerbreadGoogle = (function () {
  var CSS = ''
    + '.gg{position:absolute;inset:0;display:flex;flex-direction:column;font-family:"DroidSans",Arial,sans-serif;background:#000;color:#eee;overflow:hidden}'
    + '.gg .gtop{flex:0 0 auto;height:52px;background:#1d1d1d;border-bottom:1px solid #000;display:flex;align-items:center;padding:0 10px;gap:8px}'
    + '.gg .gtop .gt{flex:1;font-size:21px;color:#f2f2f2}'
    + '.gg .gtop .gi{width:38px;height:38px;display:flex;align-items:center;justify-content:center;cursor:pointer}'
    + '.gg .gtop svg{width:24px;height:24px;fill:#d8d8d8}'
    + '.gg .gbody{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch}'
    + '.gg .gfoot{flex:0 0 auto;height:56px;background:#1d1d1d;border-top:1px solid #000;display:flex;align-items:center}'
    + '.gg .gfoot .gb{flex:1;height:100%;display:flex;align-items:center;justify-content:center;gap:7px;font-size:15px;color:#e6e6e6;cursor:pointer;border-left:1px solid #3a3a3a}'
    + '.gg .gfoot .gb:first-child{border-left:0}'
    + '.gg .gfoot .gb:active{background:#2c2c2c}'
    + '.gg .gfoot svg{width:20px;height:20px;fill:#cfcfcf}'
    + '.gg .gsel{background:#2f2f2f !important}'
    /* market */
    + '.gg .mktabs{flex:0 0 auto;height:44px;display:flex;background:#1d1d1d;border-bottom:2px solid #5b9c22}'
    + '.gg .mktab{flex:1;display:flex;align-items:center;justify-content:center;font-size:16px;color:#bdbdbd;cursor:pointer;border-bottom:3px solid transparent}'
    + '.gg .mktab.on{color:#fff;border-bottom-color:#8cc63f}'
    + '.gg .mkrow{display:flex;align-items:center;gap:12px;padding:12px 12px;border-bottom:1px solid #242424;cursor:pointer}'
    + '.gg .mkrow:active{background:#1b1b1b}'
    + '.gg .mkico{width:52px;height:52px;border-radius:9px;flex:0 0 52px;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:700;color:#fff}'
    + '.gg .mkinfo{flex:1;min-width:0}'
    + '.gg .mkname{font-size:17px;color:#f0f0f0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '.gg .mkdev{font-size:13px;color:#9a9a9a;margin-top:2px}'
    + '.gg .mkstars{display:flex;gap:2px;margin-top:4px}'
    + '.gg .mkstars svg{width:13px;height:13px}'
    + '.gg .mkprice{font-size:15px;color:#b6e07a;margin-left:auto;padding-left:8px}'
    + '.gg .mkdet{padding:14px}'
    + '.gg .mkhead{display:flex;gap:14px;align-items:center}'
    + '.gg .mkhead .mkico{width:72px;height:72px;flex:0 0 72px;border-radius:12px;font-size:34px}'
    + '.gg .mkh1{font-size:21px;color:#fff}'
    + '.gg .mkh2{font-size:13px;color:#9a9a9a;margin-top:3px}'
    + '.gg .mkbtn{margin-top:14px;width:100%;height:48px;border:0;border-radius:6px;background:linear-gradient(#8cc63f,#5d8f22);color:#12240a;font-size:17px;font-family:inherit;font-weight:700;cursor:pointer}'
    + '.gg .mkbtn:active{background:#4f7a1c;color:#e8f5d8}'
    + '.gg .mkbar{margin-top:12px;height:10px;border-radius:5px;background:#2b2b2b;overflow:hidden}'
    + '.gg .mkbar i{display:block;height:100%;width:0;background:#8cc63f;transition:width .25s linear}'
    + '.gg .mkp{font-size:14px;color:#c9c9c9;line-height:1.5;margin-top:14px}'
    + '.gg .mkshots{display:flex;gap:8px;margin-top:14px}'
    + '.gg .mkshots div{flex:1;height:110px;border-radius:5px;border:1px solid #333}'
    + '.gg .mksearch{padding:10px 12px;background:#141414;border-bottom:1px solid #262626}'
    + '.gg .mksearch input{width:100%;height:40px;border-radius:6px;border:1px solid #4a4a4a;background:#0b0b0b;color:#eee;font-family:inherit;font-size:15px;padding:0 10px}'
    /* gmail + email */
    + '.gg .glist .grow{display:flex;gap:10px;padding:12px;border-bottom:1px solid #242424;cursor:pointer;align-items:flex-start}'
    + '.gg .glist .grow:active{background:#1b1b1b}'
    + '.gg .gav{width:40px;height:40px;border-radius:20px;flex:0 0 40px;display:flex;align-items:center;justify-content:center;font-size:17px;color:#12240a;font-weight:700}'
    + '.gg .gmeta{flex:1;min-width:0}'
    + '.gg .gfrom{font-size:16px;color:#f0f0f0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '.gg .gsub{font-size:14px;color:#cfcfcf;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '.gg .gsnip{font-size:13px;color:#8f8f8f;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '.gg .gdate{font-size:12px;color:#8f8f8f;flex:0 0 auto}'
    + '.gg .gunread{color:#fff;font-weight:700}'
    + '.gg .gconv{background:#fff;color:#111;flex:1;overflow-y:auto}'
    + '.gg .gchead{padding:12px 14px;background:#ececec;border-bottom:1px solid #c4c4c4}'
    + '.gg .gchead b{font-size:17px;color:#111;display:block}'
    + '.gg .gchead span{font-size:13px;color:#555}'
    + '.gg .gmsg{padding:12px 14px;border-bottom:1px solid #e2e2e2;font-size:14px;line-height:1.5;color:#222}'
    + '.gg .gmsg .gm1{font-size:13px;color:#666;margin-bottom:5px}'
    + '.gg .greply{display:flex;gap:8px;padding:10px;background:#ececec;border-top:1px solid #c4c4c4}'
    + '.gg .greply input{flex:1;height:40px;border-radius:5px;border:1px solid #a8a8a8;background:#fff;color:#111;font-family:inherit;font-size:14px;padding:0 9px}'
    + '.gg .greply button,.gg .gcompose button{height:40px;padding:0 16px;border:0;border-radius:5px;background:linear-gradient(#8cc63f,#5d8f22);color:#12240a;font-family:inherit;font-size:15px;font-weight:700;cursor:pointer}'
    + '.gg .gcompose{padding:12px;background:#fff;color:#111;flex:1;overflow-y:auto}'
    + '.gg .gcompose label{display:block;font-size:12px;color:#666;margin:10px 0 4px}'
    + '.gg .gcompose input,.gg .gcompose textarea{width:100%;border:1px solid #a8a8a8;border-radius:5px;background:#fff;color:#111;font-family:inherit;font-size:14px;padding:8px}'
    + '.gg .gcompose textarea{height:150px;resize:none}'
    + '.gg .gcompose .send{width:100%;margin-top:14px}'
    /* maps */
    + '.gg .gmp{position:relative;flex:1;overflow:hidden;background:#e8e4d2}'
    + '.gg .gmplay{position:absolute;inset:0;transform-origin:50% 50%;transition:transform .2s ease}'
    + '.gg .gmroad{position:absolute;background:#fff;box-shadow:0 0 0 1px #d3cdb6}'
    + '.gg .gmpark{position:absolute;background:#cfe0b8}'
    + '.gg .gmwater{position:absolute;background:#a9d3ee}'
    + '.gg .gmblock{position:absolute;background:#efeade}'
    + '.gg .gmpin{position:absolute;width:26px;height:26px;margin:-26px 0 0 -13px;cursor:pointer}'
    + '.gg .gmpin svg{width:26px;height:26px;fill:#d33b2c}'
    + '.gg .gmme{position:absolute;width:16px;height:16px;margin:-8px 0 0 -8px;border-radius:8px;background:#2b6fd4;border:3px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,.5)}'
    + '.gg .gmzoom{position:absolute;right:10px;top:10px;display:flex;flex-direction:column;gap:8px}'
    + '.gg .gmzoom div{width:42px;height:42px;border-radius:6px;background:rgba(24,24,24,.88);border:1px solid #5a5a5a;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#eee;font-size:24px}'
    + '.gg .gmzoom div:active{background:#3a3a3a}'
    + '.gg .gmzoom svg{width:22px;height:22px;fill:#e4e4e4}'
    + '.gg .gmbub{position:absolute;left:12px;right:66px;bottom:12px;background:rgba(28,28,28,.95);border:1px solid #5a5a5a;border-radius:6px;padding:11px 13px;font-size:15px;color:#eee}'
    + '.gg .gmbub small{display:block;color:#a5a5a5;font-size:12px;margin-top:3px}'
    + '.gg .gmsat .gmroad{background:#b9b4a4;box-shadow:0 0 0 1px #8f8a7c}'
    + '.gg .gmsat .gmblock{background:#6f7a5e}'
    + '.gg .gmsat .gmpark{background:#4d6b3a}'
    + '.gg .gmsat .gmwater{background:#3b5d78}';
  if (!document.getElementById('ggCSS')) {
    var st = document.createElement('style'); st.id = 'ggCSS'; st.textContent = CSS;
    document.head.appendChild(st);
  }

  function el(t, c, h) { var d = document.createElement(t); if (c) d.className = c; if (h != null) d.innerHTML = h; return d; }
  var STAR = '<svg viewBox="0 0 24 24"><path d="M12 2l3 6.6 7 .9-5 4.8 1.3 7-6.3-3.5L5.7 21 7 14.3 2 9.5l7-.9z"/></svg>';
  function stars(n) {
    var w = el('div', 'mkstars');
    for (var i = 0; i < 5; i++) {
      var s = el('span', '', STAR);
      s.style.fill = i < n ? '#f2c231' : '#5c5c5c';
      s.style.lineHeight = '0';
      w.appendChild(s);
    }
    return w;
  }
  function av(col, letter) {
    var d = el('div', 'gav', letter);
    d.style.background = col;
    return d;
  }
  function now(off) {
    var d = new Date(Date.now() - (off || 0) * 60000);
    var h = d.getHours() % 12 || 12, m = ('0' + d.getMinutes()).slice(-2);
    return h + ':' + m;
  }

  /* ---------- Android Market ---------- */
  function market(host, o) {
    var L = o.lang === 'bn';
    var T = function (en, bn) { return L ? bn : en; };
    var APPS = [
      { n: 'Angry Birds', d: 'Rovio Mobile', s: 4, p: T('Free', 'ফ্রি'), c: '#c8302a', l: 'A', cat: 'games', pr: T('Free', 'ফ্রি'), txt: T('The pigs stole the eggs. Launch birds from a slingshot and knock their towers down across 21 levels.', 'শূকরগুলো ডিম চুরি করেছে। গুলতি থেকে পাখি ছুড়ে তাদের দুর্গ ভাঙো।') },
      { n: 'WhatsApp Messenger', d: 'WhatsApp Inc.', s: 4, p: T('Free', 'ফ্রি'), c: '#4a9e4a', l: 'W', cat: 'apps', pr: T('Free', 'ফ্রি'), txt: T('Send and receive messages, pictures and voice notes over your data connection.', 'ডেটা কানেকশনে মেসেজ, ছবি আর ভয়েস নোট পাঠাও আর নাও।') },
      { n: 'Adobe Reader', d: 'Adobe Systems', s: 4, p: T('Free', 'ফ্রি'), c: '#b8302a', l: 'A', cat: 'apps', pr: T('Free', 'ফ্রি'), txt: T('Open and read PDF files on the phone, with reflow and search.', 'ফোনে পিডিএফ খোলো আর পড়ো, রিফ্লো আর সার্চ সহ।') },
      { n: 'SwiftKey X', d: 'TouchType Ltd', s: 5, p: '₹199', c: '#2f6fb5', l: 'S', cat: 'apps', pr: '₹199', txt: T('A keyboard that learns how you write and predicts the next word.', 'তুমি কীভাবে লেখো তা শেখে আর পরের শব্দ বলে দেয় এমন কীবোর্ড।') },
      { n: 'Fruit Ninja', d: 'Halfbrick', s: 4, p: '₹120', c: '#d4732a', l: 'F', cat: 'games', pr: '₹120', txt: T('Slice fruit with a swipe and keep the bombs off the board.', 'আঙুল টেনে ফল কাটো, বোমা এড়িয়ে চলো।') },
      { n: 'Google Reader', d: 'Google', s: 3, p: T('Free', 'ফ্রি'), c: '#3f8ed0', l: 'R', cat: 'apps', pr: T('Free', 'ফ্রি'), txt: T('All your feeds in one list, with unread counts.', 'সব ফিড এক তালিকায়, না-পড়া সংখ্যা সহ।') }
    ];
    var installed = {}, tab = 'apps', q = '';

    var root = el('div', 'gg');
    var top = el('div', 'gtop');
    var body = el('div', 'gbody');
    var tabs = el('div', 'mktabs');
    ['apps', 'games', 'mine'].forEach(function (k) {
      var tb = el('div', 'mktab' + (k === tab ? ' on' : ''), T({ apps: 'Apps', games: 'Games', mine: 'My apps' }[k], { apps: 'অ্যাপস', games: 'গেমস', mine: 'আমার অ্যাপ' }[k]));
      tb.onclick = function () { o.tick(); tab = k; draw(); };
      tabs.appendChild(tb);
    });
    root.append(top, tabs, body);
    host.appendChild(root);

    function head() {
      top.innerHTML = '';
      top.appendChild(el('div', 'gt', T('Market', 'মার্কেট')));
      var si = el('div', 'gi', '<svg viewBox="0 0 24 24"><path d="M10 2a8 8 0 1 0 4.9 14.3l5 5 1.4-1.4-5-5A8 8 0 0 0 10 2zm0 2a6 6 0 1 1 0 12 6 6 0 0 1 0-12z"/></svg>');
      si.onclick = function () { o.tick(); showSearch(); };
      top.appendChild(si);
    }
    function showSearch() {
      body.innerHTML = '';
      var wrap = el('div', 'mksearch');
      var inp = el('input'); inp.type = 'search'; inp.placeholder = T('Search Market', 'মার্কেটে খোঁজো');
      inp.value = q;
      inp.oninput = function () { q = inp.value.toLowerCase(); list(); };
      wrap.appendChild(inp);
      var holder = el('div');
      body.append(wrap, holder);
      var saved = body;
      body = holder;
      list();
      body = saved;
      inp.focus();
    }
    function list() {
      var holder = body.querySelector('.mksearch') ? body.children[1] : body;
      if (!holder) return;
      holder.innerHTML = '';
      var items = APPS.filter(function (a) {
        if (tab === 'games' && a.cat !== 'games') return false;
        if (tab === 'apps' && a.cat !== 'apps') return false;
        if (tab === 'mine' && !installed[a.n]) return false;
        if (q && a.n.toLowerCase().indexOf(q) < 0) return false;
        return true;
      });
      if (!items.length) {
        var e = el('div', '', T('No apps here yet.', 'এখানে এখনো কোনো অ্যাপ নেই।'));
        e.style.cssText = 'padding:24px;font-size:15px;color:#8f8f8f;text-align:center';
        holder.appendChild(e);
        return;
      }
      items.forEach(function (a) {
        var r = el('div', 'mkrow');
        var ic = el('div', 'mkico', a.l); ic.style.background = a.c;
        var info = el('div', 'mkinfo');
        info.appendChild(el('div', 'mkname', a.n));
        info.appendChild(el('div', 'mkdev', a.d));
        info.appendChild(stars(a.s));
        var pr = el('div', 'mkprice', installed[a.n] ? T('Installed', 'ইনস্টলড') : a.pr);
        r.append(ic, info, pr);
        r.onclick = function () { o.tick(); detail(a); };
        holder.appendChild(r);
      });
    }
    function detail(a) {
      body.innerHTML = '';
      var d = el('div', 'mkdet');
      var h = el('div', 'mkhead');
      var ic = el('div', 'mkico', a.l); ic.style.background = a.c;
      var meta = el('div');
      meta.appendChild(el('div', 'mkh1', a.n));
      meta.appendChild(el('div', 'mkh2', a.d + ' · ' + T('Everyone', 'সবাই')));
      meta.appendChild(stars(a.s));
      h.append(ic, meta);
      var btn = el('button', 'mkbtn', installed[a.n] ? T('Installed', 'ইনস্টলড') : (a.pr === T('Free', 'ফ্রি') ? T('Install', 'ইনস্টল') : T('Buy ', 'কিনো ') + a.pr));
      var bar = el('div', 'mkbar', '<i></i>');
      btn.onclick = function () {
        if (installed[a.n]) { o.toast(T('Already installed', 'আগেই ইনস্টল করা আছে')); return; }
        o.tick();
        var fill = bar.querySelector('i'), p = 0;
        bar.style.display = 'block';
        var iv = setInterval(function () {
          p += 10; fill.style.width = p + '%';
          if (p >= 100) {
            clearInterval(iv);
            installed[a.n] = 1;
            btn.textContent = T('Installed', 'ইনস্টলড');
            o.toast(a.n + ' ' + T('installed', 'ইনস্টল হলো'));
          }
        }, 90);
      };
      var p = el('div', 'mkp', a.txt);
      var shots = el('div', 'mkshots');
      [0, 1, 2].forEach(function (i) {
        var s = el('div');
        s.style.background = 'linear-gradient(160deg,' + a.c + ' 0%,#111 100%)';
        s.style.opacity = 0.55 + i * 0.15;
        shots.appendChild(s);
      });
      var backRow = el('div', 'gfoot');
      var bb = el('div', 'gb', '<svg viewBox="0 0 24 24"><path d="M15.5 3.5L7 12l8.5 8.5 1.4-1.4L9.8 12l7.1-7.1z"/></svg>' + T('Back', 'পেছনে'));
      bb.onclick = function () { o.tick(); head(); draw(); };
      backRow.appendChild(bb);
      d.append(h, btn, bar, p, shots);
      body.appendChild(d);
      host.appendChild(backRow);
    }
    function draw() {
      head();
      body.innerHTML = '';
      var hs = host.querySelectorAll('.gfoot');
      for (var i = 0; i < hs.length; i++) hs[i].remove();
      list();
    }
    draw();
    return { back: function () { o.onExit ? o.onExit() : 0; return true; } };
  }

  /* ---------- Gmail ---------- */
  function gmail(host, o) {
    var L = o.lang === 'bn';
    var T = function (en, bn) { return L ? bn : en; };
    var THREADS = [
      { f: 'Rafi', a: '#5d8f22', s: T('Re: Saturday plan', 'Re: শনিবারের প্ল্যান'), p: T('I can do after 6, does that work?', 'আমি ৬টার পরে পারব, চলবে?'), t: now(4), u: 1,
        m: [{ f: 'Rafi', t: now(6), b: T('Are we still on for Saturday?', 'শনিবার আমরা যাচ্ছি তো?') }, { f: 'Me', t: now(4), b: T('I can do after 6, does that work?', 'আমি ৬টার পরে পারব, চলবে?') }] },
      { f: 'Mom', a: '#c8622a', s: T('Lunch tomorrow', 'কাল দুপুরে খাওয়া'), p: T('Come by 1, I made your favourite', '১টায় চলে এসো, তোমার পছন্দের রান্না করেছি'), t: now(38), u: 1,
        m: [{ f: 'Mom', t: now(38), b: T('Come by 1, I made your favourite.', '১টায় চলে এসো, তোমার পছন্দের রান্না করেছি।') }] },
      { f: 'Pizza House', a: '#b8302a', s: T('Your order is on the way', 'তোমার অর্ডার আসছে'), p: T('Order #4821 left the kitchen at 9:52', 'অর্ডার #৪৮২১ ৯:৫২-এ বেরিয়েছে'), t: now(120), u: 0,
        m: [{ f: 'Pizza House', t: now(120), b: T('Order #4821 left the kitchen at 9:52 and will reach you in about 25 minutes.', 'অর্ডার #৪৮২১ ৯:৫২-এ বেরিয়েছে, প্রায় ২৫ মিনিটে পৌঁছাবে।') }] },
      { f: 'Tamim', a: '#2f6fb5', s: T('Photos from Cox\u2019s Bazar', 'কক্সবাজারের ছবি'), p: T('Uploaded the good ones to the album', 'ভালোগুলো অ্যালবামে দিয়েছি'), t: now(300), u: 0,
        m: [{ f: 'Tamim', t: now(300), b: T('Uploaded the good ones to the album, take a look when you get a chance.', 'ভালোগুলো অ্যালবামে দিয়েছি, সময় পেলে দেখো।') }] }
    ];
    var root = el('div', 'gg'), top = el('div', 'gtop'), body = el('div', 'gbody');
    root.append(top, body); host.appendChild(root);
    var view = 'list', open = 0;

    function head() {
      top.innerHTML = '';
      top.appendChild(el('div', 'gt', T('Gmail', 'জিমেইল')));
      if (view === 'list' || view === 'conv') {
        var ci = el('div', 'gi', '<svg viewBox="0 0 24 24"><path d="M3 17.2l11-11 3.8 3.8-11 11H3zM14.5 4.5l1.8-1.8a1.4 1.4 0 0 1 2 0l2 2a1.4 1.4 0 0 1 0 2l-1.8 1.8z"/></svg>');
        ci.onclick = function () { o.tick(); compose(); };
        top.appendChild(ci);
      }
      if (view === 'conv' || view === 'compose') {
        var bi = el('div', 'gi', '<svg viewBox="0 0 24 24"><path d="M15.5 3.5L7 12l8.5 8.5 1.4-1.4L9.8 12l7.1-7.1z"/></svg>');
        bi.onclick = function () { o.tick(); view === 'compose' ? list() : list(); };
        top.insertBefore(bi, top.firstChild);
      }
    }
    function list() {
      view = 'list'; head(); body.className = 'gbody glist'; body.innerHTML = '';
      var oldF = root.querySelector('.gfoot'); if (oldF) oldF.remove();
      THREADS.forEach(function (th, i) {
        var r = el('div', 'grow');
        r.append(av(th.a, th.f[0]));
        var m = el('div', 'gmeta');
        var fr = el('div', 'gfrom' + (th.u ? ' gunread' : ''), th.f);
        var su = el('div', 'gsub' + (th.u ? ' gunread' : ''), th.s);
        m.append(fr, su, el('div', 'gsnip', th.p));
        r.append(m, el('div', 'gdate', th.t));
        r.onclick = function () { o.tick(); conv(i); };
        body.appendChild(r);
      });
      var foot = el('div', 'gfoot');
      var fb = el('div', 'gb', '<svg viewBox="0 0 24 24"><path d="M12 2l2.4 6.3L21 9l-5 4.2 1.6 6.8L12 16.6 6.4 20l1.6-6.8L3 9l6.6-.7z"/></svg>' + T('Starred', 'স্টারড'));
      var ab = el('div', 'gb', '<svg viewBox="0 0 24 24"><path d="M3 5h18v14H3zm2 2v.4l7 5 7-5V7z"/></svg>' + T('All mail', 'সব মেইল'));
      foot.append(fb, ab);
      root.appendChild(foot);
      fb.onclick = function () { o.tick(); o.toast(T('Starred mail', 'স্টারড মেইল')); };
      ab.onclick = function () { o.tick(); o.toast(T('All mail', 'সব মেইল')); };
    }
    function conv(i) {
      view = 'conv'; open = i; head();
      var th = THREADS[i]; th.u = 0;
      body.className = 'gbody gconv'; body.innerHTML = '';
      var hd = el('div', 'gchead', '<b>' + th.s + '</b><span>' + th.f + '</span>');
      body.appendChild(hd);
      th.m.forEach(function (m) {
        body.appendChild(el('div', 'gmsg', '<div class="gm1">' + m.f + ' · ' + m.t + '</div>' + m.b));
      });
      var rp = el('div', 'greply');
      var inp = el('input'); inp.placeholder = T('Reply', 'উত্তর দাও');
      var send = el('button', '', T('Send', 'পাঠাও'));
      send.onclick = function () {
        if (!inp.value.trim()) { o.toast(T('Write something first', 'আগে কিছু লেখো')); return; }
        o.tick();
        th.m.push({ f: 'Me', t: now(0), b: inp.value.trim() });
        th.p = inp.value.trim();
        o.toast(T('Reply sent', 'উত্তর পাঠানো হলো'));
        conv(i);
      };
      rp.append(inp, send);
      body.appendChild(rp);
    }
    function compose() {
      view = 'compose'; head();
      var cf = root.querySelector('.gfoot'); if (cf) cf.remove();
      body.className = 'gbody gcompose'; body.innerHTML = '';
      var w = el('div', 'gcompose');
      var to = el('input'); to.placeholder = T('To', 'কাকে');
      var su = el('input'); su.placeholder = T('Subject', 'বিষয়');
      var tx = el('textarea'); tx.placeholder = T('Compose mail', 'মেইল লেখো');
      var send = el('button', 'send', T('Send', 'পাঠাও'));
      send.onclick = function () {
        if (!to.value.trim()) { o.toast(T('Add a recipient', 'প্রাপক দাও')); return; }
        o.tick();
        THREADS.unshift({ f: to.value.trim(), a: '#5d8f22', s: su.value.trim() || T('(no subject)', '(বিষয় নেই)'), p: tx.value.trim(), t: now(0), u: 0, m: [{ f: 'Me', t: now(0), b: tx.value.trim() }] });
        o.toast(T('Message sent', 'মেসেজ পাঠানো হলো'));
        list();
      };
      w.append(el('label', '', T('To', 'কাকে')), to, el('label', '', T('Subject', 'বিষয়')), su, el('label', '', T('Message', 'বার্তা')), tx, send);
      body.appendChild(w);
    }
    list();
    return {
      back: function () {
        if (view === 'list') { o.onExit && o.onExit(); return true; }
        list(); return true;
      }
    };
  }

  /* ---------- Maps ---------- */
  function maps(host, o) {
    var L = o.lang === 'bn';
    var T = function (en, bn) { return L ? bn : en; };
    var root = el('div', 'gg'), top = el('div', 'gtop');
    var map = el('div', 'gmp');
    var layer = el('div', 'gmplay');
    root.append(top, map); host.appendChild(root);

    top.innerHTML = '';
    top.appendChild(el('div', 'gt', T('Maps', 'ম্যাপস')));
    var si = el('div', 'gi', '<svg viewBox="0 0 24 24"><path d="M10 2a8 8 0 1 0 4.9 14.3l5 5 1.4-1.4-5-5A8 8 0 0 0 10 2zm0 2a6 6 0 1 1 0 12 6 6 0 0 1 0-12z"/></svg>');
    si.onclick = function () { o.tick(); o.toast(T('Search Maps', 'ম্যাপসে খোঁজো')); };
    top.appendChild(si);

    function add(cls, l, t, w, h) {
      var d = el('div', cls);
      d.style.left = l; d.style.top = t; d.style.width = w; d.style.height = h;
      layer.appendChild(d); return d;
    }
    add('gmblock', '0', '0', '100%', '100%');
    add('gmwater', '0', '63%', '100%', '37%');
    add('gmpark', '7%', '11%', '20%', '17%');
    add('gmpark', '64%', '71%', '24%', '15%');
    add('gmwater', '58%', '0', '7px', '63%');
    for (var gx = 8; gx < 100; gx += 13) if (Math.abs(gx - 58) > 3) add('gmroad', gx + '%', '0', '4px', '63%');
    for (var gy = 7; gy < 63; gy += 10) add('gmroad', '0', gy + '%', '100%', '4px');
    add('gmroad', '0', '32%', '100%', '11px');
    add('gmroad', '46%', '0', '11px', '100%');
    add('gmroad', '78%', '0', '8px', '100%');
    add('gmblock', '48%', '36%', '9%', '9%');
    add('gmblock', '30%', '45%', '14%', '7%');
    add('gmblock', '80%', '38%', '17%', '12%');
    var pin = el('div', 'gmpin', '<svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/></svg>');
    pin.style.left = '52%'; pin.style.top = '37%';
    var me = el('div', 'gmme');
    me.style.left = '31%'; me.style.top = '55%';
    layer.append(pin, me);
    map.appendChild(layer);

    var zoom = el('div', 'gmzoom');
    var zin = el('div', '', '+'), zout = el('div', '', '&minus;');
    var lay = el('div', '', '<svg viewBox="0 0 24 24"><path d="M12 2l9 5-9 5-9-5zm-9 9l9 5 9-5v4l-9 5-9-5z"/></svg>');
    zoom.append(zin, zout, lay);
    map.appendChild(zoom);

    var scale = 1;
    function setScale(v) {
      scale = Math.max(0.7, Math.min(2.4, v));
      layer.style.transform = 'scale(' + scale + ')';
    }
    zin.onclick = function () { o.tick(); setScale(scale + 0.35); };
    zout.onclick = function () { o.tick(); setScale(scale - 0.35); };
    lay.onclick = function () { o.tick(); map.classList.toggle('gmsat'); lay.classList.toggle('gsel'); };

    var bubble = null;
    pin.onclick = function (ev) {
      ev.stopPropagation(); o.tick();
      if (bubble) { bubble.remove(); bubble = null; return; }
      bubble = el('div', 'gmbub', T('Pizza House', 'পিজ্জা হাউস') + '<small>' + T('2.1 km · 24 minutes by road', '২.১ কিমি · রাস্তায় ২৪ মিনিট') + '</small>');
      map.appendChild(bubble);
      bubble.onclick = function () { o.tick(); o.toast(T('Directions started', 'ডিরেকশন শুরু হলো')); };
    };
    me.onclick = function (ev) { ev.stopPropagation(); o.tick(); o.toast(T('You are here', 'তুমি এখানে আছো')); };

    var foot = el('div', 'gfoot');
    [T('Directions', 'ডিরেকশন'), T('Places', 'জায়গা'), T('My location', 'আমার লোকেশন')].forEach(function (label, i) {
      var b = el('div', 'gb', label);
      b.onclick = function () {
        o.tick();
        if (i === 0) o.toast(T('Directions started', 'ডিরেকশন শুরু হলো'));
        if (i === 1) o.toast(T('Places near you', 'কাছের জায়গা'));
        if (i === 2) { setScale(1); o.toast(T('Centred on you', 'তোমার জায়গায় আনা হলো')); }
      };
      foot.appendChild(b);
    });
    root.appendChild(foot);
    setScale(1);
    return { back: function () { o.onExit && o.onExit(); return true; } };
  }

  /* ---------- Email ---------- */
  function email(host, o) {
    var L = o.lang === 'bn';
    var T = function (en, bn) { return L ? bn : en; };
    var MSGS = [
      { f: 'Office', a: '#2f6fb5', s: T('Shift roster for next week', 'পরের সপ্তাহের শিফট'), p: T('Attached is the roster, please confirm', 'রোস্টার সংযুক্ত, কনফার্ম করো'), t: now(20), u: 1 },
      { f: 'Bank', a: '#5d8f22', s: T('Statement ready', 'স্টেটমেন্ট তৈরি'), p: T('Your account statement is available', 'তোমার অ্যাকাউন্ট স্টেটমেন্ট তৈরি'), t: now(90), u: 1 },
      { f: 'Rafi', a: '#c8622a', s: T('Bike service', 'বাইকের সার্ভিস'), p: T('The workshop said Friday', 'ওয়ার্কশপ বলেছে শুক্রবার'), t: now(240), u: 0 },
      { f: 'Newsletter', a: '#8a8a8a', s: T('Weekly digest', 'সাপ্তাহিক ডাইজেস্ট'), p: T('Five stories you may have missed', 'তুমি হয়তো মিস করেছ এমন পাঁচটি খবর'), t: now(600), u: 0 }
    ];
    var root = el('div', 'gg'), top = el('div', 'gtop'), body = el('div', 'gbody');
    root.append(top, body); host.appendChild(root);
    var open = -1;

    function head() {
      top.innerHTML = '';
      if (open >= 0) {
        var bi = el('div', 'gi', '<svg viewBox="0 0 24 24"><path d="M15.5 3.5L7 12l8.5 8.5 1.4-1.4L9.8 12l7.1-7.1z"/></svg>');
        bi.onclick = function () { o.tick(); open = -1; list(); };
        top.appendChild(bi);
      }
      top.appendChild(el('div', 'gt', T('Email', 'ইমেইল')));
      if (open < 0) {
        var ri = el('div', 'gi', '<svg viewBox="0 0 24 24"><path d="M12 5V2L7 6l5 4V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7z"/></svg>');
        ri.onclick = function () {
          o.tick(); ri.style.transition = 'transform .8s linear'; ri.style.transform = 'rotate(360deg)';
          setTimeout(function () { ri.style.transition = 'none'; ri.style.transform = 'rotate(0deg)'; o.toast(T('Inbox updated', 'ইনবক্স আপডেট হলো')); }, 820);
        };
        top.appendChild(ri);
      }
    }
    function list() {
      head(); body.className = 'gbody glist'; body.innerHTML = '';
      MSGS.forEach(function (m, i) {
        var r = el('div', 'grow');
        r.append(av(m.a, m.f[0]));
        var meta = el('div', 'gmeta');
        meta.append(el('div', 'gfrom' + (m.u ? ' gunread' : ''), m.f), el('div', 'gsub' + (m.u ? ' gunread' : ''), m.s), el('div', 'gsnip', m.p));
        r.append(meta, el('div', 'gdate', m.t));
        r.onclick = function () { o.tick(); m.u = 0; open = i; msg(i); };
        body.appendChild(r);
      });
    }
    function msg(i) {
      head(); body.className = 'gbody gconv'; body.innerHTML = '';
      var m = MSGS[i];
      body.appendChild(el('div', 'gchead', '<b>' + m.s + '</b><span>' + m.f + ' · ' + m.t + '</span>'));
      body.appendChild(el('div', 'gmsg', '<div class="gm1">' + m.f + '</div>' + m.p + '. ' + T('Sent from the office account.', 'অফিস অ্যাকাউন্ট থেকে পাঠানো।')));
      var rp = el('div', 'greply');
      var inp = el('input'); inp.placeholder = T('Reply', 'উত্তর দাও');
      var send = el('button', '', T('Send', 'পাঠাও'));
      send.onclick = function () {
        if (!inp.value.trim()) { o.toast(T('Write something first', 'আগে কিছু লেখো')); return; }
        o.tick(); o.toast(T('Reply sent', 'উত্তর পাঠানো হলো')); inp.value = '';
      };
      rp.append(inp, send);
      body.appendChild(rp);
    }
    list();
    return {
      back: function () {
        if (open >= 0) { open = -1; list(); return true; }
        o.onExit && o.onExit(); return true;
      }
    };
  }

  return { market: market, gmail: gmail, maps: maps, email: email };
})();
