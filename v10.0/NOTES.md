# v10.0 - Android 10 (2019), poster 15

## How the screen box was measured (do not re-derive by eye)
Scanned the 2048px poster (`zipui/15.png`) pixel by pixel rather than reading it off:

- screen top: **y = 606**. At x=300 the lock panel sits at luminance 16-25 down to y=605 and drops to
  0-1 at 606, a hard edge; panel 3's wallpaper does the same at 606 (17 -> 34 in one row).
  The earlier reading of 543 was the top bezel, which is what showed as a "notch band".
- screen bottom: **y = 1622** (1623 is back to bezel).
- left edges: **139 / 776 / 1412**, from the lock panel's black wallpaper (139..635) and the drawer
  sheet edge (1412), with frame highlight centres at 387.5 / 1024 / 1660.5, i.e. 636.5 apart.
- so each screen is **497 x 1017**, ratio **2.046**.

A real Pixel 4 is 1080x2280 = 2.111. The poster draws a squatter screen. The poster is the
authority: forcing the device ratio would stretch every drawn element about 3% and stop the page
matching the thing it reproduces. Confirmed with Main on 10 Dec.

## Canvas
**480 x 982**, factor F = 480/497 = 0.9658. The size lives in one place, `:root{--cw;--ch}` in
index.html; `fit()` measures `#cv.offsetWidth/offsetHeight`, so a new version only changes those two
numbers. Nothing in the file hardcodes 480x968 or 480x1078 any more.

## Pieces
- wallpapers cut from the poster at the rect above (lock 0.84/255 mean diff, home 1.66/255).
- `assets/ten-home/` 9 icons cut from the poster, placed at the poster's own coordinates.
- `assets/ten-drawer/` status strip, whole search pill, 5 recommendation icons, 25 grid tiles, nav pill.
  The drawer is rebuilt live (ten-apps.js), not a screenshot: tile columns at poster x
  33.25 + 92.75i, rows at 379 + 132j, tile 60px, labels white at 16px.
- The poster's invented names are kept exactly as drawn: Asi Maps, Springs, Sounds, Messon, Banano,
  Clocks, Sone, Play Voider, Christibaer, All Sports, Play Slot, St Neonts, Google D...

## Chrome on app screens
This release has no three-button bar. `#navb` is hidden on v10 and the gesture pill cut from the
poster (assets/ten-drawer/navpill.png, poster x 195..301, y 1004..1007) sits at the bottom centre;
tapping it goes home, so the escape hatch is the pill itself rather than faked navigation.
The status bar for app screens goes in with each interior's own chrome: the shared app library
already draws its own status bar, so a second overlay would double it.

## Drawer scroll indicator
Cut from the poster at x 488..496, y 144..216 (assets/ten-drawer/rail.png), placed flush right.

## Interiors
Source for Settings: GSMArena "Android 10 review" p3 (android_10-review-1979p3.php), screenshot 17
"Revamped Settings", full size at .../reviews/19/android-q-beta/sshots/-1080/gsmarena_017.jpg.
Measured in the capture's own pixels, carried by 480/1080: row pitch 196, icon centre y 339,
icon 100, text left 201, title cap top 300, subtitle cap top 354, title 16sp, subtitle 14sp.
The list is shifted down 19.3 canvas px because the poster's status bar (46 px) is taller than the
capture's (~27 px); the shift keeps the source's own gap between the bar and the search pill.
Icons and the search pill are cut from the capture; the text is drawn at the source's own size.

The capture set has no Messages/Smart Reply screen and no Phone dialer, so those two interiors are
not built. Screens it does have that are Android 10 signatures: system navigation (001),
notification settings with smart actions (003/004), gestures (046).

Reachability: poster 15's drawer has no Settings tile, so a sixth row sits below the fold with a
Settings tile and the sheet scrolls. The poster's own 25 tiles are untouched.

## System navigation interior
Source: GSMArena "Android 10 review" p3, screenshot 001 "System navigation",
.../reviews/19/android-q-beta/sshots/-1080/gsmarena_001.jpg (1080x2160).
The illustration card, the back/search/help glyphs and the three radio rings are cut from it.
Card edges measured in the capture: columns 210..869, rows 225..879, which is 293 x 291 at 480
spanning x 93.3..386.2. The first cut was taken 4 px inside the left edge and 5 px short at the
bottom; it now carries the capture's own edges.
Rings are 56 x 56 capture px centred at x 76.5, y 1071.5 / 1432.5 / 1747.5. The first cut was
centred 3 px left of that, which clipped the right side and made ours look thinner.
Row title cap tops measured at 416.8 / 588.4 / 738.6, bodies 26 px below each.
Row titles sit at y 419/585/735 and body blocks at 445/611/761 in the 480-wide view, carried
straight across with the same 19.3 px shift. Line breaks are the capture's own.
Way in: the Settings list has an eleventh row, "System", below the fold, which opens this screen.
It is not in the capture's visible ten rows; it is ours, the same compromise as the drawer tile.

## What is ours, not the poster's
- The sixth drawer row and its Settings tile, and the gear on that tile: the poster's drawer has
  no Settings entry, and the gear is the museum's existing icon, not cut from an Android 10 capture.
- The "System" row at the bottom of the Settings list.
Everything the poster itself draws is untouched.

## Search pill
The pill is a straight cut from capture 017, avatar included. Its fill is #424242 in the PNG and
#424242 in the capture; measured strip means are 73.3 against 73.8. It is not taken from the theme.
The avatar inside it measures 40 x 38 in the capture and 40 x 39 in our render, so it is already
the capture's own size and was left alone.

## Phone and Chrome
Phone has no Android 10 dialer capture, so it stays on the "not available in this museum" notice.
Chrome stays a notice too.

## Notifications interior
Source: GSMArena "Android 10 review" p3, screenshot 003 (1080x2160). Toggles, the chevron and the
Gmail and Google icons are cut from it; words and line breaks are the capture's own. Reached by
tapping "Apps & notifications" in Settings. Both interiors' back arrows return to Settings.

## Walk fixes (v10.0)
- `tap()` in ten-apps.js built its hit areas without `position:absolute`, so every tap target it
  created stacked at the top of its layer. The home screen's All apps tab was unreachable: the
  drawer could not be opened by tapping. Fixed in the helper; the poster's own pixels are unchanged.
- The Settings list is now its own scroll container, so the rows below the fold (including the
  System row that opens System navigation) can be reached. Settings still renders 0.000 different
  from the approved render after the change.

## OPEN: the lock flash (v10.0)
Scripted walk: a real `show('lock')` fires about 490 ms after the Settings screen is rebuilt from the
Notifications back arrow, and lands the visitor on the lock. Established so far:
- It is not the back tap: the app layer is still on at +0, +50 and +400 ms after that click.
- The hash is empty and the router in init() runs once, so the hash path is out.
- `boot()` is not called again (wrapped, never logged).
- Clearing the keyboard End key handler (:611) does not stop it.
Remaining candidates: a `show(<variable>)` call where the variable holds 'lock', or a timer created
inside the poster-14/15 patch IIFEs that captured the layer name. Next step: wrap show() to log the
caller via Error().stack at the moment of the call (the earlier attempt only caught the wrapper).
Do not ship until this is resolved.

Grep result (parent's instruction): only one timer in the page can reach show('lock') - boot() at
:566, `setTimeout(()=>show('lock'),2600)`. boot() itself is called from init()'s else branch at load
(:954) and from the old Settings "Factory data reset" row (:717, `setTimeout(boot,900)`), which our
v10 interior no longer contains.
Arithmetic: the lock fires at t=2488, so its 2600 ms timer was scheduled at t=-112, i.e. just before
the scripted walk started. That points at boot() being called around then, not at the tap.
Next: wrap window.boot AFTER the page's own scripts have defined it (my earlier wrapper ran in <head>
when window.boot was still undefined, so it never installed - that is why "BOOT CALLED" never logged),
and log every call with a timestamp.

## Fixed: the lock flash (v10.0)
Root cause: boot() scheduled an unconditional `show('lock')` 2600 ms after load. Any visitor who
touched the page inside those two and a half seconds was pulled to the lock screen mid-tap. The
scripted walk started just before the timer matured, which is why the flash appeared to belong to
whichever step was running at the time and why isolated probes came back clean.
Fix: boot() clears its previous timer, shows the lock only if nothing has happened yet
(`if(cur==='boot')`), and the first pointerdown, keydown or touchstart cancels the timer outright.
Proven: interacting at 1000 ms leaves the page on home at 3200 ms; leaving it alone still lands on
the lock. Settings and home re-render 0.000 different from the approved renders.
Same class of bug as the dead All apps tab: invisible to every static comparison, visible the moment
a person touches the page.

## Remaining drawer notices replaced

The recommendation Maps opens the same sample Maps app as the drawer entry. The purple recommendation mark matches Microsoft Teams (Microsoft Office icon announcement, 2018, and the 2019 mobile update). The recommendation label is Teams; the icon cut is unchanged. Springs, Sounds, Christibaer and St Neonts retain the poster's names and open museum notes with inspectable icons; none is presented as a period app.

Design references for features, not pixel-identical screenshots:
- https://news.microsoft.com/europe/2018/11/29/say-hello-to-microsofts-new-office-icons/
- https://onmsft.com/news/microsoft-teams-ios-app-updates-with-new-icon-new-languages-and-new-features/
- https://www.androidpolice.com/2019/08/26/youtube-music-app-design-test/ (Home, Hotlist, Library)
- https://www.xda-developers.com/google-docs-sheets-slides-material-theme-android/ (Sheets Material Theme)
- https://9to5google.com/2019/06/05/google-photos-dark-theme/ (dark grey Photos and bottom navigation)
- https://9to5google.com/2019/10/31/new-google-home-app-ios/ (Home and Feed)
- https://9to5google.com/2019/11/12/google-play-games-revamp/ (late 2019 Home and Library)

These are offline reconstructions and sample data, not a claim of full app functionality. The inherited app interiors still need a separate period-accuracy pass.

## Calendar and Play Movies & TV

Calendar no longer opens the inherited December 2011 screen. It starts in September 2019, with sample events and working Schedule and Month views. The dark palette and the names of the views follow the May 2019 app: https://9to5google.com/2019/05/20/google-calendar-dark-mode/. The exhibit simplifies navigation and provides no account or sync.

Play Movies & TV no longer opens the legacy local video list. Its museum catalog uses fictional titles, with the pre-Google-TV Home, Library and Watchlist navigation taken from https://9to5google.com/2018/03/12/google-play-movies-bottom-bar-redesign/. The 2019 release record is https://digital-overload.com/2019/07/24/google-play-movies-tv-4-14-18-update-introduces-new-user-interface-changes-for-easier-navigation/. Saving is in memory for the open screen only. Nothing can be streamed, rented or bought.

## Gmail, Play Store and Drive

- Gmail reflects the September 2019 Android dark theme and search-led inbox: https://workspaceupdates.googleblog.com/2019/09/dark-theme-android-ios.html. Mail is fictional and the composer can save only an in-memory sample draft.
- Play Store's 2019 bottom navigation separates Games and Apps: https://android-developers.googleblog.com/2019/08/the-google-play-stores-visual-refresh.html. The catalog is fictional and has no installing, purchasing or streaming.
- Drive's 2019 Material design moves Home, Starred, Shared and Files to a bottom bar: https://9to5google.com/2019/04/08/google-drive-material-theme-dark-mode/. Stars are held only for the open screen.

## Contacts, Messages and YouTube

Replaced inherited screens with simplified, offline Material-era exhibits using the poster status strip. Contacts has a searchable sample directory; Messages can add an unsent reply to a sample thread; YouTube opens fictional video listings without playback. The dark palettes follow documented period availability: Contacts https://9to5google.com/2019/04/18/google-contacts-dark-theme/, Messages https://www.androidpolice.com/2019/10/06/google-messages-5-0-dark-mode-android-10-system-theme-emoji/, YouTube https://9to5google.com/2019/11/22/youtube-android-device-theme/. These screens do not claim pixel parity.

## Play Music, Maps and Messenger

Play Music's historical Music Library side menu is documented at https://www.whathifi.com/reviews/google-play-music. The exhibit lists fictional albums and does not play music. The Maps reconstruction uses the Explore, Commute and For you era tabs recorded just before the December 2019 redesign at https://9to5google.com/2019/12/13/google-maps-bottom-bar-redesign/. Its map and locations are fictional, with no geolocation or routing. Messenger uses the Chats, People and Discover navigation from https://www.androidauthority.com/facebook-messenger-4-917369/ and the 2019 dark palette documented at https://www.theverge.com/2019/3/3/18248614/facebook-messenger-dark-mode-trick-to-activate-emoji. There is no Facebook connection or sending. These are representative reconstructions rather than pixel copies.
