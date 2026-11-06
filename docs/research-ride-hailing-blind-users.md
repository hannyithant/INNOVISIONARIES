# Ride-hailing apps for blind users: challenges and the 5 best fixes

Researched 6 Nov 2026 for the project "Optimized Interface Service for Blind".

## 1. Summary of the Just Eat article

Source: [How blind customers experience our app](https://medium.com/justeattakeaway-tech/how-blind-customers-experience-our-app-ce8d03ad6656) (Just Eat Takeaway Tech, Geri Reid, Jun 2025).

Just Eat livestreamed a blind VoiceOver user, Adi Latif, placing a real food order from start to finish. It is one user's session, not a formal study, but it shows clearly where a screen reader slows people down:

- **The "swipe tax".** Every extra element costs a swipe. Long descriptions, repeated steps and verbose readouts (an account number read digit by digit before the balance) add up fast.
- **Structure matters.** Real headings let users jump through a screen, and every icon button needs a meaningful label.
- **Reading order should follow importance**, not visual position.
- **Don't make users remember things.** Apply codes automatically and save preferences (such as an "I'm blind" delivery note) so they are never retyped.
- **Predictable layout wins.** A fixed bottom nav (Home, Basket, Account) is one reason blind users prefer apps to websites. Users swipe through a screen first to build a mental model, and search by voice dictation.
- **Let users verify.** Accurate item descriptions matter, because the user had to count items to check the order.

Every one of these applies to ride-hailing. Ride-hailing adds a harder problem: the user must physically get to a moving car they cannot see.

## 2. What blind riders struggle with in Grab, Bolt, Uber and Lyft

| Stage | Challenge | Evidence |
|---|---|---|
| Booking | Map-pin pickup and typed addresses are slow with a screen reader, and local place names are misheard by speech-to-text. | Grab found its speech-to-text recognised Singaporean accents and place names only 46% of the time before retraining ([The Star, May 2025](https://www.thestar.com.my/aseanplus/aseanplus-news/2025/05/23/visually-impaired-users-in-singapore-may-soon-use-voice-commands-to-book-a-grab-ride)). |
| Waiting | Car tracking is a visual map. Screen-reader users get only ETA and distance, so they are "guessing" where the car is. | Fink et al., AutomotiveUI '24 ([preprint](https://uni-ulm.de/fileadmin/website_uni_ulm/iui.inst.100/1-hci/hci-paper/2024/AutoUI_2024_accessible_maps_ridesharing_preprint.pdf), [abstract](https://umaine.edu/vemi/?p=5455)). |
| Pickup | The car stops somewhere unexpected, often not at the building entrance. Drivers are not required to help the rider to the car. | Same paper; [Mississippi State NRTC brief, 2025](https://www.blind.msstate.edu/sites/www.blind.msstate.edu/files/2025-07/Ride%20Hailing%20Services%20A%20Few%20Things%20You%20May%20Not%20Know%20revised%202025-5-12.pdf). |
| Finding the car | The single biggest problem. In a survey of 202 blind and low-vision travellers, "finding the correct vehicle" ranked as the top priority, and knowing make, model and year was rated highly. It is hardest in busy airports and pickup lanes. | Fink et al., "Dude, Where's My (Autonomous) Car?" ([summary](https://www.themoonlight.io/review/dude-wheres-my-autonomous-car-defining-an-accessible-description-logic-for-blind-and-low-vision-travelers-using-autonomous-vehicles)); [Double Tap, Feb 2026](https://doubletaponair.com/how-curb-to-car-helps-blind-people-find-our-uber/). |
| Guide dogs | Drivers cancel or drive past riders with guide dogs. This led to protests at Uber and Lyft in Oct 2024 and a Lyft settlement in Minnesota in 2026. | [TechCrunch](https://techcrunch.com/2024/10/20/lyft-is-working-on-a-service-animal-opt-in-feature-for-passengers); [Disability Scoop](https://www.disabilityscoop.com/2026/03/20/with-settlement-lyft-pushed-to-improve-accessibility/31914/). |
| Core controls | Some key actions can't be done with a screen reader at all. One VoiceOver user could not cancel a Bolt ride and needed a sighted person to do it. | [AppleVis forum, 2023](https://applevis.com/forum/ios-ipados/cancelling-bolt-rides). |
| Contacting the driver | Riders depend on calling the driver to explain where they stand, which is slow and awkward in noise. | [NRTC brief](https://www.blind.msstate.edu/sites/www.blind.msstate.edu/files/2025-07/Ride%20Hailing%20Services%20A%20Few%20Things%20You%20May%20Not%20Know%20revised%202025-5-12.pdf). |

**Where the big apps stand.** Grab is piloting voice booking with the Singapore Association of the Visually Handicapped, but had no launch date as of May 2025. Bolt's accessibility page commits to WCAG 2.1 AA but lists no blind-specific rider features. Its listed features are for pedestrians (scooter sounds and Bluetooth alerts) and for drivers ([Bolt](https://bolt.eu/en/company/accessibility/)). Uber supports VoiceOver and braille displays and also takes bookings by phone ([Uber, 2015](https://www.uber.com/newsroom/greater-accessibility); NRTC brief).

## 3. The 5 main solutions and optimizations

### 1. Voice-first booking with spoken confirmation
Let the rider say "Take me home" or "Get me to Siam Paragon". The app confirms out loud ("Pickup at your current entrance, drop-off Siam Paragon, about 120 baht, 6 minutes away. Book?") and asks a question when anything is unclear.
- Train speech recognition on local accents and place names. Grab went from 46% to 89% accuracy after collecting 80,000 voice samples.
- Make saved places and "repeat last ride" one tap. Keep a phone-booking fallback, as Uber does.
- *Just Eat link:* this cuts the swipe tax and uses dictation, which blind users already rely on.

### 2. Nonvisual car tracking and precise pickup
Replace "watch the map" with audio and touch.
- Speak live updates automatically through screen-reader announcements, without moving focus: "Driver 2 minutes away, coming from your left on Sukhumvit Road."
- Add a vibro-audio map. In a study with 12 blind users, a map that vibrates and plays sound under the finger where the car is gave riders significantly more confidence about where to go than audio-only updates. Let users set speech speed and hear street names, as the study's blind expert asked.
- Default pickup to a building entrance or a named landmark ("Gate 3, 7-Eleven side"), and read it back before booking.

### 3. Help the rider identify and reach the car
This is the top-ranked problem, so it needs the most investment.
- Announce vehicle details in a fixed order: color, make and model, then the plate read as separate characters, then the driver's name. Make them easy to replay.
- Add a "find my car" mode that uses the phone camera with computer vision to spot the plate or car and guide the rider by sound or haptics. The MIT-built Curb to Car app already does this.
- Add a "signal me" button that asks the driver to honk or call out, and offer a confirmation phrase such as "Who are you here for?"

### 4. A one-time accessibility profile that the driver sees
Set it once and apply it to every trip, just like Just Eat's saved "I'm blind" note.
- Before accepting, the driver sees "Rider is blind" and "Travelling with a guide dog", with a prompt to come to the door and call out.
- Back it with enforcement. If a driver cancels over a service animal, warn them in the app that this breaks policy and the law, and follow up on every report, as Lyft agreed to in 2026. Lyft planned a service-animal declaration so there are "no surprises" for the driver.
- Let riders add a profile photo showing their cane or dog, as the NRTC brief recommends.

### 5. Every control works with a screen reader, plus quick driver contact
- Audit every critical action with VoiceOver and TalkBack: book, cancel, change pickup, contact driver, pay, tip, rate and report. A rider who can't cancel (the Bolt case) is stuck.
- Label every button, use real headings, put the trip status first in reading order, and keep core actions in a fixed bottom bar.
- Add one-tap call and preset messages ("I'm blind, I'm at the main entrance in a blue shirt"), with dictation for chat.
- Make fares and receipts readable as plain text, with no digit-by-digit readouts. Meet WCAG 2.1 AA, Bolt's own stated target.

## Caveats
- The academic evidence uses small samples: 12 users in the map study and 202 survey respondents plus 12 interviews in the vehicle study. The Just Eat article covers one user.
- The "Dude, Where's My Car" figures come from a third-party summary, not the paper itself.
- I could not test Grab or Bolt hands-on with a screen reader. The Grab and Bolt findings come from news, company pages and user forums.

## 4. Screen-reader UI optimization: cutting the swipes and the filler

*Added 6 Nov 2026, after AA asked how to stop users spending 15 minutes swiping through small tabs to reach the service they want.*

### Why it happens
VoiceOver and TalkBack move one element at a time, in reading order. On a "super-app" home screen like Grab's, the ride button sits behind a search bar, a row of 8 to 12 service tiles, promo banners and carousels, and a rewards strip. Each tile often contains an icon, a title, a subtitle and a badge as *separate* stops. Swiping is linear, so every decorative or redundant element is paid for again on every visit. This is the "swipe tax" from the Just Eat article.

The goal: **the main task is the first or second thing the screen reader lands on, and anything else is reachable in a few gestures, not dozens.**

### The 10 patterns that matter most

1. **Put the main service first in reading order.** Focus should land on "Where to?" (or "Book a ride") when the screen opens, whatever the visual layout. On iOS, set `accessibilityElements` to the order you want, or use `.accessibilitySortPriority` in SwiftUI. On Android, use `accessibilityTraversalBefore`/`After`, and move focus with `sendAccessibilityEvent(TYPE_VIEW_FOCUSED)` on load. Reading order that follows importance is WCAG 1.3.2 ([Meaningful Sequence](https://www.w3.org/WAI/WCAG21/Understanding/meaningful-sequence.html)) and 2.4.3 ([Focus Order](https://www.w3.org/WAI/WCAG21/Understanding/focus-order.html)).

2. **Merge each card into one stop.** A tile with an icon, "GrabCar", "4 min away" and a "20% off" badge should be **one** element that reads "GrabCar, 4 minutes away, 20% off, button", not four. Use `.accessibilityElement(children: .combine)` in SwiftUI, `shouldGroupAccessibilityChildren`/a single accessible container in UIKit, or `android:screenReaderFocusable="true"` on the parent in Android (`Modifier.semantics(mergeDescendants = true)` in Compose). This alone often cuts swipes by 50 to 75% on a card-heavy screen. ([Android accessibility principles](https://developer.android.com/guide/topics/ui/accessibility/principles), [SwiftUI semantic views](https://medium.com/@r.whitaker/swiftui-accessibility-semantic-views-1f0dea3b9602))

3. **Hide decoration completely.** Background images, dividers, illustration art, repeated icons next to text, and "shimmer" placeholders should be invisible to the screen reader: `accessibilityHidden(true)` on iOS, `importantForAccessibility="no"` on Android, `aria-hidden="true"` on web. An icon *with* a text label next to it is decoration too.

4. **Use custom actions instead of extra buttons.** Secondary buttons inside a card ("Add favourite", "Share", "Details") should become actions on the card. The user swipes up or down (iOS) or opens the actions menu (Android) to pick one, without a separate stop for each. iOS: [`UIAccessibilityCustomAction`](https://developer.apple.com/documentation/uikit/uiaccessibilitycustomaction) / `.accessibilityAction(named:)`. Android: `ViewCompat.addAccessibilityAction`. This is the standard fix for lists of trips, saved places and payment cards.

5. **Collapse rows of tiles and carousels into one adjustable element.** A row of 10 service tiles or a promo carousel should be one stop. Swiping up or down changes the item ("GrabCar, 1 of 10"... "GrabBike, 2 of 10"), and a double-tap opens it. Use the `.adjustable` trait on iOS (`accessibilityIncrement`/`Decrement`), or a `CollectionInfo`-backed list on Android so TalkBack announces "in list, 10 items". The user skips the whole row with one swipe right.

6. **Mark headings and landmarks so users can jump.** Label sections as headings ("Book a ride", "Your recent places", "Offers"). VoiceOver users then use the rotor (two-finger twist, set to Headings) and swipe down to jump section to section. TalkBack users do the same with reading controls. iOS: `.accessibilityAddTraits(.isHeader)`. Android: `android:accessibilityHeading="true"`. Web: `<h2>` and `<nav>`/`<main>` landmarks. This is the Just Eat article's first lesson.

7. **Offer a skip shortcut and a "simple mode".** Provide a "Skip to booking" element at the very top (the app equivalent of WCAG 2.4.1 [Bypass Blocks](https://www.w3.org/WAI/WCAG21/Understanding/bypass-blocks.html)), or a custom rotor with "Services" and "Recent trips". Better still, give screen-reader users an optional simplified home with only: Where to, Recent places, Current trip, Account. Detect `UIAccessibility.isVoiceOverRunning` / `AccessibilityManager.isTouchExplorationEnabled` to suggest it, but let the user choose rather than forcing it. ([Axess Lab: conditional accessibility in an e-commerce app](https://axesslab.com/?p=6176))

8. **Use the Magic Tap and other system gestures for the main action.** VoiceOver's two-finger double-tap ([`accessibilityPerformMagicTap`](https://developer.apple.com/documentation/objectivec/nsobject/1615137-accessibilityperformmagictap)) can trigger the single most important action from anywhere on the screen: "Book" on the confirm screen, "Call driver" during pickup. The Escape gesture (two-finger Z) should always go back or close a sheet.

9. **Write short labels with the key fact first.** "GrabCar, 4 min, 85 baht" beats "Tap here to book a GrabCar ride. Estimated arrival time is four minutes. Price: eighty-five baht". Don't repeat the role ("button") in the label, since the reader already says it. Put hints in `accessibilityHint`, which users can turn off. Format numbers so they are read as numbers, not digit by digit.

10. **Announce changes instead of making users hunt for them.** When the driver is assigned or arrives, post an announcement (`UIAccessibility.post(notification: .announcement…)` / Android `liveRegion` "polite") rather than updating a label somewhere the user must swipe back to find. Don't steal focus unless the change needs action.

### Applied to a ride-hailing home screen

| Element on a typical home screen | Typical stops | Optimized | Stops |
|---|---|---|---|
| Status bar, logo, profile, notification bell | 4 | Logo hidden; profile and notifications kept but moved after the main task | 2 |
| "Where to?" search | 1 | First in reading order, focused on load, heading "Book a ride" | 1 |
| Saved places (Home, Work, + 3 recent) | 5 to 10 (icon + label + address each) | One merged stop each, edit/delete as custom actions | 5 |
| Service tiles (Car, Bike, Food, Mart, Express, Pay, ...) | 10 to 24 | One adjustable element, or ride types moved into the booking flow | 1 |
| Promo banners and carousel | 5 to 15 | One adjustable element after the main sections, or hidden in simple mode | 1 |
| Rewards / points strip | 3 to 5 | One merged stop | 1 |
| Bottom tab bar (Home, Activity, Payment, Messages, Account) | 5 | Keep as-is: fixed, predictable, users learn it | 5 |
| **Total to reach "book a ride" and see everything** | **roughly 35 to 65** | | **about 16** |
| **Swipes to reach "Where to?"** | **5 to 10** | | **0 (focused on open)** |

*The "typical" counts are illustrative, based on common super-app layouts. They are not measured on the live Grab or Bolt apps.*

### Applied to the trip screens
- **Choose ride:** each ride option is one merged stop: "GrabCar, 4 seats, 4 minutes, 85 baht, selected". Use Magic Tap to confirm the booking.
- **Waiting for the driver:** a single "trip status" element at the top that always reads the current state ("Somchai, white Toyota Vios, plate 1กข 2345, 2 minutes away"). Call, Message, Share trip and Cancel become custom actions on it, as well as visible buttons. The map is hidden from the screen reader and replaced with the spoken updates from Solution 2.
- **In the car and at payment:** one summary element (fare, method, destination ETA), with tip and rating as one adjustable element each.

### How to check it works
- Count swipes: time a VoiceOver/TalkBack user from opening the app to a confirmed booking, and set a budget (for example, under 10 gestures for a repeat trip home).
- Run Xcode's Accessibility Inspector and Android's Accessibility Scanner on every screen for missing labels and stray focus stops.
- Test with blind users regularly. Just Eat's livestreamed session is a good, cheap format.
