/* Android 2.0/2.1 Eclair Phone app. Built to GSMArena's Nexus One (2.1) screenshots:
   four tabs, A-Z sectioned contact list, quick-contact bar, contact page with the 2x2 action grid.
   Era rules: black ground, thin grey rules, square avatars, no rounded cards, no drop shadows. */
window.EclairPhone = function (host, o) {
  o = o || {};
  var L = o.lang === 'bn';
  function T(en, bn) { return L ? bn : en; }
  var el = function (tag, cls, html) { var d = document.createElement(tag); if (cls) d.className = cls; if (html != null) d.innerHTML = html; return d; };
  var CONTACTS = o.contacts || [];

  var CSS = ''
    + '.ec{position:absolute;inset:0;background:#000;color:#fff;font-size:15px;display:flex;flex-direction:column}'
    + '.ec .tabs{display:flex;background:#1b1b1b;border-bottom:1px solid #333}'
    + '.ec .tabs div{flex:1;text-align:center;padding:9px 0;font-size:12.5px;color:#9a9a9a;border-right:1px solid #2a2a2a;cursor:pointer}'
    + '.ec .tabs div:last-child{border-right:0}'
    + '.ec .tabs div.on{color:#fff;background:#2c2c2c}'
    + '.ec .body{flex:1;overflow-y:auto;position:relative}'
    + '.ec .sect{background:#1b1b1b;color:#cfcfcf;font-size:12px;padding:3px 10px;border-top:1px solid #2a2a2a;border-bottom:1px solid #2a2a2a}'
    + '.ec .row{display:flex;align-items:center;gap:10px;padding:9px 10px;border-bottom:1px solid #1e1e1e;cursor:pointer}'
    + '.ec .row:active{background:#1d1d1d}'
    + '.ec .av{width:34px;height:34px;background:#333;color:#fff;display:flex;align-items:center;justify-content:center;font-size:14px;flex:0 0 auto}'
    + '.ec .nm{flex:1;color:#fff}'
    + '.ec .sub{color:#9a9a9a;font-size:12.5px;margin-top:2px}'
    + '.ec .handset{color:#7ac943;font-size:18px;padding:0 6px;cursor:pointer}'
    + '.ec .pad{display:grid;grid-template-columns:repeat(3,1fr);gap:2px;padding:6px;background:#111}'
    + '.ec .pad button{height:52px;background:linear-gradient(#3a3a3a,#242424);border:1px solid #111;color:#fff;font-size:21px;font-family:inherit;cursor:pointer}'
    + '.ec .pad button small{display:block;font-size:9px;color:#9a9a9a;letter-spacing:1px;margin-top:-2px}'
    + '.ec .pad button:active{background:#4a4a4a}'
    + '.ec .num{background:#0b0b0b;color:#fff;font-size:22px;text-align:center;padding:8px 10px;min-height:30px;border-bottom:1px solid #222}'
    + '.ec .callbar{display:flex;gap:6px;padding:8px}'
    + '.ec .callbar button{flex:1;height:42px;border:1px solid #111;background:linear-gradient(#5cae3c,#2f6d18);color:#eaffdc;font-size:15px;font-family:inherit;cursor:pointer}'
    + '.ec .callbar button.gh{background:linear-gradient(#3a3a3a,#242424);color:#ddd}'
    + '.ec .qc{position:absolute;left:0;right:0;bottom:0;background:#f4f4f4;color:#222;border-top:1px solid #999;z-index:5}'
    + '.ec .qc .h{display:flex;align-items:center;gap:9px;padding:9px 10px;border-bottom:1px solid #ccc;font-size:15px}'
    + '.ec .qc .h .av{background:#5a7fa8;color:#fff}'
    + '.ec .qc .btns{display:flex}'
    + '.ec .qc .btns div{flex:1;text-align:center;padding:11px 0;cursor:pointer;border-right:1px solid #ccc;color:#444}'
    + '.ec .qc .btns div:last-child{border-right:0}'
    + '.ec .qc .btns svg{width:20px;height:20px;fill:#444}'
    + '.ec .card{padding:12px 10px;border-bottom:1px solid #262626}'
    + '.ec .card .top{display:flex;align-items:center;gap:10px}'
    + '.ec .card .av{width:52px;height:52px;font-size:18px}'
    + '.ec .star{color:#9a9a9a;font-size:18px;padding:0 4px;cursor:pointer}'
    + '.ec .star.on{color:#f5c542}'
    + '.ec .line{display:flex;align-items:center;gap:10px;padding:11px 10px;border-bottom:1px solid #1e1e1e}'
    + '.ec .line .g{color:#7ac943;font-size:18px;cursor:pointer}'
    + '.ec .grid2{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:#2a2a2a;margin-top:10px}'
    + '.ec .grid2 div{background:#1b1b1b;text-align:center;padding:14px 0;font-size:12.5px;color:#ddd;cursor:pointer}'
    + '.ec .grid2 div i{display:block;font-size:19px;margin-bottom:5px;color:#cfcfcf}'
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

  var TABS = [['phone', T('Phone', 'ফোন')], ['calls', T('Call log', 'কল লগ')], ['contacts', T('Contacts', 'কন্টাক্ট')], ['fav', T('Favorites', 'ফেভারিট')]];

  function paintTabs() {
    tabs.innerHTML = '';
    TABS.forEach(function (t) {
      var d = el('div', state.tab === t[0] ? 'on' : '', t[1]);
      d.onclick = function () { state.tab = t[0]; render(); };
      tabs.appendChild(d);
    });
  }

  function initials(n) { return n.split(' ').map(function (w) { return w[0]; }).slice(0, 2).join('').toUpperCase(); }

  function quick(c) {
    var q = el('div', 'qc');
    q.innerHTML = '<div class="h"><div class="av">' + initials(c.name) + '</div><div>' + c.name + '</div></div>'
      + '<div class="btns"><div data-a="call"><svg viewBox="0 0 24 24"><path d="M6.6 3h3l1.6 4-2 1.6a13 13 0 006.2 6.2l1.6-2 4 1.6v3c0 1.1-.9 2-2 2C10.6 19.4 4.6 13.4 4.6 5c0-1.1.9-2 2-2z"/></svg></div><div data-a="sms"><svg viewBox="0 0 24 24"><path d="M3 5h18v11H8l-5 4z"/></svg></div><div data-a="chat"><svg viewBox="0 0 24 24"><path d="M4 4h16v10H9l-5 4zm4 4v2h8V8zm0 4v2h5v-2z"/></svg></div><div data-a="mail"><svg viewBox="0 0 24 24"><path d="M3 5h18v14H3zm2 2v.7l7 4.6 7-4.6V7l-7 4.6z"/></svg></div></div>';
    body.appendChild(q);
    q.querySelectorAll('.btns div').forEach(function (b) {
      b.onclick = function (ev) {
        ev.stopPropagation();
        var a = b.getAttribute('data-a');
        q.remove();
        if (a === 'call') call(c);
        else if (o.onMessage && (a === 'sms' || a === 'chat')) o.onMessage(c);
        else if (o.toast) o.toast(c.name + ' \u00b7 ' + (c.email || ''));
      };
    });
    setTimeout(function () { root.addEventListener('click', function once(e) { if (!q.contains(e.target)) { q.remove(); root.removeEventListener('click', once); } }); }, 0);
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
    var card = el('div', 'card');
    card.innerHTML = '<div class="top"><div class="av">' + initials(c.name) + '</div><div class="nm">' + c.name + '</div>'
      + '<div class="star' + (state.star[c.name] ? ' on' : '') + '">&#9733;</div></div>';
    card.querySelector('.star').onclick = function () { state.star[c.name] = !state.star[c.name]; contactPage(c); };
    body.appendChild(card);
    var l1 = el('div', 'line', '<div style="flex:1"><div>Call mobile</div><div class="sub">' + (c.number || '') + '</div></div><div class="g">&#9990;</div>');
    l1.querySelector('.g').onclick = function () { call(c); };
    var l2 = el('div', 'line', '<div style="flex:1"><div>Email other</div><div class="sub">' + (c.email || (c.name.split(' ')[0].toLowerCase() + '@gmail.com')) + '</div></div><div class="g">&#9993;</div>');
    l2.querySelector('.g').onclick = function () { if (o.toast) o.toast('Gmail'); };
    body.append(l1, l2);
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
    if (state.tab === 'phone') {
      body.innerHTML = '';
      var num = el('div', 'num', state.num || '&nbsp;');
      body.appendChild(num);
      var pad = el('div', 'pad');
      [['1', ''], ['2', 'ABC'], ['3', 'DEF'], ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'], ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ'], ['*', ''], ['0', '+'], ['#', '']].forEach(function (k) {
        var b = el('button', '', k[0] + (k[1] ? '<small>' + k[1] + '</small>' : ''));
        b.onclick = function () { state.num += k[0]; num.innerHTML = state.num; if (o.tick) o.tick(); };
        pad.appendChild(b);
      });
      body.appendChild(pad);
      var bar = el('div', 'callbar');
      var c1 = el('button', '', T('Call', 'কল'));
      var c2 = el('button', 'gh', '&#9003;');
      c1.onclick = function () { if (!state.num) return; call({ name: state.num, number: state.num }); };
      c2.onclick = function () { state.num = state.num.slice(0, -1); num.innerHTML = state.num || '&nbsp;'; };
      bar.append(c1, c2); body.appendChild(bar);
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
      var r = el('div', 'row', '<div class="av">' + initials(c.name) + '</div><div class="nm">' + c.name + '<div class="sub">' + (c.number || '') + '</div></div>');
      r.onclick = function () { quick(c); };
      r.querySelector('.av').onclick = function (e) { e.stopPropagation(); contactPage(c); };
      r.querySelector('.nm').ondblclick = function () { contactPage(c); };
      body.appendChild(r);
    });
  }

  render();
  return { back: function () { if (o.onExit) o.onExit(); return true; } };
};
