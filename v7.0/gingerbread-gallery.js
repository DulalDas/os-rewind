/* Android 2.3 Gingerbread Gallery.
   Built from the real Gingerbread Gallery screenshots in GSMArena's Google Nexus S review:
   gsmarena_038 (the thumbnail grid with the dark title bar and the camera and grid buttons),
   gsmarena_040 (the single photo view with the 26/46 counter, the camera button, the two zoom
   buttons and the Slideshow and Menu bar) and gsmarena_042 (the long-press menu: Details, Set as,
   Crop, Rotate Left, Rotate Right, with Share, Delete and More in the bar below). */
window.GingerbreadGallery = function (host, o) {
  o = o || {};
  var L = o.lang === 'bn';
  function T(en, bn) { return L ? bn : en; }
  var el = function (t, c, h) { var d = document.createElement(t); if (c) d.className = c; if (h != null) d.innerHTML = h; return d; };

  var photos = (o.photos || []).slice();
  var IC = {
    grid: '<svg viewBox="0 0 24 24"><path d="M4 4h7v7H4zm9 0h7v7h-7zM4 13h7v7H4zm9 0h7v7h-7z"/></svg>',
    cam: '<svg viewBox="0 0 24 24"><path d="M9 4l-1.5 2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.5L15 4zm3 4.5A4.5 4.5 0 1 1 7.5 13 4.5 4.5 0 0 1 12 8.5zm0 2A2.5 2.5 0 1 0 14.5 13 2.5 2.5 0 0 0 12 10.5z"/></svg>',
    zin: '<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="#dcdcdc" stroke-width="2"/><path d="M15.4 15.4L21 21" stroke="#dcdcdc" stroke-width="2"/><path d="M8 10.5h5M10.5 8v5" stroke="#dcdcdc" stroke-width="1.6"/></svg>',
    zout: '<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="#dcdcdc" stroke-width="2"/><path d="M15.4 15.4L21 21" stroke="#dcdcdc" stroke-width="2"/><path d="M8 10.5h5" stroke="#dcdcdc" stroke-width="1.6"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
    dots: '<svg viewBox="0 0 24 24"><circle cx="6" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="18" cy="12" r="2"/></svg>'
  };

  var CSS = ''
    + '.gl{position:absolute;inset:0;background:#000;display:flex;flex-direction:column;font-family:"DroidSans",Arial,sans-serif;color:#fff;overflow:hidden}'
    + '.gl .gtb{flex:0 0 auto;height:54px;background:#111;border-bottom:1px solid #000;display:flex;align-items:center;gap:6px;padding:0 8px}'
    + '.gl .gtb .ic{width:40px;height:40px;display:flex;align-items:center;justify-content:center;cursor:pointer}'
    + '.gl .gtb svg{width:24px;height:24px;fill:#dcdcdc}'
    + '.gl .gtb .ttl{flex:1;font-size:19px;color:#eee;padding-left:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '.gl .gtb .cnt{font-size:17px;color:#e6e6e6;margin-right:4px}'
    + '.gl .ggrid{flex:1;overflow-y:auto;display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:8px 8px 8px 50px;background:#0b0b0b;align-content:start}'
    + '.gl .ggrid div{aspect-ratio:1/1;background-size:cover;background-position:center;border:1px solid #1d1d1d;cursor:pointer}'
    + '.gl .ggrid div:active{border-color:#8cc63f}'
    + '.gl .gph{flex:1;display:flex;align-items:center;justify-content:center;background:#000;overflow:hidden}'
    + '.gl .gph img{max-width:100%;max-height:100%;transition:transform .18s ease;cursor:pointer}'
    + '.gl .gbb{flex:0 0 auto;height:58px;background:#111;border-top:1px solid #000;display:flex;align-items:center}'
    + '.gl .gbb .gz{width:56px;height:100%;display:flex;align-items:center;justify-content:center;cursor:pointer}'
    + '.gl .gbb .gbtn{flex:1;height:100%;display:flex;align-items:center;justify-content:center;gap:6px;font-size:15px;color:#eee;cursor:pointer;border-left:1px solid #3a3a3a;white-space:nowrap;overflow:hidden}'
    + '.gl .gbb .gbtn:active{background:#1e1e1e}'
    + '.gl .gbb svg{width:22px;height:22px;fill:#dcdcdc}'
    + '.gl .gzsl{position:absolute;left:7px;top:96px;bottom:110px;width:34px;display:flex;flex-direction:column;align-items:center;z-index:6;pointer-events:none}'
    + '.gl .gzsl .t{width:30px;height:30px;border-radius:7px;background:rgba(38,38,38,.92);border:1px solid #4d4d4d;display:flex;align-items:center;justify-content:center;cursor:pointer;pointer-events:auto}'
    + '.gl .gzsl .t:active{background:#2f2f2f}'
    + '.gl .gzsl .t svg{width:18px;height:18px;fill:#e4e4e4}'
    + '.gl .gzsl .tr{flex:1;width:8px;margin:8px 0;border-radius:4px;background:rgba(120,120,120,.55);position:relative;pointer-events:auto}'
    + '.gl .gzsl .kn{position:absolute;left:-7px;width:22px;height:26px;margin-top:-13px;border-radius:6px;background:linear-gradient(#efefef,#b9b9b9);border:1px solid #6f6f6f;cursor:pointer}'
    + '.gl .gmn{position:absolute;right:10px;bottom:68px;background:#1c1c1c;border:1px solid #000;border-radius:3px;box-shadow:0 5px 14px rgba(0,0,0,.75);min-width:196px;z-index:8}'
    + '.gl .gmn div{padding:12px 14px;font-size:16px;color:#eee;border-bottom:1px solid #2b2b2b;display:flex;align-items:center;gap:11px;cursor:pointer}'
    + '.gl .gmn div:last-child{border-bottom:0}'
    + '.gl .gmn div:active{background:#2f2f2f}'
    + '.gl .gmn svg{width:20px;height:20px;fill:#cfcfcf}'
    + '.gl .gmn i{font-style:normal;font-size:17px;width:20px;text-align:center;color:#cfcfcf}';
  if (!document.getElementById('glCSS')) { var st = el('style'); st.id = 'glCSS'; st.textContent = CSS; document.head.appendChild(st); }

  var root = el('div', 'gl');
  var bar = el('div', 'gtb');
  var body = el('div', 'ggrid');
  var foot = el('div', 'gbb');
  root.append(bar, body, foot);
  host.innerHTML = ''; host.appendChild(root);

  var idx = 0, zoom = 1, rot = 0, menuEl = null, slide = null, cols = 3;

  function setCols(n) {
    cols = Math.max(2, Math.min(5, n));
    body.style.gridTemplateColumns = 'repeat(' + cols + ',1fr)';
    var kn = root.querySelector('.gzsl .kn');
    if (kn) kn.style.top = Math.round((cols - 2) / 3 * 100) + '%';
  }

  function closeMenu() { if (menuEl) { menuEl.remove(); menuEl = null; } }

  function openMenu() {
    closeMenu();
    menuEl = el('div', 'gmn');
    [
      ['<svg viewBox="0 0 24 24" width="20" height="20"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 15h-2v-6h2zm0-8h-2V7h2z"/></svg>', 'Details', function () { if (o.toast) o.toast(T('Camera', 'ক্যামেরা') + ' / IMG_00' + (idx + 1) + '.jpg'); }],
      ['<svg viewBox="0 0 24 24" width="20" height="20"><path d="M4 4h16v16H4zm2 12l3.5-4.5 2.5 3 3-4 3 5.5z"/></svg>', T('Set as', 'সেট করো'), function () { if (o.onWallpaper) o.onWallpaper(photos[idx]); if (o.toast) o.toast(T('Set as wallpaper', 'ওয়ালপেপার সেট হয়েছে')); }],
      ['<svg viewBox="0 0 24 24" width="20" height="20"><path d="M7 3v4H3v2h4v8h8v4h2v-4h4v-2h-4V7H7V3zm2 6h6v6H9z"/></svg>', T('Crop', 'ক্রপ'), function () { if (o.toast) o.toast(T('Crop', 'ক্রপ')); }],
      ['&#8634;', T('Rotate Left', 'বাঁয়ে ঘোরাও'), function () { rot -= 90; applyZoom(); }],
      ['&#8635;', T('Rotate Right', 'ডানে ঘোরাও'), function () { rot += 90; applyZoom(); }]
    ].forEach(function (it) {
      var d = el('div', '<i>' + it[0] + '</i>' + it[1]);
      d.innerHTML = '<i>' + it[0] + '</i>' + it[1];
      d.onclick = function (ev) { ev.stopPropagation(); closeMenu(); it[2](); };
      menuEl.appendChild(d);
    });
    root.appendChild(menuEl);
  }

  function applyZoom() {
    var im = body.querySelector('img');
    if (im) im.style.transform = 'scale(' + zoom + ') rotate(' + rot + 'deg)';
  }

  function paintGrid() {
    stopSlide();
    closeMenu();
    bar.innerHTML = '<div class="gic">' + IC.grid + '</div><div class="gttl">' + T('Camera', 'ক্যামেরা') + '</div><div class="gic" data-a="cam">' + IC.cam + '</div>';
    bar.querySelector('[data-a="cam"]').onclick = function () { if (o.onCamera) o.onCamera(); };
    var oldSl = root.querySelector('.gzsl'); if (oldSl) oldSl.remove();
    body.className = 'ggrid';
    body.innerHTML = '';
    photos.forEach(function (p, i) {
      var d = el('div');
      d.style.backgroundImage = 'url("' + p + '")';
      d.onclick = function () { idx = i; paintPhoto(); };
      body.appendChild(d);
    });
    foot.innerHTML = '';
    foot.style.display = 'none';
    var sl = el('div', 'gzsl');
    sl.innerHTML = '<div class="t" data-a="zin"><svg viewBox="0 0 24 24"><path d="M12 6l7 9H5z"/></svg></div><div class="tr"><div class="kn"></div></div><div class="t" data-a="zout"><svg viewBox="0 0 24 24"><path d="M12 18l-7-9h14z"/></svg></div>';
    root.appendChild(sl);
    sl.querySelector('[data-a="zin"]').onclick = function () { setCols(cols - 1); };
    sl.querySelector('[data-a="zout"]').onclick = function () { setCols(cols + 1); };
    var track = sl.querySelector('.tr');
    track.onclick = function (ev) {
      var r = track.getBoundingClientRect();
      var f = (ev.clientY - r.top) / r.height;
      setCols(2 + Math.round(Math.max(0, Math.min(1, f)) * 3));
    };
    setCols(cols);
  }

  function paintPhoto() {
    closeMenu();
    zoom = 1; rot = 0;
    bar.innerHTML = '<div class="gic" data-a="grid">' + IC.grid + '</div><div class="gic">' + IC.cam + '</div>'
      + '<div class="gcnt">' + (idx + 1) + '/' + photos.length + '</div><div style="flex:1"></div><div class="gic" data-a="cam">' + IC.cam + '</div>';
    bar.querySelector('[data-a="grid"]').onclick = function () { paintGrid(); };
    bar.querySelector('[data-a="cam"]').onclick = function () { if (o.onCamera) o.onCamera(); };
    var oldSl2 = root.querySelector('.gzsl'); if (oldSl2) oldSl2.remove();
    body.className = 'gph';
    body.innerHTML = '<img src="' + photos[idx] + '" alt="">';
    var im = body.querySelector('img');
    im.onclick = function () { toggleBar(); };
    var press = null;
    im.addEventListener('mousedown', function () { press = setTimeout(openMenu, 550); });
    im.addEventListener('mouseup', function () { if (press) clearTimeout(press); });
    im.addEventListener('mouseleave', function () { if (press) clearTimeout(press); });

    foot.style.display = '';
    foot.innerHTML = '<div class="gz" data-a="zo">' + IC.zout + '</div><div class="gz" data-a="zi">' + IC.zin + '</div>'
      + '<div class="gbtn" data-a="slide">' + IC.play + '<span>' + T('Slideshow', 'স্লাইডশো') + '</span></div>'
      + '<div class="gbtn" data-a="menu">' + IC.dots + '<span>' + T('Menu', 'মেনু') + '</span></div>';
    foot.querySelector('[data-a="zi"]').onclick = function () { zoom = Math.min(3, zoom + 0.4); applyZoom(); };
    foot.querySelector('[data-a="zo"]').onclick = function () { zoom = Math.max(1, zoom - 0.4); applyZoom(); };
    foot.querySelector('[data-a="menu"]').onclick = function (ev) { ev.stopPropagation(); openMenu(); };
    foot.querySelector('[data-a="slide"]').onclick = function () { if (slide) stopSlide(); else startSlide(); };
  }

  function startSlide() {
    var b = foot.querySelector('[data-a="slide"]');
    if (b) b.style.background = '#1e1e1e';
    slide = setInterval(function () {
      idx = (idx + 1) % photos.length;
      paintPhoto();
      startSlideAgain();
    }, 1600);
  }
  function startSlideAgain() {
    if (!slide) return;
    clearInterval(slide);
    slide = setInterval(function () {
      idx = (idx + 1) % photos.length;
      paintPhoto();
      startSlideAgain();
    }, 1600);
  }
  function stopSlide() { if (slide) { clearInterval(slide); slide = null; } }

  function toggleBar() {
    var on = bar.style.display !== 'none';
    bar.style.display = on ? 'none' : '';
    foot.style.display = on ? 'none' : '';
  }

  root.addEventListener('click', function (e) { if (menuEl && !menuEl.contains(e.target)) closeMenu(); });

  paintGrid();
  return {
    back: function () {
      if (menuEl) { closeMenu(); return true; }
      if (body.className === 'gph') { paintGrid(); return true; }
      if (o.onExit) o.onExit();
      return true;
    }
  };
};
