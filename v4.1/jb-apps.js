/* Android 4.1-4.3 Jelly Bean apps for poster 8.
   Interiors follow the Jelly Bean look: dark holo surfaces, the blue accent,
   cards replaced by plain list rows, and the app's own colour in the header. */
(function () {
  var I = window.ICS, M = I.more, el = I.el, L;
  function T(en, bn) { return L ? bn : en; }
  function page(host, o, cfg) {
    L = o.lang === 'bn';
    var sh = I.shell(); host.appendChild(sh.root);
    var open = -1;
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
        return;
      }
      var it = cfg.items[open];
      var big = el('div'); big.style.cssText = 'padding:16px 14px';
      var av = el('div', 'gav2', it[0].charAt(0)); av.style.cssText = 'width:64px;height:64px;border-radius:32px;font-size:26px;background:' + (it[2] || cfg.colour || '#2a6a9a');
      big.append(av, el('div', 'gfrom2', it[0]), el('div', 'gsnip2', it[1]));
      (cfg.detail ? cfg.detail(it) : []).forEach(function (l) {
        big.appendChild(el('div', '', '<div class="gsnip2" style="margin-top:6px">' + l + '</div>'));
      });
      sh.body.appendChild(big);
      var btn = el('div', 'grow2'); btn.style.cssText = 'justify-content:center;cursor:pointer;color:#6fb8e8;font-size:16px';
      var label = cfg.cta ? cfg.cta(it) : T('Open', 'খোলো');
      btn.textContent = label;
      var done = false;
      btn.onclick = function () {
        o.tick();
        if (cfg.onCta) { cfg.onCta(it, btn, o); return; }
        done = !done; btn.textContent = done ? T('Done', 'হয়ে গেছে') : label;
        o.toast(done ? T('Saved', 'সেভ হয়েছে') : T('Undone', 'বাতিল'));
      };
      sh.body.appendChild(btn);
    }
    draw();
    return { back: function () { if (open >= 0) { open = -1; draw(); return true; } o.onExit && o.onExit(); return true; } };
  }

  M.youtube = function (host, o) {
    return page(host, o, {
      title: 'YouTube', colour: '#cd2b26', search: T('Search YouTube', 'ইউটিউবে খোঁজো'),
      items: [[T('Nexus 4 unboxing', 'নেক্সাস ৪ আনবক্সিং'), T('4:12 · 1.2M views', '৪:১২ · ১২ লাখ ভিউ'), '#cd2b26'],
        [T('Android 4.1 Jelly Bean hands-on', 'অ্যান্ড্রয়েড ৪.১ হ্যান্ডস-অন'), T('7:38 · 880K views', '৭:৩৮ · ৮.৮ লাখ ভিউ'), '#cd2b26'],
        [T('Kolkata tram ride', 'কলকাতার ট্রাম যাত্রা'), T('12:04 · 44K views', '১২:০৪ · ৪৪ হাজার ভিউ'), '#cd2b26']],
      detail: function () { return [T('Published 2012 · 720p', 'প্রকাশ ২০১২ · ৭২০পি'), T('Tap the thumbnail to play', 'চালাতে থাম্বনেইলে চাপো')]; },
      cta: function () { return T('Play', 'চালাও'); },
      onCta: function (it, btn, o) { o.tick(); btn.textContent = T('Playing…', 'চলছে…'); o.toast(T('Playing at 720p', '৭২০পি-তে চলছে')); setTimeout(function () { btn.textContent = T('Play', 'চালাও'); }, 1600); }
    });
  };
  M.currents = function (host, o) {
    return page(host, o, {
      title: 'Currents', colour: '#2f6fb5',
      items: [[T('The Verge', 'দ্য ভার্জ'), T('Nexus 4 review: the new benchmark', 'নেক্সাস ৪ রিভিউ'), '#2f6fb5'],
        [T('AnandTech', 'আনন্দটেক'), T('Jelly Bean performance tested', 'জেলি বিন পারফরম্যান্স'), '#2f6fb5'],
        [T('Telegraph', 'টেলিগ্রাফ'), T('Kolkata metro extension approved', 'কলকাতা মেট্রো সম্প্রসারণ'), '#2f6fb5']],
      detail: function () { return [T('3 editions synced', '৩টি সংস্করণ সিঙ্ক')]; },
      cta: function () { return T('Read', 'পড়ো'); }
    });
  };
  M.evernote = function (host, o) {
    return page(host, o, {
      title: 'Evernote', colour: '#3f965a', search: T('Search notes', 'নোট খোঁজো'),
      items: [[T('Poster notes', 'পোস্টার নোট'), T('19 panels, sources to collect', '১৯ প্যানেল, সূত্র জোগাড় করা বাকি'), '#3f965a'],
        [T('Shopping', 'শপিং'), T('Phone stand, micro-SD', 'ফোন স্ট্যান্ড, মাইক্রো এসডি'), '#3f965a'],
        [T('Idea: OS Rewind', 'আইডিয়া: OS Rewind'), T('A phone per poster', 'প্রতি পোস্টারে একটা ফোন'), '#3f965a']],
      detail: function () { return [T('Edited today · synced', 'আজ এডিট · সিঙ্ক হয়েছে')]; },
      cta: function () { return T('Edit note', 'নোট এডিট'); }
    });
  };
  M.videos = function (host, o) {
    return page(host, o, {
      title: T('Videos', 'ভিডিও'), colour: '#e08a2a',
      items: [[T('IMG_20120712_1052.mp4', 'IMG_20120712_1052.mp4'), T('12 MB · 0:48', '১২ MB · ০:৪৮'), '#e08a2a'],
        [T('Nexus launch clip.mp4', 'নেক্সাস লঞ্চ ক্লিপ.mp4'), T('84 MB · 3:20', '৮৪ MB · ৩:২০'), '#e08a2a']],
      detail: function () { return [T('Stored on this device', 'এই ডিভাইসে রাখা')]; },
      cta: function () { return T('Play', 'চালাও'); }
    });
  };
  M.talk = function (host, o) {
    return page(host, o, {
      title: 'Talk', colour: '#4aa05a',
      items: [[T('Rupa', 'রূপা'), T('Online · typing', 'অনলাইন · লিখছে'), '#c2586a'],
        [T('Sujit', 'সুজিৎ'), T('Away · 12m', 'দূরে · ১২ মি'), '#4a9e4a']],
      detail: function () { return [T('Google Talk · signed in as dulaldastk', 'গুগল টক · dulaldastk হিসেবে')]; },
      cta: function () { return T('Send message', 'মেসেজ পাঠাও'); }
    });
  };
  M.messenger = function (host, o) {
    return page(host, o, {
      title: 'Messenger', colour: '#3f6fb5',
      items: [[T('Rupa', 'রূপা'), T('Are you home? · 2m', 'তুমি বাড়িতে? · ২ মি'), '#c2586a'],
        [T('Sujit', 'সুজিৎ'), T('Sent the poster file · 1h', 'পোস্টার ফাইল পাঠালাম · ১ ঘ'), '#4a9e4a']],
      detail: function () { return [T('SMS · sent from this phone', 'এসএমএস · এই ফোন থেকে')]; },
      cta: function () { return T('Reply', 'উত্তর'); }
    });
  };
  M.fieldtrip = function (host, o) {
    return page(host, o, {
      title: 'Field Trip', colour: '#3f965a',
      items: [[T('Indian Museum', 'ইন্ডিয়ান মিউজিয়াম'), T('Architecture · 400 m', 'স্থাপত্য · ৪০০ মি'), '#3f965a'],
        [T('Coffee House', 'কফি হাউস'), T('Food · 300 m', 'খাবার · ৩০০ মি'), '#a5603a'],
        [T('Marble Palace', 'মার্বেল প্যালেস'), T('Historic · 2 km', 'ঐতিহাসিক · ২ কিমি'), '#2f6fb5']],
      detail: function () { return [T('Opens when you are nearby', 'কাছে গেলে খোলে')]; },
      cta: function () { return T('Directions', 'পথ দেখাও'); }
    });
  };
  M.now = function (host, o) {
    L = o.lang === 'bn';
    var sh = I.shell(); host.appendChild(sh.root);
    sh.bar.innerHTML = ''; sh.bar.appendChild(el('div', 'ti', 'Google Now'));
    sh.bar.appendChild(I.act(I.REFRESH, function () { o.tick(); o.toast(T('Cards refreshed', 'কার্ড রিফ্রেশ হয়েছে')); }));
    sh.body.className = 'body';
    var cards = [
      [T('Weather', 'আবহাওয়া'), T('Kolkata · 31° and humid, rain by evening', 'কলকাতা · ৩১° ভ্যাপসা, সন্ধ্যায় বৃষ্টি'), '#2f6fb5'],
      [T('Traffic to work', 'কাজে যাওয়ার রাস্তা'), T('24 minutes · light traffic on AJC Bose Road', '২৪ মিনিট · এজেসি বোস রোডে হালকা ট্রাফিক'), '#c8402f'],
      [T('Upcoming', 'আসন্ন'), T('Nexus launch video, 6:00 PM', 'নেক্সাস লঞ্চ ভিডিও, সন্ধ্যা ৬টা'), '#4aa05a']
    ];
    cards.forEach(function (c) {
      var d = el('div', 'grow2'); d.style.cssText = 'display:block;padding:12px 14px';
      var a = el('div', 'gav2', c[0].charAt(0)); a.style.cssText = 'width:34px;height:34px;border-radius:17px;font-size:15px;background:' + c[2] + ';float:left;margin-right:10px';
      d.append(a, el('div', 'gfrom2', c[0]), el('div', 'gsnip2', c[1]));
      d.onclick = function () { o.tick(); o.toast(c[0]); };
      sh.body.appendChild(d);
    });
    return { back: function () { o.onExit && o.onExit(); return true; } };
  };
})();

/* The three signature apps for 4.1-4.3, rebuilt from the Nexus 4 review screenshots
   (GSMArena, "Google Nexus 4 review: Royal road", review-860, /downloads/refs/n4b):
   People s027 (light list with blue letter headers and photos) and s033 (contact card
   with blue section labels), Play Music s084/s085 (dark navy list, orange headphones,
   RECENT/ARTISTS/ALBUMS/SONGS tabs), Gallery s063/s064 (Albums grid and stack view). */
(function () {
  var I = window.ICS, M = I.more, el = I.el, L;
  function T(en, bn) { return L ? bn : en; }
  var AV = ['#c2586a', '#4a9e4a', '#3f7fbf', '#b07a2a', '#7a5fb0', '#2f8f8f'];
  var JBAR = '#33b5e5';

  /* ---- People (light) ---- */
  M.people = function (host, o) {
    L = o.lang === 'bn';
    var sh = I.shell(); host.appendChild(sh.root);
    var C = [
      { n: 'Johnny Bravo', s: 'johnny.bravo@gmail.com', p: '033 124 5678' },
      { n: 'Johnny GSMArena', s: 'johnny@gsmarena.com', p: '033 555 1212' },
      { n: 'Mandark', s: 'mandark@gmail.com', p: '033 777 3131' },
      { n: 'Me', s: 'dulaldastk@gmail.com', p: '' },
      { n: 'Mom', s: '', p: '033 400 2211' },
      { n: 'Nick GSMArena', s: 'nick@gsmarena.com', p: '033 909 8080' },
      { n: 'Dexter', s: 'dextergsma@gmail.com', p: '088 573 8002' }
    ];
    var open = -1;
    function head() {
      sh.bar.innerHTML = ''; sh.bar.style.background = JBAR;
      if (open >= 0) {
        sh.bar.appendChild(I.act(I.BACK, function () { o.tick(); open = -1; draw(); }));
        sh.bar.appendChild(el('div', 'ti', C[open].n));
      } else {
        sh.bar.appendChild(el('div', '', '<svg viewBox="0 0 24 24" style="width:24px;height:24px;fill:#fff"><path d="M16 11a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm-8 1a3 3 0 1 0-3-3 3 3 0 0 0 3 3zm8 1c-2.7 0-8 1.3-8 4v2h16v-2c0-2.7-5.3-4-8-4zm-8 1c-2.3 0-6 1-6 3v2h5v-2c0-1.2.6-2.2 1.6-3z"/></svg>'));
        sh.bar.appendChild(el('div', '', '<svg viewBox="0 0 24 24" style="width:24px;height:24px;fill:#fff"><path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm0 2c-2.7 0-8 1.3-8 4v2h16v-2c0-2.7-5.3-4-8-4z"/></svg>'));
      }
      sh.bar.appendChild(el('div', '', '<svg viewBox="0 0 24 24" style="width:22px;height:22px;fill:#fff"><path d="M12 2l3 6.6 7 .9-5 4.8 1.3 7L12 18l-6.3 3.3L7 14.3 2 9.5l7-.9z"/></svg>'));
    }
    function draw() {
      head();
      sh.body.className = 'body';
      sh.body.style.background = open >= 0 ? '#fff' : '#f7f7f7';
      sh.body.innerHTML = '';
      if (open < 0) {
        var last = '';
        C.forEach(function (c, i) {
          var letter = c.n.charAt(0).toUpperCase();
          if (letter !== last) {
            last = letter;
            var h = el('div','',letter); h.style.cssText = 'padding:10px 14px 4px;color:#2a9fd0;font-size:14px;border-bottom:1px solid #b9dff0;margin-bottom:2px';
            sh.body.appendChild(h);
          }
          var d = el('div'); d.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border-bottom:1px solid #e4e4e4;cursor:pointer;background:#fff';
          var n = el('div','',c.n); n.style.cssText = 'font-size:18px;color:#3a3a3a';
          var a = el('div','',c.n.charAt(0)); a.style.cssText = 'width:40px;height:40px;border-radius:3px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:18px;background:' + AV[i % AV.length];
          d.append(n, a);
          d.onclick = function () { o.tick(); open = i; draw(); };
          sh.body.appendChild(d);
        });
        var foot = el('div'); foot.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:10px 18px;background:#4a4a4a;color:#e8e8e8';
        foot.innerHTML = '<span style="font-size:18px">&#128269;</span><span style="font-size:18px">&#128100;+</span><span style="font-size:18px">&#8942;</span>';
        sh.body.appendChild(foot);
        return;
      }
      var c = C[open];
      var big = el('div'); big.style.cssText = 'padding:14px 16px 10px;background:#fff;border-bottom:1px solid #e0e0e0';
      if (c.p) {
        big.appendChild(el('div', '', '<div style="font-size:22px;color:#333">' + c.p + '</div><div style="font-size:12px;color:#9a9a9a;margin-top:2px">MOBILE</div>'));
      }
      if (c.s) {
        big.appendChild(el('div', '', '<div style="font-size:15px;color:#2a9fd0;letter-spacing:1px;margin-top:14px">EMAIL</div><div style="font-size:17px;color:#333;margin-top:6px">' + c.s + '</div><div style="font-size:12px;color:#9a9a9a">OTHER</div>'));
      }
      big.appendChild(el('div', '', '<div style="font-size:15px;color:#2a9fd0;letter-spacing:1px;margin-top:14px">EVENTS</div><div style="font-size:17px;color:#333;margin-top:6px">2/5/2007</div><div style="font-size:12px;color:#9a9a9a">BIRTHDAY</div>'));
      big.appendChild(el('div', '', '<div style="font-size:15px;color:#2a9fd0;letter-spacing:1px;margin-top:14px">NOTES</div><div style="font-size:15px;color:#8a8a8a;margin-top:6px">' + T('Met at the poster shoot', 'পোস্টার শুটে দেখা') + '</div>'));
      big.onclick = function () { o.tick(); o.toast(c.p || c.s); };
      sh.body.appendChild(big);
      var acts = el('div'); acts.style.cssText = 'display:flex;gap:22px;justify-content:center;padding:18px 0';
      [[I.PHONEIC, 'phone'], [I.MSGIC, 'messaging']].forEach(function (x) {
        var b = el('div', '', '<svg viewBox="0 0 24 24" style="width:26px;height:26px;fill:#2a9fd0">' + x[0] + '</svg>');
        b.style.cssText = 'width:58px;height:58px;border-radius:29px;background:#e6f4fa;display:flex;align-items:center;justify-content:center;cursor:pointer';
        b.onclick = function () { o.tick(); openApp(x[1]); };
        acts.appendChild(b);
      });
      sh.body.appendChild(acts);
    }
    draw();
    return { back: function () { if (open >= 0) { open = -1; draw(); return true; } o.onExit && o.onExit(); return true; } };
  };

  /* ---- Play Music ---- */
  M.music = function (host, o) {
    L = o.lang === 'bn';
    var sh = I.shell(); host.appendChild(sh.root);
    var tab = 'artists';
    var R = {
      recent: [[T('Unknown artist', 'অজানা শিল্পী'), '']],
      artists: [[T('Unknown artist', 'অজানা শিল্পী'), ''], ['Bon Jovi', ''], ['GSMArena.com', ''], ['Ladytron', '']],
      albums: [['1080p videos', T('Unknown artist', 'অজানা শিল্পী')], ['AQ test', 'GSMArena.com'], ['AQ Test', T('Unknown artist', 'অজানা শিল্পী')], ['Best of Bon Jovi', 'Bon Jovi'], ['Destroy Everything You Tou..', 'Ladytron'], ['Loudspeaker test', 'GSMArena.com']],
      songs: [[T('Loudspeaker test', 'লাউডস্পিকার টেস্ট'), 'GSMArena.com'], ['AQ test', 'GSMArena.com'], ['Best of Bon Jovi', 'Bon Jovi']]
    };
    function head() {
      sh.bar.innerHTML = ''; sh.bar.style.background = 'transparent';
      var head1 = '<svg viewBox="0 0 24 24" style="width:22px;height:22px;fill:#f0a03a"><path d="M12 3a9 9 0 0 0-9 9v7h4v-7a5 5 0 0 1 10 0v7h4v-7a9 9 0 0 0-9-9z"/></svg>';
      sh.bar.appendChild(el('div', '', head1));
      sh.bar.appendChild(el('div', 'ti', T('All music', 'সব গান')));
      sh.bar.appendChild(I.act(I.SEARCH, function () { o.tick(); o.toast(T('Search music', 'গান খোঁজো')); }));
    }
    function draw() {
      head();
      sh.body.className = 'body';
      sh.body.style.background = 'linear-gradient(#1b2430,#141b24)';
      sh.body.innerHTML = '';
      var tabs = el('div'); tabs.style.cssText = 'display:flex;border-bottom:1px solid #2a3441';
      [['recent', T('RECENT', 'সাম্প্রতিক')], ['artists', T('ARTISTS', 'শিল্পী')], ['albums', T('ALBUMS', 'অ্যালবাম')], ['songs', T('SONGS', 'গান')]].forEach(function (t) {
        var d = el('div','',t[1]); d.style.cssText = 'flex:1;text-align:center;padding:11px 0;font-size:12px;letter-spacing:1px;cursor:pointer;color:' + (tab === t[0] ? '#e8eef4' : '#7d8b99') + ';border-bottom:2px solid ' + (tab === t[0] ? '#4a9ed8' : 'transparent');
        d.onclick = function () { o.tick(); tab = t[0]; draw(); };
        tabs.appendChild(d);
      });
      sh.body.appendChild(tabs);
      (R[tab] || []).forEach(function (r, i) {
        var d = el('div'); d.style.cssText = 'display:flex;align-items:center;gap:12px;padding:12px 14px;border-bottom:1px solid #232d39;cursor:pointer';
        if (tab === 'albums' || tab === 'songs') {
          var art = el('div'); art.style.cssText = 'width:48px;height:48px;background:linear-gradient(135deg,' + AV[i % AV.length] + ',#232d39)';
          d.appendChild(art);
          var m = el('div'); m.append(el('div', 'gfrom2', r[0]), el('div', 'gsnip2', r[1]));
          d.append(m);
        } else {
          d.appendChild(el('div', 'gfrom2', r[0]));
        }
        var chev = el('div','','&#9654;'); chev.style.cssText = 'margin-left:auto;color:#5d6b78;font-size:12px';
        d.appendChild(chev);
        d.onclick = function () { o.tick(); o.toast(T('Playing ', 'চলছে ') + r[0]); };
        sh.body.appendChild(d);
      });
    }
    draw();
    return { back: function () { o.onExit && o.onExit(); return true; } };
  };

  /* ---- Gallery ---- */
  M.gallery = function (host, o) {
    L = o.lang === 'bn';
    var sh = I.shell(); host.appendChild(sh.root);
    var view = 'albums', open = -1;
    function head() {
      sh.bar.innerHTML = ''; sh.bar.style.background = '#101418';
      if (open >= 0) sh.bar.appendChild(I.act(I.BACK, function () { o.tick(); open = -1; draw(); }));
      sh.bar.appendChild(el('div', 'ti', open >= 0 ? 'IMG_2012_1207_10' + open + '.jpg' : T('Albums', 'অ্যালবাম')));
      sh.bar.appendChild(I.act(I.SEARCH, function () { o.tick(); o.toast(T('Search gallery', 'গ্যালারিতে খোঁজো')); }));
      var cam = el('div', '', '<svg viewBox="0 0 24 24" style="width:22px;height:22px;fill:#a8b8c8"><path d="M9 3l-1.5 2H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3.5L15 3zm3 5a5 5 0 1 1 0 10 5 5 0 0 1 0-10z"/></svg>');
      cam.style.cssText = 'width:40px;height:40px;display:flex;align-items:center;justify-content:center;cursor:pointer';
      cam.onclick = function () { o.tick(); openApp('camera'); };
      sh.bar.appendChild(cam);
    }
    function draw() {
      head(); sh.body.className = 'body'; sh.body.style.background = '#0d1116'; sh.body.innerHTML = '';
      if (view === 'albums') {
        var tabs = el('div'); tabs.style.cssText = 'display:flex;border-bottom:1px solid #232d39';
        ['ALBUMS', 'LOCATIONS', 'TIMES', 'PEOPLE', 'TAGS'].forEach(function (t, i) {
          var d = el('div','',t); d.style.cssText = 'flex:1;text-align:center;padding:10px 0;font-size:11px;letter-spacing:1px;cursor:pointer;color:' + (i === 0 ? '#e8eef4' : '#7d8b99') + ';border-bottom:2px solid ' + (i === 0 ? '#4a9ed8' : 'transparent');
          d.onclick = function () { o.tick(); o.toast(t); };
          tabs.appendChild(d);
        });
        sh.body.appendChild(tabs);
        var g = el('div'); g.style.cssText = 'display:grid;grid-template-columns:repeat(2,1fr);gap:2px;padding:2px';
        [['Camera', 24], [T('Screenshots', 'স্ক্রিনশট'), 9], ['Download', 4], [T('Poster shots', 'পোস্টার শট'), 12]].forEach(function (a, i) {
          var c = el('div'); c.style.cssText = 'position:relative;height:150px;background:linear-gradient(135deg,' + AV[i % AV.length] + ',#1a2430);cursor:pointer';
          var lab = el('div','',a[0] + ' · ' + a[1]); lab.style.cssText = 'position:absolute;left:8px;bottom:8px;color:#fff;font-size:14px;text-shadow:0 1px 3px #000';
          c.appendChild(lab);
          c.onclick = function () { o.tick(); open = i; draw(); };
          g.appendChild(c);
        });
        sh.body.appendChild(g);
        return;
      }
      var g2 = el('div'); g2.style.cssText = 'display:grid;grid-template-columns:repeat(3,1fr);gap:3px;padding:3px';
      for (var i = 0; i < 15; i++) {
        var t2 = el('div'); t2.style.cssText = 'height:96px;background:linear-gradient(' + (120 + i * 12) + 'deg,' + AV[i % AV.length] + ',#1a2430);cursor:pointer';
        (function (k) { t2.onclick = function () { o.tick(); o.toast('IMG_2012_1207_10' + k + '.jpg'); }; })(i);
        g2.appendChild(t2);
      }
      sh.body.appendChild(g2);
    }
    draw();
    return { back: function () { if (open >= 0) { open = -1; draw(); return true; } o.onExit && o.onExit(); return true; } };
  };
})();
