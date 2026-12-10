# v9.0 Android 9 Pie - poster 14 groundwork

Poster: `/downloads/zipui/14.png` (2048x2048). Cropped panels in `/downloads/p14/`:

| panel  | poster rect (x0,y0,x1,y1) | crop size | at 480 wide |
|--------|---------------------------|-----------|-------------|
| lock   | 89, 490, 669, 1720        | 580x1230  | 480x1018    |
| home   | 737, 490, 1316, 1720      | 579x1230  | 480x1018    |
| drawer | 1384, 490, 1964, 1720     | 580x1230  | 480x1018    |

Detected by comparing each column against the poster's own background colour; the three
panels are the only wide runs of change. The rects include the device bezel, so the screen
area inside each still needs measuring before any element is positioned.

Lock screen as cropped: 2:18 in its own status bar, 12:38 clock, "Mon, Pixel 3 | 60F",
three notification cards (Desinacted Notifications, Notification: Sessions,
Notifications: Balloons), lock glyph at the bottom. Its type and card sizes get measured the
same way as Oreo: crop pixel values divided by the panel-to-canvas ratio.

Next steps when this version starts: measure the screen inset inside each panel, sample the
wallpaper, cut the drawer icons from the poster, then build shell -> three panels -> three
interiors, comparing panel by panel at matched width.
