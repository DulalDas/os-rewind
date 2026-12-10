/* OS Rewind - Android 1.6 Donut Dialer.
   Built from GSMArena's Acer Liquid review (Android 1.6), screenshots 039-043:
   four-tab Dialer / Call log / Contacts / Favorites strip, blue number field,
   4-column keypad with the tall green Call key, call log rows, in-call screen. */
window.DonutPhone = function (host, o) {
  var L = o.lang === 'bn';
  function T(en, bn) { return L ? bn : en; }
  var snd = o.tick || function () {};
  var toast = o.toast || function () {};
  var C = o.contacts || [];
  var LOG = o.log || [];

  if (!document.getElementById('dnp-css')) {
    var st = document.createElement('style'); st.id = 'dnp-css';
    st.textContent = [
      '.dnp{position:absolute;inset:0;background:#000;display:flex;flex-direction:column;color:#000;font-family:"Droid Sans","Roboto",Arial,sans-serif}',
      '.dnp-tabs{display:flex;height:56px;background:linear-gradient(#d9d9d9,#a8a8a8);border-bottom:1px solid #6d6d6d}',
      '.dnp-tab{flex:1;border-right:1px solid #7a7a7a;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:12px;color:#111;position:relative}',
      '.dnp-tab:last-child{border-right:0}',
      '.dnp-tab.on{background:linear-gradient(#fdfdfd,#cfcfcf)}',
      '.dnp-badge{width:26px;height:20px;border-radius:4px;background:linear-gradient(#6f6f6f,#3d3d3d);color:#fff;font-size:9px;display:flex;align-items:center;justify-content:center;line-height:1}',
      '.dnp-ic{width:20px;height:20px;fill:#2b2b2b}',
      '.dnp-body{flex:1;display:flex;flex-direction:column;overflow:hidden;background:#000}',
      '.dnp-num{height:62px;margin:6px;border:1px solid #24486b;background:linear-gradient(#5b9ed3,#a9d4f2 45%,#7fbce8);font-size:30px;color:#0d0d0d;display:flex;align-items:center;padding:0 10px;letter-spacing:1px}',
      '.dnp-keys{flex:1;display:grid;grid-template-columns:repeat(3,1fr) 84px;grid-auto-rows:1fr;gap:3px;padding:0 4px 4px}',
      '.dnp-k{border:1px solid #8f8f8f;background:linear-gradient(#fbfbfb,#e2e2e2);display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:28px;color:#111;line-height:1}',
      '.dnp-k small{font-size:10px;color:#4a4a4a;letter-spacing:1px;margin-top:3px;min-height:11px}',
      '.dnp-k:active{background:#c9c9c9}',
      '.dnp-bs{grid-column:4;grid-row:1;border:1px solid #8f8f8f;background:linear-gradient(#fbfbfb,#e2e2e2);display:flex;align-items:center;justify-content:center;font-size:26px}',
      '.dnp-call{grid-column:4;grid-row:2/5;border:1px solid #8f8f8f;background:linear-gradient(#fbfbfb,#e2e2e2);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:14px;color:#111}',
      '.dnp-call svg{width:34px;height:34px;fill:#3fae2a}',
      '.dnp-list{flex:1;overflow:auto;background:#000}',
      '.dnp-row{display:flex;align-items:center;gap:10px;padding:9px 10px;border-bottom:1px solid #1d1d1d;color:#fff;font-size:15px}',
      '.dnp-row .av{width:34px;height:34px;border-radius:4px;flex:none}',
      '.dnp-row .nm{flex:1;min-width:0}.dnp-row .nm b{display:block;font-weight:normal;font-size:16px}',
      '.dnp-row .nm span{display:block;font-size:12px;color:#9a9a9a}',
      '.dnp-row .ph{width:26px;height:26px;fill:#3fae2a;flex:none}',
      '.dnp-hdr{padding:8px 10px;background:#111;color:#9a9a9a;font-size:12px;border-bottom:1px solid #222}',
      '.dnp-match{max-height:150px;overflow:auto;background:#000}',
      '.dnp-empty{padding:26px 14px;color:#8a8a8a;font-size:14px;text-align:center}',
      '.dnp-incall{position:absolute;inset:0;background:#0d0d0d;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;color:#fff;z-index:3}',
      '.dnp-incall .who{font-size:28px}.dnp-incall .num{font-size:16px;color:#b9b9b9}',
      '.dnp-end{margin-top:26px;padding:10px 26px;border:1px solid #7a2b2b;background:linear-gradient(#d24a3a,#9c2b20);color:#fff;font-size:16px;border-radius:4px}'
    ].join('\n');
    document.head.appendChild(st);
  }

  var PH = '<svg viewBox="0 0 24 24"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg>';

  var root = document.createElement('div'); root.className = 'dnp';
  var digits = o.number || '';
  var tab = 'dialer';

  var tabs = document.createElement('div'); tabs.className = 'dnp-tabs';
  var body = document.createElement('div'); body.className = 'dnp-body';
  root.appendChild(tabs); root.appendChild(body); host.appendChild(root);

  function mkTab(id, label) {
    var d = document.createElement('div'); d.className = 'dnp-tab' + (tab === id ? ' on' : '');
    d.innerHTML = '<div class="dnp-badge">' + ({ dialer: '5 JKL', log: '&#9776;', contacts: '&#9787;', fav: '&#9733;' }[id]) + '</div><span>' + label + '</span>';
    d.onclick = function () { snd(); tab = id; draw(); };
    return d;
  }

  function avatar(c) {
    return '<div class="av" style="background:' + (c.color || '#4a90d9') + ';display:flex;align-items:center;justify-content:center;color:#fff;font-size:16px">' + (c.name || '?').charAt(0).toUpperCase() + '</div>';
  }

  function matches() {
    if (!digits) return [];
    var d = digits.replace(/[^0-9]/g, '');
    return C.filter(function (c) { return (c.number || '').replace(/[^0-9]/g, '').indexOf(d) > -1; });
  }

  function call(c) {
    var v = document.createElement('div'); v.className = 'dnp-incall';
    v.innerHTML = '<div class="who">' + (c ? c.name : digits) + '</div><div class="num">' + (c ? c.number : '') + '</div>';
    var e = document.createElement('button'); e.className = 'dnp-end'; e.innerHTML = T('End call', 'কল শেষ');
    e.onclick = function () { snd(); v.remove(); };
    v.appendChild(e); root.appendChild(v);
  }

  function draw() {
    tabs.innerHTML = '';
    tabs.appendChild(mkTab('dialer', T('Dialer', 'ডায়ালার')));
    tabs.appendChild(mkTab('log', T('Call log', 'কল লগ')));
    tabs.appendChild(mkTab('contacts', T('Contacts', 'কন্টাক্ট')));
    tabs.appendChild(mkTab('fav', T('Favorites', 'ফেভারিট')));
    body.innerHTML = '';

    if (tab === 'dialer') {
      var num = document.createElement('div'); num.className = 'dnp-num'; num.textContent = digits;
      var ms = matches();
      var keys = document.createElement('div'); keys.className = 'dnp-keys';
      [['1', ''], ['2', 'ABC'], ['3', 'DEF'], ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'], ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ'], ['*', ''], ['0', '+'], ['#', '']].forEach(function (k) {
        var b = document.createElement('button'); b.className = 'dnp-k';
        b.innerHTML = k[0] + '<small>' + k[1] + '</small>';
        b.onclick = function () { snd(); digits += k[0]; draw(); };
        keys.appendChild(b);
      });
      var bs = document.createElement('button'); bs.className = 'dnp-bs'; bs.innerHTML = '&#9003;';
      bs.onclick = function () { snd(); digits = digits.slice(0, -1); draw(); };
      var cl = document.createElement('button'); cl.className = 'dnp-call';
      cl.innerHTML = '<svg viewBox="0 0 24 24">' + PH.replace(/<\/?svg[^>]*>/g, '') + '</svg><span>' + T('Call', 'কল') + '</span>';
      cl.onclick = function () { if (!digits) return; snd(); call(ms[0]); };
      keys.appendChild(bs); keys.appendChild(cl);

      body.appendChild(num);
      if (ms.length) {
        var ml = document.createElement('div'); ml.className = 'dnp-match';
        ms.slice(0, 3).forEach(function (c) {
          var r = document.createElement('div'); r.className = 'dnp-row';
          r.innerHTML = avatar(c) + '<div class="nm"><b>' + c.name + '</b><span>' + c.number + '</span></div><svg class="ph" viewBox="0 0 24 24">' + PH.replace(/<\/?svg[^>]*>/g, '') + '</svg>';
          r.onclick = function () { snd(); call(c); };
          ml.appendChild(r);
        });
        body.appendChild(ml);
      }
      body.appendChild(keys);
    }

    if (tab === 'log') {
      var h = document.createElement('div'); h.className = 'dnp-hdr'; h.textContent = T('All calls', 'সব কল'); body.appendChild(h);
      var l = document.createElement('div'); l.className = 'dnp-list';
      if (!LOG.length) { l.innerHTML = '<div class="dnp-empty">' + T('No calls yet.', 'এখনো কোনো কল নেই।') + '</div>'; }
      LOG.forEach(function (r) {
        var d = document.createElement('div'); d.className = 'dnp-row';
        d.innerHTML = avatar({ name: r.n, color: r.color }) + '<div class="nm"><b>' + r.n + '</b><span>' + r.s + ' \u00b7 ' + r.t + '</span></div><svg class="ph" viewBox="0 0 24 24">' + PH.replace(/<\/?svg[^>]*>/g, '') + '</svg>';
        d.onclick = function () { snd(); call({ name: r.n, number: r.s }); };
        l.appendChild(d);
      });
      body.appendChild(l);
    }

    if (tab === 'contacts' || tab === 'fav') {
      var h2 = document.createElement('div'); h2.className = 'dnp-hdr';
      h2.textContent = tab === 'fav' ? T('Favorites', 'ফেভারিট') : T('Contacts', 'কন্টাক্ট');
      body.appendChild(h2);
      var l2 = document.createElement('div'); l2.className = 'dnp-list';
      C.filter(function (c) { return tab === 'contacts' || c.fav; }).forEach(function (c) {
        var d = document.createElement('div'); d.className = 'dnp-row';
        d.innerHTML = avatar(c) + '<div class="nm"><b>' + c.name + '</b><span>' + c.number + '</span></div><svg class="ph" viewBox="0 0 24 24">' + PH.replace(/<\/?svg[^>]*>/g, '') + '</svg>';
        d.onclick = function () { snd(); call(c); };
        l2.appendChild(d);
      });
      body.appendChild(l2);
    }
  }

  draw();
  return {
    menu: function () {
      if (!window.hmenu) return;
      window.hmenu(true, [
        ['ic_menu_call', T('Call', 'কল'), function () { if (digits) call(matches()[0] || null); }],
        ['ic_menu_delete', T('Clear dialler', 'ডায়ালার খালি'), function () { digits = ''; draw(); }]
      ]);
    },
    close: function () { root.remove(); }
  };
};
