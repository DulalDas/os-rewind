/* OS Rewind - Android 10 (2019) interiors, poster 15 -> v10.0

   Source for the Settings interior: GSMArena, "Android 10 review", page 3,
   https://www.gsmarena.com/android_10-review-1979p3.php
   screenshot 17, "Revamped Settings" - full size at
   https://fdn.gsmarena.com/imgroot/reviews/19/android-q-beta/sshots/-1080/gsmarena_017.jpg (1080x2160)

   Measured in the capture's own pixels and carried across by 480/1080 = 0.4444:
   row pitch 196 px, first row icon centre y 339, icon diameter 100, text left 201,
   title cap top 300, subtitle cap top 354. Type sizes are the capture's own:
   title 16sp (cap height 30 px), subtitle 14sp (cap height 26 px). Nothing here is fitted to
   the screen; the list keeps the source's pitch and runs past the fold as it does there.

   The status bar is drawn, not the capture's: the clock reads the poster's own time (10:19) on
   the left, and the signal, wifi and battery glyphs are cut from poster 15 at the poster's own
   x positions (assets/ten-settings/statusglyphs.png). */
(function () {
  var F = 0.4444, $ = function (i) { return document.getElementById(i); };
  if (typeof B === 'undefined' || !$('app')) return;

  var A = 'assets/ten-settings/';
  var SHIFT = 19.3;          /* the poster's status bar is taller than the capture's */
  var PITCH = 196 * F;       /* 87.1 */
  var CY0 = 339, TITLE0 = 300, SUB0 = 354, TEXTX = 201, ICON = 100;

  var ROWS = [
    ['Network & internet', 'Wi-Fi, mobile data, usage, and hotspot'],
    ['Connected devices', 'Bluetooth, driving mode, NFC'],
    ['Apps & notifications', 'Assistant, recent apps, default apps'],
    ['Battery', '92% - About 1 day, 17 hr left'],
    ['Display', 'Wallpaper, sleep, font size'],
    ['Sound', 'Volume, vibration, Do Not Disturb'],
    ['Storage', '41% used - 37.95 GB free'],
    ['Privacy', 'Permissions, account activity, personal data'],
    ['Location', 'On - 162 apps can access location'],
    ['Security', '']
  ];

  function statusBar(b) {
    var bar = document.createElement('div');
    bar.style.cssText = 'position:absolute;left:0;top:0;width:var(--cw);height:46px;z-index:60;pointer-events:none';
    var t = document.createElement('div');
    t.textContent = '10:19';
    t.style.cssText = "position:absolute;left:30px;top:9px;font-family:'RobotoTen',Roboto,Arial,sans-serif;font-size:19px;font-weight:500;color:#fff;line-height:1";
    var g = document.createElement('img');
    g.src = A + 'statusglyphs.png';
    g.style.cssText = 'position:absolute;left:382.5px;top:3.9px;width:97.5px;height:40.5px';
    bar.append(t, g);
    b.appendChild(bar);
  }

  B.settings = function (b) {
    b.style.background = '#000';
    var w = document.createElement('div');
    w.style.cssText = 'position:absolute;inset:0;background:#000';
    b.appendChild(w);
    statusBar(b);

    var pill = document.createElement('img');
    pill.src = A + 'searchpill.png';
    pill.style.cssText = 'position:absolute;left:' + (22 * F) + 'px;top:' + (95 * F + SHIFT) + 'px;width:' + (1036 * F) + 'px;height:' + (125 * F) + 'px';
    w.appendChild(pill);

    ROWS.forEach(function (r, i) {
      var cy = (CY0 + PITCH / F * i) * F + SHIFT;
      var ic = document.createElement('img');
      ic.src = A + 'i' + ('0' + (i + 1)).slice(-2) + '.png';
      var s = ICON * F;
      ic.style.cssText = 'position:absolute;left:' + ((106 - ICON / 2) * F) + 'px;top:' + (cy - s / 2) + 'px;width:' + s + 'px;height:' + s + 'px';
      w.appendChild(ic);

      var ti = document.createElement('div');
      ti.textContent = r[0];
      ti.style.cssText = "position:absolute;left:" + (TEXTX * F) + 'px;top:' + ((TITLE0 + 196 * i) * F + SHIFT - 0.13 * 18.7) +
        "px;font-family:'RobotoTen',Roboto,Arial,sans-serif;font-size:18.7px;font-weight:400;color:#e8eaed;line-height:1;white-space:nowrap";
      w.appendChild(ti);

      if (r[1]) {
        var su = document.createElement('div');
        su.textContent = r[1];
        su.style.cssText = "position:absolute;left:" + (TEXTX * F) + 'px;top:' + ((SUB0 + 196 * i) * F + SHIFT - 0.13 * 16.4) +
          "px;font-family:'RobotoTen',Roboto,Arial,sans-serif;font-size:16.4px;font-weight:400;color:#9aa0a6;line-height:1;white-space:nowrap";
        w.appendChild(su);
      }

      var hit = document.createElement('div');
      hit.style.cssText = 'position:absolute;left:0;top:' + (cy - PITCH / 2) + 'px;width:var(--cw);height:' + PITCH + 'px;cursor:pointer';
      hit.onclick = function (e) { e.stopPropagation(); snd('tick'); toast(r[0]); };
      w.appendChild(hit);
    });
  };
})();
