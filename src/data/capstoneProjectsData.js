/**
 * 5 Guided Real-World Mini Capstone UI Projects (+250 XP each),
 * verified automatically via getComputedStyle() and DOM checks.
 */
export const CAPSTONE_PROJECTS = [
  {
    id: 'cap-glass-navbar',
    number: 1,
    title: 'Responsive Glass Navbar',
    difficulty: 'INTERMEDIATE',
    xpReward: 250,
    property: 'Flexbox + Backdrop Blur + Semantic Nav',
    description:
      'Build a translucent frosted-glass navigation header using semantic <header> and <nav>, balanced edge-to-edge Flexbox alignment, and blur styling.',
    specs: [
      'Use semantic <header class="glass-header"> containing a <nav class="nav-links">',
      'Center items vertically (align-items: center) and push brand vs links apart (justify-content: space-between)',
      'Space links horizontally inside <nav> with flex + gap >= 14px',
      'Apply frosted-glass look: backdrop-filter: blur(...) and rounded pill border-radius >= 14px',
    ],
    starterHtml: `<header class="glass-header">
  <a href="#top" class="brand">MARKUP<span>.PRO</span></a>
  <nav class="nav-links" aria-label="Primary Navigation">
    <a href="#tracks">Tracks</a>
    <a href="#arcade">Arcade</a>
    <a href="#projects">Projects</a>
  </nav>
</header>`,
    starterCss: `.glass-header {
  padding: 12px 18px;
  background: rgba(38, 45, 55, 0.72);
  border: 1px solid rgba(148, 163, 184, 0.25);
  color: #f8fafc;
  /* TODO: Add display: flex, justify-content, align-items, border-radius, backdrop-filter */
}

.brand {
  color: #ffffff;
  font-weight: 800;
  text-decoration: none;
  font-size: 14px;
}

.brand span {
  color: #ff6b2b;
}

.nav-links {
  /* TODO: Lay links out horizontally with gap */
}

.nav-links a {
  color: #cbd5e1;
  text-decoration: none;
  font-size: 13px;
  font-weight: 600;
}`,
    validationRules: [
      { id: 'r1', type: 'tagExists', selector: 'header.glass-header nav.nav-links a', minCount: 3, label: 'Semantic <header> + <nav> with 3 links' },
      { id: 'r2', type: 'css', selector: '.glass-header', property: 'display', expected: 'flex', label: '.glass-header uses display: flex' },
      { id: 'r3', type: 'css', selector: '.glass-header', property: 'justifyContent', expected: 'space-between', label: 'Brand & nav pushed apart (space-between)' },
      { id: 'r4', type: 'css', selector: '.glass-header', property: 'alignItems', expected: 'center', label: 'Items aligned vertically center' },
      { id: 'r5', type: 'cssMin', selector: '.glass-header', property: 'borderTopLeftRadius', min: 14, label: 'Rounded container border-radius >= 14px' },
      { id: 'r6', type: 'css', selector: '.nav-links', property: 'display', expected: 'flex', label: '.nav-links uses display: flex' },
      { id: 'r7', type: 'cssMin', selector: '.nav-links', property: 'columnGap', min: 14, label: 'Link spacing gap >= 14px' },
      { id: 'r8', type: 'cssRuleText', pattern: 'backdrop-filter\\s*:\\s*blur\\(', label: 'Applies frosted backdrop-filter: blur(...)' },
    ],
  },
  {
    id: 'cap-pricing-grid',
    number: 2,
    title: '3-Column Pricing Card Grid',
    difficulty: 'INTERMEDIATE',
    xpReward: 250,
    property: 'CSS Grid + Card Hierarchy',
    description:
      'Architect a crisp 3-tier SaaS pricing section with equal CSS Grid columns, generous card padding, featured border highlight, and accessible action buttons.',
    specs: [
      'Arrange .pricing-grid into 3 equal CSS Grid columns with gap >= 14px',
      'Use 3 semantic <article class="tier-card"> elements, each containing a <button>',
      'Give .tier-card inner padding >= 16px and border-radius >= 14px',
      'Highlight .tier-card.featured with a visible orange/teal border color',
    ],
    starterHtml: `<section class="pricing-grid" aria-label="Pricing Tiers">
  <article class="tier-card">
    <h3>Starter</h3>
    <p class="price">$0</p>
    <button type="button">Start Free</button>
  </article>
  <article class="tier-card featured">
    <h3>Pro Studio</h3>
    <p class="price">$19</p>
    <button type="button">Go Pro</button>
  </article>
  <article class="tier-card">
    <h3>Team</h3>
    <p class="price">$49</p>
    <button type="button">Contact Us</button>
  </article>
</section>`,
    starterCss: `.pricing-grid {
  /* TODO: display: grid; 3 equal columns; gap >= 14px */
}

.tier-card {
  background: #262d37;
  border: 1px solid #343d4b;
  color: #f1f5f9;
  /* TODO: add padding >= 16px and border-radius >= 14px */
}

.tier-card.featured {
  /* TODO: highlight border with #ff6b2b or #14b8a6 */
}

.tier-card h3 {
  margin: 0 0 6px;
  font-size: 14px;
}

.price {
  margin: 0 0 12px;
  font-size: 20px;
  font-weight: 800;
  color: #14b8a6;
}

.tier-card button {
  width: 100%;
  padding: 8px 10px;
  border-radius: 8px;
  border: 0;
  background: #ff6b2b;
  color: #fff;
  font-weight: 700;
  font-size: 12px;
}`,
    validationRules: [
      { id: 'r1', type: 'tagExists', selector: '.pricing-grid article.tier-card button', minCount: 3, label: '3 semantic <article.tier-card> blocks with buttons' },
      { id: 'r2', type: 'css', selector: '.pricing-grid', property: 'display', expected: 'grid', label: '.pricing-grid uses display: grid' },
      { id: 'r3', type: 'trackCount', selector: '.pricing-grid', property: 'gridTemplateColumns', expectedCount: 3, equalTracks: true, label: '3 equal grid columns (repeat(3, 1fr))' },
      { id: 'r4', type: 'cssMin', selector: '.pricing-grid', property: 'columnGap', min: 14, label: 'Column gap >= 14px' },
      { id: 'r5', type: 'cssMin', selector: '.tier-card', property: 'paddingTop', min: 16, label: '.tier-card padding >= 16px' },
      { id: 'r6', type: 'cssMin', selector: '.tier-card', property: 'borderTopLeftRadius', min: 14, label: '.tier-card border-radius >= 14px' },
      { id: 'r7', type: 'css', selector: '.tier-card.featured', property: 'borderTopColor', oneOf: ['rgb(255, 107, 43)', 'rgb(20, 184, 166)'], label: '.featured card has #ff6b2b or #14b8a6 highlight border' },
    ],
  },
  {
    id: 'cap-accessible-login',
    number: 3,
    title: 'Accessible Login Card',
    difficulty: 'INTERMEDIATE',
    xpReward: 250,
    property: 'HTML5 Forms + Labels + Box-Sizing',
    description:
      'Craft an accessible authentication card pairing explicit <label for> bindings, native HTML5 validation attributes (type="email", required, minlength), and border-box inputs.',
    specs: [
      'Pair <label for="login-email"> with <input id="login-email" type="email" required>',
      'Pair <label for="login-pass"> with <input id="login-pass" type="password" required minlength="8">',
      'Include a <button type="submit"> inside the <form>',
      'Style inputs with box-sizing: border-box and width: 100% inside a Flex column form',
    ],
    starterHtml: `<form class="auth-card">
  <h2>Sign In</h2>
  <div class="field">
    <label>Email</label>
    <input type="text" placeholder="dev@markupschool.io" />
  </div>
  <div class="field">
    <label>Password</label>
    <input type="password" placeholder="Min 8 chars" />
  </div>
  <button type="submit">Continue</button>
</form>`,
    starterCss: `.auth-card {
  max-width: 320px;
  margin: 0 auto;
  padding: 20px;
  border-radius: 16px;
  background: #262d37;
  border: 1px solid #343d4b;
  /* TODO: display: flex; flex-direction: column; gap: 12px */
}

.auth-card h2 {
  margin: 0;
  font-size: 16px;
  color: #ffffff;
}

.field label {
  display: block;
  font-size: 12px;
  color: #cbd5e1;
  margin-bottom: 4px;
}

.field input {
  width: 100%;
  padding: 9px 12px;
  border-radius: 10px;
  border: 1px solid #475569;
  background: #181c22;
  color: #ffffff;
  /* TODO: set box-sizing: border-box so padding stays inside width */
}

.auth-card button {
  padding: 10px 14px;
  border-radius: 10px;
  border: 0;
  background: #14b8a6;
  color: #0f172a;
  font-weight: 800;
}`,
    validationRules: [
      { id: 'r1', type: 'attr', selector: 'label[for="login-email"]', attr: 'for', expected: 'login-email', label: '<label for="login-email"> present' },
      { id: 'r2', type: 'attr', selector: '#login-email', attr: 'type', expected: 'email', label: '#login-email uses type="email"' },
      { id: 'r3', type: 'attr', selector: '#login-email', attr: 'required', exists: true, label: 'Email input marks required' },
      { id: 'r4', type: 'attr', selector: 'label[for="login-pass"]', attr: 'for', expected: 'login-pass', label: '<label for="login-pass"> present' },
      { id: 'r5', type: 'attr', selector: '#login-pass', attr: 'minlength', expected: '8', label: '#login-pass sets minlength="8"' },
      { id: 'r6', type: 'css', selector: '.auth-card', property: 'display', expected: 'flex', label: '.auth-card uses display: flex' },
      { id: 'r7', type: 'css', selector: '.auth-card', property: 'flexDirection', expected: 'column', label: '.auth-card stacks vertically (flex-direction: column)' },
      { id: 'r8', type: 'css', selector: '#login-email', property: 'boxSizing', expected: 'border-box', label: 'Inputs use box-sizing: border-box' },
    ],
  },
  {
    id: 'cap-animated-badge',
    number: 4,
    title: 'Animated Profile Badge Card',
    difficulty: 'ADVANCED',
    xpReward: 250,
    property: '@keyframes + Flex + Pulse Status',
    description:
      'Design a sleek developer credential card with an animated @keyframes status pulse ring, Flex-aligned avatar header, and tactile rounded geometry.',
    specs: [
      'Define @keyframes pulseRing animating transform scale or opacity',
      'Bind animation-name: pulseRing cleanly to .status-dot',
      'Align .profile-header with display: flex, align-items: center, and gap >= 12px',
      'Give .avatar border-radius: 999px (or 50%) for a circular badge portrait',
    ],
    starterHtml: `<article class="badge-card">
  <div class="profile-header">
    <div class="avatar">MS</div>
    <div>
      <h3>Alex Rivera</h3>
      <p class="role">Frontend Architect</p>
    </div>
    <span class="live-pill">
      <span class="status-dot"></span>
      ONLINE
    </span>
  </div>
</article>`,
    starterCss: `.badge-card {
  max-width: 360px;
  margin: 12px auto;
  padding: 18px;
  border-radius: 18px;
  background: #262d37;
  border: 1px solid #343d4b;
  color: #f8fafc;
}

.profile-header {
  /* TODO: display: flex; align-items: center; gap: 14px */
}

.avatar {
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, #ff6b2b, #14b8a6);
  color: #0f172a;
  font-weight: 900;
  display: flex;
  align-items: center;
  justify-content: center;
  /* TODO: border-radius: 50% */
}

.profile-header h3 {
  margin: 0;
  font-size: 15px;
}

.role {
  margin: 2px 0 0;
  font-size: 12px;
  color: #94a3b8;
}

.live-pill {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(20, 184, 166, 0.14);
  color: #14b8a6;
  font-size: 11px;
  font-weight: 700;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #14b8a6;
  /* TODO: attach animation: pulseRing 1.5s infinite */
}

/* TODO: define @keyframes pulseRing */`,
    validationRules: [
      { id: 'r1', type: 'css', selector: '.profile-header', property: 'display', expected: 'flex', label: '.profile-header uses display: flex' },
      { id: 'r2', type: 'css', selector: '.profile-header', property: 'alignItems', expected: 'center', label: '.profile-header aligns items center' },
      { id: 'r3', type: 'cssMin', selector: '.profile-header', property: 'columnGap', min: 12, label: 'Header gap >= 12px' },
      { id: 'r4', type: 'cssMin', selector: '.avatar', property: 'borderTopLeftRadius', min: 24, label: 'Circular .avatar border-radius >= 24px (50%)' },
      { id: 'r5', type: 'keyframes', name: 'pulseRing', selector: '.status-dot', label: '@keyframes pulseRing bound to .status-dot' },
      { id: 'r6', type: 'cssMin', selector: '.badge-card', property: 'borderTopLeftRadius', min: 16, label: '.badge-card border-radius >= 16px' },
    ],
  },
  {
    id: 'cap-sticky-blog',
    number: 5,
    title: 'Sticky Article Blog Layout',
    difficulty: 'ADVANCED',
    xpReward: 250,
    property: 'CSS Grid Ratio + position: sticky',
    description:
      'Structure a long-form technical documentation shell pairing a narrow sticky <aside> table of contents with a spacious readable <article> column.',
    specs: [
      'Turn .blog-shell into a 2-column CSS Grid (roughly 1fr 2fr ratio, e.g. 160px 1fr or 1fr 2fr)',
      'Align items to start (align-items: start) so sticky sidebar does not stretch full height',
      'Make aside.toc stick during scroll (position: sticky; top: 12px)',
      'Keep comfortable body reading rhythm with article line-height >= 1.5',
    ],
    starterHtml: `<div class="blog-shell">
  <aside class="toc">
    <h4>On This Page</h4>
    <a href="#intro">1. Standards Mode</a>
    <a href="#layout">2. Sticky Grids</a>
  </aside>
  <article class="post-body">
    <h2>Mastering Sticky Sidebars</h2>
    <p>Sticky positioning acts like relative inside its grid area until scroll crosses top offset.</p>
    <p>Setting align-items: start prevents the sidebar grid item from stretching vertically.</p>
  </article>
</div>`,
    starterCss: `.blog-shell {
  /* TODO: display: grid; 2 columns (wider article right column); gap: 16px; align-items: start */
}

.toc {
  background: #262d37;
  border: 1px solid #343d4b;
  border-radius: 12px;
  padding: 12px;
  /* TODO: position: sticky; top: 12px */
}

.toc h4 {
  margin: 0 0 8px;
  font-size: 12px;
  color: #14b8a6;
}

.toc a {
  display: block;
  font-size: 12px;
  color: #cbd5e1;
  text-decoration: none;
  margin-bottom: 4px;
}

.post-body {
  background: #262d37;
  border: 1px solid #343d4b;
  border-radius: 12px;
  padding: 16px;
}

.post-body h2 {
  margin: 0 0 8px;
  font-size: 16px;
}

.post-body p {
  margin: 0 0 8px;
  font-size: 13px;
  color: #cbd5e1;
  /* TODO: line-height >= 1.5 */
}`,
    validationRules: [
      { id: 'r1', type: 'css', selector: '.blog-shell', property: 'display', expected: 'grid', label: '.blog-shell uses display: grid' },
      { id: 'r2', type: 'trackCount', selector: '.blog-shell', property: 'gridTemplateColumns', expectedCount: 2, label: '2-column Grid layout' },
      { id: 'r3', type: 'css', selector: '.blog-shell', property: 'alignItems', expected: 'start', label: 'align-items: start so sticky sidebar stays short' },
      { id: 'r4', type: 'css', selector: 'aside.toc', property: 'position', expected: 'sticky', label: 'aside.toc uses position: sticky' },
      { id: 'r5', type: 'cssMin', selector: 'aside.toc', property: 'top', min: 10, label: 'aside.toc sets top >= 10px' },
      { id: 'r6', type: 'cssMin', selector: '.post-body p', property: 'lineHeight', min: 19, label: 'Readable paragraph line-height >= 1.5 (19.5px)' },
    ],
  },
];
