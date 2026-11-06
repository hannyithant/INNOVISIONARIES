# Screen-reader optimizations for the ride booking prototype

File: `ride-booking.html`. To use it on a phone, open https://claude.ai/artifact/Q6rFHcqb5mZbS1LoYoSQyW

**Design rule:** your original design is kept exactly as it is: every screen, layout, color and feature. In an automated check, the home screen matched the original pixel for pixel. There is no separate blind mode or toggle. The improvements are always on, and they only change what VoiceOver and TalkBack read.

## What the screen reader says

| What it is | What it says |
|---|---|
| Something you can tap | "Rides, **button**". Each tile is one stop, and its emoji and subtitle are not read separately. |
| A feature not built yet | "Food, **button, dimmed**" on iOS ("**disabled**" on Android) |
| A screen title | "Where to?, **heading**". Each screen has one level-1 heading. |
| A section or card title | "Special Offers and Promotions, **heading**". Promotion titles are level-3 headings. |
| Promotion or info text | "**Promotion.** Ride discount." It is read as text, not a button. |
| A field label | Read together with its control: "Search destination, **search field**". Label and value pairs read as "Pay balance: 420 baht 50 satang". |
| A selected item | "Standard, 55 baht, **selected**" / "Now, **selected**" / "Home, **current page**" |
| Decoration | Not read: emoji, icons, map, pins, spinner, banner art |

## Behaviour (nothing changes on screen)
- **Focus:** moves to the screen's heading only when the screen changes, and stays put otherwise.
- **Shortcut:** "Where to? Book a ride" is a hidden shortcut right after the Home heading.
- **Search:** results update without reloading the screen and are announced after a pause.
- **Pickup:** the landmark and instructions are spoken on the ride screen.
- **Ride types:** a radio group, with how each type differs spoken.
- **Driver:** the plate is read character by character ("1, Gor Gai, Khor Khai, 2, 3, 4, 5"), and where the driver is is described in words. A hidden "Repeat car details" button is available.
- **Announcements:**
  - Destination and fare
  - Ride requested and confirmed
  - Driver at 3, 2 and 1 minutes away
  - Driver arrived, which interrupts and also vibrates on Android
  - Trip started and complete
  - Toasts and errors, including offline
- **Map:** says it needs sight, and suggests searching by name instead.
- **Keyboard:** Enter or Space activates; Escape goes back.

## Not covered
- **Native app:** use the native equivalents (`accessibilityLabel`, `.isHeader` / `accessibilityHeading`, announcements / `liveRegion`, grouping children into one element).
- **Placeholders:** Call and Message were placeholders in the original, so they say "unavailable".
- **Testing:** not yet tested with a real screen reader. The automated flow ran with no errors.
