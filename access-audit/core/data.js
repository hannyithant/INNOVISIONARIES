/* Audit data: checklist (from auditing_app_checklist.pdf, verbatim IDs and references),
   disability groups, and one sample audit. The sample audit is demonstration data. */
window.AUDIT_DATA = (function () {
  const sections = [
    { id: 'A', name: 'Screen reader compatibility', short: 'Screen reader', groups: ['blind'] },
    { id: 'B', name: 'Navigation and interaction', short: 'Navigation', groups: ['blind'] },
    { id: 'C', name: 'Forms and user input', short: 'Forms', groups: ['blind', 'lowvision'] },
    { id: 'D', name: 'Visual accessibility', short: 'Visual', groups: ['lowvision'] },
    { id: 'E', name: 'End-to-end user testing', short: 'End-to-end', groups: ['blind', 'lowvision'] },
  ];

  // [id, section, title, test/pass note, reference]
  const C = [
    ['A1.1', 'A', 'All interactive elements have accessible labels', 'No interactive element is announced as unlabelled or with a meaningless name.', 'WCAG 1.1.1, 4.1.2; EN 301 549 11.5.2.5'],
    ['A1.2', 'A', 'Labels clearly describe the element’s purpose', 'A magnifying glass icon is announced as “Search”, not “Magnifying glass”.', 'WCAG 2.4.6'],
    ['A1.3', 'A', 'Interactive elements have the correct role', 'A button is announced as a button, a checkbox as a checkbox.', 'EN 301 549 11.5.2.5; WCAG 4.1.2'],
    ['A1.4', 'A', 'Element states are communicated', 'Selected, checked, expanded, collapsed and disabled states are announced.', 'EN 301 549 11.5.2.5'],
    ['A2.1', 'A', 'Meaningful images have alternative descriptions', 'Images that carry information have a text description.', 'WCAG 1.1.1; EN 301 549 11.1.1.1'],
    ['A2.2', 'A', 'Decorative images are ignored by screen readers', 'Backgrounds and separators are not read aloud.', 'WCAG 1.1.1'],
    ['A2.3', 'A', 'Text embedded in images is accessible', 'A discount code in an image is also available as text.', 'WCAG 1.1.1, 1.4.5'],
    ['A3.1', 'A', 'Screen reader reading order is logical', 'Swiping through the screen gives an understandable sequence.', 'WCAG 1.3.2, 2.4.3; EN 301 549 11.2.4.3'],
    ['A3.2', 'A', 'No important elements are skipped', 'Every relevant element can be reached by swiping.', 'WCAG 1.1.1, 2.4.3'],
    ['A3.3', 'A', 'Related elements are grouped logically', 'A product name, price and description read as one product.', 'WCAG 1.3.1; EN 301 549 11.5.2.8'],
    ['A3.4', 'A', 'Headings and sections are identifiable', 'Important sections have meaningful headings.', 'WCAG 1.3.1, 2.4.6'],
    ['A3.5', 'A', 'Users can navigate without getting trapped', 'Users can leave menus, dialogs and other sections.', 'WCAG 2.1.2; EN 301 549 11.2'],
    ['A4.1', 'A', 'Pop-ups and dialogs receive appropriate focus', 'Focus moves into a dialog; content behind it is not reachable.', 'WCAG 2.4.3, 4.1.2; EN 301 549 11.5.2.13'],
    ['A4.2', 'A', 'Users can close dialogs accessibly', 'Close buttons are labelled and focus returns to a sensible place.', 'WCAG 2.1.1, 2.4.3'],
    ['A4.3', 'A', 'Important updates are announced automatically', 'Payment confirmation, loading, ride status and price changes are spoken.', 'WCAG 4.1.3; EN 301 549 11.4.1.3'],
    ['A4.4', 'A', 'Focus updates appropriately when content changes', 'Focus is not left on an irrelevant or hidden element.', 'EN 301 549 11.5.2.13–11.5.2.16'],
    ['A4.5', 'A', 'The application does not interfere with assistive technology', 'The app does not disable or disrupt TalkBack or VoiceOver.', 'EN 301 549 11.6.2'],
    ['B1', 'B', 'All core features are accessible', 'Every essential function works without visual interaction.', 'EN 301 549 11.5'],
    ['B2', 'B', 'Actions are not dependent on visual gestures alone', 'A location can be chosen without dragging a map pin.', 'WCAG 2.5.1, 2.5.7'],
    ['B3', 'B', 'Interactive elements provide feedback', 'Selecting a vehicle option announces that it is selected.', 'WCAG 4.1.2, 4.1.3'],
    ['B4', 'B', 'Navigation is consistent', 'Common controls behave the same on every screen.', 'WCAG 3.2.3, 3.2.4'],
    ['B5', 'B', 'The current screen or section is identifiable', 'Users know which page, section or dialog they are on.', 'EN 301 549 11.2.4'],
    ['B6', 'B', 'Users can complete essential tasks independently', 'Main journeys can be finished with a screen reader alone.', 'EN 301 549 Chapter 11'],
    ['C1', 'C', 'Input fields have clear labels', 'A phone field is announced as “Phone number”, not “Enter here”.', 'WCAG 3.3.2; EN 301 549 11.3.3.2'],
    ['C2', 'C', 'Instructions are accessible', 'Formats such as “Enter an 8-digit code” are spoken.', 'WCAG 3.3.2'],
    ['C3', 'C', 'Required fields are identifiable', 'Users can tell which fields are mandatory.', 'WCAG 3.3.2'],
    ['C4', 'C', 'Input values are communicated correctly', 'Current values of fields and controls are announced.', 'EN 301 549 11.5.2.7, 11.5.2.10'],
    ['C5', 'C', 'Error messages are accessible', 'Errors are announced and tied to their field.', 'WCAG 3.3.1'],
    ['C6', 'C', 'Error messages explain how to fix the problem', '“Invalid email address. Please enter a valid email.”', 'WCAG 3.3.3'],
    ['C7', 'C', 'Important actions can be reviewed before confirmation', 'Financial or irreversible steps can be checked first.', 'WCAG 3.3.4'],
    ['C8', 'C', 'Authentication methods are accessible', 'No visual-only CAPTCHA without an alternative.', 'WCAG 3.3.8; EN 301 549 Chapter 5'],
    ['D1', 'D', 'Text has sufficient colour contrast', 'Normal text at least 4.5:1, large text at least 3:1.', 'WCAG 1.4.3'],
    ['D2', 'D', 'Important visual elements have sufficient contrast', 'Icons, borders and controls at least 3:1.', 'WCAG 1.4.11'],
    ['D3', 'D', 'Information is not communicated through colour alone', 'Errors are not shown only by red text.', 'WCAG 1.4.1'],
    ['D4', 'D', 'Text can be enlarged without losing information', 'Text can grow to 200% with nothing lost.', 'WCAG 1.4.4'],
    ['D5', 'D', 'Text remains readable when enlarged', 'No overlap, clipping or disappearing text.', 'WCAG 1.4.4, 1.4.12'],
    ['D6', 'D', 'Content adapts to screen sizes and orientations', 'Content stays available on rotation and resize.', 'WCAG 1.3.4, 1.4.10'],
    ['D7', 'D', 'Interactive controls are sufficiently large', 'Android 48 × 48 dp, iOS 44 × 44 pt.', 'Android guidelines; Apple HIG'],
    ['D8', 'D', 'Information is not only text within images', 'Real text is used instead of pictures of text.', 'WCAG 1.4.5'],
    ['D9', 'D', 'Visual focus indicators are identifiable', 'With a keyboard, the focused element is visible.', 'WCAG 2.4.7, 2.4.11'],
    ['D10', 'D', 'Accessibility preferences are respected', 'System font size, contrast and colour settings are honoured.', 'EN 301 549 11.7'],
    ['E1', 'E', 'App launch and onboarding', 'Users open the app, understand it and finish onboarding.', 'EN 301 549 Chapter 11'],
    ['E2', 'E', 'Registration and login', 'Users register, sign in and verify.', 'EN 301 549 Chapter 11'],
    ['E3', 'E', 'Main navigation', 'Users move between the main sections.', 'EN 301 549 Chapter 11'],
    ['E4', 'E', 'Search and selection', 'Users search, review results and choose.', 'EN 301 549 Chapter 11'],
    ['E5', 'E', 'Information input', 'Users enter, edit and review information.', 'EN 301 549 Chapter 11'],
    ['E6', 'E', 'Main transaction', 'Users complete the primary task.', 'EN 301 549 Chapter 11'],
    ['E7', 'E', 'Confirmation', 'Users know whether their action succeeded.', 'EN 301 549 Chapter 11'],
    ['E8', 'E', 'Status updates', 'Users receive and understand important updates.', 'EN 301 549 Chapter 11'],
    ['E9', 'E', 'Cancellation and error handling', 'Users cancel, recover from errors and return.', 'EN 301 549 Chapter 11'],
    ['E10', 'E', 'Help and support', 'Users can reach assistance.', 'EN 301 549 Chapter 11'],
  ];
  const criteria = C.map(([id, section, title, note, ref]) => ({ id, section, title, note, ref }));

  const disabilities = [
    { id: 'blind', name: 'Blind', detail: 'Uses VoiceOver or TalkBack', sections: ['A', 'B', 'C', 'E'], ready: true },
    { id: 'lowvision', name: 'Low vision', detail: 'Uses zoom, large text or high contrast', sections: ['C', 'D', 'E'], ready: true },
    { id: 'deaf', name: 'Deaf or hard of hearing', detail: 'Captions, visual alerts', sections: [], ready: false },
    { id: 'motor', name: 'Motor and dexterity', detail: 'Switch control, voice control', sections: [], ready: false },
    { id: 'cognitive', name: 'Cognitive and learning', detail: 'Plain language, memory load', sections: [], ready: false },
  ];

  // Sample audit: Emerald Mobility, the original design export, before the screen-reader layer.
  const R = {
    'A1.1': 'pass', 'A1.2': 'fail', 'A1.3': 'pass', 'A1.4': 'pass', 'A2.1': 'pass', 'A2.2': 'fail', 'A2.3': 'pass',
    'A3.1': 'pass', 'A3.2': 'pass', 'A3.3': 'pass', 'A3.4': 'fail', 'A3.5': 'pass', 'A4.1': 'nt', 'A4.2': 'nt',
    'A4.3': 'fail', 'A4.4': 'pass', 'A4.5': 'pass',
    B1: 'fail', B2: 'pass', B3: 'pass', B4: 'pass', B5: 'fail', B6: 'fail',
    C1: 'pass', C2: 'na', C3: 'na', C4: 'pass', C5: 'fail', C6: 'fail', C7: 'pass', C8: 'na',
    D1: 'fail', D2: 'nt', D3: 'pass', D4: 'fail', D5: 'nt', D6: 'nt', D7: 'fail', D8: 'pass', D9: 'nt', D10: 'nt',
    E1: 'na', E2: 'na', E3: 'pass', E4: 'pass', E5: 'pass', E6: 'fail', E7: 'fail', E8: 'fail', E9: 'fail', E10: 'nt',
  };
  const notes = {
    C2: 'No field in the ride journey has a required format.',
    C3: 'The journey has no form with mandatory fields.',
    C8: 'The design export has no sign-in or verification screens.',
    E1: 'The design export has no onboarding screens.',
    E2: 'The design export has no registration or login screens.',
  };

  const issues = [
    {
      id: 'I1', title: 'Service tiles do nothing when activated', criterion: 'B1', also: ['B6', 'E6'], severity: 'Critical',
      screen: 'Home', shot: 'emerald-home.png',
      description: 'The eight service tiles (Rides, Food, Mart\u2026) have a button role and a label, but no action is attached, and they cannot be reached with a keyboard or switch.',
      impact: 'VoiceOver reads \u201cRide service, express, button\u201d, and double-tapping does nothing. Booking a ride starts here, so the main journey stops at the first step.',
      why: 'The tiles were given the role of a button without the behaviour of one. A sighted tester taps the picture and sees nothing happen too, but a blind user cannot tell whether the tap missed or the app failed.',
      fix: 'Make each tile a native button that opens its service, named by the service only: \u201cRides, button\u201d. Hide the icon and the sub-label from the reader.',
      before: ['Ride service, express, button', '(double-tap: nothing happens)'], afterT: ['Rides, button', '(double-tap: opens ride booking)'],
      evidence: 'Design export, home screen: tiles are div elements with role="button" and aria-label, no click handler and no tabindex.',
    },
    {
      id: 'I2', title: 'Button labels repeat the word “button”', criterion: 'A1.2', severity: 'Major',
      screen: 'Home',
      description: 'Labels such as “Button top up” and “Button collect voucher” include the role in the name.',
      impact: 'Every control is read as “Button top up, button”. It doubles listening time on every screen and buries the action word.',
      why: 'The screen reader already adds the role. Writing it into the label means the user hears it twice, and searching by first letter (rotor) lands on “B” for every control.',
      fix: 'Name the action only: “Top up”, “Collect voucher”. Let the platform add “button”.',
      before: ['Button top up, button', 'Button collect voucher, button'], afterT: ['Top up, button', 'Collect voucher, button'],
      evidence: 'Design export: home labels begin with the Thai word for button; the cancel screen says \u201cConfirm cancellation button\u201d.',
    },
    {
      id: 'I3', title: 'Three screens have no main heading', criterion: 'A3.4', also: ['B5'], severity: 'Major',
      screen: 'Home, Pick-up, Drop-off',
      description: 'On the home, pick-up and drop-off screens the visible title is plain text. The other four screens do have a level-1 heading.',
      impact: 'On those three screens a blind user cannot jump to the title or confirm where they are, and the app behaves differently from the other four screens.',
      why: 'Headings are how screen-reader users skim. The visual title works for sighted users because of its size and weight, which the reader cannot perceive.',
      fix: 'Mark each screen title as heading level 1 and section titles as level 2, and move focus to the title when a screen opens.',
      before: ['Home'], afterT: ['Home, heading level 1'],
      evidence: 'Design export: no h1 on home, pick-up and drop-off; h1 present on select ride, ride, cancel and review.',
    },
    {
      id: 'I4', title: 'Pinch-zoom is blocked', criterion: 'D4', also: ['D10'], severity: 'Critical',
      screen: 'All screens',
      description: 'The page sets maximum-scale=1 and user-scalable=no.',
      impact: 'Low-vision users cannot zoom in to read prices, plates or promotions. There is no way around it inside the app.',
      why: 'Zoom is the most-used tool for low vision. Turning it off to keep a pixel-perfect layout trades the design’s tidiness for some users’ ability to read at all.',
      fix: 'Remove maximum-scale and user-scalable from the viewport and check the layout at 200%.',
      before: [], afterT: [],
      evidence: 'Design export, every screen: viewport meta tag.',
    },
    {
      id: 'I5', title: 'White title on bright green fails contrast', criterion: 'D1', severity: 'Major',
      screen: 'Home', shot: 'emerald-home.png', after: 'emerald-home-improved.png', afterLabel: 'Proposed: green #00880C',
      description: 'The header title is white on #00B14F at 2.84:1, under the 3:1 minimum for large text. “View all” is #00880C at 12px on light grey, 4.25:1.',
      impact: 'Low-vision users and anyone in bright sunlight struggle to read the screen title and the link to all promotions.',
      why: 'The bright green is the brand’s energy, but white text on it is too light to read. A deeper shade of the same green keeps the brand and passes.',
      fix: 'Use #00880C (4.64:1 with white) for filled headers and buttons, and #006E0A for small green text.',
      before: [], afterT: [],
      measure: [['Header title, white on #00B14F', 2.84, 3], ['“View all”, 12px', 4.25, 4.5], ['Proposed white on #00880C', 4.64, 4.5]],
      evidence: 'Measured in Chromium from the rendered colours.',
    },
    {
      id: 'I6', title: 'Small touch targets on the home screen', criterion: 'D7', severity: 'Major',
      screen: 'Home', shot: 'emerald-home.png', after: 'emerald-home-improved.png', afterLabel: 'Proposed: 44 pt minimum',
      description: 'Top Up is 73 × 28 pt, Profile 32 × 32, the language switch 56 × 32, View all 46 × 16 and Collect Voucher 125 × 32. The screen itself says “All 48dp touch validated”.',
      impact: 'People with low vision or tremor miss small targets, and VoiceOver users exploring by touch find them harder.',
      why: 'Small pills look neat, but the hit area is what matters. The padding can grow without the visual weight growing much.',
      fix: 'Give every control at least 44 × 44 pt of hit area, and remove the “48dp validated” claim until it is true.',
      before: [], afterT: [],
      targets: [['Top Up', 73, 28], ['Profile', 32, 32], ['Language', 56, 32], ['View all', 46, 16], ['Collect Voucher', 125, 32]],
      evidence: 'Measured in Chromium at 390 × 844.',
    },
    {
      id: 'I7', title: 'Ride status changes are silent', criterion: 'A4.3', also: ['E8'], severity: 'Critical',
      screen: 'Driver on the way',
      description: 'Driver found, minutes away and driver arrived appear on screen only.',
      impact: 'A blind user waiting at the kerb does not know the driver has arrived unless they keep swiping the screen.',
      why: 'Sighted users glance at the screen. A screen reader only speaks what has focus, unless the app sends an announcement.',
      fix: 'Send each status change as a live announcement; make “Driver arrived” urgent with vibration.',
      before: ['(silence)'], afterT: ['Driver found: white Toyota Camry, plate 1 Kor Nor 8842', 'Driver arrived'],
      evidence: 'Design export, ride screen: status text updates with no live region.',
    },
    {
      id: 'I8', title: 'Confirm cancellation does nothing', criterion: 'C5', also: ['C6', 'E9'], severity: 'Major',
      screen: 'Cancel ride',
      description: 'Confirm cancellation has no action attached. Pressed with or without a reason, it does nothing and shows no message.',
      impact: 'The user does not know whether the ride is cancelled, and may be charged or picked up.',
      why: 'An action that silently does nothing looks broken to everyone; for a screen-reader user there is no visual hint to look for.',
      fix: 'Show and announce: “Choose a reason to cancel. The reasons are listed above.” and move focus to the first reason.',
      before: ['Confirm cancellation, button', '(nothing happens)'], afterT: ['Choose a reason to cancel. The reasons are listed above.'],
      evidence: 'Design export, cancel screen.',
    },
    {
      id: 'I9', title: 'Map pieces are read aloud', criterion: 'A2.2', severity: 'Minor',
      screen: 'Pick-up',
      description: 'The decorative map layers and pins on the pick-up screen are reachable by swiping and have no description.',
      impact: 'Users swipe through noise before reaching the controls.',
      why: 'Decoration that a sighted user ignores in a glance costs a blind user one swipe each.',
      fix: 'Hide decoration from the reader and give the map one sentence: “Map: you are at Work, Soi Chulalongkorn 12”.',
      before: ['Image', 'Image', 'Map button'], afterT: ['Map: you are at Work, Soi Chulalongkorn 12'],
      evidence: 'Design export, pick-up screen: map layers not hidden (one aria-hidden on the whole screen).',
    },
  ];

  // Focus stops on the home screen (390 x 844 viewport, measured in Chromium on v13).
  const homeStops = [
    ['Home', 'heading 1', 16, 40, 170, 32, 'I3'], ['Switch to Thai', 'button', 278, 40, 56, 32], ['User profile', 'button', 342, 40, 32, 32],
    ['EmeraldPay balance', 'text', 31, 108, 200, 46], ['Top Up', 'button', 286, 117, 73, 28],
    ['Explore Services', 'heading 2', 20, 182, 125, 24],
    ['Rides', 'button', 16, 216, 82, 92, 'I1'], ['Food', 'button', 108, 216, 82, 92, 'I1'], ['Mart', 'button', 200, 216, 82, 92, 'I1'], ['Express', 'button', 292, 216, 82, 92, 'I1'],
    ['Dine Out', 'button', 16, 318, 82, 92, 'I1'], ['Driver', 'button', 108, 318, 82, 92, 'I1'], ['Advance', 'button', 200, 318, 82, 92, 'I1'], ['More', 'button', 292, 318, 82, 92, 'I1'],
    ['View all promotions', 'link', 324, 442, 46, 16], ['Collect Voucher', 'button', 31, 728, 125, 32], ['Details', 'button', 164, 728, 72, 32],
    ['Home tab', 'tab', 21, 793, 56, 45], ['Activity tab', 'tab', 94, 793, 56, 45], ['Payment tab', 'tab', 167, 793, 56, 45], ['Messages tab', 'tab', 240, 793, 56, 45], ['Account tab', 'tab', 313, 793, 56, 45],
  ].map(([name, role, x, y, w, h, issue]) => ({ name, role, x, y, w, h, issue }));

  const sample = {
    id: 'sample-emerald',
    app: 'Emerald Mobility', company: 'Project prototype (design export)', os: 'iOS', version: 'Design export, 6 Nov 2026',
    date: '2026-11-27', auditor: 'Sample auditor', groups: ['blind', 'lowvision'],
    results: R, notes, issues, sample: true,
  };

  const pastAudits = [
    { id: 'sample-emerald', app: 'Emerald Mobility', version: 'Design export, 6 Nov 2026', os: 'iOS', date: '2026-11-27', status: 'In review' },
    { id: 'demo-2', app: 'Emerald Mobility', version: 'v13, 19 Nov 2026', os: 'iOS', date: '2026-11-19', status: 'Not started', empty: true },
  ];

  return { sections, criteria, disabilities, sample, homeStops, pastAudits };
})();
