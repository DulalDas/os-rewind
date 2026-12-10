/* OS Rewind - Android 5.0 Lollipop drawer, rebuilt as a real grid (poster 5).

   The poster's drawer is one screenshot: the icons and their labels are the same
   pixels, so nothing in it can be clicked and the whole drawer is a picture of a
   drawer. The icons are still the poster's own pixels, cut per tile at its own
   centres and sizes, and the labels are drawn here at the poster's own type size
   and row pitch.

   This poster's names are all readable and all name real Lollipop apps, so they are
   kept exactly as the poster has them, including the two Chromes and the two
   Calculators, which are two different tiles on the poster and stay two here. */
(function () {
  var dr = document.getElementById('drawer');
  if (!dr) return;

  var old = document.getElementById('dg');
  if (old) old.style.display = 'none';

  /* the page's own drawer rule carries !important, so the clean plate goes in as a
     rule too: flat background here, the plate itself inside the scroller below */
  var st = document.createElement('style');
  /* the plate is the poster's own drawer crop, which carries the poster's status bar
     and its 12:30 clock in the pixels; our own status bar has to stay on top of it,
     the way it does on every other page, so the drawer never shows a second clock */
  st.textContent = '#drawer{background:#f5f5f5!important;overflow-y:auto!important;overflow-x:hidden!important}#sb{z-index:80!important}';
  document.head.appendChild(st);

  /* poster metrics, in the drawer's own 480x880 space */
  var C = [72, 181, 294, 404];
  var R = [184, 317, 448, 582, 715];
  var N = [['Gmail', 'gmail'], ['Calendar', 'calendar'], ['Chrome', 'chrome'], ['Chrome', 'chrome2'],
           ['Phone', 'phone'], ['Clock', 'clockkk'], ['Translate', 'translate'], ['Apps', 'appsfolder'],
           ['Maps', 'maps'], ['Spotify', 'spotify'], ['YouTube', 'youtube'], ['Drive', 'drive'],
           ['Calculator', 'calculator'], ['Hangouts', 'hangouts'], ['Photos', 'photos'], ['Contacts', 'contacts'],
           ['Calculator', 'calculator2'], ['Messages', 'messaging'], ['Music', 'music'], ['Settings', 'settings']];

  var wrap = document.createElement('div');
  wrap.id = 'llg';
  wrap.style.cssText = 'position:absolute;left:0;top:0;width:480px;height:880px;z-index:1';

  var plate = document.createElement('img');
  plate.src = 'assets/ll/ll-bg.jpg';
  plate.alt = '';
  plate.style.cssText = 'position:absolute;left:0;top:0;width:480px;height:880px;pointer-events:none';
  wrap.appendChild(plate);

  N.forEach(function (n, i) {
    var r = Math.floor(i / 4), c = i % 4;
    var cx = C[c], cy = R[r];
    var d = document.createElement('div');
    d.className = 'llc';
    d.title = n[0];
    d.style.cssText = 'position:absolute;left:' + (cx - 40) + 'px;top:' + (cy - 40) + 'px;width:80px;text-align:center;cursor:pointer;-webkit-tap-highlight-color:transparent';
    var im = document.createElement('img');
    im.src = 'assets/ll/t' + ('0' + (i + 1)).slice(-2) + '.png';
    im.alt = '';
    im.style.cssText = 'display:block;width:80px;height:80px';
    d.appendChild(im);
    var sp = document.createElement('span');
    sp.textContent = n[0];
    sp.style.cssText = 'display:block;margin-top:6px;font-size:13px;color:#5f6368;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis';
    d.appendChild(sp);
    d.onclick = function (e) {
      e.stopPropagation();
      try { if (window.snd) snd('tick'); } catch (err) {}
      try { dclose(); } catch (err) {}
      /* the Apps tile is the home screen's all-apps shortcut, not an app of its own:
         opening it as an app would leave an empty app layer over the drawer */
      if (n[1] === 'appsfolder') { try { B.appsfolder(); } catch (err) {} return; }
      openApp(n[1]);
    };
    wrap.appendChild(d);
  });
  dr.appendChild(wrap);
})();
