/* Android 1.5 Cupcake Browser.
   Built to GSMArena's HTC Magic (1.5 Cupcake) screenshots:
   sub10/t07 - blue-grey title bar with a page glyph and the bold URL + page title,
               the page itself below with a thin rounded scrollbar thumb, and the
               floating bottom controls: a "1x" box, a zoom pill with magnifier minus
               and plus, and an expand button at the right.
   Every control acts: zoom in/out, the 1x read-out, expand, the title bar opens the
   URL field, Go loads a page or the era error page, the menu key opens the 1.5 menu. */
window.CupcakeBrowser = function (host, o) {
  o = o || {};
  var L = o.lang === 'bn';
  function T(en, bn) { return L ? bn : en; }
  function el(t, c, h) { var d = document.createElement(t); if (c) d.className = c; if (h != null) d.innerHTML = h; return d; }
  var snd = o.tick || function () {};
  var toast = o.toast || function () {};

  var MAG_MINUS = '<svg viewBox="0 0 24 24"><path d="M10 3a7 7 0 015.6 11.2l4.6 4.6-1.4 1.4-4.6-4.6A7 7 0 1110 3zm0 2a5 5 0 100 10 5 5 0 000-10zm-2.5 4h5v2h-5z"/></svg>';
  var MAG_PLUS = '<svg viewBox="0 0 24 24"><path d="M10 3a7 7 0 015.6 11.2l4.6 4.6-1.4 1.4-4.6-4.6A7 7 0 1110 3zm0 2a5 5 0 100 10 5 5 0 000-10zM9 7h2v2h2v2h-2v2H9v-2H7V9h2z"/></svg>';
  var EXPAND = '<svg viewBox="0 0 24 24"><path d="M4 9V4h5v2H6v3zm11-5h5v5h-2V6h-3zM4 15h2v3h3v2H4zm14 3v-3h2v5h-5v-2z"/></svg>';
  var PAGE = '<svg viewBox="0 0 24 24"><path d="M5 2h9l5 5v15H5zm2 2v16h10V8h-4V4z"/></svg>';

  var CSS = ''
    + '.cb{position:absolute;left:0;right:0;top:0;bottom:0;background:#fff;display:flex;flex-direction:column;overflow:hidden;font-family:"DroidSans",Arial,sans-serif}'
    + '.cb .bar{flex:0 0 52px;height:52px;display:flex;align-items:center;gap:8px;padding:0 8px;cursor:pointer;'
    + 'background:linear-gradient(#bccddf,#93a9c1 55%,#7d94ae);border-bottom:1px solid #5d6f82;box-shadow:inset 0 1px 0 rgba(255,255,255,.65)}'
    + '.cb .bar .pg{width:30px;height:30px;flex:0 0 30px;border-radius:3px;background:linear-gradient(#fdfefe,#cfd8e2);border:1px solid #6d7f92;display:flex;align-items:center;justify-content:center}'
    + '.cb .bar .pg svg{width:20px;height:20px;fill:#33465c}'
    + '.cb .bar .ttl{flex:1;font-size:21px;font-weight:700;color:#20313f;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:0 1px 0 rgba(255,255,255,.5)}'
    + '.cb .bar input{flex:1;height:34px;font-family:inherit;font-size:20px;padding:0 8px;border:1px solid #4e6072;border-radius:3px;background:#fff;color:#16222e}'
    + '.cb .bar .go{height:34px;padding:0 14px;font-family:inherit;font-size:20px;border:1px solid #4e6072;border-radius:3px;background:linear-gradient(#f7f9fb,#c9d5e2);color:#1d2a37;cursor:pointer}'
    + '.cb .pgwrap{flex:1;overflow-y:auto;overflow-x:hidden;background:#fff;position:relative}'
    + '.cb .pgwrap::-webkit-scrollbar{width:9px}'
    + '.cb .pgwrap::-webkit-scrollbar-track{background:#eef0f2}'
    + '.cb .pgwrap::-webkit-scrollbar-thumb{background:#b4bfc9;border-radius:5px;border:1px solid #98a4af}'
    + '.cb .doc{padding:12px 14px 90px;color:#1b1b1b;font-size:19px;line-height:1.45}'
    + '.cb .doc h1{font-size:24px;line-height:1.25;margin:0 0 8px;font-weight:700}'
    + '.cb .doc .meta{font-size:15px;color:#6b6b6b;border-bottom:1px solid #d9d9d9;padding-bottom:8px;margin-bottom:10px}'
    + '.cb .doc a{color:#1a4fa0;text-decoration:underline}'
    + '.cb .doc p{margin:0 0 12px}'
    + '.cb .doc img{display:block;width:100%;height:auto;margin:8px 0 12px;border:1px solid #cfcfcf}'
    + '.cb .doc .cap{font-size:15px;color:#6b6b6b;margin:-8px 0 12px}'
    + '.cb .ctrls{position:absolute;left:0;right:0;bottom:0;padding:0 6px 6px;display:flex;align-items:center;gap:8px;pointer-events:none}'
    + '.cb .ctrls > *{pointer-events:auto}'
    + '.cb .box{width:48px;height:48px;flex:0 0 48px;border-radius:6px;border:1px solid #6d7c8d;display:flex;align-items:center;justify-content:center;cursor:pointer;'
    + 'background:linear-gradient(rgba(238,243,248,.92),rgba(196,208,221,.92));box-shadow:inset 0 1px 0 rgba(255,255,255,.7)}'
    + '.cb .box span{font-size:19px;font-weight:700;color:#22303d}'
    + '.cb .box svg{width:28px;height:28px;fill:#22303d}'
    + '.cb .pill{flex:1;height:48px;border-radius:24px;border:1px solid #6d7c8d;display:flex;align-items:center;justify-content:space-between;padding:0 6px;'
    + 'background:linear-gradient(rgba(238,243,248,.92),rgba(196,208,221,.92));box-shadow:inset 0 1px 0 rgba(255,255,255,.7)}'
    + '.cb .pill button{width:58px;height:38px;border:0;background:transparent;cursor:pointer;display:flex;align-items:center;justify-content:center}'
    + '.cb .pill button svg{width:30px;height:30px;fill:#22303d}'
    + '.cb .pill button:active svg{fill:#0b7c33}'
    + '.cb .err{padding:40px 20px;color:#3b3b3b;font-size:22px}'
    + '.cb .err b{display:block;font-size:26px;margin-bottom:10px}';

  var root = el('div', 'cb');
  var st = el('style'); st.textContent = CSS; root.appendChild(st);
  var bar = el('div', 'bar');
  var pgwrap = el('div', 'pgwrap');
  root.append(bar, pgwrap);
  host.appendChild(root);

  var zoom = 1;
  var title = 'www.gsmarena.com: Rugged Nokia 3720 classic announced';
  var page = 1;

  var DOC1 = '<h1>Rugged Nokia 3720 classic announced</h1>'
    + '<div class="meta">30 Jun 2009 &middot; by <a href="#">Tested</a> &middot; 92 654 views &middot; 12 comments</div>'
    + '<p>Tags: <a href="#">Nokia</a>, <a href="#">S40</a></p>'
    + '<p>Today Nokia officially unveiled the Nokia 3720 classic - a rugged handset, designed to survive conditions and environments where others won\'t. Coming with an IP-54 certification and entry-level feature set, the Nokia 3720 classic will be a direct rival of the <a href="#">Samsung B2100 Xplorer</a>.</p>'
    + '<p>Nokia 3720 classic is the next member of the almost forgotten line of "rugged" devices of the Finnish manufacturer dating back to 2007. Its IP-54 certification indicates complete dust and splash resistance, while Nokia also claims increased shock resistance.</p>'
    + '<img src="assets/photos/p7.jpg" alt="">'
    + '<div class="cap">Nokia 3720 classic in its natural habitat</div>'
    + '<p>The phone is built around a 2.2" TFT display of QVGA resolution and measures 111 x 47 x 15.5 mm at 95 grams. A 2 megapixel camera with LED flash and a microSD slot are on board, and the battery is quoted at 8 hours of talk time.</p>'
    + '<p>More from the archive: <a href="#">Android 1.5 Cupcake review</a>, <a href="#">HTC Magic hands-on</a>, <a href="#">Nokia 5800 XpressMusic</a>.</p>';

  function barTitle() {
    bar.innerHTML = '';
    var pg = el('div', 'pg', PAGE);
    var t = el('div', 'ttl');
    t.textContent = title;
    bar.append(pg, t);
    bar.onclick = function () { snd(); barEdit(); };
  }
  function barEdit() {
    bar.innerHTML = '';
    bar.onclick = null;
    var inp = el('input');
    inp.value = title.split(':')[0];
    var go = el('button', 'go', T('Go', 'যাও'));
    function submit() {
      snd();
      var u = inp.value.trim();
      if (!u) { barTitle(); return; }
      title = u;
      barTitle();
      errorPage(u);
    }
    go.onclick = function (e) { e.stopPropagation(); submit(); };
    inp.onkeydown = function (e) { if (e.key === 'Enter') submit(); };
    bar.append(inp, go);
    inp.focus();
  }

  function errorPage(u) {
    pgwrap.innerHTML = '';
    var d = el('div', 'err');
    d.innerHTML = '<b>' + T('Web page not available', 'ওয়েব পেজ পাওয়া যাচ্ছে না') + '</b>'
      + T('The Web page at ', 'এই ঠিকানার পেজ: ') + '<i>' + esc(u) + '</i>'
      + T(' could not be loaded because this exhibit has no network connection. It is a museum piece, not a live browser.', ' লোড হয়নি, কারণ এই ঘরে ইন্টারনেট নেই। এটি জাদুঘরের নমুনা, লাইভ ব্রাউজার নয়।');
    pgwrap.appendChild(d);
    page = 2;
  }
  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]; }); }

  function docPage() {
    pgwrap.innerHTML = '';
    var d = el('div', 'doc');
    d.innerHTML = DOC1;
    d.querySelectorAll('a').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); snd(); toast(T('Links are not live in this exhibit', 'এই ঘরে লিংক কাজ করে না')); }; });
    pgwrap.appendChild(d);
    page = 1;
    applyZoom();
  }

  var ctrls = el('div', 'ctrls');
  var zbox = el('div', 'box', '<span>1x</span>');
  var pill = el('div', 'pill');
  var bMinus = el('button', '', MAG_MINUS);
  var bPlus = el('button', '', MAG_PLUS);
  pill.append(bMinus, bPlus);
  var expand = el('div', 'box', EXPAND);
  ctrls.append(zbox, pill, expand);
  root.appendChild(ctrls);

  function applyZoom() {
    var doc = pgwrap.querySelector('.doc');
    if (doc) doc.style.fontSize = (19 * zoom) + 'px';
    var h = pgwrap.querySelector('.doc h1');
    if (h) h.style.fontSize = (24 * zoom) + 'px';
    zbox.querySelector('span').textContent = (zoom === 1 ? '1x' : (zoom % 1 ? zoom.toFixed(1) : zoom) + 'x');
  }
  function setZ(z) {
    zoom = Math.max(0.5, Math.min(2, Math.round(z * 2) / 2));
    applyZoom();
  }
  bMinus.onclick = function () { snd(); setZ(zoom - 0.5); };
  bPlus.onclick = function () { snd(); setZ(zoom + 0.5); };
  zbox.onclick = function () { snd(); setZ(1); };
  expand.onclick = function () {
    snd();
    var hidden = bar.style.display === 'none';
    bar.style.display = hidden ? 'flex' : 'none';
    toast(hidden ? T('Title bar back', 'টাইটেল বার ফিরল') : T('Full screen page', 'ফুল স্ক্রিন'));
  };

  docPage();
  barTitle();

  return {
    menu: function () {
      if (!window.hmenu) return;
      window.hmenu(true, [
        ['ic_menu_refresh', T('Refresh', 'রিফ্রেশ'), function () { docPage(); barTitle(); title = 'www.gsmarena.com: Rugged Nokia 3720 classic announced'; }],
        ['ic_menu_search', T('Go to URL', 'ঠিকানায় যাও'), function () { barEdit(); }],
        ['ic_menu_gallery', T('Zoom to fit', 'জুম ঠিক করো'), function () { setZ(1); }],
        ['ic_menu_more', T('More', 'আরও'), function () { toast(T('Bookmarks, Windows and Settings are not in this exhibit', 'বুকমার্ক, উইন্ডো, সেটিংস এই ঘরে নেই')); }]
      ], T('Browser', 'ব্রাউজার'));
    },
    close: function () { root.remove(); }
  };
};
