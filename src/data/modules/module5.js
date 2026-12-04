export const module5 = {
  id: 'module-5',
  number: 5,
  language: 'CSS3',
  title: 'Flexbox Layout',
  subtitle: 'display: flex, main/cross axis alignment, flex-wrap, gap & flex-grow/shrink',
  challenges: [
    {
      id: 'm5-c1-display-flex',
      moduleId: 'module-5',
      moduleTitle: 'Flexbox Layout',
      property: 'display-flex',
      title: 'Activating Flex Row Layout',
      difficulty: 'Beginner',
      isBoss: false,
      xpReward: 100,
      mode: 'target-match',
      microConcept: {
        mentalModel:
          '`display: flex` turns direct children into flexible row items sitting side-by-side along the horizontal main axis.',
        syntax: `.toolbar {\n  display: flex;\n  gap: 12px;\n}`,
        silentBugWarning:
          'Flexbox only controls DIRECT children of the flex container—grandchildren stay normal block or inline elements.',
      },
      starterHtml: `<div class="toolbar">\n  <div class="chip">HTML5</div>\n  <div class="chip">CSS3</div>\n  <div class="chip">Flexbox</div>\n</div>`,
      starterCss: `.toolbar {\n  background: #262d37;\n  border: 1px solid #343d4b;\n  border-radius: 12px;\n  padding: 14px;\n  gap: 12px;\n}\n.chip {\n  background: #ff6b2b;\n  color: white;\n  padding: 8px 14px;\n  border-radius: 8px;\n  font-family: system-ui, sans-serif;\n  font-size: 13px;\n  font-weight: 700;\n}`,
      targetHtml: `<div class="toolbar">\n  <div class="chip">HTML5</div>\n  <div class="chip">CSS3</div>\n  <div class="chip">Flexbox</div>\n</div>`,
      targetCss: `.toolbar {\n  display: flex;\n  background: #262d37;\n  border: 1px solid #343d4b;\n  border-radius: 12px;\n  padding: 14px;\n  gap: 12px;\n}\n.chip {\n  background: #ff6b2b;\n  color: white;\n  padding: 8px 14px;\n  border-radius: 8px;\n  font-family: system-ui, sans-serif;\n  font-size: 13px;\n  font-weight: 700;\n}`,
      sliders: [
        { id: 'gap', label: 'Flex Gap (px)', prop: 'gap', selector: '.toolbar', min: 0, max: 32, step: 4, unit: 'px', defaultValue: 12 },
      ],
      validationRules: [
        { id: 'r1', label: 'Set display: flex on .toolbar', type: 'css', selector: '.toolbar', property: 'display', expected: 'flex' },
        { id: 'r2', label: 'Keep gap: 12px between chips', type: 'cssPx', selector: '.toolbar', property: 'columnGap', expected: 12, tolerance: 1 },
      ],
    },
    {
      id: 'm5-c2-justify-content',
      moduleId: 'module-5',
      moduleTitle: 'Flexbox Layout',
      property: 'justify-content',
      title: 'Distributing Space with justify-content',
      difficulty: 'Beginner',
      isBoss: false,
      xpReward: 100,
      mode: 'reverse-guess',
      microConcept: {
        mentalModel:
          '`justify-content` distributes extra free space along the main axis (`flex-start`, `center`, `space-between`, `space-around`).',
        syntax: `.nav-bar {\n  display: flex;\n  justify-content: space-between;\n}`,
        silentBugWarning:
          '`justify-content` has zero effect if the flex container has no leftover space (or if items use `flex: 1`).',
      },
      starterHtml: `<div class="nav-bar">\n  <span class="brand">ARCADE</span>\n  <span class="score">1200 XP</span>\n</div>`,
      starterCss: `.nav-bar {\n  display: flex;\n  padding: 14px 18px;\n  background: #262d37;\n  border: 1px solid #343d4b;\n  border-radius: 12px;\n  font-family: system-ui, sans-serif;\n}\n.brand { color: #ff6b2b; font-weight: 800; }\n.score { color: #14b8a6; font-weight: 700; }`,
      targetHtml: `<div class="nav-bar">\n  <span class="brand">ARCADE</span>\n  <span class="score">1200 XP</span>\n</div>`,
      targetCss: `.nav-bar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 14px 18px;\n  background: #262d37;\n  border: 1px solid #343d4b;\n  border-radius: 12px;\n  font-family: system-ui, sans-serif;\n}\n.brand { color: #ff6b2b; font-weight: 800; }\n.score { color: #14b8a6; font-weight: 700; }`,
      reverseGuess: {
        targetSelector: '.nav-bar',
        targetRuleHint: 'Look at how the two items push to opposite outer edges while staying vertically centered.',
        chips: [
          { id: 'c1', property: 'justify-content', value: 'space-between' },
          { id: 'c2', property: 'justify-content', value: 'center' },
          { id: 'c3', property: 'align-items', value: 'center' },
          { id: 'c4', property: 'flex-direction', value: 'column' },
        ],
        requiredDeclarations: [
          { property: 'justify-content', value: 'space-between' },
          { property: 'align-items', value: 'center' },
        ],
      },
      validationRules: [
        { id: 'r1', label: 'Set justify-content: space-between', type: 'css', selector: '.nav-bar', property: 'justifyContent', expected: 'space-between' },
        { id: 'r2', label: 'Set align-items: center', type: 'css', selector: '.nav-bar', property: 'alignItems', expected: 'center' },
      ],
    },
    {
      id: 'm5-c3-align-items',
      moduleId: 'module-5',
      moduleTitle: 'Flexbox Layout',
      property: 'align-items',
      title: 'Cross-Axis Alignment with align-items',
      difficulty: 'Beginner',
      isBoss: false,
      xpReward: 100,
      mode: 'bug-hunter',
      bugPrompt:
        'Items in this 110px tall header are stretched from top to bottom (the default `stretch`) instead of sitting vertically centered!',
      microConcept: {
        mentalModel:
          '`align-items` aligns flex children along the cross axis (vertical in a row). The default is `stretch`, which elongates items unless you specify `center`, `flex-start`, or `flex-end`.',
        syntax: `.hero-row {\n  display: flex;\n  align-items: center;\n}`,
        silentBugWarning:
          'When `flex-direction` switches to `column`, the axes rotate: `align-items` becomes horizontal and `justify-content` becomes vertical!',
      },
      starterHtml: `<div class="hero-row">\n  <div class="tag">LIVE</div>\n  <div class="label">Arena Match Ready</div>\n</div>`,
      starterCss: `.hero-row {\n  display: flex;\n  align-items: stretch;\n  gap: 12px;\n  height: 110px;\n  padding: 0 16px;\n  background: #262d37;\n  border: 1px solid #343d4b;\n  border-radius: 12px;\n  font-family: system-ui, sans-serif;\n}\n.tag { background: #14b8a6; color: #0f172a; font-weight: 800; font-size: 12px; padding: 6px 12px; border-radius: 999px; }\n.label { color: #f8fafc; font-weight: 600; font-size: 14px; }`,
      targetHtml: `<div class="hero-row">\n  <div class="tag">LIVE</div>\n  <div class="label">Arena Match Ready</div>\n</div>`,
      targetCss: `.hero-row {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  height: 110px;\n  padding: 0 16px;\n  background: #262d37;\n  border: 1px solid #343d4b;\n  border-radius: 12px;\n  font-family: system-ui, sans-serif;\n}\n.tag { background: #14b8a6; color: #0f172a; font-weight: 800; font-size: 12px; padding: 6px 12px; border-radius: 999px; }\n.label { color: #f8fafc; font-weight: 600; font-size: 14px; }`,
      validationRules: [
        { id: 'r1', label: 'Change align-items to center on .hero-row', type: 'css', selector: '.hero-row', property: 'alignItems', expected: 'center' },
      ],
    },
    {
      id: 'm5-c4-flex-wrap-gap',
      moduleId: 'module-5',
      moduleTitle: 'Flexbox Layout',
      property: 'flex-wrap-gap',
      title: 'Multi-Row Wrapping with flex-wrap & gap',
      difficulty: 'Beginner',
      isBoss: false,
      xpReward: 100,
      mode: 'target-match',
      microConcept: {
        mentalModel:
          'Flex containers default to `flex-wrap: nowrap`, squeezing items onto a single overflowing line. Setting `flex-wrap: wrap` + `gap` lets pills flow cleanly onto new rows.',
        syntax: `.tag-cloud {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n}`,
        silentBugWarning:
          'Without `flex-wrap: wrap`, fixed-width flex items shrink past their width or overflow the container horizontally.',
      },
      starterHtml: `<div class="tag-cloud">\n  <span>Semantic</span>\n  <span>Box Model</span>\n  <span>Flexbox</span>\n  <span>CSS Grid</span>\n  <span>Keyframes</span>\n</div>`,
      starterCss: `.tag-cloud {\n  width: 240px;\n  display: flex;\n  flex-wrap: nowrap;\n  gap: 2px;\n  padding: 12px;\n  background: #262d37;\n  border: 1px solid #343d4b;\n  border-radius: 12px;\n  font-family: system-ui, sans-serif;\n}\n.tag-cloud span {\n  background: #1e232a;\n  border: 1px solid #343d4b;\n  color: #14b8a6;\n  padding: 6px 10px;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  white-space: nowrap;\n}`,
      targetHtml: `<div class="tag-cloud">\n  <span>Semantic</span>\n  <span>Box Model</span>\n  <span>Flexbox</span>\n  <span>CSS Grid</span>\n  <span>Keyframes</span>\n</div>`,
      targetCss: `.tag-cloud {\n  width: 240px;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n  padding: 12px;\n  background: #262d37;\n  border: 1px solid #343d4b;\n  border-radius: 12px;\n  font-family: system-ui, sans-serif;\n}\n.tag-cloud span {\n  background: #1e232a;\n  border: 1px solid #343d4b;\n  color: #14b8a6;\n  padding: 6px 10px;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  white-space: nowrap;\n}`,
      sliders: [
        { id: 'gap', label: 'Tag Gap (px)', prop: 'gap', selector: '.tag-cloud', min: 0, max: 24, step: 2, unit: 'px', defaultValue: 2 },
      ],
      validationRules: [
        { id: 'r1', label: 'Enable flex-wrap: wrap on .tag-cloud', type: 'css', selector: '.tag-cloud', property: 'flexWrap', expected: 'wrap' },
        { id: 'r2', label: 'Set gap: 10px', type: 'cssPx', selector: '.tag-cloud', property: 'rowGap', expected: 10, tolerance: 1 },
      ],
    },
    {
      id: 'm5-c5-flex-grow',
      moduleId: 'module-5',
      moduleTitle: 'Flexbox Layout',
      property: 'flex-grow-shrink',
      title: 'Fluid Main Pane with flex-grow & flex-shrink',
      difficulty: 'Intermediate',
      isBoss: false,
      xpReward: 120,
      mode: 'speed-recall',
      microConcept: {
        mentalModel:
          '`flex-grow: 1` tells a child to absorb leftover container space (ideal for search bars or main content). `flex-shrink: 0` protects fixed icons/avatars from getting squished.',
        syntax: `.search-input { flex-grow: 1; }\n.avatar { flex-shrink: 0; }`,
        silentBugWarning:
          'Fixed-width icons inside a crowded flex row silently squash into ovals unless you set `flex-shrink: 0`.',
      },
      starterHtml: `<div class="search-bar">\n  <div class="icon">🔍</div>\n  <div class="input-box">Search properties...</div>\n</div>`,
      starterCss: `.search-bar { display: flex; align-items: center; gap: 10px; width: 280px; padding: 10px; background: #262d37; border: 1px solid #343d4b; border-radius: 12px; font-family: system-ui, sans-serif; }\n.icon { width: 32px; height: 32px; display: grid; place-items: center; background: #ff6b2b; border-radius: 8px; }\n.input-box { background: #1e232a; color: #94a3b8; padding: 7px 12px; border-radius: 8px; font-size: 13px; }`,
      targetHtml: `<div class="search-bar">\n  <div class="icon">🔍</div>\n  <div class="input-box">Search properties...</div>\n</div>`,
      targetCss: `.search-bar { display: flex; align-items: center; gap: 10px; width: 280px; padding: 10px; background: #262d37; border: 1px solid #343d4b; border-radius: 12px; font-family: system-ui, sans-serif; }\n.icon { width: 32px; height: 32px; flex-shrink: 0; display: grid; place-items: center; background: #ff6b2b; border-radius: 8px; }\n.input-box { flex-grow: 1; background: #1e232a; color: #94a3b8; padding: 7px 12px; border-radius: 8px; font-size: 13px; }`,
      speedRecall: {
        timeLimitSec: 30,
        templateHtml: `<div class="search-bar">\n  <div class="icon">🔍</div>\n  <div class="input-box">Search properties...</div>\n</div>`,
        templateCss: `.search-bar { display: flex; align-items: center; gap: 10px; width: 280px; padding: 10px; background: #262d37; border: 1px solid #343d4b; border-radius: 12px; font-family: system-ui, sans-serif; }\n.icon { width: 32px; height: 32px; {{SLOT_1}} display: grid; place-items: center; background: #ff6b2b; border-radius: 8px; }\n.input-box { {{SLOT_2}} background: #1e232a; color: #94a3b8; padding: 7px 12px; border-radius: 8px; font-size: 13px; }`,
        slots: [
          { id: 'SLOT_1', label: 'Protect Icon Width', targetToken: 'flex-shrink: 0;', options: ['flex-shrink: 0;', 'flex-shrink: 2;', 'flex-grow: 1;'] },
          { id: 'SLOT_2', label: 'Expand Input Box', targetToken: 'flex-grow: 1;', options: ['flex-grow: 1;', 'flex-grow: 0;', 'width: auto;'] },
        ],
      },
      validationRules: [
        { id: 'r1', label: 'Lock .icon with flex-shrink: 0', type: 'css', selector: '.icon', property: 'flexShrink', expected: '0' },
        { id: 'r2', label: 'Expand .input-box with flex-grow: 1', type: 'css', selector: '.input-box', property: 'flexGrow', expected: '1' },
      ],
    },
    {
      id: 'm5-boss',
      moduleId: 'module-5',
      moduleTitle: 'Flexbox Layout',
      property: 'flexbox-boss',
      title: 'BOSS: Arcade HUD Toolbar',
      difficulty: 'Boss',
      isBoss: true,
      xpReward: 250,
      mode: 'target-match',
      microConcept: {
        mentalModel:
          'Combine `display: flex`, `justify-content: space-between`, `align-items: center`, and `gap` on nested groups to assemble production navbars effortlessly.',
        syntax: `.hud { display: flex; justify-content: space-between; align-items: center; }\n.hud-stats { display: flex; gap: 12px; }`,
        silentBugWarning:
          'Always verify both the outer container alignment AND inner flex groups so buttons stay centered vertically.',
      },
      starterHtml: `<header class="hud">\n  <div class="logo-pill">MS</div>\n  <div class="hud-stats">\n    <span>3d Streak</span>\n    <span>400 XP</span>\n  </div>\n</header>`,
      starterCss: `.hud {\n  display: block;\n  justify-content: flex-start;\n  align-items: stretch;\n  padding: 12px 16px;\n  background: #262d37;\n  border: 1px solid #343d4b;\n  border-radius: 12px;\n  font-family: system-ui, sans-serif;\n}\n.logo-pill { background: #ff6b2b; color: white; font-weight: 800; padding: 6px 10px; border-radius: 8px; }\n.hud-stats { display: flex; gap: 4px; color: #14b8a6; font-size: 13px; font-weight: 700; }`,
      targetHtml: `<header class="hud">\n  <div class="logo-pill">MS</div>\n  <div class="hud-stats">\n    <span>3d Streak</span>\n    <span>400 XP</span>\n  </div>\n</header>`,
      targetCss: `.hud {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 12px 16px;\n  background: #262d37;\n  border: 1px solid #343d4b;\n  border-radius: 12px;\n  font-family: system-ui, sans-serif;\n}\n.logo-pill { background: #ff6b2b; color: white; font-weight: 800; padding: 6px 10px; border-radius: 8px; }\n.hud-stats { display: flex; gap: 16px; color: #14b8a6; font-size: 13px; font-weight: 700; }`,
      sliders: [
        { id: 'stats-gap', label: 'Stats Gap (px)', prop: 'gap', selector: '.hud-stats', min: 0, max: 32, step: 4, unit: 'px', defaultValue: 4 },
      ],
      validationRules: [
        { id: 'r1', label: 'Set display: flex on .hud', type: 'css', selector: '.hud', property: 'display', expected: 'flex' },
        { id: 'r2', label: 'Set justify-content: space-between on .hud', type: 'css', selector: '.hud', property: 'justifyContent', expected: 'space-between' },
        { id: 'r3', label: 'Set align-items: center on .hud', type: 'css', selector: '.hud', property: 'alignItems', expected: 'center' },
        { id: 'r4', label: 'Set gap: 16px on .hud-stats', type: 'cssPx', selector: '.hud-stats', property: 'columnGap', expected: 16, tolerance: 1 },
      ],
    },
  ],
};
