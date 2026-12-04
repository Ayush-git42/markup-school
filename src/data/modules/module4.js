export const module4 = {
  id: 'module-4',
  number: 4,
  language: 'CSS3',
  title: 'Positioning & Stacking',
  subtitle: 'relative, absolute containing blocks, fixed, sticky & z-index stacking',
  challenges: [
    {
      id: 'm4-c1-relative',
      moduleId: 'module-4',
      moduleTitle: 'Positioning & Stacking',
      property: 'position-relative',
      title: 'position: relative Containing Anchor',
      difficulty: 'Beginner',
      isBoss: false,
      xpReward: 100,
      mode: 'bug-hunter',
      bugPrompt:
        'The "NEW" badge inside .card escaped to the top-right corner of the entire viewport instead of staying inside .card!',
      microConcept: {
        mentalModel:
          '`position: relative` keeps an element in normal document flow while turning it into the coordinate anchor (containing block) for any `position: absolute` children inside it.',
        syntax: `.card { position: relative; }\n.badge { position: absolute; top: 10px; right: 10px; }`,
        silentBugWarning:
          'An absolute child walks up the DOM tree until it finds a non-static ancestor—if the parent is still `position: static`, the badge flies off to the viewport!',
      },
      starterHtml: `<div class="card">\n  <span class="badge">NEW</span>\n  <h3>Arcade Pass</h3>\n  <p>The badge should anchor inside this card.</p>\n</div>`,
      starterCss: `.card {\n  position: static;\n  width: 240px;\n  margin: 28px auto;\n  padding: 18px;\n  border-radius: 12px;\n  background: #262d37;\n  border: 1px solid #343d4b;\n  color: #f8fafc;\n  font-family: system-ui, sans-serif;\n}\n.badge {\n  position: absolute;\n  top: 10px;\n  right: 10px;\n  background: #ff6b2b;\n  color: white;\n  font-size: 11px;\n  font-weight: 800;\n  padding: 3px 8px;\n  border-radius: 999px;\n}`,
      targetHtml: `<div class="card">\n  <span class="badge">NEW</span>\n  <h3>Arcade Pass</h3>\n  <p>The badge should anchor inside this card.</p>\n</div>`,
      targetCss: `.card {\n  position: relative;\n  width: 240px;\n  margin: 28px auto;\n  padding: 18px;\n  border-radius: 12px;\n  background: #262d37;\n  border: 1px solid #343d4b;\n  color: #f8fafc;\n  font-family: system-ui, sans-serif;\n}\n.badge {\n  position: absolute;\n  top: 10px;\n  right: 10px;\n  background: #ff6b2b;\n  color: white;\n  font-size: 11px;\n  font-weight: 800;\n  padding: 3px 8px;\n  border-radius: 999px;\n}`,
      validationRules: [
        { id: 'r1', label: 'Set position: relative on .card', type: 'css', selector: '.card', property: 'position', expected: 'relative' },
        { id: 'r2', label: '.badge sits completely inside .card bounds', type: 'rect', selector: '.badge', insideParent: '.card' },
      ],
    },
    {
      id: 'm4-c2-absolute',
      moduleId: 'module-4',
      moduleTitle: 'Positioning & Stacking',
      property: 'position-absolute',
      title: 'Pinning Corners with position: absolute',
      difficulty: 'Beginner',
      isBoss: false,
      xpReward: 100,
      mode: 'target-match',
      microConcept: {
        mentalModel:
          '`position: absolute` pulls an element out of normal flow so you can pin it with `top`, `right`, `bottom`, and `left` offsets relative to its nearest positioned parent.',
        syntax: `.dot {\n  position: absolute;\n  top: 12px;\n  right: 12px;\n}`,
        silentBugWarning:
          'Setting both `top` and `bottom` without fixed height stretches the box; usually pick one vertical and one horizontal edge.',
      },
      starterHtml: `<div class="avatar-tile">\n  <span>Player 1</span>\n  <div class="dot"></div>\n</div>`,
      starterCss: `.avatar-tile {\n  position: relative;\n  width: 160px;\n  height: 110px;\n  margin: 20px;\n  background: #262d37;\n  border: 1px solid #343d4b;\n  border-radius: 14px;\n  display: grid;\n  place-items: center;\n  color: #f8fafc;\n  font-family: system-ui, sans-serif;\n}\n.dot {\n  position: absolute;\n  width: 16px;\n  height: 16px;\n  border-radius: 999px;\n  background: #14b8a6;\n  top: 48px;\n  right: 72px;\n}`,
      targetHtml: `<div class="avatar-tile">\n  <span>Player 1</span>\n  <div class="dot"></div>\n</div>`,
      targetCss: `.avatar-tile {\n  position: relative;\n  width: 160px;\n  height: 110px;\n  margin: 20px;\n  background: #262d37;\n  border: 1px solid #343d4b;\n  border-radius: 14px;\n  display: grid;\n  place-items: center;\n  color: #f8fafc;\n  font-family: system-ui, sans-serif;\n}\n.dot {\n  position: absolute;\n  width: 16px;\n  height: 16px;\n  border-radius: 999px;\n  background: #14b8a6;\n  top: 12px;\n  right: 12px;\n}`,
      sliders: [
        { id: 'top', label: 'Top Offset (px)', prop: 'top', selector: '.dot', min: 0, max: 60, step: 4, unit: 'px', defaultValue: 48 },
        { id: 'right', label: 'Right Offset (px)', prop: 'right', selector: '.dot', min: 0, max: 80, step: 4, unit: 'px', defaultValue: 72 },
      ],
      validationRules: [
        { id: 'r1', label: 'Set top: 12px on .dot', type: 'cssPx', selector: '.dot', property: 'top', expected: 12, tolerance: 1 },
        { id: 'r2', label: 'Set right: 12px on .dot', type: 'cssPx', selector: '.dot', property: 'right', expected: 12, tolerance: 1 },
      ],
    },
    {
      id: 'm4-c3-fixed',
      moduleId: 'module-4',
      moduleTitle: 'Positioning & Stacking',
      property: 'position-fixed',
      title: 'Viewport Floating Action with fixed',
      difficulty: 'Intermediate',
      isBoss: false,
      xpReward: 120,
      mode: 'speed-recall',
      microConcept: {
        mentalModel:
          '`position: fixed` pins an element directly to the browser viewport—so floating help buttons and modals stay put even as the page scrolls.',
        syntax: `.fab {\n  position: fixed;\n  bottom: 16px;\n  right: 16px;\n}`,
        silentBugWarning:
          'Putting `transform: translate(...)` or `filter` on an ancestor creates a new containing block that traps `position: fixed` children inside that ancestor!',
      },
      starterHtml: `<div class="scroll-page">\n  <p>Scroll content...</p>\n  <button class="fab">? Help</button>\n</div>`,
      starterCss: `.scroll-page { min-height: 240px; padding: 16px; color: #94a3b8; font-family: system-ui, sans-serif; }\n.fab { background: #ff6b2b; color: white; border: 0; border-radius: 999px; padding: 10px 16px; font-weight: 700; }`,
      targetHtml: `<div class="scroll-page">\n  <p>Scroll content...</p>\n  <button class="fab">? Help</button>\n</div>`,
      targetCss: `.scroll-page { min-height: 240px; padding: 16px; color: #94a3b8; font-family: system-ui, sans-serif; }\n.fab { position: fixed; bottom: 16px; right: 16px; background: #ff6b2b; color: white; border: 0; border-radius: 999px; padding: 10px 16px; font-weight: 700; }`,
      speedRecall: {
        timeLimitSec: 30,
        templateHtml: `<div class="scroll-page">\n  <p>Scroll content...</p>\n  <button class="fab">? Help</button>\n</div>`,
        templateCss: `.scroll-page { min-height: 240px; padding: 16px; color: #94a3b8; font-family: system-ui, sans-serif; }\n.fab {\n  {{SLOT_1}}\n  {{SLOT_2}}\n  {{SLOT_3}}\n  background: #ff6b2b; color: white; border: 0; border-radius: 999px; padding: 10px 16px; font-weight: 700;\n}`,
        slots: [
          { id: 'SLOT_1', label: 'Position Mode', targetToken: 'position: fixed;', options: ['position: fixed;', 'position: static;', 'float: right;'] },
          { id: 'SLOT_2', label: 'Bottom Edge', targetToken: 'bottom: 16px;', options: ['bottom: 16px;', 'margin-bottom: 16px;', 'y: 16px;'] },
          { id: 'SLOT_3', label: 'Right Edge', targetToken: 'right: 16px;', options: ['right: 16px;', 'align: right;', 'x: 16px;'] },
        ],
      },
      validationRules: [
        { id: 'r1', label: 'Set position: fixed on .fab', type: 'css', selector: '.fab', property: 'position', expected: 'fixed' },
        { id: 'r2', label: 'Pin bottom: 16px', type: 'cssPx', selector: '.fab', property: 'bottom', expected: 16, tolerance: 1 },
        { id: 'r3', label: 'Pin right: 16px', type: 'cssPx', selector: '.fab', property: 'right', expected: 16, tolerance: 1 },
      ],
    },
    {
      id: 'm4-c4-sticky',
      moduleId: 'module-4',
      moduleTitle: 'Positioning & Stacking',
      property: 'position-sticky',
      title: 'Section Headers with position: sticky',
      difficulty: 'Intermediate',
      isBoss: false,
      xpReward: 120,
      mode: 'bug-hunter',
      bugPrompt:
        'This section header has position: sticky, yet it scrolls right off screen because it has no `top` threshold offset!',
      microConcept: {
        mentalModel:
          '`position: sticky` acts like `relative` until the scroll reaches a threshold (`top: 0`), then sticks inside its parent container.',
        syntax: `.sticky-bar {\n  position: sticky;\n  top: 0;\n}`,
        silentBugWarning:
          'Forgetting `top: 0` leaves sticky inert. Also, putting `overflow: hidden` on any ancestor silently breaks `position: sticky`.',
      },
      starterHtml: `<div class="feed">\n  <div class="sticky-bar">Chapter 1: Positioning</div>\n  <div class="filler">Scrollable feed item 1</div>\n  <div class="filler">Scrollable feed item 2</div>\n  <div class="filler">Scrollable feed item 3</div>\n</div>`,
      starterCss: `.feed { height: 150px; overflow-y: auto; border: 1px solid #343d4b; border-radius: 10px; background: #1e232a; font-family: system-ui, sans-serif; color: #e2e8f0; }\n.sticky-bar {\n  position: sticky;\n  background: #262d37;\n  color: #14b8a6;\n  padding: 8px 12px;\n  font-weight: 700;\n  border-bottom: 1px solid #343d4b;\n}\n.filler { padding: 26px 12px; border-bottom: 1px solid #262d37; font-size: 13px; color: #94a3b8; }`,
      targetHtml: `<div class="feed">\n  <div class="sticky-bar">Chapter 1: Positioning</div>\n  <div class="filler">Scrollable feed item 1</div>\n  <div class="filler">Scrollable feed item 2</div>\n  <div class="filler">Scrollable feed item 3</div>\n</div>`,
      targetCss: `.feed { height: 150px; overflow-y: auto; border: 1px solid #343d4b; border-radius: 10px; background: #1e232a; font-family: system-ui, sans-serif; color: #e2e8f0; }\n.sticky-bar {\n  position: sticky;\n  top: 0px;\n  background: #262d37;\n  color: #14b8a6;\n  padding: 8px 12px;\n  font-weight: 700;\n  border-bottom: 1px solid #343d4b;\n}\n.filler { padding: 26px 12px; border-bottom: 1px solid #262d37; font-size: 13px; color: #94a3b8; }`,
      validationRules: [
        { id: 'r1', label: 'Keep position: sticky on .sticky-bar', type: 'css', selector: '.sticky-bar', property: 'position', expected: 'sticky' },
        { id: 'r2', label: 'Specify top: 0px threshold on .sticky-bar', type: 'cssPx', selector: '.sticky-bar', property: 'top', expected: 0, tolerance: 1 },
      ],
    },
    {
      id: 'm4-c5-z-index',
      moduleId: 'module-4',
      moduleTitle: 'Positioning & Stacking',
      property: 'z-index',
      title: 'Why z-index Is Ignored on Static Boxes',
      difficulty: 'Intermediate',
      isBoss: false,
      xpReward: 120,
      mode: 'bug-hunter',
      bugPrompt:
        'The orange .front-card has z-index: 999, yet the teal .back-card still paints ON TOP of it! Spot the silent CSS rule.',
      microConcept: {
        mentalModel:
          '`z-index` only applies to positioned elements (`relative`, `absolute`, `fixed`, `sticky`) or Flex/Grid children. Static block boxes ignore `z-index` completely!',
        syntax: `.front-card {\n  position: relative;\n  z-index: 10;\n}`,
        silentBugWarning:
          'Cranking z-index to 999999 does nothing if `position` is still `static`, or if a parent already created a lower stacking context with `opacity` or `transform`.',
      },
      starterHtml: `<div class="stack-stage">\n  <div class="front-card">Front Card (should be on top)</div>\n  <div class="back-card">Back Card</div>\n</div>`,
      starterCss: `.stack-stage { position: relative; height: 140px; padding: 16px; font-family: system-ui, sans-serif; }\n.front-card {\n  z-index: 999;\n  width: 190px;\n  padding: 16px;\n  border-radius: 10px;\n  background: #ff6b2b;\n  color: white;\n  font-weight: 700;\n}\n.back-card {\n  position: relative;\n  top: -26px;\n  left: 34px;\n  z-index: 2;\n  width: 190px;\n  padding: 16px;\n  border-radius: 10px;\n  background: #14b8a6;\n  color: #0f172a;\n  font-weight: 700;\n}`,
      targetHtml: `<div class="stack-stage">\n  <div class="front-card">Front Card (should be on top)</div>\n  <div class="back-card">Back Card</div>\n</div>`,
      targetCss: `.stack-stage { position: relative; height: 140px; padding: 16px; font-family: system-ui, sans-serif; }\n.front-card {\n  position: relative;\n  z-index: 10;\n  width: 190px;\n  padding: 16px;\n  border-radius: 10px;\n  background: #ff6b2b;\n  color: white;\n  font-weight: 700;\n}\n.back-card {\n  position: relative;\n  top: -26px;\n  left: 34px;\n  z-index: 2;\n  width: 190px;\n  padding: 16px;\n  border-radius: 10px;\n  background: #14b8a6;\n  color: #0f172a;\n  font-weight: 700;\n}`,
      validationRules: [
        { id: 'r1', label: 'Give .front-card a non-static position (relative)', type: 'css', selector: '.front-card', property: 'position', notValue: 'static' },
        { id: 'r2', label: '.front-card z-index must exceed .back-card (2)', type: 'cssMin', selector: '.front-card', property: 'zIndex', min: 3 },
      ],
    },
    {
      id: 'm4-boss',
      moduleId: 'module-4',
      moduleTitle: 'Positioning & Stacking',
      property: 'positioning-boss',
      title: 'BOSS: Sticky Header + Floating Badge',
      difficulty: 'Boss',
      isBoss: true,
      xpReward: 250,
      mode: 'bug-hunter',
      bugPrompt:
        'Positioning Boss: Fix the sticky bar threshold (`top: 0`), anchor the notification pill inside `.profile-card`, and lift `.profile-card` above `.overlay-tint` via z-index.',
      microConcept: {
        mentalModel:
          'Layering UI reliably means pairing `position: relative` anchors with `absolute` badges, giving `sticky` bars a `top` offset, and ensuring `z-index` runs on positioned layers.',
        syntax: `.profile-card { position: relative; z-index: 5; }\n.notif { position: absolute; top: 8px; right: 8px; }`,
        silentBugWarning:
          'A single missing `position: relative` or `top: 0` causes badges to escape and sticky bars to drift.',
      },
      starterHtml: `<div class="boss-wrap">\n  <div class="sticky-top">Dashboard</div>\n  <div class="profile-card">\n    <span class="notif">3</span>\n    <h4>Player Profile</h4>\n  </div>\n  <div class="overlay-tint">Background Layer</div>\n</div>`,
      starterCss: `.boss-wrap { height: 180px; overflow-y: auto; position: relative; background: #1e232a; border: 1px solid #343d4b; border-radius: 12px; font-family: system-ui, sans-serif; }\n.sticky-top { position: sticky; background: #262d37; color: #14b8a6; padding: 8px 12px; font-weight: 700; z-index: 20; }\n.profile-card { margin: 14px; padding: 16px; border-radius: 10px; background: #262d37; color: white; z-index: 10; }\n.notif { position: absolute; top: 8px; right: 8px; background: #ff6b2b; color: white; font-size: 11px; font-weight: 800; padding: 2px 7px; border-radius: 999px; }\n.overlay-tint { position: relative; top: -28px; left: 26px; z-index: 5; width: 160px; padding: 10px; border-radius: 8px; background: #334155; color: #cbd5e1; font-size: 12px; }`,
      targetHtml: `<div class="boss-wrap">\n  <div class="sticky-top">Dashboard</div>\n  <div class="profile-card">\n    <span class="notif">3</span>\n    <h4>Player Profile</h4>\n  </div>\n  <div class="overlay-tint">Background Layer</div>\n</div>`,
      targetCss: `.boss-wrap { height: 180px; overflow-y: auto; position: relative; background: #1e232a; border: 1px solid #343d4b; border-radius: 12px; font-family: system-ui, sans-serif; }\n.sticky-top { position: sticky; top: 0px; background: #262d37; color: #14b8a6; padding: 8px 12px; font-weight: 700; z-index: 20; }\n.profile-card { position: relative; margin: 14px; padding: 16px; border-radius: 10px; background: #262d37; color: white; z-index: 10; }\n.notif { position: absolute; top: 8px; right: 8px; background: #ff6b2b; color: white; font-size: 11px; font-weight: 800; padding: 2px 7px; border-radius: 999px; }\n.overlay-tint { position: relative; top: -28px; left: 26px; z-index: 5; width: 160px; padding: 10px; border-radius: 8px; background: #334155; color: #cbd5e1; font-size: 12px; }`,
      validationRules: [
        { id: 'r1', label: 'Add top: 0px to .sticky-top', type: 'cssPx', selector: '.sticky-top', property: 'top', expected: 0, tolerance: 1 },
        { id: 'r2', label: 'Make .profile-card position: relative', type: 'css', selector: '.profile-card', property: 'position', expected: 'relative' },
        { id: 'r3', label: 'Keep .notif inside .profile-card', type: 'rect', selector: '.notif', insideParent: '.profile-card' },
        { id: 'r4', label: '.profile-card z-index > .overlay-tint (5)', type: 'cssMin', selector: '.profile-card', property: 'zIndex', min: 6 },
      ],
    },
  ],
};
