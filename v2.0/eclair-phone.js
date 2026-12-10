/* Android 2.0/2.1 Eclair Phone app. Built to GSMArena's Nexus One (2.1) screenshots e009-e011:
   four icon+label tab cells with the active one inverted, A-Z banded contact list, floating
   quick-contact panel with its pointer arrow, light contact page with the white 2x2 grid. */
window.EclairPhone = function (host, o) {
  o = o || {};
  var L = o.lang === 'bn';
  function T(en, bn) { return L ? bn : en; }
  var el = function (t, c, h) { var d = document.createElement(t); if (c) d.className = c; if (h != null) d.innerHTML = h; return d; };
  var CONTACTS = o.contacts || [];

  var IC = {
    phone: '<svg viewBox="0 0 24 24"><path d="M6.6 3h3l1.6 4-2 1.6a13 13 0 006.2 6.2l1.6-2 4 1.6v3c0 1.1-.9 2-2 2C10.6 19.4 4.6 13.4 4.6 5c0-1.1.9-2 2-2z"/></svg>',
    log: '<svg viewBox="0 0 24 24"><path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h10v2H4z"/></svg>',
    contacts: '<svg viewBox="0 0 24 24"><path d="M3 5h4v14H3zm5 0h13v14H8zm2 2v10h9V7z"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.9 6.4.6-4.8 4.3 1.4 6.2L12 16.8 6.4 20l1.4-6.2L3 9.5l6.4-.6z"/></svg>',
    handsetBlue: '<svg viewBox="0 0 24 24"><path d="M6.6 3h3l1.6 4-2 1.6a13 13 0 006.2 6.2l1.6-2 4 1.6v3c0 1.1-.9 2-2 2C10.6 19.4 4.6 13.4 4.6 5c0-1.1.9-2 2-2z"/></svg>',
    doc: '<svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6zm2 2v14h9V8h-3V5zm2 6h5v2h-5zm0 4h5v2h-5z"/></svg>',
    smile: '<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 100 18 9 9 0 000-18zm0 2a7 7 0 017 7 7 7 0 01-7 7 7 7 0 01-7-7 7 7 0 017-7zM8.5 9.5a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4zm7 0a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4zM7.5 14h9a4.5 4.5 0 01-9 0z"/></svg>',
    gmail: '<svg viewBox="0 0 24 24"><path d="M3 6h18v12H3zm2 2.6V16h2.4v-4.2L12 15l4.6-4.2V16H19V8.6l-7 6z"/></svg>',
    sms: '<svg viewBox="0 0 24 24"><path d="M3 5h18v11H8l-5 4z"/></svg>',
    bubble: '<svg viewBox="0 0 24 24"><path d="M4 4h16v11H9l-5 4zm3 3v2h10V7zm0 4v2h7v-2z"/></svg>'
  };

  var CSS = ''
    + '.ec{position:absolute;inset:0;background:#000;color:#fff;font-family:"DroidSans","Noto Sans Bengali",Arial,sans-serif;font-size:15px;display:flex;flex-direction:column}'
    + '.ec .tabs{display:flex;background:#2f2f2f}'
    + '.ec .tabs div{flex:1;display:flex;flex-direction:column;align-items:center;gap:5px;padding:16px 0 14px;font-size:12.5px;color:#cfcfcf;border-right:1px solid #171717;cursor:pointer}'
    + '.ec .tabs div:last-child{border-right:0}'
    + '.ec .tabs div svg{width:22px;height:22px;fill:#d2d2d2}'
    + '.ec .tabs div.on{background:#c9c9c9;color:#1b1b1b}'
    + '.ec .tabs div.on svg{fill:#1b1b1b}'
    + '.ec .body{flex:1;overflow-y:auto;position:relative}'
    + '.ec .sect{background:#3d3d3d;color:#d9d9d9;font-size:12px;padding:2px 9px;letter-spacing:1px;border-bottom:1px solid #191919}'
    + '.ec .row{display:flex;align-items:center;gap:12px;padding:9px 9px;border-bottom:1px solid #1e1e1e;cursor:pointer}'
    + '.ec .row:active{background:#1d1d1d}'
    + '.ec .av{width:34px;height:34px;background:#3a3a3a;color:#eaeaea;display:flex;align-items:center;justify-content:center;font-size:14px;flex:0 0 auto}'
    + '.ec .nm{flex:1;color:#fff}'
    + '.ec .sub{color:#9a9a9a;font-size:12.5px;margin-top:2px}'
    + '.ec .handset{color:#7ac943;font-size:18px;padding:0 6px;cursor:pointer}'
    + '.ec .pad{display:grid;grid-template-columns:repeat(3,1fr);gap:2px;padding:6px;background:#111}'
    + '.ec .pad button{height:52px;background:linear-gradient(#3a3a3a,#242424);border:1px solid #111;color:#fff;font-size:21px;font-family:inherit;cursor:pointer}'
    + '.ec .pad button small{display:block;font-size:9px;color:#9a9a9a;letter-spacing:1px;margin-top:-2px}'
    + '.ec .pad button:active{background:#4a4a4a}'
    + '.ec .dial{background:#000;display:flex;flex-direction:column;min-height:100%;box-sizing:border-box}'
    + '.ec .field{height:96px;background:linear-gradient(#454545,#2e2e2e 45%,#1b1b1b 90%,#131313);border-bottom:1px solid #0a0a0a;box-shadow:inset 0 1px 0 #555;display:flex;align-items:center;justify-content:center;font-size:23px;color:#fff;letter-spacing:1px}'
    + '.ec .pad{display:grid;grid-template-columns:repeat(3,1fr);gap:13px 20px;padding:14px 18px 10px;background:#000}'
    + '.ec .pad button{height:70px;background:linear-gradient(#383838,#262626 60%,#1f1f1f);border:1px solid #151515;border-radius:6px;color:#fff;font-family:inherit;font-size:26px;cursor:pointer;display:flex;align-items:baseline;justify-content:flex-start;padding-left:16px;gap:8px;box-shadow:inset 0 1px 0 #454545}'
    + '.ec .pad button small{font-size:10.5px;color:#bdbdbd;letter-spacing:1px}'
    + '.ec .pad button:active{background:linear-gradient(#5c5c5c,#333)}'
    + '.ec .capsule{margin:6px 10px 12px;margin-top:auto;display:flex;align-items:stretch;background:linear-gradient(#4a4a4a,#242424);border:1px solid #111;border-radius:26px;height:52px;box-shadow:inset 0 1px 0 #5e5e5e}'
    + '.ec .capsule div{flex:1;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#e6e6e6}'
    + '.ec .capsule div+div{border-left:1px solid #1c1c1c}'
    + '.ec .capsule svg{width:24px;height:24px;fill:currentColor}'
    + '.ec .capsule .go svg{fill:#8cc63f;width:28px;height:28px}'
    + '.ec .qc{position:absolute;background:#f7f7f7;border:1px solid #9a9a9a;border-radius:6px;z-index:6;box-shadow:0 2px 6px rgba(0,0,0,.55)}'
    + '.ec .qc .arrow{position:absolute;top:-8px;width:0;height:0;border-left:8px solid transparent;border-right:8px solid transparent;border-bottom:8px solid #f7f7f7;filter:drop-shadow(0 -1px 0 #9a9a9a)}'
    + '.ec .qc .btns{display:flex}'
    + '.ec .qc .btns div{flex:1;display:flex;align-items:center;justify-content:center;padding:11px 0;cursor:pointer;border-right:1px solid #d0d0d0}'
    + '.ec .qc .btns div:last-child{border-right:0}'
    + '.ec .qc .btns svg{width:21px;height:21px;fill:currentColor}'
    + '.ec .hdr{display:flex;align-items:center;gap:10px;padding:10px;background:linear-gradient(#e2e2e2,#bdbdbd);color:#1c1c1c;border-bottom:1px solid #8d8d8d}'
    + '.ec .hdr .av{width:52px;height:52px;font-size:18px;background:#8e9aa6;color:#fff}'
    + '.ec .hdr .nm{color:#fff;font-size:17px;text-shadow:0 1px 1px rgba(0,0,0,.35)}'
    + '.ec .hdr .star{color:#5a5a5a;font-size:19px;cursor:pointer;padding:0 4px}'
    + '.ec .hdr .star.on{color:#e0a300}'
    + '.ec .act{display:flex;align-items:stretch;background:#000;color:#fff;border-bottom:1px solid #262626;overflow:hidden}'
    + '.ec .act .lab{flex:1;padding:11px 10px}'
    + '.ec .act .lab small{display:block;color:#9a9a9a;font-size:12px;margin-top:2px}'
    + '.ec .act .ib{width:52px;flex:0 0 52px;align-self:stretch;display:flex;align-items:center;justify-content:center;border-left:1px solid #2e2e2e;cursor:pointer;background:none;border-radius:0;margin:0;padding:0}'
    + '.ec .act .ib svg{width:20px;height:20px;fill:currentColor}'
    + '.ec .grid2{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:#c9c9c9;margin-top:10px}'
    + '.ec .grid2 div{background:#f4f4f4;color:#222;text-align:center;padding:13px 0;font-size:12.5px;cursor:pointer}'
    + '.ec .grid2 div i{display:block;font-size:19px;margin-bottom:5px;color:#5f5f5f;font-style:normal}'
    + '.ec .calling{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px}'
    + '.ec .calling .who{font-size:22px}'
    + '.ec .calling .no{font-size:26px;color:#cfcfcf}'
    + '.ec .calling .st{color:#7ac943;font-size:14px}'
    + '.ec .calling button{margin-top:18px;padding:10px 26px;border:1px solid #111;background:linear-gradient(#b04a4a,#6d1d1d);color:#ffe3e3;font-family:inherit;font-size:15px;cursor:pointer}'
    + '.ec .note{color:#9a9a9a;font-size:12px;padding:10px}';
  if (!document.getElementById('ecCSS')) { var st = el('style'); st.id = 'ecCSS'; st.textContent = CSS; document.head.appendChild(st); }

  var root = el('div', 'ec');
  var tabs = el('div', 'tabs');
  var body = el('div', 'body');
  root.append(tabs, body);
  host.innerHTML = ''; host.appendChild(root);

  var state = { tab: 'phone', num: '', star: {}, calls: o.calls || [
    { n: 'Duck Dodgers', t: '23:01', k: 'out' }, { n: 'Mom', t: '22:14', k: 'in' }, { n: 'Johnny Bravo', t: '21:02', k: 'missed' }
  ] };

  var TABS = [['phone', T('Phone', 'ফোন'), IC.phone], ['calls', T('Call log', 'কল লগ'), IC.log], ['contacts', T('Contacts', 'কন্টাক্ট'), IC.contacts], ['fav', T('Favorites', 'ফেভারিট'), IC.star]];

  function paintTabs() {
    tabs.innerHTML = '';
    TABS.forEach(function (t) {
      var d = el('div', state.tab === t[0] ? 'on' : '', t[2] + '<span>' + t[1] + '</span>');
      d.onclick = function () { state.tab = t[0]; render(); };
      tabs.appendChild(d);
    });
  }

  function initials(n) { return n.split(' ').map(function (w) { return w[0]; }).slice(0, 2).join('').toUpperCase(); }

  function quick(c, rowEl) {
    var old = root.querySelector('.qc'); if (old) old.remove();
    var q = el('div', 'qc');
    q.innerHTML = '<div class="arrow"></div><div class="btns">'
      + '<div data-a="call" style="color:#2f6fb5">' + IC.handsetBlue + '</div>'
      + '<div data-a="doc" style="color:#3a3a3a">' + IC.doc + '</div>'
      + '<div data-a="chat" style="color:#3f9b2d">' + IC.smile + '</div>'
      + '<div data-a="mail" style="color:#c0362c">' + IC.gmail + '</div></div>';
    root.appendChild(q);
    var br = body.getBoundingClientRect(), rr = rowEl.getBoundingClientRect(), qr = q.getBoundingClientRect();
    var top = rr.bottom - br.top - 2;
    if (top + qr.height > body.clientHeight - 4) top = rr.top - br.top - qr.height + 2;
    q.style.top = Math.max(2, top) + 'px';
    q.style.left = '10px'; q.style.right = '10px';
    var ax = rr.left - br.left + 26;
    var ar = q.querySelector('.arrow'); ar.style.left = Math.max(10, ax - 8) + 'px';
    q.querySelectorAll('.btns div').forEach(function (b) {
      b.onclick = function (ev) {
        ev.stopPropagation();
        var a = b.getAttribute('data-a'); q.remove();
        if (a === 'call') call(c);
        else if (a === 'mail') { if (o.onMessage) o.onMessage(c, 'gmail'); }
        else if (a === 'chat') { if (o.onMessage) o.onMessage(c, 'chat'); }
        else if (o.toast) o.toast(c.name);
      };
    });
    setTimeout(function () {
      root.addEventListener('click', function once(e) { if (!q.contains(e.target)) { q.remove(); root.removeEventListener('click', once); } });
    }, 0);
  }

  function call(c) {
    body.innerHTML = '';
    var d = el('div', 'calling');
    d.innerHTML = '<div class="who">' + (c.name || c.number) + '</div><div class="no">' + (c.number || '') + '</div><div class="st">' + T('Calling\u2026', 'কল হচ্ছে\u2026') + '</div>';
    var end = el('button', '', T('End call', 'কল শেষ'));
    end.onclick = function () { render(); };
    d.appendChild(end); body.appendChild(d);
    if (o.onCall) o.onCall(c.number, c.name);
  }

  function contactPage(c) {
    body.innerHTML = '';
    var h = el('div', 'hdr');
    h.innerHTML = '<div class="av">' + initials(c.name) + '</div><div class="nm">' + c.name + '</div>'
      + '<div class="star' + (state.star[c.name] ? ' on' : '') + '">&#9733;</div>';
    h.querySelector('.star').onclick = function () { state.star[c.name] = !state.star[c.name]; contactPage(c); };
    body.appendChild(h);
    var a1 = el('div', 'act', '<div class="lab">' + T('Call mobile', 'মোবাইলে কল') + '<small>' + (c.number || '') + '</small></div>'
      + '<div class="ib" data-a="call" style="color:#8cc63f">' + IC.handsetBlue + '</div>'
      + '<div class="ib" data-a="sms" style="color:#d8d8d8">' + IC.bubble + '</div>');
    a1.querySelectorAll('.ib').forEach(function (b) {
      b.onclick = function () {
        if (b.getAttribute('data-a') === 'call') call(c);
        else if (o.onMessage) o.onMessage(c, 'chat');
      };
    });
    var a2 = el('div', 'act', '<div class="lab">' + T('Email other', 'ইমেইল') + '<small>' + (c.email || (c.name.split(' ')[0].toLowerCase() + '@gmail.com')) + '</small></div>'
      + '<div class="ib" data-a="mail" style="color:#c0362c">' + IC.gmail + '</div>');
    a2.querySelector('.ib').onclick = function () { if (o.onMessage) o.onMessage(c, 'gmail'); };
    body.append(a1, a2);
    var g = el('div', 'grid2');
    [['&#9998;', T('Edit contact', 'এডিট')], ['&#10150;', T('Share', 'শেয়ার')], ['&#9881;', T('Options', 'অপশন')], ['&#128465;', T('Delete contact', 'মুছো')]].forEach(function (p) {
      var d = el('div', '', '<i>' + p[0] + '</i>' + p[1]);
      d.onclick = function () { if (o.toast) o.toast(p[1]); };
      g.appendChild(d);
    });
    body.appendChild(g);
  }

  function render() {
    paintTabs();
    root.querySelectorAll('.qc').forEach(function (n) { n.remove(); });
    if (state.tab === 'phone') {
      body.innerHTML = '';
      var wrap = el('div', 'dial');
      var num = el('div', 'field', state.num || '&nbsp;');
      wrap.appendChild(num);
      var pad = el('div', 'pad');
      [['1', ''], ['2', 'ABC'], ['3', 'DEF'], ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'], ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ'], ['*', ''], ['0', '+'], ['#', '']].forEach(function (k) {
        var b = el('button', '', k[0] + (k[1] ? '<small>' + k[1] + '</small>' : ''));
        b.onclick = function () { state.num += k[0]; num.innerHTML = state.num; if (o.tick) o.tick(); };
        pad.appendChild(b);
      });
      wrap.appendChild(pad);
      var cap = el('div', 'capsule');
      var cPause = el('div', '', '<svg viewBox="0 0 24 24"><circle cx="8" cy="12" r="3.2"/><circle cx="16" cy="12" r="3.2"/></svg>');
      var cGo = el('div', 'go', '<svg viewBox="0 0 24 24"><path d="M6.6 3h3l1.6 4-2 1.6a13 13 0 006.2 6.2l1.6-2 4 1.6v3c0 1.1-.9 2-2 2C10.6 19.4 4.6 13.4 4.6 5c0-1.1.9-2 2-2z"/></svg>');
      var cDel = el('div', '', '<svg viewBox="0 0 24 24"><path d="M8 5h13v14H8l-6-7zm3 3.4L8.6 12 11 15.6h7.6V8.4z"/></svg>');
      cPause.onclick = function () { state.num += '00'; num.innerHTML = state.num; if (o.tick) o.tick(); };
      cDel.onclick = function () { state.num = state.num.slice(0, -1); num.innerHTML = state.num || '&nbsp;'; };
      cGo.onclick = function () { if (!state.num) return; call({ name: state.num, number: state.num }); };
      cap.append(cPause, cGo, cDel);
      wrap.appendChild(cap);
      body.appendChild(wrap);
      return;
    }
    if (state.tab === 'calls') {
      body.innerHTML = '';
      state.calls.forEach(function (c0) {
        var r = el('div', 'row', '<div class="av">' + initials(c0.n) + '</div><div class="nm">' + c0.n + '<div class="sub">' + c0.t + ' \u00b7 ' + c0.k + '</div></div><div class="handset">&#9990;</div>');
        r.querySelector('.handset').onclick = function (e) { e.stopPropagation(); call({ name: c0.n, number: '555-0100' }); };
        r.onclick = function () { call({ name: c0.n, number: '555-0100' }); };
        body.appendChild(r);
      });
      return;
    }
    var list = state.tab === 'fav' ? CONTACTS.filter(function (c) { return state.star[c.name]; }) : CONTACTS;
    body.innerHTML = '';
    if (!list.length) body.appendChild(el('div', 'note', T('No favorites yet. Tap the star on a contact.', 'এখনো ফেভারিট নেই। কন্টাক্টে তারা চাপো।')));
    var last = '';
    list.forEach(function (c) {
      var letter = (c.name[0] || '#').toUpperCase();
      if (letter !== last && state.tab !== 'fav') { body.appendChild(el('div', 'sect', letter)); last = letter; }
      var r = el('div', 'row', '<div class="av">' + initials(c.name) + '</div><div class="nm">' + c.name + '</div>');
      r.onclick = function () { quick(c, r); };
      r.querySelector('.av').onclick = function (e) { e.stopPropagation(); contactPage(c); };
      r.querySelector('.nm').ondblclick = function () { contactPage(c); };
      body.appendChild(r);
    });
  }

  render();
  return { back: function () { if (o.onExit) o.onExit(); return true; } };
};
