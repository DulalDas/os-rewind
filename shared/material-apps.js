/* OS Rewind app reconstructions.

   One builder per app, shared by every era. The era differences arrive as data:
   `theme` sets the colour variables, `vars` sets the layout variables (bar height
   and padding, type sizes, row pitch, keypad and FAB geometry, call-button colour,
   address-field radius). The defaults below are Android 10's values, so a caller
   that passes only a theme and an article keeps the Android 10 look.

   Nothing here calls out, places a call or reaches the network. */
(function () {
  'use strict';

  function el(tag, text, cls) {
    var node = document.createElement(tag);
    if (text) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  }
  function button(label, fn, cls) {
    var n = el('button', label, cls);
    n.type = 'button';
    n.onclick = fn;
    return n;
  }

  var ICON = {
    pad: '<svg viewBox="0 0 24 24"><path d="M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z"/></svg>',
    call: '<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.4 0 .8-.2 1z"/></svg>',
    search: '<svg viewBox="0 0 24 24"><path d="M15.5 14h-.8l-.3-.3a6.5 6.5 0 1 0-.7.7l.3.3v.8l5 5 1.5-1.5-5-5zm-6 0A4.5 4.5 0 1 1 14 9.5 4.5 4.5 0 0 1 9.5 14z"/></svg>',
    dots: '<svg viewBox="0 0 24 24"><path d="M12 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm0 6a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm0 6a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/></svg>',
    inb: '<svg viewBox="0 0 24 24"><path d="M20 5H4v14h16zM7 8h10v2H7zm0 4h10v2H7z"/></svg>',
    outb: '<svg viewBox="0 0 24 24"><path d="M9 7l3-3 3 3h-2v7h-2V7zM5 13h2v6h10v-6h2v8H5z"/></svg>',
    missed: '<svg viewBox="0 0 24 24"><path d="M9 7l3-3 3 3h-2v7h-2V7zM5 13h2v6h10v-6h2v8H5z" opacity=".35"/></svg>'
  };

  var CSS = ''
    + '.rwmat{position:absolute;inset:0;display:flex;flex-direction:column;background:var(--rbg);color:var(--rfg);font:var(--lfont,18px RobotoTen,Roboto,Arial,sans-serif);overflow:hidden}'
    + '.rwmat *{box-sizing:border-box}'
    + '.rwmat button{background:none;border:0;color:inherit;font:inherit;cursor:pointer;padding:var(--lbtnpad,10px)}'
    + '.rwmat button:active{background:rgba(127,127,127,.2)}'
    + '.rwmat .rwbody{flex:1;min-height:0;overflow:auto}'
    + '.rwmat .rwbar{display:flex;align-items:center;gap:var(--lbarGap,12px);padding:var(--lbarPad,8px 15px);min-height:var(--lbarH,58px);background:var(--rbar);box-shadow:var(--lbarshadow,none);position:relative;z-index:3}'
    + '.rwmat .rwbar strong{flex:1;font-size:var(--ltitle,22px);font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '.rwmat .rwic{padding:0 10px;line-height:0}'
    + '.rwmat .rwic svg{width:22px;height:22px;fill:var(--ric,#5f6368)}'
    + '.rwmat input,.rwmat .rwurl{min-width:0;border:0;background:var(--rinput);color:var(--rurlfg,var(--rfg));border-radius:var(--rrad);padding:0 14px;font:inherit;font-size:var(--lurl,16px);flex:1;height:var(--lurlh,44px);display:flex;align-items:center;white-space:nowrap;overflow:hidden}'
    + '.rwmat .rwurl{cursor:pointer}'
    + '.rwmat .rwctab{width:24px;height:24px;border:2px solid var(--ric,#5f6368);border-radius:3px;display:flex;align-items:center;justify-content:center;font-size:12px;color:var(--ric,#5f6368);margin:0 10px;padding:0}'
    + '.rwmat .rwurl b{font-weight:400;color:var(--rurlink,inherit)}'
    + '.rwmat .rwtabs{display:flex;background:var(--rbar);box-shadow:var(--ltabshadow,none);position:relative;z-index:2}'
    + '.rwmat .rwtabs button{flex:1;font-size:var(--ltab,14px);border-bottom:2px solid transparent;padding:var(--ltabpad,10px);text-transform:var(--ltt,none);letter-spacing:var(--lls,normal)}'
    + '.rwmat .rwtabs .on{color:var(--racc);border-color:var(--racc)}'
    + '.rwmat .rwrow{display:flex;align-items:center;gap:var(--lrowgap,0px);width:100%;padding:var(--lrowpad,16px 22px);border-bottom:1px solid var(--rline);text-align:left;background:none}'
    + '.rwmat .rwav{width:var(--lav,42px);height:var(--lav,42px);border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-size:var(--lavfont,17px);flex:0 0 auto}'
    + '.rwmat .rwmid{flex:1;min-width:0}'
    + '.rwmat .rwnm{font-size:var(--lnm,16px)}'
    + '.rwmat .rwsub{font-size:var(--lsub,13px);color:var(--rdim);margin-top:2px}'
    + '.rwmat .rwtime{font-size:var(--ltime,12px);color:var(--rdim)}'
    + '.rwmat .rwglyph{width:22px;height:22px;flex:0 0 22px}'
    + '.rwmat .rwglyph svg{width:20px;height:20px;fill:var(--ric,#5f6368)}'
    + '.rwmat small{display:block;color:var(--rdim);margin-top:5px;font-size:13px}'
    + '.rwmat .rwpad{display:grid;grid-template-columns:repeat(3,1fr);gap:var(--lkeygap,0px);max-width:var(--lpadw,330px);margin:auto}'
    + '.rwmat .rwpad button{min-height:var(--lkeyh,64px);font-size:var(--lnum,24px);border-radius:var(--lkeyr,0px);display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1}'
    + '.rwmat .rwpad small{margin-top:3px;font-size:var(--lkeylet,11px);letter-spacing:var(--lkeyls,normal)}'
    + '.rwmat .rwcall{display:block;background:var(--rcall,var(--racc));color:#fff;border-radius:var(--lcallr,26px);min-width:var(--lcallw,70px);height:var(--lcallh,56px);margin:12px auto;display:flex;align-items:center;justify-content:center}'
    + '.rwmat .rwcall svg{width:26px;height:26px;fill:#fff}'
    + '.rwmat .rwnum{text-align:center;font-size:var(--lnumtxt,28px);font-weight:var(--lnumwt,400);min-height:58px;padding:10px;letter-spacing:var(--lnumls,normal)}'
    + '.rwmat .rwhint{text-align:center;font-size:var(--lsub,13px);color:var(--rdim);min-height:18px}'
    + '.rwmat .rwfab{position:absolute;right:var(--lfabr,24px);bottom:var(--lfabb,56px);background:var(--rfabc,var(--racc));color:var(--rbg);border-radius:100%;width:var(--lfab,60px);height:var(--lfab,60px);box-shadow:var(--lfabshadow,none);display:flex;align-items:center;justify-content:center;padding:0;z-index:4}'
    + '.rwmat .rwfab svg{width:var(--lfabico,26px);height:var(--lfabico,26px);fill:#fff}'
    + '.rwmat .rwsite{background:var(--rsite,#3f51b5);color:#fff;font-size:13px;padding:9px 16px}'
    + '.rwmat .rwprog{flex:0 0 auto;height:2px;background:var(--racc);width:42%;position:relative;z-index:2}'
    + '.rwmat article{padding:var(--lartpad,22px);line-height:1.5}'
    + '.rwmat article h1{font-size:var(--lh1,24px);font-weight:400;margin:0 0 6px;line-height:1.25}'
    + '.rwmat article h2{font-size:var(--lh2,24px);font-weight:500;margin:18px 0 6px}'
    + '.rwmat article .meta{font-size:12px;color:var(--rdim);margin-bottom:14px}'
    + '.rwmat article p{font-size:var(--lp,16px);line-height:1.55;margin:0}'
    + '.rwmat .rwcaption{padding:12px 18px;font-size:13px;color:var(--rdim)}';

  function ensureStyle() {
    if (document.getElementById('rewind-material-style')) return;
    var style = el('style');
    style.id = 'rewind-material-style';
    style.textContent = CSS;
    document.head.append(style);
  }

  function frame(host, cfg) {
    ensureStyle();
    var root = el('section', '', 'rwmat');
    Object.keys(cfg.theme || {}).forEach(function (k) { root.style.setProperty('--r' + k, cfg.theme[k]); });
    Object.keys(cfg.vars || {}).forEach(function (k) { root.style.setProperty(k, cfg.vars[k]); });
    host.append(root);
    var status = el('div');
    status.style.height = (cfg.statusHeight || 46) + 'px';
    status.style.flexShrink = '0';
    root.append(status);
    var bar = el('div', '', 'rwbar'), body = el('div', '', 'rwbody');
    root.append(bar, body);
    if (cfg.status) cfg.status(root);
    return { root: root, bar: bar, body: body };
  }

  function action(host, cfg, label, fn) {
    if (!cfg.icons) return host.append(button(label, fn));
    var b = el('button', '', 'rwic');
    b.innerHTML = label === 'Search' ? ICON.search : ICON.dots;
    b.title = label;
    b.onclick = fn;
    host.append(b);
    return b;
  }

  /* ---------- Phone: recents, keypad, and a call button that never dials ---------- */
  function phone(host, cfg) {
    var s = frame(host, cfg), digits = '';
    var calls = cfg.calls || [['Alex', 'Recent call'], ['Sam', 'Yesterday'], ['Taylor', 'Earlier this week']];
    var tabNames = cfg.phoneTabs || ['Favorites', 'Recents', 'Contacts'];
    var hint = cfg.keypadHint || 'Enter a number';

    function keypad() {
      digits = '';
      s.body.replaceChildren();
      var num = el('div', '', 'rwnum');
      num.setAttribute('aria-live', 'polite');
      var sub = el('div', '', 'rwhint');
      sub.textContent = hint;
      var pad = el('div', '', 'rwpad');
      ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].forEach(function (k) {
        var b = button(k, function () {
          if (digits.length < 15) digits += k;
          num.textContent = digits;
          sub.textContent = digits ? (cfg.dialedHint || 'Add to contact') : hint;
        });
        var letters = ['', '', 'ABC', 'DEF', 'GHI', 'JKL', 'MNO', 'PQRS', 'TUV', 'WXYZ'][Number(k)];
        if (letters) b.append(el('small', letters));
        pad.append(b);
      });
      var call = button('Call', function () {
        cfg.notify(digits ? 'Demo only: no call is placed' : 'Enter a number first');
      }, 'rwcall');
      if (cfg.icons) call.innerHTML = ICON.call;
      s.body.append(num, sub, pad, call);
    }

    function list(index) {
      s.body.replaceChildren();
      var tabs = el('div', '', 'rwtabs');
      tabNames.forEach(function (n, i) { tabs.append(button(n, function () { list(i); }, i === index ? 'on' : '')); });
      s.body.append(tabs);
      var entries = index === 0 ? calls.slice(0, 1) : calls;
      entries.forEach(function (c) {
        var r = button('', function () { cfg.notify('Demo contact: ' + c[0]); }, 'rwrow');
        if (c[3]) {
          var av = el('div', '', 'rwav');
          av.style.background = c[3];
          av.textContent = c[0].charAt(0);
          r.append(av);
        }
        var mid = el('div', '', 'rwmid');
        mid.append(el('div', '', 'rwnm') , el('div', '', 'rwsub'));
        mid.firstChild.textContent = c[0];
        mid.lastChild.textContent = c[1];
        r.append(mid);
        if (c[2]) r.append(el('div', '', 'rwtime'));
        if (c[2]) r.lastChild.textContent = c[2];
        if (c[4] && ICON[c[4]]) {
          var g = el('div', '', 'rwglyph');
          g.innerHTML = ICON[c[4]];
          r.append(g);
        }
        s.body.append(r);
      });
      var fab = el('button', '', 'rwfab');
      fab.title = 'Keypad';
      fab.innerHTML = ICON.pad;
      fab.onclick = keypad;
      s.root.append(fab);
    }

    s.bar.append(el('strong', cfg.phoneTitle || 'Phone'));
    action(s.bar, cfg, 'Search', function () { list(2); });
    action(s.bar, cfg, 'More', function () { cfg.notify('Sample Phone settings'); });
    list(1);
    return function () {
      if (s.body.querySelector('.rwpad')) { list(1); return true; }
      return false;
    };
  }

  /* ---------- Chrome: the address field, the page under it ---------- */
  function chrome(host, cfg) {
    var s = frame(host, cfg), showing = 'page';
    var editable = cfg.addressEditable !== false;
    var field;
    if (editable) {
      field = el('input');
      field.value = cfg.address;
      field.setAttribute('aria-label', 'Address bar');
      field.onkeydown = function (e) { if (e.key === 'Enter') { search(); field.blur(); } };
    } else {
      field = el('div', '', 'rwurl');
      var link = el('b', cfg.addressHost || '');
      field.append(link, document.createTextNode(cfg.addressPath || ''));
      field.onclick = function () { if (window.snd) snd('tick'); cfg.notify('Search or type URL'); };
    }
    function restore() {
      showing = 'page';
      s.body.replaceChildren();
      if (cfg.site) {
        var site = el('div', '', 'rwsite');
        site.textContent = cfg.site;
        s.body.append(site);
      }
      var a = el('article');
      if (cfg.articleHTML) a.innerHTML = cfg.articleHTML;
      else {
        a.append(el('div', 'OS Rewind \u00b7 reconstructed browser page', 'rwcaption'), el('h2', cfg.headline));
        (cfg.article || []).forEach(function (p) { a.append(el('p', p)); });
      }
      s.body.append(a);
    }
    function search() {
      showing = 'search';
      s.body.replaceChildren(el('div', 'This is an offline browser demo.', 'rwcaption'),
        button('Back to the sample page', restore));
    }
    var showTabs = function () {
      showing = 'tabs';
      s.body.replaceChildren(button(cfg.headline, restore, 'rwrow'));
    };
    var showMenu = function () {
      showing = 'menu';
      s.body.replaceChildren(button('New tab', search, 'rwrow'), button('Back to the sample page', restore, 'rwrow'));
    };
    var tabsBtn;
    if (cfg.icons) {
      tabsBtn = el('button', cfg.tabsCount || '1', 'rwctab');
      tabsBtn.type = 'button';
      tabsBtn.onclick = showTabs;
      var moreBtn = el('button', '', 'rwic');
      moreBtn.innerHTML = ICON.dots;
      moreBtn.title = 'More';
      moreBtn.onclick = showMenu;
      s.bar.append(field, tabsBtn, moreBtn);
    } else {
      s.bar.append(field, button(cfg.tabsCount || '1', showTabs), button('\u22ee', showMenu));
    }
    if (cfg.progress) {
      var prog = el('div', '', 'rwprog');
      s.root.insertBefore(prog, s.body);
    }
    restore();
    return function () { if (showing === 'page') return false; restore(); return true; };
  }

  function news(host, cfg) {
    var s = frame(host, cfg), tab = 0, article = false;
    var topics = [['Android 10 arrives', 'Gesture navigation and dark theme'], ['Technology', 'A look at the Pixel era'], ['Science', 'Stories from around the world']];
    function list(i) {
      tab = i; article = false; s.body.replaceChildren();
      var tabs = el('div', '', 'rwtabs');
      ['For you', 'Headlines', 'Following', 'Newsstand'].forEach(function (t, k) { tabs.append(button(t, function () { list(k); }, k === i ? 'on' : '')); });
      s.body.append(tabs);
      s.body.append(el('div', 'Museum edition \u00b7 sample headlines', 'rwcaption'));
      topics.slice(i === 0 ? 0 : i - 1).forEach(function (t) {
        var r = button(t[0], function () {
          article = true;
          var a = el('article');
          a.append(el('h2', t[0]), el('p', t[1]), button('Back to Google News', function () { list(tab); }));
          s.body.replaceChildren(a);
        }, 'rwrow');
        r.append(el('small', t[1]));
        s.body.append(r);
      });
    }
    s.bar.append(el('strong', 'Google News'), button('Search', function () { list(1); }));
    list(0);
    return function () { if (!article) return false; list(tab); return true; };
  }

  window.RewindMaterial = { phone: phone, chrome: chrome, news: news, frame: frame };
})();
