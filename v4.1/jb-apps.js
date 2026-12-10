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
