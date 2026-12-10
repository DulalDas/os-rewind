/* Android 1.5 Cupcake Phone app.
   Built to GSMArena's HTC Magic review (1.5 Cupcake) screenshots:
   b111 - dialer: green number strip with white digits and a separate backspace key,
          T9-matched contact row with the matched letters blocked in orange,
          pull-up handle, light blue-grey keypad with digits over small letter rows;
   b110 - the same dialer mid-typing with two matched rows;
   t01  - Cupcake list rows (white title over grey subtitle, round chevron button).
   Every control acts: keys type, backspace deletes, the handle slides the keypad away to
   show recent calls, the chevron opens the contact's call/message/clear menu. */
window.CupcakePhone = function (host, o) {
  o = o || {};
  var L = o.lang === 'bn';
  function T(en, bn) { return L ? bn : en; }
  function el(t, c, h) { var d = document.createElement(t); if (c) d.className = c; if (h != null) d.innerHTML = h; return d; }
  var snd = o.tick || function () {};
  var toast = o.toast || function () {};
  var CONTACTS = (o.contacts || []).slice();
  var AV = ['assets/apps/ic_contact_picture_2.png', 'assets/apps/ic_contact_picture_3.png', 'assets/apps/ic_contact_picture.png'];
  var KEYS = [['1', ''], ['2', 'ABC'], ['3', 'DEF'], ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'],
    ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ'], ['*', ''], ['0', '+'], ['#', '']];
  var T9 = { a: 2, b: 2, c: 2, d: 3, e: 3, f: 3, g: 4, h: 4, i: 4, j: 5, k: 5, l: 5, m: 6, n: 6, o: 6,
    p: 7, q: 7, r: 7, s: 7, t: 8, u: 8, v: 8, w: 9, x: 9, y: 9, z: 9, ' ': 0 };

  var CSS = ''
    + '.cp{position:absolute;left:0;right:0;top:0;bottom:0;overflow:hidden;display:flex;flex-direction:column;'
    + 'font-family:"DroidSans",Arial,sans-serif;background:linear-gradient(#b9cade,#cfd8e2 26%,#e6e6e1 52%,#e9e7e1)}'
    + '.cp .wall{position:absolute;inset:0;background:url(assets/wallpapers/default-p.jpg) center/cover;opacity:.06;pointer-events:none}'
    + '.cp .num{position:relative;display:flex;gap:8px;padding:10px 6px 0}'
    + '.cp .fld{flex:1;height:74px;border-radius:8px;border:1px solid #3f8c15;'
    + 'background:linear-gradient(#83d052,#63bd32 45%,#46a01a);box-shadow:inset 0 1px 0 rgba(255,255,255,.55),inset 0 -6px 10px rgba(0,0,0,.14);'
    + 'display:flex;align-items:center;justify-content:flex-end;padding:0 14px;overflow:hidden}'
    + '.cp .fld b{font-size:47px;font-weight:700;color:#fff;letter-spacing:2px;text-shadow:0 1px 1px rgba(0,0,0,.28);white-space:nowrap}'
    + '.cp .fld i{font-size:30px;color:rgba(255,255,255,.72);font-style:normal;letter-spacing:2px}'
    + '.cp .bs{width:72px;height:74px;border-radius:8px;border:1px solid #8fa0b3;cursor:pointer;'
    + 'background:linear-gradient(#fdfefe,#dde5ee 60%,#cfd9e4);box-shadow:inset 0 1px 0 #fff;display:flex;align-items:center;justify-content:center}'
    + '.cp .bs svg{width:34px;height:24px;fill:#1d1d1d}'
    + '.cp .bs:active{background:linear-gradient(#cfd9e4,#b8c5d3)}'
    + '.cp .mats{position:relative;flex:1;overflow:hidden;display:flex;flex-direction:column}'
    + '.cp .mrow{display:flex;align-items:stretch;background:#fbfbf9;border-bottom:1px solid #cfcfca;cursor:pointer}'
    + '.cp .mrow:active{background:#eef3e8}'
    + '.cp .mrow img{width:92px;height:92px;flex:0 0 92px;object-fit:cover;background:#dfe6ee}'
    + '.cp .mrow .tt{flex:1;display:flex;flex-direction:column;justify-content:center;padding:0 10px;overflow:hidden}'
    + '.cp .mrow .nm{font-size:29px;color:#20242a;line-height:1.25;white-space:nowrap}'
    + '.cp .mrow .nb{font-size:23px;color:#4d5560;margin-top:3px;white-space:nowrap}'
    + '.cp .hl{background:#f0802d;color:#241000}'
    + '.cp .chev{width:52px;height:46px;margin:23px 10px 0 0;flex:0 0 52px;border-radius:7px;border:1px solid #93a3b5;'
    + 'background:linear-gradient(#fdfefe,#dde5ee);display:flex;align-items:center;justify-content:center;color:#6f8299;font-size:26px;line-height:1}'
    + '.cp .chev:active{background:#cfd9e4}'
    + '.cp .padwrap{position:relative;z-index:2;background:linear-gradient(#a9bdd3,#b8c8da 40%,#a7bacf);border-top:1px solid #7e93a9;transition:transform .22s ease}'
    + '.cp .handle{position:absolute;left:50%;margin-left:-85px;top:-26px;width:170px;height:28px;border-radius:6px 6px 0 0;'
    + 'border:1px solid #7e93a9;border-bottom:0;background:linear-gradient(#cfdae7,#a3b6cb);cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px}'
    + '.cp .handle i{display:block;width:64px;height:3px;background:#6d8299;box-shadow:0 5px 0 #6d8299;border-radius:2px}'
    + '.cp .handle svg{width:20px;height:12px;fill:#4d617a}'
    + '.cp .pad{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:8px 7px 9px}'
    + '.cp .pad button{height:78px;border-radius:6px;border:1px solid #8ea0b4;cursor:pointer;font-family:inherit;'
    + 'background:linear-gradient(#fdfefe,#e6ecf2 52%,#cfd9e4);box-shadow:inset 0 1px 0 #fff,inset 0 -3px 4px rgba(120,140,160,.35),0 1px 0 #7d90a6;color:#22262c;padding-top:5px}'
    + '.cp .pad button b{display:block;font-size:38px;font-weight:400;line-height:1.05}'
    + '.cp .pad button small{display:block;font-size:16px;color:#6d8299;letter-spacing:1.5px;line-height:1.2}'
    + '.cp .pad button:active{background:linear-gradient(#c8d4e1,#b6c5d6)}'
    + '.cp .calls{position:absolute;inset:0;background:#e9e7e1;overflow-y:auto}'
    + '.cp .crow{display:flex;align-items:center;gap:12px;padding:12px 14px;border-bottom:1px solid #cfcfca;background:#fbfbf9;cursor:pointer;font-size:23px}'
    + '.cp .crow img{width:46px;height:46px}'
    + '.cp .crow span{color:#4d5560;font-size:20px;display:block}'
    + '.cp .call{position:absolute;inset:0;background:linear-gradient(#1b1f25,#0b0d10);color:#fff;display:flex;flex-direction:column;align-items:center;padding-top:44px}'
    + '.cp .call img{width:150px;height:150px;border:2px solid #4b5563}'
    + '.cp .call .who{font-size:34px;margin-top:20px}'
    + '.cp .call .no{font-size:26px;color:#a9b3bf;margin-top:6px}'
    + '.cp .call .st{font-size:22px;color:#8f9aa7;margin-top:8px}'
    + '.cp .call button{margin-top:auto;margin-bottom:40px;width:200px;height:66px;border-radius:8px;border:1px solid #6d1d1d;cursor:pointer;'
    + 'background:linear-gradient(#c05050,#7a2020);color:#fff;font-family:inherit;font-size:24px}';

  var root = el('div', 'cp');
  var st = el('style'); st.textContent = CSS; root.appendChild(st);
  root.appendChild(el('div', 'wall'));

  var num = el('div', 'num');
  var fld = el('div', 'fld');
  var bld = el('i', '', '');
  fld.appendChild(bld);
  var bs = el('button', 'bs', '<svg viewBox="0 0 34 24"><path d="M12 3h19a2 2 0 012 2v14a2 2 0 01-2 2H12L1 12z"/></svg>');
  num.append(fld, bs);
  root.appendChild(num);

  var mats = el('div', 'mats');
  root.appendChild(mats);

  var padwrap = el('div', 'padwrap');
  var handle = el('div', 'handle', '<i></i><svg viewBox="0 0 20 12"><path d="M10 12L0 0h20z"/></svg>');
  var pad = el('div', 'pad');
  KEYS.forEach(function (k) {
    var b = el('button', '', '<b>' + k[0] + '</b>' + (k[1] ? '<small>' + k[1] + '</small>' : ''));
    b.onclick = function () { snd(); type(k[0]); };
    pad.appendChild(b);
  });
  padwrap.append(handle, pad);
  root.appendChild(padwrap);
  host.appendChild(root);

  var digits = o.number || '';
  var padOpen = true;
  var calls = el('div', 'calls');
  calls.style.cssText = 'position:absolute;left:0;right:0;top:82px;bottom:0;background:#e9e7e1;overflow-y:auto;display:none;z-index:1';
  root.appendChild(calls);

  function t9(s) {
    return s.toLowerCase().split('').map(function (ch) { return T9[ch] == null ? '' : T9[ch]; }).join('');
  }
  function nnum(s) { return s.replace(/[^0-9+*#]/g, ''); }

  function drawField() {
    fld.innerHTML = '';
    if (!digits) { fld.appendChild(el('i', '', T('Enter a number', 'নম্বর লিখুন'))); return; }
    var b = el('b');
    b.textContent = digits;
    fld.appendChild(b);
  }

  function matches() {
    if (!digits) return [];
    var out = [];
    CONTACTS.forEach(function (c, i) {
      var nm = c.name || '', num2 = c.number || '';
      var t = t9(nm), n2 = nnum(num2).replace(/^\+/, '');
      if (t.indexOf(digits) === 0) out.push({ c: c, i: i, hl: digits.length, kind: 'name' });
      else if (n2.indexOf(digits) === 0) out.push({ c: c, i: i, hl: digits.length, kind: 'num' });
    });
    return out.slice(0, 2);
  }

  function drawMatches() {
    var ms = matches();
    mats.innerHTML = '';
    if (!ms.length) return;
    ms.forEach(function (m) {
      var row = el('div', 'mrow');
      var img = el('img'); img.src = AV[m.i % AV.length]; img.alt = '';
      var tt = el('div', 'tt');
      var nmEl = el('div', 'nm');
      var nm = m.c.name || '';
      nmEl.innerHTML = '<span class="hl">' + esc(nm.slice(0, m.hl)) + '</span>' + esc(nm.slice(m.hl));
      var nb = el('div', 'nb');
      var pre = m.c.kind === 'mobile' ? 'M: ' : 'M: ';
      nb.innerHTML = pre + (m.kind === 'num'
        ? '<span class="hl">' + esc(nnum(m.c.number).slice(0, m.hl)) + '</span>' + esc(nnum(m.c.number).slice(m.hl))
        : esc(m.c.number));
      tt.append(nmEl, nb);
      var ch = el('div', 'chev', '&#8250;');
      ch.onclick = function (e) { e.stopPropagation(); snd(); openMenu(m.c); };
      row.append(img, tt, ch);
      row.onclick = function () { snd(); call(m.c); };
      mats.appendChild(row);
    });
  }
  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]; }); }

  function type(k) {
    if (k === '0' && digits.slice(-1) === '0' && false) { }
    digits += k;
    drawField(); drawMatches();
  }

  bs.onclick = function () { snd(); digits = digits.slice(0, -1); drawField(); drawMatches(); };

  function openMenu(c) {
    if (typeof window.hmenu === 'function') {
      window.hmenu(true, [
        ['ic_menu_call', T('Call', 'কল') + ' ' + c.name, function () { call(c); }],
        ['ic_menu_send', T('Send message', 'মেসেজ') + ' ' + c.name, function () { if (o.onMessage) o.onMessage(c); }],
        ['ic_menu_delete', T('Clear dialler', 'ডায়ালার খালি'), function () { digits = ''; drawField(); drawMatches(); }]
      ], c.name);
    } else { call(c); }
  }

  function call(c) {
    snd();
    var v = el('div', 'call');
    var img = el('img'); img.src = AV[(c && c.i) || 0];
    v.append(img);
    v.appendChild(el('div', 'who', c ? c.name : T('Unknown', 'অজানা')));
    v.appendChild(el('div', 'no', c ? c.number : digits));
    v.appendChild(el('div', 'st', T('Dialling...', 'কল হচ্ছে...')));
    var e = el('button', '', T('End call', 'কল শেষ'));
    e.onclick = function () { snd(); v.remove(); };
    v.appendChild(e);
    root.appendChild(v);
  }

  /* the pull-up handle hides the keypad and shows recent calls behind it */
  var LOG = [
    { n: 'Rafi', s: '555-0134', t: '10:04', d: 'out' },
    { n: 'Mom', s: '555-0101', t: '09:12', d: 'in' },
    { n: 'Pizza House', s: '555-0142', t: 'Yesterday', d: 'miss' }
  ];
  LOG.forEach(function (r, i) {
    var c = el('div', 'crow');
    c.style.cssText = 'display:flex;align-items:center;gap:12px;padding:12px 14px;border-bottom:1px solid #cfcfca;background:#fbfbf9;cursor:pointer;font-size:23px;color:#20242a';
    var im = el('img'); im.src = AV[i % AV.length];
    var t = el('div');
    t.innerHTML = '<b style="font-weight:400">' + esc(r.n) + '</b><span>' + esc(r.d === 'miss' ? T('Missed call', 'মিসড কল') : (r.d === 'in' ? T('Received', 'ইনকামিং') : T('Dialled', 'আউটগোয়িং'))) + ' &middot; ' + esc(r.t) + '</span>';
    c.append(im, t);
    c.onclick = function () { snd(); call({ name: r.n, number: r.s, i: i }); };
    calls.appendChild(c);
  });

  handle.onclick = function () {
    snd();
    padOpen = !padOpen;
    padwrap.style.transform = padOpen ? 'translateY(0)' : 'translateY(100%)';
    calls.style.display = padOpen ? 'none' : 'block';
    handle.querySelector('svg').style.transform = padOpen ? '' : 'rotate(180deg)';
  };

  drawField();
  if (digits) drawMatches();

  return {
    menu: function () {
      var ms = matches();
      window.hmenu && window.hmenu(true, [
        ['ic_menu_call', T('Call', 'কল'), function () { if (ms.length) call(ms[0].c); else if (digits) call(null); }],
        ['ic_menu_add', T('Add to contacts', 'কন্ট্যাক্টে যোগ'), function () { toast(T('Saved to contacts', 'কন্ট্যাক্টে সেভ হয়েছে')); }],
        ['ic_menu_delete', T('Clear dialler', 'ডায়ালার খালি'), function () { digits = ''; drawField(); drawMatches(); }]
      ], T('Dialler', 'ডায়ালার'));
    },
    close: function () { root.remove(); }
  };
};
