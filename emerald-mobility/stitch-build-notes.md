# Stitch design build (version 2): what the screen reader gets

**Build:** `v2/` in this folder. There is one HTML file per Stitch screen: home, where-to, pickup, select-ride, ride, cancel and review. Phone link (private): https://claude.ai/artifact/Kkhnq3SAa89s3vytuoqqX8
**Rule from AA:** keep the Stitch design exactly. Only add screen-reader and blind-friendly behaviour on top. Don't remove core features, and don't add a separate blind/accessibility mode.

Version 1 (`emerald-mobility-app.html`) was a redesign, and AA rejected it. It is kept only for reference.

## What's unchanged
Every screen is your exported HTML, compiled with each screen's own Tailwind settings. That means the same layout, colors, cars, prices, promos, chips, map and buttons, in the same order.

## What changed visually (small, and on purpose)
- **Name:** "Grab" names became "Emerald" (EmeraldPay, JustRide, EmeraldCar, EmeraldBike, EmeraldAccess, EmeraldMaps). We can't use Grab's brand in a published prototype. "Emerald Mobility" is the name already in the design's files.
- **Home:** the Accessibility button and the "Need assistance or driver audio notification?" card were removed, because the whole app is accessible, with no separate mode (AA, 6 Nov).
- **Driver photos** are a plain silhouette. The original images are hosted on Google, which the published page can't load.
- **Ride screen:** the TH/EN switch was invisible in the export, and it's now shown. "Finish trip (demo)" appears only after the driver arrives, so the review screen can be reached.
- **Cancel screen:** a red message appears if you confirm without choosing a reason.
- **Review screen:** "View fare breakdown" now opens the 4 items.
- The app opens in English. Your TH/EN switch works on every screen and is remembered between screens.

## What the screen reader gets
- **Buttons vs information.** Everything you can press is a real button and is read once: its name, then "button" (for example "Rides, button"). The icon and the text inside it aren't read again one by one. Labels no longer say "button" or "option box" twice. Information such as promotions, fares and banners is never a tab stop, and it is read as plain text.
- **Titles are headings.** Every screen has one main title (heading 1). Card titles are headings too, for example "Pickup Note Shared" and "Meeting Point: Chulalongkorn School".
- **Labels are read with their values** in one stop: "EmeraldPay Balance: ฿420.50", "Route Confirmed: Work to Park Origin…, 1.97 km, est. 8 mins", "Status: en route. 15:42 ETA", "TOTAL PAID: 169 Baht, paid with EmeraldPay".
- **Promotions** start with "Promotion:", and their buttons say which promotion they act on ("Collect Voucher, Payweek Grocery…"). The banner pictures that repeat the text are skipped.
- **Plates** are read one character at a time ("2, Gor Gai, Khor Khai, 8 9 2 0").
- **Choices** say their state: ride options are radio buttons ("checked", and arrow keys work), and so are stars and tips. Now/Later and Recent/Suggested/Saved say "selected" (pressed). Compliments are checkboxes.
- **Pick-up places and destinations:** the place name is the button, and the distance and address are read after it. Each "More options" button names its place.
- **Spoken updates** come through VoiceOver and TalkBack, with no app voice: places found while typing, destination set, booking confirmed, driver found (car and plate), minutes away, and driver arrived (urgent, with vibration). Ride cancelled and feedback sent are announced on the next screen.
- **Maps and fake phone chrome** (status bar, home indicator) are hidden, and a one-line map description is read instead.
- **Zoom** is allowed again (the export blocked pinch-zoom). Every control shows a visible focus ring.

## Not done (design kept as is)
Buttons that did nothing in the export still do nothing: Top Up, Food and other services, promos, Call, Message, Directions, Safety, Share, Receipt and Report. The bright green with white text is below recommended contrast. It stays because of the design rule, and changing it would be one small edit.
