/* OS Rewind - Android 7.0 Nougat drawer, rebuilt as a real grid (poster 12).

   The poster's drawer was one screenshot: icons and labels in the same pixels, so no
   tile could be clicked on its own and the poster's grey placeholder pills read as
   broken text. The icons are still the poster's own pixels, cut per tile at the
   poster's own centres and sizes (row 1 is drawn larger than rows 2-6 and stays
   larger), and the labels are drawn here.

   Names: corrected where the icon identifies a real app (parent-approved), and the
   cell whose icon could not be identified is named Gallery and opens Gallery.

   Bottom edge: the poster's drawer screenshot stops at row six's icons, with no room
   under them for a label, so the last row's names would have fallen off the plate.
   The plate is extended flat past the poster's cut and the drawer scrolls, so row six
   can be reached and read. Nothing above row six moved. */
(function () {
  var dr = document.getElementById('drawer');
  if (!dr) return;

  var old = document.getElementById('dg');
  if (old) old.style.display = 'none';
  /* the page's own rule carries !important, so the clean plate goes in as a rule too */
  var st = document.createElement('style');
  st.textContent = '#drawer{background:#f1f1f1!important;overflow-y:auto!important;overflow-x:hidden!important}';
  document.head.appendChild(st);

  /* poster metrics, in the drawer's own 480x880 space */
  var C = [69, 183, 297, 410];
  var R = [[174, 80, 15, '#202124'], [325, 64, 13, '#5f6368'], [452, 64, 13, '#5f6368'],
           [582, 64, 13, '#5f6368'], [710, 64, 13, '#5f6368'], [838, 64, 13, '#5f6368']];
  /* name, app id, and 1 for the poster's own word on row 1 */
  var N = [['Phone', 'phone'], ['Messages', 'messaging'], ['Chrome', 'chrome'], ['Camera', 'camera'],
           ['Google', 'browser'], ['Calendar', 'calendar'], ['Gmail', 'gmail'], ['Play Store', 'play'],
           ['Drive', 'drive'], ['Phone', 'phone2'], ['Chrome', 'chrome2'], ['Contacts', 'contacts'],
           ['Maps', 'maps'], ['Calendar', 'calendar2'], ['Play Movies', 'movies'], ['Files', 'downloads'],
           ['Gallery', 'gallery'], ['Search', 'browser'], ['Messenger', 'messenger'], ['Docs', 'docs'],
           ['Google', 'browser'], ['Hangouts', 'hangouts'], ['Settings', 'settings'], ['Calculator', 'calculator']];

  var wrap = document.createElement('div');
  wrap.id = 'ngg';
  wrap.style.cssText = 'position:absolute;left:0;top:0;width:480px;height:904px;z-index:1';

  /* the plate lives inside the scroller, so it travels with the tiles and covers
     everything the scroll can reveal */
  var plate = document.createElement('img');
  plate.src = 'assets/ng/bg.jpg';
  plate.alt = '';
  plate.style.cssText = 'position:absolute;left:0;top:0;width:480px;height:904px;pointer-events:none';
  wrap.appendChild(plate);

  N.forEach(function (n, i) {
    var r = Math.floor(i / 4), c = i % 4, row = R[r];
    var size = row[1], cx = C[c], cy = row[0];
    var d = document.createElement('div');
    d.className = 'ngc';
    d.title = n[0] || 'App';
    d.style.cssText = 'position:absolute;left:' + (cx - 40) + 'px;top:' + (cy - size / 2 - 4) + 'px;width:80px;text-align:center;cursor:pointer;-webkit-tap-highlight-color:transparent';
    var im = document.createElement('img');
    im.src = 'assets/ng/t' + ('0' + (i + 1)).slice(-2) + '.png';
    im.style.cssText = 'display:block;width:' + size + 'px;height:' + size + 'px;margin:0 auto';
    d.appendChild(im);
    var sp = document.createElement('span');
    if (n[0]) {
      sp.textContent = n[0];
      sp.style.cssText = 'display:block;margin-top:3px;font-size:' + row[2] + 'px;color:' + row[3] +
        ';line-height:1.1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis';
    }
    d.appendChild(sp);
    d.onclick = function (e) {
      e.stopPropagation();
      try { if (window.snd) snd('tick'); } catch (err) {}
      try { dclose(); } catch (err) {}
      openApp(n[1]);
    };
    wrap.appendChild(d);
  });
  dr.appendChild(wrap);
})();
