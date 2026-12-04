export const module6 = {
  id: 'module-6',
  number: 6,
  language: 'CSS3',
  title: 'CSS Grid Layout',
  subtitle: 'grid-template-columns, fr tracks, repeat/minmax, grid-area & place-items',
  challenges: [
    {
      id: 'm6-c1-grid-columns',
      moduleId: 'module-6',
      moduleTitle: 'CSS Grid Layout',
      property: 'grid-template-columns',
      title: 'Explicit Columns with grid-template-columns',
      difficulty: 'Beginner',
      isBoss: false,
      xpReward: 100,
      mode: 'target-match',
      microConcept: {
        mentalModel:
          '`display: grid` + `grid-template-columns` defines the column track blueprint up front, and CSS automatically flows children into rows.',
        syntax: `.grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: 12px;\n}`,
        silentBugWarning:
          'Writing `grid-template-columns` without `display: grid` does nothing at all.',
      },
      starterHtml: `<div class="grid">\n  <div class="tile">1</div>\n  <div class="tile">2</div>\n  <div class="tile">3</div>\n  <div class="tile">4</div>\n  <div class="tile">5</div>\n  <div class="tile">6</div>\n</div>`,
      starterCss: `.grid {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 12px;\n  padding: 12px;\n}\n.tile { background: #262d37; border: 1px solid #343d4b; color: #14b8a6; padding: 16px; border-radius: 10px; text-align: center; font-weight: 800; font-family: system-ui, sans-serif; }`,
      targetHtml: `<div class="grid">\n  <div class="tile">1</div>\n  <div class="tile">2</div>\n  <div class="tile">3</div>\n  <div class="tile">4</div>\n  <div class="tile">5</div>\n  <div class="tile">6</div>\n</div>`,
      targetCss: `.grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: 12px;\n  padding: 12px;\n}\n.tile { background: #262d37; border: 1px solid #343d4b; color: #14b8a6; padding: 16px; border-radius: 10px; text-align: center; font-weight: 800; font-family: system-ui, sans-serif; }`,
      sliders: [
        { id: 'gap', label: 'Grid Gap (px)', prop: 'gap', selector: '.grid', min: 4, max: 28, step: 4, unit: 'px', defaultValue: 12 },
      ],
      validationRules: [
        { id: 'r1', label: 'Set display: grid on .grid', type: 'css', selector: '.grid', property: 'display', expected: 'grid' },
        { id: 'r2', label: 'Create 3 equal columns in grid-template-columns', type: 'trackCount', selector: '.grid', property: 'gridTemplateColumns', expectedCount: 3, equalTracks: true },
      ],
    },
    {
      id: 'm6-c2-fr-units',
      moduleId: 'module-6',
      moduleTitle: 'CSS Grid Layout',
      property: 'fr-units',
      title: 'Proportional Sidebar + Main with fr Units',
      difficulty: 'Beginner',
      isBoss: false,
      xpReward: 100,
      mode: 'reverse-guess',
      microConcept: {
        mentalModel:
          'The `fr` unit stands for "fraction of remaining free space" after fixed tracks and `gap` are subtracted—so `200px 1fr` or `1fr 2fr` never overflows like `%` + `gap` can!',
        syntax: `.layout {\n  display: grid;\n  grid-template-columns: 1fr 2fr;\n  gap: 12px;\n}`,
        silentBugWarning:
          'Using `50% 50%` alongside `gap: 16px` overflows the container by 16px! Always prefer `fr` units when using `gap`.',
      },
      starterHtml: `<div class="split">\n  <aside class="side">Sidebar (1fr)</aside>\n  <main class="main">Main (2fr)</main>\n</div>`,
      starterCss: `.split { display: grid; gap: 12px; padding: 12px; font-family: system-ui, sans-serif; font-size: 13px; font-weight: 700; }\n.side { background: #262d37; border: 1px solid #343d4b; color: #ff6b2b; padding: 16px; border-radius: 10px; }\n.main { background: #262d37; border: 1px solid #343d4b; color: #14b8a6; padding: 16px; border-radius: 10px; }`,
      targetHtml: `<div class="split">\n  <aside class="side">Sidebar (1fr)</aside>\n  <main class="main">Main (2fr)</main>\n</div>`,
      targetCss: `.split { display: grid; grid-template-columns: 1fr 2fr; gap: 12px; padding: 12px; font-family: system-ui, sans-serif; font-size: 13px; font-weight: 700; }\n.side { background: #262d37; border: 1px solid #343d4b; color: #ff6b2b; padding: 16px; border-radius: 10px; }\n.main { background: #262d37; border: 1px solid #343d4b; color: #14b8a6; padding: 16px; border-radius: 10px; }`,
      reverseGuess: {
        targetSelector: '.split',
        targetRuleHint: 'Notice the right pane is exactly twice as wide as the left sidebar.',
        chips: [
          { id: 'c1', property: 'grid-template-columns', value: '1fr 2fr' },
          { id: 'c2', property: 'grid-template-columns', value: '1fr 1fr' },
          { id: 'c3', property: 'gap', value: '12px' },
          { id: 'c4', property: 'display', value: 'inline-block' },
        ],
        requiredDeclarations: [
          { property: 'grid-template-columns', value: '1fr 2fr' },
          { property: 'gap', value: '12px' },
        ],
      },
      validationRules: [
        { id: 'r1', label: 'Create 2 columns in .split', type: 'trackCount', selector: '.split', property: 'gridTemplateColumns', expectedCount: 2 },
        { id: 'r2', label: 'Main column is ~2x wider than Sidebar', type: 'trackRatio', selector: '.split', ratio: 2, tolerance: 0.15 },
      ],
    },
    {
      id: 'm6-c3-repeat-minmax',
      moduleId: 'module-6',
      moduleTitle: 'CSS Grid Layout',
      property: 'repeat-minmax',
      title: 'Zero-Media-Query Cards: repeat() + minmax()',
      difficulty: 'Intermediate',
      isBoss: false,
      xpReward: 120,
      mode: 'speed-recall',
      microConcept: {
        mentalModel:
          '`repeat(auto-fit, minmax(120px, 1fr))` automatically fits as many 120px+ columns as the container allows and stretches them evenly with zero media queries.',
        syntax: `.cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));\n}`,
        silentBugWarning:
          'Putting a fixed minimum wider than a small phone screen (like 380px) causes horizontal overflow unless wrapped in `min(380px, 100%)`.',
      },
      starterHtml: `<div class="auto-grid">\n  <div class="card">Card A</div>\n  <div class="card">Card B</div>\n  <div class="card">Card C</div>\n</div>`,
      starterCss: `.auto-grid { display: grid; gap: 10px; padding: 12px; }\n.card { background: #262d37; border: 1px solid #343d4b; color: #f8fafc; padding: 14px; border-radius: 10px; font-family: system-ui, sans-serif; font-size: 13px; text-align: center; }`,
      targetHtml: `<div class="auto-grid">\n  <div class="card">Card A</div>\n  <div class="card">Card B</div>\n  <div class="card">Card C</div>\n</div>`,
      targetCss: `.auto-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap: 10px; padding: 12px; }\n.card { background: #262d37; border: 1px solid #343d4b; color: #f8fafc; padding: 14px; border-radius: 10px; font-family: system-ui, sans-serif; font-size: 13px; text-align: center; }`,
      speedRecall: {
        timeLimitSec: 30,
        templateHtml: `<div class="auto-grid">\n  <div class="card">Card A</div>\n  <div class="card">Card B</div>\n  <div class="card">Card C</div>\n</div>`,
        templateCss: `.auto-grid {\n  {{SLOT_1}}\n  {{SLOT_2}}\n  gap: 10px; padding: 12px;\n}\n.card { background: #262d37; border: 1px solid #343d4b; color: #f8fafc; padding: 14px; border-radius: 10px; font-family: system-ui, sans-serif; font-size: 13px; text-align: center; }`,
        slots: [
          { id: 'SLOT_1', label: 'Grid Context', targetToken: 'display: grid;', options: ['display: grid;', 'display: block;', 'grid: auto;'] },
          {
            id: 'SLOT_2',
            label: 'Auto-Fit Track Formula',
            targetToken: 'grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));',
            options: [
              'grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));',
              'grid-template-columns: auto 110px;',
              'columns: repeat(3);',
            ],
          },
        ],
      },
      validationRules: [
        { id: 'r1', label: 'Enable display: grid on .auto-grid', type: 'css', selector: '.auto-grid', property: 'display', expected: 'grid' },
        { id: 'r2', label: 'Use repeat(auto-fit, minmax(...)) in CSS', type: 'cssRuleText', pattern: 'repeat\\(\\s*auto-fit\\s*,\\s*minmax\\(' },
      ],
    },
    {
      id: 'm6-c4-grid-area',
      moduleId: 'module-6',
      moduleTitle: 'CSS Grid Layout',
      property: 'grid-area',
      title: 'Named Regions with grid-template-areas',
      difficulty: 'Intermediate',
      isBoss: false,
      xpReward: 120,
      mode: 'bug-hunter',
      bugPrompt:
        'The footer should span across BOTH columns at the bottom of the layout, but it is stuck under column 1 because `.foot` is missing `grid-area: foot`!',
      microConcept: {
        mentalModel:
          '`grid-template-areas` lets you draw an ASCII map of your layout, and children snap into regions via `grid-area: name`.',
        syntax: `.shell {\n  grid-template-areas:\n    "head head"\n    "side main"\n    "foot foot";\n}\n.foot { grid-area: foot; }`,
        silentBugWarning:
          'Every row in `grid-template-areas` must have the EXACT same number of cell names and form a single rectangle per area—L-shapes make the entire property invalid!',
      },
      starterHtml: `<div class="shell">\n  <div class="head">Header</div>\n  <div class="side">Nav</div>\n  <div class="main">Content</div>\n  <div class="foot">Footer</div>\n</div>`,
      starterCss: `.shell {\n  display: grid;\n  grid-template-columns: 1fr 2fr;\n  grid-template-areas:\n    "head head"\n    "side main"\n    "foot foot";\n  gap: 8px;\n  padding: 12px;\n  font-family: system-ui, sans-serif;\n  font-size: 12px;\n  font-weight: 700;\n}\n.shell > div { padding: 10px; border-radius: 8px; background: #262d37; border: 1px solid #343d4b; color: #e2e8f0; }\n.head { grid-area: head; color: #ff6b2b !important; }\n.side { grid-area: side; }\n.main { grid-area: main; }\n.foot { color: #14b8a6 !important; }`,
      targetHtml: `<div class="shell">\n  <div class="head">Header</div>\n  <div class="side">Nav</div>\n  <div class="main">Content</div>\n  <div class="foot">Footer</div>\n</div>`,
      targetCss: `.shell {\n  display: grid;\n  grid-template-columns: 1fr 2fr;\n  grid-template-areas:\n    "head head"\n    "side main"\n    "foot foot";\n  gap: 8px;\n  padding: 12px;\n  font-family: system-ui, sans-serif;\n  font-size: 12px;\n  font-weight: 700;\n}\n.shell > div { padding: 10px; border-radius: 8px; background: #262d37; border: 1px solid #343d4b; color: #e2e8f0; }\n.head { grid-area: head; color: #ff6b2b !important; }\n.side { grid-area: side; }\n.main { grid-area: main; }\n.foot { grid-area: foot; color: #14b8a6 !important; }`,
      validationRules: [
        { id: 'r1', label: 'Assign grid-area: foot to .foot', type: 'css', selector: '.foot', property: 'gridColumnStart', expected: 'foot' },
        { id: 'r2', label: '.foot spans full width matching .head', type: 'sameWidthAs', selector: '.foot', targetSelector: '.head', tolerance: 2 },
      ],
    },
    {
      id: 'm6-c5-place-items',
      moduleId: 'module-6',
      moduleTitle: 'CSS Grid Layout',
      property: 'place-items',
      title: '2-Line Perfect Centering with place-items',
      difficulty: 'Beginner',
      isBoss: false,
      xpReward: 100,
      mode: 'target-match',
      microConcept: {
        mentalModel:
          '`place-items: center` is shorthand for `align-items: center; justify-items: center;`, centering grid items on both axes in a single declaration.',
        syntax: `.stage {\n  display: grid;\n  place-items: center;\n}`,
        silentBugWarning:
          '`place-items: center` centers each child inside its own grid cell; to center the grid tracks inside a larger container, use `place-content: center`.',
      },
      starterHtml: `<div class="center-box">\n  <div class="orb">CORE</div>\n</div>`,
      starterCss: `.center-box {\n  display: grid;\n  place-items: start;\n  height: 150px;\n  background: #262d37;\n  border: 1px solid #343d4b;\n  border-radius: 12px;\n  padding: 12px;\n}\n.orb { background: #ff6b2b; color: white; font-weight: 800; font-family: system-ui, sans-serif; font-size: 12px; padding: 14px 18px; border-radius: 999px; }`,
      targetHtml: `<div class="center-box">\n  <div class="orb">CORE</div>\n</div>`,
      targetCss: `.center-box {\n  display: grid;\n  place-items: center;\n  height: 150px;\n  background: #262d37;\n  border: 1px solid #343d4b;\n  border-radius: 12px;\n  padding: 12px;\n}\n.orb { background: #ff6b2b; color: white; font-weight: 800; font-family: system-ui, sans-serif; font-size: 12px; padding: 14px 18px; border-radius: 999px; }`,
      validationRules: [
        { id: 'r1', label: 'Set align-items: center via place-items: center', type: 'css', selector: '.center-box', property: 'alignItems', expected: 'center' },
        { id: 'r2', label: 'Set justify-items: center via place-items: center', type: 'css', selector: '.center-box', property: 'justifyItems', expected: 'center' },
      ],
    },
    {
      id: 'm6-boss',
      moduleId: 'module-6',
      moduleTitle: 'CSS Grid Layout',
      property: 'css-grid-boss',
      title: 'BOSS: 3-Column Bento Grid',
      difficulty: 'Boss',
      isBoss: true,
      xpReward: 250,
      mode: 'bug-hunter',
      bugPrompt:
        'Grid Boss: Build a 3-column bento dashboard where `.hero-tile` spans 2 columns (`grid-column: span 2`), with `gap: 12px` and centered cell content.',
      microConcept: {
        mentalModel:
          'Bento grids mix equal `repeat(3, 1fr)` column tracks with `grid-column: span 2` hero tiles and consistent `gap` spacing.',
        syntax: `.bento { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }\n.hero-tile { grid-column: span 2; }`,
        silentBugWarning:
          'Forgetting `grid-column: span 2` leaves your featured metric squeezed into a single narrow column.',
      },
      starterHtml: `<div class="bento">\n  <div class="tile hero-tile">Featured XP</div>\n  <div class="tile">Streak</div>\n  <div class="tile">Rank</div>\n  <div class="tile">Badges</div>\n  <div class="tile">Drills</div>\n</div>`,
      starterCss: `.bento {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 6px;\n  padding: 12px;\n  font-family: system-ui, sans-serif;\n}\n.tile {\n  background: #262d37;\n  border: 1px solid #343d4b;\n  border-radius: 10px;\n  padding: 16px;\n  color: #e2e8f0;\n  font-weight: 700;\n  font-size: 13px;\n  display: grid;\n  place-items: center;\n}\n.hero-tile { background: #ff6b2b; color: white; border-color: #ff6b2b; }`,
      targetHtml: `<div class="bento">\n  <div class="tile hero-tile">Featured XP</div>\n  <div class="tile">Streak</div>\n  <div class="tile">Rank</div>\n  <div class="tile">Badges</div>\n  <div class="tile">Drills</div>\n</div>`,
      targetCss: `.bento {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 12px;\n  padding: 12px;\n  font-family: system-ui, sans-serif;\n}\n.tile {\n  background: #262d37;\n  border: 1px solid #343d4b;\n  border-radius: 10px;\n  padding: 16px;\n  color: #e2e8f0;\n  font-weight: 700;\n  font-size: 13px;\n  display: grid;\n  place-items: center;\n}\n.hero-tile { grid-column: span 2; background: #ff6b2b; color: white; border-color: #ff6b2b; }`,
      validationRules: [
        { id: 'r1', label: 'Use 3 equal columns on .bento', type: 'trackCount', selector: '.bento', property: 'gridTemplateColumns', expectedCount: 3, equalTracks: true },
        { id: 'r2', label: 'Set gap: 12px on .bento', type: 'cssPx', selector: '.bento', property: 'columnGap', expected: 12, tolerance: 1 },
        { id: 'r3', label: 'Span .hero-tile across 2 columns', type: 'css', selector: '.hero-tile', property: 'gridColumnEnd', expected: 'span 2' },
      ],
    },
  ],
};
