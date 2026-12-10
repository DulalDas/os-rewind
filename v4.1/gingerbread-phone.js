/* Android 2.3 Gingerbread Phone app. Dialer built from the real Gingerbread dialer in GSMArena's
   Nexus S review (gsmarena_024: four tabs with the active one in light grey, the number in a green
   bar, a dark keypad with the letters beside each digit, and one action bar holding the keypad
   toggle, the green handset and the backspace). Original note kept below:
   (four icon+label tabs with Phone lit green, dark rounded keys with the letters under the digits,
   a single green Call button below the keypad). The tab strip, contact list and contact page were
   checked against the real Android 2.2 screenshots in GSMArena's LG Optimus One P500 review. */
window.GingerbreadPhone = function (host, o) {
  o = o || {};
  var L = o.lang === 'bn';
  function T(en, bn) { return L ? bn : en; }
  var el = function (t, c, h) { var d = document.createElement(t); if (c) d.className = c; if (h != null) d.innerHTML = h; return d; };
  var CONTACTS = o.contacts || [];

  var IC = {
    phone: '<svg viewBox="0 0 24 24"><path d="M6.6 3h3l1.6 4-2 1.6a13 13 0 006.2 6.2l1.6-2 4 1.6v3c0 1.1-.9 2-2 2C10.6 19.4 4.6 13.4 4.6 5c0-1.1.9-2 2-2z"/></svg>',
    log: '<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 100 18 9 9 0 000-18zm0 2a7 7 0 110 14 7 7 0 010-14zm-1 3v5l4 2.4.9-1.5-3.4-2V8z"/></svg>',
    contacts: '<svg viewBox="0 0 24 24"><path d="M3 5h18v14H3zm2 2v10h14V7zm2.5 2.2a2 2 0 100 4 2 2 0 000-4zM6.4 15.4c.4-1.4 1.6-2.2 3.1-2.2s2.7.8 3.1 2.2zm7.6-5.6h4v1.6h-4zm0 3.2h4v1.6h-4z"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.9 6.4.6-4.8 4.3 1.4 6.2L12 16.8 6.4 20l1.4-6.2L3 9.5l6.4-.6z"/></svg>',
    handsetBlue: '<svg viewBox="0 0 24 24"><path d="M6.6 3h3l1.6 4-2 1.6a13 13 0 006.2 6.2l1.6-2 4 1.6v3c0 1.1-.9 2-2 2C10.6 19.4 4.6 13.4 4.6 5c0-1.1.9-2 2-2z"/></svg>',
    doc: '<svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6zm2 2v14h9V8h-3V5zm2 6h5v2h-5zm0 4h5v2h-5z"/></svg>',
    smile: '<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 100 18 9 9 0 000-18zm0 2a7 7 0 017 7 7 7 0 01-7 7 7 7 0 01-7-7 7 7 0 017-7zM8.5 9.5a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4zm7 0a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4zM7.5 14h9a4.5 4.5 0 01-9 0z"/></svg>',
    gmail: '<svg viewBox="0 0 24 24"><path d="M3 6h18v12H3zm2 2.6V16h2.4v-4.2L12 15l4.6-4.2V16H19V8.6l-7 6z"/></svg>',
    sms: '<svg viewBox="0 0 24 24"><path d="M3 5h18v11H8l-5 4z"/></svg>',
    bubble: '<svg viewBox="0 0 24 24"><path d="M4 4h16v11H9l-5 4zm3 3v2h10V7zm0 4v2h7v-2z"/></svg>'
  };

  var CSS = ''
    + '.gp{position:absolute;inset:0;background:#000;color:#fff;font-family:"DroidSans","Noto Sans Bengali",Arial,sans-serif;font-size:15px;display:flex;flex-direction:column}'
    + '.gp .tabs{flex:0 0 90px;display:flex;background:#222}'
    + '.gp .tabs div{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;font-size:22px;color:#c9c9c9;border-right:1px solid #141414;cursor:pointer;background:linear-gradient(#3a3a3a,#2a2a2a)}'
    + '.gp .tabs div:last-child{border-right:0}'
    + '.gp .tabs div svg{width:40px;height:40px;fill:#a8a8a8}'
    + '.gp .tabs div.on{background:linear-gradient(#d2d2d2,#a8a8a8);color:#fbfbfb;text-shadow:0 1px 1px rgba(0,0,0,.35)}'
    + '.gp .tabs div.on svg{fill:#8dc63f}'
    + '.gp .body{flex:1;overflow-y:auto;position:relative}'
    + '.gp .sect{background:#3d3d3d;color:#d9d9d9;font-size:12px;padding:2px 9px;letter-spacing:1px;border-bottom:1px solid #191919}'
    + '.gp .row{display:flex;align-items:center;gap:12px;padding:9px 9px;border-bottom:1px solid #1e1e1e;cursor:pointer}'
    + '.gp .row:active{background:#1d1d1d}'
    + '.gp .av{width:34px;height:34px;background:#3a3a3a;color:#eaeaea;display:flex;align-items:center;justify-content:center;font-size:14px;flex:0 0 auto}'
    + '.gp .nm{flex:1;color:#fff}'
    + '.gp .sub{color:#9a9a9a;font-size:12.5px;margin-top:2px}'
    + '.gp .handset{color:#7ac943;font-size:18px;padding:0 6px;cursor:pointer}'
    + '.gp .dial{background:#000;display:flex;flex-direction:column;height:100%;box-sizing:border-box}'
    + '.gp .field{flex:0 0 92px;background:#000;display:flex;align-items:center;padding:0 14px 0 20px;gap:10px;border-bottom:1px solid #141414}'
    + '.gp .field .num{flex:1;font-size:54px;color:#fff;letter-spacing:1px;line-height:1;white-space:nowrap;overflow:hidden;text-align:left}'
    + '.gp .del{flex:0 0 84px;height:52px;background:linear-gradient(#4a4a4a,#333);border:1px solid #1d1d1d;display:flex;align-items:center;justify-content:center;cursor:pointer;clip-path:polygon(16px 0,100% 0,100% 100%,16px 100%,0 50%)}'
    + '.gp .del svg{width:30px;height:30px;fill:#f2f2f2}'
    + '.gp .del:active{background:#5a5a5a}'
    + '.gp .pad{flex:1;display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:1fr;gap:12px 14px;padding:14px 16px 6px;background:#000}'
    + '.gp .pad button{background:linear-gradient(#3e3e3e,#2b2b2b);border:1px solid #1a1a1a;border-radius:8px;color:#fff;font-family:inherit;font-size:44px;line-height:1;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;box-shadow:inset 0 1px 0 #4c4c4c}'
    + '.gp .pad button small{font-size:17px;color:#bdbdbd;letter-spacing:.5px;line-height:1}'
    + '.gp .pad button small svg{width:20px;height:20px;fill:#bdbdbd;display:block}'
    + '.gp .pad button:active{background:linear-gradient(#585858,#3a3a3a)}'
    + '.gp .callrow{margin:8px 16px 16px;height:64px;border-radius:8px;background:linear-gradient(#43a047,#2e7d32);border:1px solid #1d5b22;display:flex;align-items:center;justify-content:center;gap:12px;color:#fff;font-size:26px;cursor:pointer;box-shadow:inset 0 1px 0 #6fcf74}'
    + '.gp .callrow svg{width:32px;height:32px;fill:#fff}'
    + '.gp .callrow:active{background:linear-gradient(#2e7d32,#1f5c24)}'
    + '.gp .qc{position:absolute;background:#f7f7f7;border:1px solid #9a9a9a;border-radius:6px;z-index:6;box-shadow:0 2px 6px rgba(0,0,0,.55)}'
    + '.gp .qc .arrow{position:absolute;top:-8px;width:0;height:0;border-left:8px solid transparent;border-right:8px solid transparent;border-bottom:8px solid #f7f7f7;filter:drop-shadow(0 -1px 0 #9a9a9a)}'
    + '.gp .qc .btns{display:flex}'
    + '.gp .qc .btns div{flex:1;display:flex;align-items:center;justify-content:center;padding:11px 0;cursor:pointer;border-right:1px solid #d0d0d0}'
    + '.gp .qc .btns div:last-child{border-right:0}'
    + '.gp .qc .btns svg{width:21px;height:21px;fill:currentColor}'
    + '.gp .hdr{display:flex;align-items:center;gap:10px;padding:10px;background:linear-gradient(#e2e2e2,#bdbdbd);color:#1c1c1c;border-bottom:1px solid #8d8d8d}'
    + '.gp .hdr .av{width:52px;height:52px;font-size:18px;background:#8e9aa6;color:#fff}'
    + '.gp .hdr .nm{color:#fff;font-size:17px;text-shadow:0 1px 1px rgba(0,0,0,.35)}'
    + '.gp .hdr .star{color:#5a5a5a;font-size:19px;cursor:pointer;padding:0 4px}'
    + '.gp .hdr .star.on{color:#e0a300}'
    + '.gp .act{display:flex;align-items:stretch;background:#000;color:#fff;border-bottom:1px solid #262626;overflow:hidden}'
    + '.gp .act .lab{flex:1;padding:11px 10px}'
    + '.gp .act .lab small{display:block;color:#9a9a9a;font-size:12px;margin-top:2px}'
    + '.gp .act .ib{width:52px;flex:0 0 52px;align-self:stretch;display:flex;align-items:center;justify-content:center;border-left:1px solid #2e2e2e;cursor:pointer;background:none;border-radius:0;margin:0;padding:0}'
    + '.gp .act .ib svg{width:20px;height:20px;fill:currentColor}'
    + '.gp .grid2{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:#c9c9c9;margin-top:10px}'
    + '.gp .grid2 div{background:#f4f4f4;color:#222;text-align:center;padding:13px 0;font-size:12.5px;cursor:pointer}'
    + '.gp .grid2 div i{display:block;font-size:19px;margin-bottom:5px;color:#5f5f5f;font-style:normal}'
    + '.gp .calling{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px}'
    + '.gp .calling .who{font-size:22px}'
    + '.gp .calling .no{font-size:26px;color:#cfcfcf}'
    + '.gp .calling .st{color:#7ac943;font-size:14px}'
    + '.gp .calling button{margin-top:18px;padding:10px 26px;border:1px solid #111;background:linear-gradient(#b04a4a,#6d1d1d);color:#ffe3e3;font-family:inherit;font-size:15px;cursor:pointer}'
    + '.gp .note{color:#9a9a9a;font-size:12px;padding:10px}'
    /* Gingerbread dialer, per the Nexus S review */
    + '.gp .tabs{background:#0d0d0d;border-bottom:1px solid #6f6f6f}'
    + '.gp .tabs div{background:#0d0d0d;color:#ededed;font-size:14px}'
    + '.gp .tabs div.on{background:#959595;color:#fff;text-shadow:none}'
    + '.gp .tabs div.on svg{fill:#fff}'
    + '.gp .tabs div svg{width:30px;height:30px;fill:#c8c8c8}'
    + '.gp .dial{background:#000;display:flex;flex-direction:column;height:100%}'
    + '.gp .field{flex:0 0 auto;margin:12px 14px 0;height:54px;background:linear-gradient(#93bd2d,#6f9a1d);border:1px solid #5c8417;display:flex;align-items:center;justify-content:center;padding:0 10px;gap:0}'
    + '.gp .field .num{font-size:30px;color:#fff;letter-spacing:1px;text-align:center;flex:1}'
    + '.gp .field .del{display:none}'
    + '.gp .pad{flex:0 0 auto;display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:106px;align-content:start;gap:0;padding:0;background:#000}'
    + '.gp .pad button{background:#000;border:0;border-bottom:1px solid #3a3a3a;border-right:1px solid #3a3a3a;border-radius:0;box-shadow:none;color:#fff;font-size:38px;line-height:1;display:flex;flex-direction:row;align-items:baseline;justify-content:center;gap:7px;cursor:pointer}'
    + '.gp .pad button:nth-child(3n){border-right:0}'
    + '.gp .pad button small{font-size:13px;color:#b9b9b9;letter-spacing:.6px}'
    + '.gp .pad button small svg{width:16px;height:16px;fill:#b9b9b9}'
    + '.gp .pad button:active{background:#1c1c1c}'
    + '.gp .actbar{flex:0 0 auto;margin:16px auto 0;width:70%;height:44px;display:flex;background:#2b2b2b;border:1px solid #101010;border-radius:2px;overflow:hidden}'
    + '.gp .actbar .ab{flex:1;display:flex;align-items:center;justify-content:center;border-right:1px solid #141414;cursor:pointer}'
    + '.gp .actbar .ab:last-child{border-right:0}'
    + '.gp .actbar svg{width:24px;height:24px;fill:#dcdcdc}'
    + '.gp .actbar .call svg{width:30px;height:30px;fill:#8dc63f}'
    + '.gp .actbar .ab:active{background:#3a3a3a}';
  if (!document.getElementById('gpCSS')) { var st = el('style'); st.id = 'gpCSS'; st.textContent = CSS; document.head.appendChild(st); }

  var root = el('div', 'gp');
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
      var field = el('div', 'field');
      var num = el('div', 'num', state.num || '');
      var cDel = el('div', 'del', '<svg viewBox="0 0 24 24"><path d="M8 4h13v16H8L2 12zm3.6 3.4L9.4 9.6 11.8 12l-2.4 2.4 2.2 2.2L14 14.2l2.4 2.4 2.2-2.2L16.2 12l2.4-2.4-2.2-2.2L14 9.8z"/></svg>');
      field.append(num, cDel);
      wrap.appendChild(field);
      var pad = el('div', 'pad');
      var VM = '';
      [['1', VM], ['2', '<small>ABC</small>'], ['3', '<small>DEF</small>'], ['4', '<small>GHI</small>'], ['5', '<small>JKL</small>'], ['6', '<small>MNO</small>'], ['7', '<small>PQRS</small>'], ['8', '<small>TUV</small>'], ['9', '<small>WXYZ</small>'], ['*', ''], ['0', '<small>+</small>'], ['#', '']].forEach(function (k) {
        var b = el('button', '', k[0] + k[1]);
        b.onclick = function () { state.num += k[0]; num.textContent = state.num; if (o.tick) o.tick(); };
        pad.appendChild(b);
      });
      wrap.appendChild(pad);
      var VM2 = '<svg viewBox="0 0 24 24"><circle cx="7" cy="9" r="2.6"/><circle cx="15" cy="9" r="2.6"/><circle cx="7" cy="16" r="2.6"/><circle cx="15" cy="16" r="2.6"/></svg>';
      var DEL = '<svg viewBox="0 0 24 24"><path d="M8 4h13v16H8L2 12zm3.6 3.4L9.4 9.6 11.8 12l-2.4 2.4 2.2 2.2L14 14.2l2.4 2.4 2.2-2.2L16.2 12l2.4-2.4-2.2-2.2L14 9.8z"/></svg>';
      var bar = el('div', 'actbar', '<div class="ab" data-a="pad">' + VM2 + '</div>'
        + '<div class="ab call" data-a="call">' + IC.phone + '</div>'
        + '<div class="ab" data-a="del">' + DEL + '</div>');
      bar.querySelectorAll('.ab').forEach(function (x) {
        x.onclick = function () {
          var a = x.getAttribute('data-a');
          if (a === 'call') { if (state.num) call({ name: state.num, number: state.num }); }
          else if (a === 'del') { state.num = state.num.slice(0, -1); num.textContent = state.num; }
          else if (o.tick) o.tick();
        };
      });
      wrap.appendChild(bar);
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
