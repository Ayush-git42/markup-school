export const module1 = {
  id: 'module-1',
  number: 1,
  language: 'HTML5',
  title: 'HTML5 Foundations',
  subtitle: 'Semantic landmarks, accessible media, safe links & data attributes',
  challenges: [
    {
      id: 'm1-c1-semantic-tags',
      moduleId: 'module-1',
      moduleTitle: 'HTML5 Foundations',
      property: 'semantic-tags',
      title: 'Semantic Page Landmarks',
      difficulty: 'Beginner',
      isBoss: false,
      xpReward: 100,
      mode: 'bug-hunter',
      bugPrompt:
        'This blog card uses generic <div> soup for everything. Screen readers and search crawlers cannot find the <header>, <main>, or <article> landmarks.',
      microConcept: {
        mentalModel:
          'Semantic tags (<header>, <nav>, <main>, <article>, <footer>) describe WHAT content means, not just how it looks. Think of them as labeled rooms in a house rather than unmarked boxes.',
        syntax: `<header>Site Title</header>\n<main>\n  <article>Post Content</article>\n</main>`,
        silentBugWarning:
          'Replacing landmarks with <div> elements renders identically on screen—your layout looks fine, so accessibility and SEO break silently.',
      },
      starterHtml: `<div class="page-shell">\n  <div class="top-bar">Markup Daily</div>\n  <div class="content-area">\n    <div class="post-card">\n      <h2>Why Semantics Matter</h2>\n      <p>Screen readers jump directly between landmarks.</p>\n    </div>\n  </div>\n  <div class="bottom-bar">© 2026 Markup School</div>\n</div>`,
      starterCss: `.page-shell { font-family: system-ui, sans-serif; color: #e2e8f0; display: grid; gap: 10px; padding: 14px; }\n.top-bar { background: #1e293b; padding: 10px 14px; border-radius: 8px; font-weight: 700; color: #ff6b2b; }\n.post-card { background: #262d37; border: 1px solid #343d4b; padding: 14px; border-radius: 10px; }\n.post-card h2 { margin: 0 0 6px; font-size: 16px; }\n.post-card p { margin: 0; font-size: 13px; color: #94a3b8; }\n.bottom-bar { font-size: 12px; color: #64748b; text-align: center; }`,
      targetHtml: `<div class="page-shell">\n  <header class="top-bar">Markup Daily</header>\n  <main class="content-area">\n    <article class="post-card">\n      <h2>Why Semantics Matter</h2>\n      <p>Screen readers jump directly between landmarks.</p>\n    </article>\n  </main>\n  <footer class="bottom-bar">© 2026 Markup School</footer>\n</div>`,
      targetCss: `.page-shell { font-family: system-ui, sans-serif; color: #e2e8f0; display: grid; gap: 10px; padding: 14px; }\n.top-bar { background: #1e293b; padding: 10px 14px; border-radius: 8px; font-weight: 700; color: #ff6b2b; }\n.post-card { background: #262d37; border: 1px solid #343d4b; padding: 14px; border-radius: 10px; }\n.post-card h2 { margin: 0 0 6px; font-size: 16px; }\n.post-card p { margin: 0; font-size: 13px; color: #94a3b8; }\n.bottom-bar { font-size: 12px; color: #64748b; text-align: center; }`,
      sliders: [],
      validationRules: [
        { id: 'r1', label: 'Use a <header> landmark for .top-bar', type: 'tagExists', selector: 'header.top-bar', minCount: 1 },
        { id: 'r2', label: 'Wrap main content in <main>', type: 'tagExists', selector: 'main', minCount: 1 },
        { id: 'r3', label: 'Use <article> inside <main> for .post-card', type: 'tagExists', selector: 'main article.post-card', minCount: 1 },
        { id: 'r4', label: 'Use <footer> for .bottom-bar', type: 'tagExists', selector: 'footer.bottom-bar', minCount: 1 },
      ],
    },
    {
      id: 'm1-c2-img-alt',
      moduleId: 'module-1',
      moduleTitle: 'HTML5 Foundations',
      property: 'img-alt',
      title: 'Accessible Images & Aspect Sizing',
      difficulty: 'Beginner',
      isBoss: false,
      xpReward: 100,
      mode: 'speed-recall',
      microConcept: {
        mentalModel:
          'Every meaningful <img> needs descriptive alt text for screen readers and broken-image fallback, plus explicit width/height or CSS sizing to prevent layout shift (CLS).',
        syntax: `<img src="badge.svg" alt="Arcade Trophy Badge" width="80" height="80" />`,
        silentBugWarning:
          'Omitting alt makes screen readers read the raw filename aloud. Using alt="" on an informative icon hides it completely.',
      },
      starterHtml: `<div class="media-card">\n  <img class="hero-img" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96' viewBox='0 0 96 96'%3E%3Crect width='96' height='96' rx='18' fill='%23FF6B2B'/%3E%3Cpath d='M36 30L66 48L36 66V30Z' fill='white'/%3E%3C/svg%3E" />\n  <div>\n    <h3>Play Badge</h3>\n    <p>Icon loaded without alt or dimensions.</p>\n  </div>\n</div>`,
      starterCss: `.media-card { display: flex; align-items: center; gap: 14px; background: #262d37; border: 1px solid #343d4b; padding: 14px; border-radius: 12px; font-family: system-ui, sans-serif; color: #e2e8f0; }\n.media-card h3 { margin: 0 0 4px; font-size: 15px; }\n.media-card p { margin: 0; font-size: 12px; color: #94a3b8; }\n.hero-img { border-radius: 12px; }`,
      targetHtml: `<div class="media-card">\n  <img class="hero-img" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96' viewBox='0 0 96 96'%3E%3Crect width='96' height='96' rx='18' fill='%23FF6B2B'/%3E%3Cpath d='M36 30L66 48L36 66V30Z' fill='white'/%3E%3C/svg%3E" alt="Arcade play emblem" width="64" height="64" />\n  <div>\n    <h3>Play Badge</h3>\n    <p>Accessible &amp; shift-free image.</p>\n  </div>\n</div>`,
      targetCss: `.media-card { display: flex; align-items: center; gap: 14px; background: #262d37; border: 1px solid #343d4b; padding: 14px; border-radius: 12px; font-family: system-ui, sans-serif; color: #e2e8f0; }\n.media-card h3 { margin: 0 0 4px; font-size: 15px; }\n.media-card p { margin: 0; font-size: 12px; color: #94a3b8; }\n.hero-img { border-radius: 12px; }`,
      speedRecall: {
        timeLimitSec: 30,
        templateHtml: `<div class="media-card">\n  <img class="hero-img" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96' viewBox='0 0 96 96'%3E%3Crect width='96' height='96' rx='18' fill='%23FF6B2B'/%3E%3Cpath d='M36 30L66 48L36 66V30Z' fill='white'/%3E%3C/svg%3E" {{SLOT_1}} {{SLOT_2}} {{SLOT_3}} />\n  <div>\n    <h3>Play Badge</h3>\n    <p>Snap the accessibility &amp; sizing attributes.</p>\n  </div>\n</div>`,
        templateCss: `.media-card { display: flex; align-items: center; gap: 14px; background: #262d37; border: 1px solid #343d4b; padding: 14px; border-radius: 12px; font-family: system-ui, sans-serif; color: #e2e8f0; }\n.media-card h3 { margin: 0 0 4px; font-size: 15px; }\n.media-card p { margin: 0; font-size: 12px; color: #94a3b8; }\n.hero-img { border-radius: 12px; }`,
        slots: [
          {
            id: 'SLOT_1',
            label: 'Screen Reader Description',
            targetToken: 'alt="Arcade play emblem"',
            options: ['alt="Arcade play emblem"', 'title="img.svg"', 'label="Play"'],
          },
          {
            id: 'SLOT_2',
            label: 'Intrinsic Width',
            targetToken: 'width="64"',
            options: ['width="64"', 'size="64"', 'w="64px"'],
          },
          {
            id: 'SLOT_3',
            label: 'Intrinsic Height',
            targetToken: 'height="64"',
            options: ['height="64"', 'tall="64"', 'h="64"'],
          },
        ],
      },
      validationRules: [
        { id: 'r1', label: '<img> must have non-empty alt text', type: 'attr', selector: 'img.hero-img', attr: 'alt', notEmpty: true },
        { id: 'r2', label: '<img> must specify width="64"', type: 'attr', selector: 'img.hero-img', attr: 'width', expected: '64' },
        { id: 'r3', label: '<img> must specify height="64"', type: 'attr', selector: 'img.hero-img', attr: 'height', expected: '64' },
      ],
    },
    {
      id: 'm1-c3-anchor-security',
      moduleId: 'module-1',
      moduleTitle: 'HTML5 Foundations',
      property: 'anchor-attributes',
      title: 'Safe External Anchor Attributes',
      difficulty: 'Beginner',
      isBoss: false,
      xpReward: 100,
      mode: 'bug-hunter',
      bugPrompt:
        'This external documentation button opens a new tab with target="_blank", but it omits rel="noopener noreferrer", exposing window.opener and referrer leaks.',
      microConcept: {
        mentalModel:
          'When opening an external link in a new tab (target="_blank"), rel="noopener noreferrer" cuts the JavaScript bridge (window.opener) to the new tab and hides your origin URL.',
        syntax: `<a href="https://developer.mozilla.org" target="_blank" rel="noopener noreferrer">MDN Docs</a>`,
        silentBugWarning:
          'A link with target="_blank" works visually without rel, so security scanners fail silently in production.',
      },
      starterHtml: `<div class="link-card">\n  <p>Read the official HTML specification:</p>\n  <a class="ext-btn" href="https://developer.mozilla.org" target="_blank">Open MDN Docs ↗</a>\n</div>`,
      starterCss: `.link-card { background: #262d37; border: 1px solid #343d4b; padding: 18px; border-radius: 12px; font-family: system-ui, sans-serif; color: #e2e8f0; }\n.link-card p { margin: 0 0 12px; font-size: 14px; }\n.ext-btn { display: inline-block; padding: 9px 16px; border-radius: 8px; background: #ff6b2b; color: white; font-weight: 600; font-size: 13px; text-decoration: none; }`,
      targetHtml: `<div class="link-card">\n  <p>Read the official HTML specification:</p>\n  <a class="ext-btn" href="https://developer.mozilla.org" target="_blank" rel="noopener noreferrer">Open MDN Docs ↗</a>\n</div>`,
      targetCss: `.link-card { background: #262d37; border: 1px solid #343d4b; padding: 18px; border-radius: 12px; font-family: system-ui, sans-serif; color: #e2e8f0; }\n.link-card p { margin: 0 0 12px; font-size: 14px; }\n.ext-btn { display: inline-block; padding: 9px 16px; border-radius: 8px; background: #ff6b2b; color: white; font-weight: 600; font-size: 13px; text-decoration: none; }`,
      validationRules: [
        { id: 'r1', label: 'Anchor has target="_blank"', type: 'attr', selector: 'a.ext-btn', attr: 'target', expected: '_blank' },
        { id: 'r2', label: 'rel includes "noopener"', type: 'attr', selector: 'a.ext-btn', attr: 'rel', contains: 'noopener' },
        { id: 'r3', label: 'rel includes "noreferrer"', type: 'attr', selector: 'a.ext-btn', attr: 'rel', contains: 'noreferrer' },
      ],
    },
    {
      id: 'm1-c4-data-attributes',
      moduleId: 'module-1',
      moduleTitle: 'HTML5 Foundations',
      property: 'data-attributes',
      title: 'Custom data-* State & CSS Hooks',
      difficulty: 'Beginner',
      isBoss: false,
      xpReward: 100,
      mode: 'target-match',
      microConcept: {
        mentalModel:
          'data-* attributes store custom metadata directly on HTML elements without inventing non-standard attributes. CSS can even style them via [data-status="live"]!',
        syntax: `<span class="chip" data-status="live">Online</span>\n/* CSS */\n[data-status="live"] { background: #14b8a6; }`,
        silentBugWarning:
          'Using custom attributes like status="live" without the data- prefix breaks HTML validity and can collide with future browser attributes.',
      },
      starterHtml: `<div class="status-row">\n  <span class="badge">Server Status: Ready</span>\n</div>`,
      starterCss: `.status-row { padding: 18px; font-family: system-ui, sans-serif; }\n.badge { display: inline-block; padding: 8px 14px; border-radius: 999px; font-size: 13px; font-weight: 700; background: #334155; color: #e2e8f0; }\n.badge[data-status="live"] { background: #14b8a6; color: #0f172a; }`,
      targetHtml: `<div class="status-row">\n  <span class="badge" data-status="live" data-tier="pro">Server Status: Ready</span>\n</div>`,
      targetCss: `.status-row { padding: 18px; font-family: system-ui, sans-serif; }\n.badge { display: inline-block; padding: 8px 14px; border-radius: 999px; font-size: 13px; font-weight: 700; background: #334155; color: #e2e8f0; }\n.badge[data-status="live"] { background: #14b8a6; color: #0f172a; }`,
      sliders: [],
      validationRules: [
        { id: 'r1', label: 'Add data-status="live" to .badge', type: 'attr', selector: '.badge', attr: 'data-status', expected: 'live' },
        { id: 'r2', label: 'Add data-tier="pro" to .badge', type: 'attr', selector: '.badge', attr: 'data-tier', expected: 'pro' },
        { id: 'r3', label: 'Attribute selector activates teal #14b8a6 background', type: 'css', selector: '.badge', property: 'backgroundColor', expected: 'rgb(20, 184, 166)' },
      ],
    },
    {
      id: 'm1-c5-nav-lists',
      moduleId: 'module-1',
      moduleTitle: 'HTML5 Foundations',
      property: 'nav-lists',
      title: 'Accessible Navigation Lists',
      difficulty: 'Beginner',
      isBoss: false,
      xpReward: 100,
      mode: 'speed-recall',
      microConcept: {
        mentalModel:
          'Primary menus belong inside a <nav aria-label="..."> landmark wrapping a <ul> list of <li><a> links so screen readers announce the exact item count ("navigation, list of 3 items").',
        syntax: `<nav aria-label="Primary">\n  <ul>\n    <li><a href="#home">Home</a></li>\n  </ul>\n</nav>`,
        silentBugWarning:
          'Dumping bare <a> tags inside a <div> skips the landmark announcement and item count for assistive tech.',
      },
      starterHtml: `<div class="top-nav">\n  <a href="#home">Home</a>\n  <a href="#tracks">Tracks</a>\n  <a href="#arena">Arena</a>\n</div>`,
      starterCss: `nav ul { list-style: none; margin: 0; padding: 12px 16px; display: flex; gap: 14px; background: #262d37; border-radius: 10px; font-family: system-ui, sans-serif; }\nnav a { color: #e2e8f0; text-decoration: none; font-size: 13px; font-weight: 600; }`,
      targetHtml: `<nav aria-label="Primary">\n  <ul>\n    <li><a href="#home">Home</a></li>\n    <li><a href="#tracks">Tracks</a></li>\n    <li><a href="#arena">Arena</a></li>\n  </ul>\n</nav>`,
      targetCss: `nav ul { list-style: none; margin: 0; padding: 12px 16px; display: flex; gap: 14px; background: #262d37; border-radius: 10px; font-family: system-ui, sans-serif; }\nnav a { color: #e2e8f0; text-decoration: none; font-size: 13px; font-weight: 600; }`,
      speedRecall: {
        timeLimitSec: 30,
        templateHtml: `<{{SLOT_1}} {{SLOT_2}}>\n  <{{SLOT_3}}>\n    <li><a href="#home">Home</a></li>\n    <li><a href="#tracks">Tracks</a></li>\n    <li><a href="#arena">Arena</a></li>\n  </{{SLOT_3}}>\n</{{SLOT_1}}>`,
        templateCss: `nav ul { list-style: none; margin: 0; padding: 12px 16px; display: flex; gap: 14px; background: #262d37; border-radius: 10px; font-family: system-ui, sans-serif; }\nnav a { color: #e2e8f0; text-decoration: none; font-size: 13px; font-weight: 600; }`,
        slots: [
          { id: 'SLOT_1', label: 'Landmark Element', targetToken: 'nav', options: ['nav', 'section', 'div'] },
          { id: 'SLOT_2', label: 'Accessible Label', targetToken: 'aria-label="Primary"', options: ['aria-label="Primary"', 'name="Primary"', 'role="menu"'] },
          { id: 'SLOT_3', label: 'List Container', targetToken: 'ul', options: ['ul', 'menu-box', 'span'] },
        ],
      },
      validationRules: [
        { id: 'r1', label: 'Wrap navigation in <nav>', type: 'tagExists', selector: 'nav', minCount: 1 },
        { id: 'r2', label: 'Add aria-label to <nav>', type: 'attr', selector: 'nav', attr: 'aria-label', notEmpty: true },
        { id: 'r3', label: 'Contain 3 <li><a> items inside <ul>', type: 'tagExists', selector: 'nav ul li a', minCount: 3 },
      ],
    },
    {
      id: 'm1-boss',
      moduleId: 'module-1',
      moduleTitle: 'HTML5 Foundations',
      property: 'html5-foundations-boss',
      title: 'BOSS: Semantic News Card',
      difficulty: 'Boss',
      isBoss: true,
      xpReward: 250,
      mode: 'bug-hunter',
      bugPrompt:
        'Final HTML5 Foundations Boss: Fix the generic <div> card into a semantic <article>, add image alt text, attach data-category="css", and secure the external link.',
      microConcept: {
        mentalModel:
          'Production HTML combines semantic landmarks (<article>, <header>), descriptive media (alt), safe external anchors (noopener noreferrer), and clean data-* hooks.',
        syntax: `<article data-category="css">\n  <img alt="..." />\n  <a target="_blank" rel="noopener noreferrer">Read</a>\n</article>`,
        silentBugWarning:
          'Even if a card looks sleek in CSS, missing semantics, alt text, or rel attributes fail accessibility and security audits.',
      },
      starterHtml: `<div class="news-card">\n  <img class="thumb" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'%3E%3Crect width='64' height='64' rx='12' fill='%2314B8A6'/%3E%3C/svg%3E" />\n  <div class="body">\n    <h2>CSS Subgrid Arrives</h2>\n    <p>Build aligned card rows without hacks.</p>\n    <a class="read-more" href="https://web.dev" target="_blank">Read Article ↗</a>\n  </div>\n</div>`,
      starterCss: `.news-card { display: flex; gap: 14px; align-items: center; background: #262d37; border: 1px solid #343d4b; padding: 16px; border-radius: 14px; font-family: system-ui, sans-serif; color: #e2e8f0; }\n.thumb { width: 64px; height: 64px; border-radius: 12px; shrink: 0; }\n.body h2 { margin: 0 0 4px; font-size: 16px; }\n.body p { margin: 0 0 10px; font-size: 13px; color: #94a3b8; }\n.read-more { color: #ff6b2b; font-size: 13px; font-weight: 700; text-decoration: none; }`,
      targetHtml: `<article class="news-card" data-category="css">\n  <img class="thumb" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'%3E%3Crect width='64' height='64' rx='12' fill='%2314B8A6'/%3E%3C/svg%3E" alt="Teal CSS Subgrid thumbnail" />\n  <div class="body">\n    <h2>CSS Subgrid Arrives</h2>\n    <p>Build aligned card rows without hacks.</p>\n    <a class="read-more" href="https://web.dev" target="_blank" rel="noopener noreferrer">Read Article ↗</a>\n  </div>\n</article>`,
      targetCss: `.news-card { display: flex; gap: 14px; align-items: center; background: #262d37; border: 1px solid #343d4b; padding: 16px; border-radius: 14px; font-family: system-ui, sans-serif; color: #e2e8f0; }\n.thumb { width: 64px; height: 64px; border-radius: 12px; }\n.body h2 { margin: 0 0 4px; font-size: 16px; }\n.body p { margin: 0 0 10px; font-size: 13px; color: #94a3b8; }\n.read-more { color: #ff6b2b; font-size: 13px; font-weight: 700; text-decoration: none; }`,
      validationRules: [
        { id: 'r1', label: 'Convert .news-card container to <article>', type: 'tagExists', selector: 'article.news-card', minCount: 1 },
        { id: 'r2', label: 'Add data-category="css" on <article>', type: 'attr', selector: 'article.news-card', attr: 'data-category', expected: 'css' },
        { id: 'r3', label: 'Add descriptive alt text to img.thumb', type: 'attr', selector: 'img.thumb', attr: 'alt', notEmpty: true },
        { id: 'r4', label: 'Secure external link with rel="noopener noreferrer"', type: 'attr', selector: 'a.read-more', attr: 'rel', contains: 'noopener' },
        { id: 'r5', label: 'Include noreferrer in rel attribute', type: 'attr', selector: 'a.read-more', attr: 'rel', contains: 'noreferrer' },
      ],
    },
  ],
};
