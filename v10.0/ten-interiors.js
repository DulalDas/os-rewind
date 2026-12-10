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
    ['Security', ''],
    ['System', 'Languages & input, gestures, backup, date & time']
  ];

  /* The tenth row is the capture's last visible one; the eleventh sits below the fold in the
     capture too and is our way in to the System navigation screen. */
  function openInterior(name, title) {
    var b = $('ab');
    document.querySelectorAll('.osk').forEach(function (e) { e.remove(); });
    b.innerHTML = ''; b.onclick = null;
    if ($('at')) $('at').textContent = title;
    B[name](b); show('app');
  }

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

  /* Android 10 wrapper. The shared builders accept different era traits from each caller. */
  var material10 = {
    status: statusBar, notify: toast,
    theme: {bg:'#17181c',fg:'#e8eaed',bar:'#202125',input:'#303136',dim:'#a9adb4',acc:'#a8c7fa',line:'#35363a',rad:'20px'},
    address:'android.com/android-10', headline:'Android 10',
    article:['Android 10 brings a system dark theme and gesture navigation.', 'Privacy controls put app permissions in one place. Location access can be limited to when an app is in use.']
  };
  [['phone','phone'],['chrome','chrome'],['gnews','news']].forEach(function(pair){
    B[pair[0]]=function(b){
      b.style.background='#17181c';
      var goBack=RewindMaterial[pair[1]](b,material10);
      back=function(){if(!goBack())show('home');};
    };
  });

  window.TenAppFrame = function(b) { b.style.background=material10.theme.bg; return RewindMaterial.frame(b,material10); };

  B.settings = function (b) {
    b.style.background = '#000';
    var w = document.createElement('div');
    w.style.cssText = 'position:absolute;inset:0;background:#000';
    b.appendChild(w);
    statusBar(b);

    var body = document.createElement('div');
    body.id = 'setbody';
    body.style.cssText = 'position:absolute;left:0;top:0;width:var(--cw);height:100%;overflow-y:auto;overflow-x:hidden;scrollbar-width:none';
    w.appendChild(body);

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
      body.appendChild(ic);

      var ti = document.createElement('div');
      ti.textContent = r[0];
      ti.style.cssText = "position:absolute;left:" + (TEXTX * F) + 'px;top:' + ((TITLE0 + 196 * i) * F + SHIFT - 0.13 * 18.7) +
        "px;font-family:'RobotoTen',Roboto,Arial,sans-serif;font-size:18.7px;font-weight:400;color:#e8eaed;line-height:1;white-space:nowrap";
      body.appendChild(ti);

      if (r[1]) {
        var su = document.createElement('div');
        su.textContent = r[1];
        su.style.cssText = "position:absolute;left:" + (TEXTX * F) + 'px;top:' + ((SUB0 + 196 * i) * F + SHIFT - 0.13 * 16.4) +
          "px;font-family:'RobotoTen',Roboto,Arial,sans-serif;font-size:16.4px;font-weight:400;color:#9aa0a6;line-height:1;white-space:nowrap";
        body.appendChild(su);
      }

      var hit = document.createElement('div');
      hit.style.cssText = 'position:absolute;left:0;top:' + (cy - PITCH / 2) + 'px;width:var(--cw);height:' + PITCH + 'px;cursor:pointer';
      hit.onclick = function (e) {
        e.stopPropagation(); snd('tick');
        if (r[0] === 'System') openInterior('nav', 'System navigation');
        else if (r[0] === 'Apps & notifications') openInterior('notif', 'Notifications');
        else toast(r[0]);
      };
      body.appendChild(hit);
    });
    var sp = document.createElement('div');
    sp.style.cssText = 'height:1200px';
    body.appendChild(sp);
  };
  /* --- System navigation -------------------------------------------------
     Source: GSMArena, "Android 10 review", page 3, screenshot 001, "System navigation",
     .../reviews/19/android-q-beta/sshots/-1080/gsmarena_001.jpg (1080x2160).
     Every position is the capture's own pixel carried by 480/1080 = 0.4444. The app-bar glyphs,
     the three radio rings and the illustration card are cut from the capture; the words are the
     capture's own, with its line breaks. The same 19.3 px shift as the Settings list clears the
     poster's taller status bar. */
  var N = 'assets/ten-nav/';
  var NAV = [
    [476.4, 'Fully gestural navigation',
      ['To go Home, swipe up from the bottom of the',
       'screen. To go Back, swipe from either the left or',
       'right edge of the screen. To switch apps, start',
       'swiping up from the bottom of the screen and',
       'hold before releasing.']],
    [636.4, '2-button navigation',
      ['To switch apps, swipe up on the Home button.',
       'Swipe up again to see all apps. Works from',
       "any screen. You'll no longer have an Overview",
       'button on the bottom right of your screen.']],
    [776.4, '3-button navigation',
      ['Classic Android navigation mode where going',
       'Home, switching apps, and going Back are',
       'accessible via buttons.']]
  ];
  var ROWT = [416.8, 588.4, 738.6], ROWB = [442.8, 614.4, 764.6];

  function navGlyph(src, cx, cy, w, h) {
    var g = document.createElement('img');
    g.src = N + src;
    g.style.cssText = 'position:absolute;left:' + (cx - w / 2) + 'px;top:' + (cy - h / 2) + 'px;width:' + w + 'px;height:' + h + 'px';
    return g;
  }

  B.nav = function (b) {
    b.style.background = '#000';
    var w = document.createElement('div');
    w.style.cssText = 'position:absolute;inset:0;background:#000';
    b.appendChild(w);
    statusBar(b);

    var band = document.createElement('div');
    band.style.cssText = 'position:absolute;left:0;top:' + (220 * F + SHIFT) + 'px;width:var(--cw);height:' + ((879 - 220) * F) + 'px;background:#1b1b1b';
    w.appendChild(band);
    var ill = document.createElement('img');
    ill.src = N + 'illus.png';
    ill.style.cssText = 'position:absolute;left:' + (210 * F) + 'px;top:' + (225 * F + SHIFT) + 'px;width:' + (660 * F) + 'px;height:' + (655 * F) + 'px';
    w.appendChild(ill);

    var ti = document.createElement('div');
    ti.textContent = 'System navigation';
    ti.style.cssText = "position:absolute;left:" + (182 * F) + 'px;top:' + (110 * F + SHIFT) + "px;font-family:'RobotoTen',Roboto,Arial,sans-serif;font-size:20px;font-weight:400;color:#fff;line-height:1;white-space:nowrap";
    w.appendChild(ti);

    var back = navGlyph('back.png', 35.1, 62.2 + SHIFT, 26.7, 26.7);
    back.style.cursor = 'pointer';
    back.onclick = function (e) { e.stopPropagation(); snd('tick'); openInterior('settings', 'Settings'); };
    w.appendChild(back);
    w.appendChild(navGlyph('search.png', 389.3, 63.1 + SHIFT, 26.7, 26.7));
    w.appendChild(navGlyph('help.png', 451.1, 63.1 + SHIFT, 32.9, 32.9));

    var rings = [];
    NAV.forEach(function (r, i) {
      var cy = r[0] + SHIFT;   /* r[0] was read off the 480-wide view, so it is already canvas px */
      var ring = document.createElement('img');
      ring.src = N + 'radio-' + (i === 0 ? 'on' : 'off') + '.png';
      ring.style.cssText = 'position:absolute;left:' + (34.2 - 12.45) + 'px;top:' + (cy - 12.45) + 'px;width:' + (56 * F) + 'px;height:' + (56 * F) + 'px;cursor:pointer';
      w.appendChild(ring);
      rings.push(ring);

      var h = document.createElement('div');
      h.textContent = r[1];
      h.style.cssText = "position:absolute;left:" + (196 * F) + 'px;top:' + (ROWT[i] + SHIFT - 0.13 * 18.7) + "px;font-family:'RobotoTen',Roboto,Arial,sans-serif;font-size:18.7px;font-weight:400;color:#e8eaed;line-height:1;white-space:nowrap";
      w.appendChild(h);

      var body = document.createElement('div');
      body.style.cssText = "position:absolute;left:" + (196 * F) + 'px;top:' + (ROWB[i] + SHIFT - 0.13 * 16.4) + "px;font-family:'RobotoTen',Roboto,Arial,sans-serif;font-size:16.4px;font-weight:400;color:#9aa0a6;line-height:23px;white-space:nowrap";
      r[2].forEach(function (ln, j) {
        var d = document.createElement('div');
        d.textContent = ln;
        d.style.height = '23px';
        body.appendChild(d);
      });
      w.appendChild(body);

      var hit = document.createElement('div');
      hit.style.cssText = 'position:absolute;left:0;top:' + (cy - 60) + 'px;width:var(--cw);height:150px;cursor:pointer';
      hit.onclick = function (e) {
        e.stopPropagation(); snd('tick');
        rings.forEach(function (x, k) { x.src = N + 'radio-' + (k === i ? 'on' : 'off') + '.png'; });
      };
      w.appendChild(hit);
    });
  };

  /* --- Notifications, with smart actions ---------------------------------
     Source: GSMArena, "Android 10 review", page 3, screenshot 003,
     .../reviews/19/android-q-beta/sshots/-1080/gsmarena_003.jpg (1080x2160).
     Toggles, the chevron, the Gmail and Google icons and the app-bar glyphs are cut from it.
     Positions were read off the capture at 480 wide and carried across with the same 19.3 px
     shift; the words and the line breaks are the capture's own. */
  var NOTIF = [
    { t: 'Notification Assistant', ty: 122, s: ['Notification Assistant'], sy: 148 },
    { t: 'Automatic Notification Prioritizer', ty: 209, s: ['Automatically silence and demote less', 'important notifications'], sy: 235, tog: 239.8 },
    { t: 'Smart actions and replies', ty: 316, s: ['Automatically add contextual', 'notification actions and quick replies', 'to notifications'], sy: 342, tog: 355.3 },
    { t: 'Hide silent notification status icons', ty: 446, s: ['Hide icons for silent notifications in', 'the status bar'], sy: 495, tog: 486.4, wrap: ['Hide silent notification status', 'icons'] }
  ];

  function notifText(txt, x, y, size, colour, weight, ls) {
    var d = document.createElement('div');
    d.textContent = txt;
    d.style.cssText = "position:absolute;left:" + x + 'px;top:' + y + 'px;font-family:RobotoTen,Roboto,Arial,sans-serif;font-size:' + size +
      'px;font-weight:' + (weight || 400) + ';color:' + colour + ';line-height:1;white-space:nowrap' + (ls ? ';letter-spacing:' + ls + 'px' : '');
    return d;
  }

  B.notif = function (b) {
    b.style.background = '#000';
    var w = document.createElement('div');
    w.style.cssText = 'position:absolute;inset:0;background:#000';
    b.appendChild(w);
    statusBar(b);

    w.appendChild(notifText('Notifications', 81, 48 + SHIFT, 20, '#fff'));
    var back = navGlyph('back.png', 35.1, 62.2 + SHIFT, 26.7, 26.7);
    back.style.cursor = 'pointer';
    back.onclick = function (e) { e.stopPropagation(); snd('tick'); openInterior('settings', 'Settings'); };
    w.appendChild(back);
    w.appendChild(navGlyph('search.png', 389.3, 63.1 + SHIFT, 26.7, 26.7));
    w.appendChild(navGlyph('help.png', 451.1, 63.1 + SHIFT, 32.9, 32.9));

    NOTIF.forEach(function (r) {
      (r.wrap || [r.t]).forEach(function (ln, i) {
        w.appendChild(notifText(ln, 87, r.ty + i * 25 + SHIFT - 0.13 * 19.7, 19.7, '#e8eaed'));
      });
      r.s.forEach(function (ln, i) {
        w.appendChild(notifText(ln, 87, r.sy + i * 23 + SHIFT - 0.13 * 16.4, 16.4, '#9aa0a6'));
      });
      if (r.tog) {
        var g = document.createElement('img');
        g.src = N + 'toggle.png';
        g.style.cssText = 'position:absolute;left:' + (932 * F) + 'px;top:' + (r.tog - 15.1 + SHIFT) + 'px;width:' + (98 * F) + 'px;height:' + (68 * F) + 'px;cursor:pointer';
        g.onclick = function (e) { e.stopPropagation(); snd('tick'); toast('Notifications'); };
        w.appendChild(g);
      }
    });

    w.appendChild(navGlyph('chev.png', 35, 619 + SHIFT, 24.9, 24.9));
    w.appendChild(notifText('Advanced', 87, 602 + SHIFT - 0.13 * 19.7, 19.7, '#e8eaed'));
    w.appendChild(notifText('Swipe actions, On lock screen, Allow notificatio..', 87, 628 + SHIFT - 0.13 * 16.4, 16.4, '#9aa0a6'));

    w.appendChild(notifText('RECENTLY SENT', 87, 731 + SHIFT, 15, '#8ab4f8', 500, 1));

    [['gmail', 'Gmail', '28 minutes ago', 772, 797, 797.5],
     ['google', 'Google', '60 minutes ago', 864, 889, 884.1]].forEach(function (r) {
      var ic = document.createElement('img');
      ic.src = N + r[0] + '.png';
      ic.style.cssText = 'position:absolute;left:' + (42 * F) + 'px;top:' + (r[3] - 4 + SHIFT) + 'px;width:' + (90 * F) + 'px;height:' + (90 * F) + 'px';
      w.appendChild(ic);
      w.appendChild(notifText(r[1], 87, r[3] + SHIFT - 0.13 * 19.7, 19.7, '#e8eaed'));
      w.appendChild(notifText(r[2], 87, r[4] + SHIFT - 0.13 * 16.4, 16.4, '#9aa0a6'));
      var v = document.createElement('div');
      v.style.cssText = 'position:absolute;left:399px;top:' + (r[3] - 22 + SHIFT) + 'px;width:1px;height:' + (r[4] - r[3] + 46) + 'px;background:#2b2b2b';
      w.appendChild(v);
      var g = document.createElement('img');
      g.src = N + 'toggle.png';
      g.style.cssText = 'position:absolute;left:' + (932 * F) + 'px;top:' + (r[5] - 15.1 + SHIFT) + 'px;width:' + (98 * F) + 'px;height:' + (68 * F) + 'px';
      w.appendChild(g);
    });
  };

  B.openInterior = openInterior;
})();
