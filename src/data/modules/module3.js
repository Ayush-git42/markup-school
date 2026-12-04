export const module3 = {
  id: 'module-3',
  number: 3,
  language: 'CSS3',
  title: 'CSS3 Box Model & Sizing',
  subtitle: 'border-box geometry, margin collapse, padding vs border, overflow & max-width',
  challenges: [
    {
      id: 'm3-c1-box-sizing',
      moduleId: 'module-3',
      moduleTitle: 'CSS3 Box Model & Sizing',
      property: 'box-sizing',
      title: 'box-sizing: border-box Precision',
      difficulty: 'Beginner',
      isBoss: false,
      xpReward: 100,
      mode: 'bug-hunter',
      bugPrompt:
        'You set width: 240px on .card, yet its rendered outer width is 288px and overflows its 240px wrapper! Why?',
      microConcept: {
        mentalModel:
          'Default `content-box` adds padding and border ON TOP of `width`. Switching to `box-sizing: border-box` locks the total outer width so padding & border shrink inward.',
        syntax: `.card {\n  box-sizing: border-box;\n  width: 240px;\n  padding: 20px;\n  border: 4px solid #14b8a6;\n}`,
        silentBugWarning:
          'Without border-box, two 50%-width columns with padding immediately wrap onto two lines because 50% + padding > 100%.',
      },
      starterHtml: `<div class="slot-240">\n  <div class="card">Total rendered width should equal 240px!</div>\n</div>`,
      starterCss: `.slot-240 { width: 240px; border: 1px dashed #64748b; padding: 0; margin: 16px; }\n.card {\n  box-sizing: content-box;\n  width: 240px;\n  padding: 20px;\n  border: 4px solid #ff6b2b;\n  background: #262d37;\n  color: #f8fafc;\n  font-family: system-ui, sans-serif;\n  font-size: 13px;\n}`,
      targetHtml: `<div class="slot-240">\n  <div class="card">Total rendered width should equal 240px!</div>\n</div>`,
      targetCss: `.slot-240 { width: 240px; border: 1px dashed #64748b; padding: 0; margin: 16px; }\n.card {\n  box-sizing: border-box;\n  width: 240px;\n  padding: 20px;\n  border: 4px solid #ff6b2b;\n  background: #262d37;\n  color: #f8fafc;\n  font-family: system-ui, sans-serif;\n  font-size: 13px;\n}`,
      validationRules: [
        { id: 'r1', label: 'Set box-sizing: border-box on .card', type: 'css', selector: '.card', property: 'boxSizing', expected: 'border-box' },
        { id: 'r2', label: 'Rendered outer width equals 240px', type: 'rect', selector: '.card', width: 240, tolerance: 1 },
      ],
    },
    {
      id: 'm3-c2-margin-collapse',
      moduleId: 'module-3',
      moduleTitle: 'CSS3 Box Model & Sizing',
      property: 'margin-collapse',
      title: 'Preventing Vertical Margin Collapse',
      difficulty: 'Beginner',
      isBoss: false,
      xpReward: 100,
      mode: 'target-match',
      microConcept: {
        mentalModel:
          'Adjacent vertical margins in block flow collapse to the larger of the two—so 24px bottom + 24px top becomes 24px, not 48px! Using Flex/Grid with `gap` avoids margin collapse completely.',
        syntax: `.stack {\n  display: flex;\n  flex-direction: column;\n  gap: 24px;\n}`,
        silentBugWarning:
          'Even worse, a child’s margin-top can escape outside a parent that lacks padding, border, or a flex/grid formatting context.',
      },
      starterHtml: `<div class="stack">\n  <div class="pill">Block A</div>\n  <div class="pill">Block B</div>\n</div>`,
      starterCss: `.stack {\n  padding: 16px;\n  background: #1e232a;\n}\n.pill {\n  background: #262d37;\n  border: 1px solid #343d4b;\n  color: #e2e8f0;\n  padding: 10px 14px;\n  border-radius: 8px;\n  font-family: system-ui, sans-serif;\n  margin: 0;\n}`,
      targetHtml: `<div class="stack">\n  <div class="pill">Block A</div>\n  <div class="pill">Block B</div>\n</div>`,
      targetCss: `.stack {\n  padding: 16px;\n  background: #1e232a;\n  display: flex;\n  flex-direction: column;\n  gap: 24px;\n}\n.pill {\n  background: #262d37;\n  border: 1px solid #343d4b;\n  color: #e2e8f0;\n  padding: 10px 14px;\n  border-radius: 8px;\n  font-family: system-ui, sans-serif;\n  margin: 0;\n}`,
      sliders: [
        { id: 'gap', label: 'Stack Gap (px)', prop: 'gap', selector: '.stack', min: 0, max: 40, step: 4, unit: 'px', defaultValue: 0 },
      ],
      validationRules: [
        { id: 'r1', label: 'Enable flex column on .stack', type: 'css', selector: '.stack', property: 'display', expected: 'flex' },
        { id: 'r2', label: 'Set flex-direction: column', type: 'css', selector: '.stack', property: 'flexDirection', expected: 'column' },
        { id: 'r3', label: 'Set gap: 24px between pills', type: 'cssPx', selector: '.stack', property: 'rowGap', expected: 24, tolerance: 1 },
      ],
    },
    {
      id: 'm3-c3-padding-vs-border',
      moduleId: 'module-3',
      moduleTitle: 'CSS3 Box Model & Sizing',
      property: 'padding-border',
      title: 'Padding vs. Border Visual Balance',
      difficulty: 'Beginner',
      isBoss: false,
      xpReward: 100,
      mode: 'target-match',
      microConcept: {
        mentalModel:
          '`padding` creates breathing room INSIDE the element’s background; `border` draws the frame outside padding; `margin` pushes neighboring elements away.',
        syntax: `.arcade-btn {\n  padding: 14px 24px;\n  border: 3px solid #14b8a6;\n}`,
        silentBugWarning:
          'Adding a thick border on :hover without reserving transparent border width in the resting state causes surrounding elements to jump.',
      },
      starterHtml: `<div class="stage">\n  <button class="arcade-btn">Press Start</button>\n</div>`,
      starterCss: `.stage { padding: 24px; }\n.arcade-btn {\n  background: #262d37;\n  color: #ffffff;\n  font-family: system-ui, sans-serif;\n  font-weight: 700;\n  border-radius: 10px;\n  padding: 6px;\n  border-width: 1px;\n  border-style: solid;\n  border-color: #14b8a6;\n}`,
      targetHtml: `<div class="stage">\n  <button class="arcade-btn">Press Start</button>\n</div>`,
      targetCss: `.stage { padding: 24px; }\n.arcade-btn {\n  background: #262d37;\n  color: #ffffff;\n  font-family: system-ui, sans-serif;\n  font-weight: 700;\n  border-radius: 10px;\n  padding: 16px;\n  border-width: 4px;\n  border-style: solid;\n  border-color: #14b8a6;\n}`,
      sliders: [
        { id: 'pad', label: 'Padding (px)', prop: 'padding', selector: '.arcade-btn', min: 4, max: 32, step: 2, unit: 'px', defaultValue: 6 },
        { id: 'bw', label: 'Border Width (px)', prop: 'border-width', selector: '.arcade-btn', min: 1, max: 8, step: 1, unit: 'px', defaultValue: 1 },
      ],
      validationRules: [
        { id: 'r1', label: 'Set padding to 16px on .arcade-btn', type: 'cssPx', selector: '.arcade-btn', property: 'paddingTop', expected: 16, tolerance: 1 },
        { id: 'r2', label: 'Set border-width to 4px on .arcade-btn', type: 'cssPx', selector: '.arcade-btn', property: 'borderTopWidth', expected: 4, tolerance: 0.5 },
      ],
    },
    {
      id: 'm3-c4-overflow',
      moduleId: 'module-3',
      moduleTitle: 'CSS3 Box Model & Sizing',
      property: 'overflow',
      title: 'Clipping & Scrollable overflow',
      difficulty: 'Beginner',
      isBoss: false,
      xpReward: 100,
      mode: 'reverse-guess',
      microConcept: {
        mentalModel:
          'When content is larger than a fixed-height container, `overflow: visible` (default) spills out over other UI. `overflow: hidden` clips it (great for rounded corners), while `overflow: auto` adds scrollbars only when needed.',
        syntax: `.avatar-frame {\n  border-radius: 16px;\n  overflow: hidden;\n}`,
        silentBugWarning:
          'Setting border-radius on a card without overflow: hidden lets a full-bleed header image poke square corners outside the rounded frame.',
      },
      starterHtml: `<div class="log-box">\n  <div class="log-inner">Line 1: Booting sandbox...<br/>Line 2: Compiling CSS...<br/>Line 3: Inspecting styles...<br/>Line 4: Verifying layout...<br/>Line 5: Scrollable log complete!</div>\n</div>`,
      starterCss: `.log-box {\n  width: 240px;\n  height: 76px;\n  border: 2px solid #14b8a6;\n  border-radius: 12px;\n  padding: 10px;\n  background: #262d37;\n  color: #e2e8f0;\n  font-family: monospace;\n  font-size: 12px;\n  line-height: 1.6;\n}\n.log-inner { min-height: 140px; }`,
      targetHtml: `<div class="log-box">\n  <div class="log-inner">Line 1: Booting sandbox...<br/>Line 2: Compiling CSS...<br/>Line 3: Inspecting styles...<br/>Line 4: Verifying layout...<br/>Line 5: Scrollable log complete!</div>\n</div>`,
      targetCss: `.log-box {\n  width: 240px;\n  height: 76px;\n  border: 2px solid #14b8a6;\n  border-radius: 12px;\n  padding: 10px;\n  background: #262d37;\n  color: #e2e8f0;\n  font-family: monospace;\n  font-size: 12px;\n  line-height: 1.6;\n  overflow: auto;\n  box-sizing: border-box;\n}\n.log-inner { min-height: 140px; }`,
      reverseGuess: {
        targetSelector: '.log-box',
        targetRuleHint: 'Notice the container stays 76px tall and scrolls instead of spilling text outside its border.',
        chips: [
          { id: 'c1', property: 'overflow', value: 'auto' },
          { id: 'c2', property: 'overflow', value: 'visible' },
          { id: 'c3', property: 'box-sizing', value: 'border-box' },
          { id: 'c4', property: 'display', value: 'inline' },
        ],
        requiredDeclarations: [
          { property: 'overflow', value: 'auto' },
          { property: 'box-sizing', value: 'border-box' },
        ],
      },
      validationRules: [
        { id: 'r1', label: 'Set overflow: auto on .log-box', type: 'css', selector: '.log-box', property: 'overflowY', expected: 'auto' },
        { id: 'r2', label: 'Keep .log-box height locked with border-box', type: 'css', selector: '.log-box', property: 'boxSizing', expected: 'border-box' },
      ],
    },
    {
      id: 'm3-c5-max-width',
      moduleId: 'module-3',
      moduleTitle: 'CSS3 Box Model & Sizing',
      property: 'max-width',
      title: 'Fluid Containers with max-width',
      difficulty: 'Beginner',
      isBoss: false,
      xpReward: 100,
      mode: 'bug-hunter',
      bugPrompt:
        'Using fixed width: 640px forces horizontal scrolling on narrow viewports. Make .panel fluid up to 320px and centered with margin-inline: auto.',
      microConcept: {
        mentalModel:
          '`width: 100%; max-width: 320px;` lets a box shrink gracefully on phones while capping its growth on wide monitors.',
        syntax: `.panel {\n  width: 100%;\n  max-width: 320px;\n  margin-inline: auto;\n}`,
        silentBugWarning:
          'Hardcoding `width: 640px` breaks responsive layouts on every viewport narrower than 640px.',
      },
      starterHtml: `<div class="panel">Responsive Panel (never exceeds 320px)</div>`,
      starterCss: `.panel {\n  width: 640px;\n  box-sizing: border-box;\n  padding: 16px;\n  background: #262d37;\n  border: 2px solid #ff6b2b;\n  border-radius: 12px;\n  color: #f8fafc;\n  font-family: system-ui, sans-serif;\n}`,
      targetHtml: `<div class="panel">Responsive Panel (never exceeds 320px)</div>`,
      targetCss: `.panel {\n  width: 100%;\n  max-width: 320px;\n  margin-inline: auto;\n  box-sizing: border-box;\n  padding: 16px;\n  background: #262d37;\n  border: 2px solid #ff6b2b;\n  border-radius: 12px;\n  color: #f8fafc;\n  font-family: system-ui, sans-serif;\n}`,
      validationRules: [
        { id: 'r1', label: 'Set max-width: 320px on .panel', type: 'cssPx', selector: '.panel', property: 'maxWidth', expected: 320, tolerance: 1 },
        { id: 'r2', label: 'Rendered width does not exceed 320px', type: 'rect', selector: '.panel', maxWidth: 320 },
      ],
    },
    {
      id: 'm3-boss',
      moduleId: 'module-3',
      moduleTitle: 'CSS3 Box Model & Sizing',
      property: 'box-model-boss',
      title: 'BOSS: Pricing Card Overflow',
      difficulty: 'Boss',
      isBoss: true,
      xpReward: 250,
      mode: 'bug-hunter',
      bugPrompt:
        'Box Model Boss: This 260px pricing card overflows to 308px, its corner image pokes past border-radius, and its features spill vertically. Fix box-sizing, overflow, and padding!',
      microConcept: {
        mentalModel:
          'Combine `box-sizing: border-box`, `overflow: hidden` on rounded shells, and balanced padding so cards match design specs down to the pixel.',
        syntax: `.pricing-card {\n  box-sizing: border-box;\n  width: 260px;\n  overflow: hidden;\n}`,
        silentBugWarning:
          'Even 2px of uncounted border width can break a rigid grid column or card slider.',
      },
      starterHtml: `<div class="pricing-card">\n  <div class="banner">PRO TIER</div>\n  <div class="content">\n    <h3>$19/mo</h3>\n    <p>Includes 48 sandbox drills + Gemini AI feedback.</p>\n  </div>\n</div>`,
      starterCss: `.pricing-card {\n  box-sizing: content-box;\n  width: 260px;\n  border: 4px solid #14b8a6;\n  border-radius: 14px;\n  background: #262d37;\n  color: #f8fafc;\n  font-family: system-ui, sans-serif;\n  overflow: visible;\n}\n.banner { background: #ff6b2b; padding: 10px 16px; font-weight: 800; font-size: 12px; }\n.content { padding: 16px; }\n.content h3 { margin: 0 0 6px; }\n.content p { margin: 0; font-size: 13px; color: #94a3b8; }`,
      targetHtml: `<div class="pricing-card">\n  <div class="banner">PRO TIER</div>\n  <div class="content">\n    <h3>$19/mo</h3>\n    <p>Includes 48 sandbox drills + Gemini AI feedback.</p>\n  </div>\n</div>`,
      targetCss: `.pricing-card {\n  box-sizing: border-box;\n  width: 260px;\n  border: 4px solid #14b8a6;\n  border-radius: 14px;\n  background: #262d37;\n  color: #f8fafc;\n  font-family: system-ui, sans-serif;\n  overflow: hidden;\n}\n.banner { background: #ff6b2b; padding: 10px 16px; font-weight: 800; font-size: 12px; }\n.content { padding: 16px; }\n.content h3 { margin: 0 0 6px; }\n.content p { margin: 0; font-size: 13px; color: #94a3b8; }`,
      validationRules: [
        { id: 'r1', label: 'Enable box-sizing: border-box', type: 'css', selector: '.pricing-card', property: 'boxSizing', expected: 'border-box' },
        { id: 'r2', label: 'Clip banner corners with overflow: hidden', type: 'css', selector: '.pricing-card', property: 'overflow', expected: 'hidden' },
        { id: 'r3', label: 'Total card width equals 260px', type: 'rect', selector: '.pricing-card', width: 260, tolerance: 1 },
      ],
    },
  ],
};
