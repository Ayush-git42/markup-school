export const module8 = {
  id: 'module-8',
  number: 8,
  language: 'CSS3',
  title: 'Keyframe Animations',
  subtitle: '@keyframes timelines, animation-name, duration, fill-mode & iteration-count',
  challenges: [
    {
      id: 'm8-c1-keyframes',
      moduleId: 'module-8',
      moduleTitle: 'Keyframe Animations',
      property: 'keyframes',
      title: 'Defining Timeline Stops with @keyframes',
      difficulty: 'Beginner',
      isBoss: false,
      xpReward: 100,
      mode: 'bug-hunter',
      bugPrompt:
        '`.beacon` references `animation-name: pulseGlow`, but the `@keyframes` block is misspelled as `pulse` so nothing animates!',
      microConcept: {
        mentalModel:
          '`@keyframes name { 0% { ... } 100% { ... } }` defines a reusable animation timeline. Elements subscribe to it by matching `animation-name`.',
        syntax: `@keyframes pulseGlow {\n  0% { transform: scale(1); }\n  50% { transform: scale(1.12); }\n  100% { transform: scale(1); }\n}`,
        silentBugWarning:
          'CSS animation names are case-sensitive—`pulseglow` will silently fail to bind to `@keyframes pulseGlow`.',
      },
      starterHtml: `<div class="stage"><div class="beacon">LIVE</div></div>`,
      starterCss: `.stage { padding: 36px; display: grid; place-items: center; }\n@keyframes pulse {\n  0%, 100% { transform: scale(1); opacity: 1; }\n  50% { transform: scale(1.15); opacity: 0.75; }\n}\n.beacon {\n  padding: 12px 22px;\n  border-radius: 999px;\n  background: #14b8a6;\n  color: #0f172a;\n  font-family: system-ui, sans-serif;\n  font-weight: 900;\n  animation-name: pulseGlow;\n  animation-duration: 1.5s;\n  animation-iteration-count: infinite;\n}`,
      targetHtml: `<div class="stage"><div class="beacon">LIVE</div></div>`,
      targetCss: `.stage { padding: 36px; display: grid; place-items: center; }\n@keyframes pulseGlow {\n  0%, 100% { transform: scale(1); opacity: 1; }\n  50% { transform: scale(1.15); opacity: 0.75; }\n}\n.beacon {\n  padding: 12px 22px;\n  border-radius: 999px;\n  background: #14b8a6;\n  color: #0f172a;\n  font-family: system-ui, sans-serif;\n  font-weight: 900;\n  animation-name: pulseGlow;\n  animation-duration: 1.5s;\n  animation-iteration-count: infinite;\n}`,
      validationRules: [
        { id: 'r1', label: 'Define @keyframes pulseGlow in stylesheet', type: 'keyframes', name: 'pulseGlow', selector: '.beacon' },
      ],
    },
    {
      id: 'm8-c2-animation-name',
      moduleId: 'module-8',
      moduleTitle: 'Keyframe Animations',
      property: 'animation-name',
      title: 'Binding Elements with animation-name',
      difficulty: 'Beginner',
      isBoss: false,
      xpReward: 100,
      mode: 'speed-recall',
      microConcept: {
        mentalModel:
          '`animation-name` connects a CSS selector to a declared `@keyframes` timeline. Until you bind it (plus a non-zero `animation-duration`), the element stays static.',
        syntax: `.badge {\n  animation-name: floatBob;\n  animation-duration: 2s;\n}`,
        silentBugWarning:
          'Never quote `animation-name` unless necessary, and avoid reserved keywords like `none` or `initial` as keyframe names.',
      },
      starterHtml: `<div class="stage"><div class="badge">Floating Orb</div></div>`,
      starterCss: `.stage { padding: 36px; display: grid; place-items: center; }\n@keyframes floatBob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }\n.badge { padding: 12px 20px; border-radius: 12px; background: #ff6b2b; color: white; font-weight: 800; font-family: system-ui, sans-serif; }`,
      targetHtml: `<div class="stage"><div class="badge">Floating Orb</div></div>`,
      targetCss: `.stage { padding: 36px; display: grid; place-items: center; }\n@keyframes floatBob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }\n.badge { padding: 12px 20px; border-radius: 12px; background: #ff6b2b; color: white; font-weight: 800; font-family: system-ui, sans-serif; animation-name: floatBob; animation-duration: 2s; animation-iteration-count: infinite; }`,
      speedRecall: {
        timeLimitSec: 30,
        templateHtml: `<div class="stage"><div class="badge">Floating Orb</div></div>`,
        templateCss: `.stage { padding: 36px; display: grid; place-items: center; }\n@keyframes floatBob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }\n.badge {\n  padding: 12px 20px; border-radius: 12px; background: #ff6b2b; color: white; font-weight: 800; font-family: system-ui, sans-serif;\n  {{SLOT_1}}\n  {{SLOT_2}}\n  {{SLOT_3}}\n}`,
        slots: [
          { id: 'SLOT_1', label: 'Keyframe Name', targetToken: 'animation-name: floatBob;', options: ['animation-name: floatBob;', 'keyframes: floatBob;', 'animation-ref: floatBob;'] },
          { id: 'SLOT_2', label: 'Cycle Duration', targetToken: 'animation-duration: 2s;', options: ['animation-duration: 2s;', 'animation-time: 2s;', 'duration: 2s;'] },
          { id: 'SLOT_3', label: 'Loop Forever', targetToken: 'animation-iteration-count: infinite;', options: ['animation-iteration-count: infinite;', 'animation-loop: forever;', 'repeat: infinite;'] },
        ],
      },
      validationRules: [
        { id: 'r1', label: 'Bind animation-name: floatBob', type: 'css', selector: '.badge', property: 'animationName', expected: 'floatBob' },
        { id: 'r2', label: 'Set animation-duration: 2s', type: 'css', selector: '.badge', property: 'animationDuration', oneOf: ['2s', '2000ms'] },
        { id: 'r3', label: 'Set animation-iteration-count: infinite', type: 'css', selector: '.badge', property: 'animationIterationCount', expected: 'infinite' },
      ],
    },
    {
      id: 'm8-c3-animation-duration',
      moduleId: 'module-8',
      moduleTitle: 'Keyframe Animations',
      property: 'animation-duration',
      title: 'Tempo Control with animation-duration',
      difficulty: 'Beginner',
      isBoss: false,
      xpReward: 100,
      mode: 'target-match',
      microConcept: {
        mentalModel:
          '`animation-duration` sets how long ONE cycle of `@keyframes` lasts (`1.2s`, `600ms`). Short durations feel snappy; longer durations feel ambient.',
        syntax: `.spinner {\n  animation-name: spin360;\n  animation-duration: 1.2s;\n}`,
        silentBugWarning:
          'Just like transitions, `animation-duration` defaults to `0s`, making any keyframe animation finish instantly without visible frames.',
      },
      starterHtml: `<div class="stage"><div class="spinner"></div></div>`,
      starterCss: `.stage { padding: 36px; display: grid; place-items: center; }\n@keyframes spin360 { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }\n.spinner {\n  width: 44px;\n  height: 44px;\n  border: 4px solid #343d4b;\n  border-top-color: #ff6b2b;\n  border-radius: 999px;\n  animation-name: spin360;\n  animation-duration: 0s;\n  animation-iteration-count: infinite;\n  animation-timing-function: linear;\n}`,
      targetHtml: `<div class="stage"><div class="spinner"></div></div>`,
      targetCss: `.stage { padding: 36px; display: grid; place-items: center; }\n@keyframes spin360 { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }\n.spinner {\n  width: 44px;\n  height: 44px;\n  border: 4px solid #343d4b;\n  border-top-color: #ff6b2b;\n  border-radius: 999px;\n  animation-name: spin360;\n  animation-duration: 1.2s;\n  animation-iteration-count: infinite;\n  animation-timing-function: linear;\n}`,
      sliders: [
        { id: 'anim-dur', label: 'Cycle Duration (s)', prop: 'animation-duration', selector: '.spinner', min: 0, max: 3.0, step: 0.2, unit: 's', defaultValue: 0 },
      ],
      validationRules: [
        { id: 'r1', label: 'Set animation-duration: 1.2s on .spinner', type: 'css', selector: '.spinner', property: 'animationDuration', oneOf: ['1.2s', '1200ms'] },
      ],
    },
    {
      id: 'm8-c4-fill-mode',
      moduleId: 'module-8',
      moduleTitle: 'Keyframe Animations',
      property: 'animation-fill-mode',
      title: 'Locking Final State: animation-fill-mode: forwards',
      difficulty: 'Intermediate',
      isBoss: false,
      xpReward: 120,
      mode: 'bug-hunter',
      bugPrompt:
        'After this entrance animation finishes fading and sliding in, `.toast` snaps back to its invisible/offset starting state! Fix `animation-fill-mode`.',
      microConcept: {
        mentalModel:
          'By default (`animation-fill-mode: none`), once a one-shot animation ends, the element reverts to its base CSS. Setting `forwards` freezes the 100% keyframe values in place.',
        syntax: `.toast {\n  animation-name: slideIn;\n  animation-duration: 0.6s;\n  animation-fill-mode: forwards;\n}`,
        silentBugWarning:
          'Fade-in animations with `opacity: 0` in base CSS disappear completely after finishing unless `animation-fill-mode: forwards` (or `both`) is set!',
      },
      starterHtml: `<div class="stage"><div class="toast">+150 XP Unlocked!</div></div>`,
      starterCss: `.stage { padding: 30px; display: grid; place-items: center; }\n@keyframes slideIn {\n  from { opacity: 0.15; transform: translateY(16px); }\n  to { opacity: 1; transform: translateY(0); }\n}\n.toast {\n  opacity: 0.15;\n  padding: 12px 20px;\n  border-radius: 10px;\n  background: #14b8a6;\n  color: #0f172a;\n  font-family: system-ui, sans-serif;\n  font-weight: 800;\n  animation-name: slideIn;\n  animation-duration: 0.6s;\n  animation-fill-mode: none;\n}`,
      targetHtml: `<div class="stage"><div class="toast">+150 XP Unlocked!</div></div>`,
      targetCss: `.stage { padding: 30px; display: grid; place-items: center; }\n@keyframes slideIn {\n  from { opacity: 0.15; transform: translateY(16px); }\n  to { opacity: 1; transform: translateY(0); }\n}\n.toast {\n  opacity: 0.15;\n  padding: 12px 20px;\n  border-radius: 10px;\n  background: #14b8a6;\n  color: #0f172a;\n  font-family: system-ui, sans-serif;\n  font-weight: 800;\n  animation-name: slideIn;\n  animation-duration: 0.6s;\n  animation-fill-mode: forwards;\n}`,
      validationRules: [
        { id: 'r1', label: 'Set animation-fill-mode: forwards on .toast', type: 'css', selector: '.toast', property: 'animationFillMode', expected: 'forwards' },
      ],
    },
    {
      id: 'm8-c5-iteration-count',
      moduleId: 'module-8',
      moduleTitle: 'Keyframe Animations',
      property: 'animation-iteration-count',
      title: 'Ping-Pong Loops with iteration-count & direction',
      difficulty: 'Intermediate',
      isBoss: false,
      xpReward: 120,
      mode: 'reverse-guess',
      microConcept: {
        mentalModel:
          '`animation-iteration-count` controls how many times `@keyframes` repeats (`1`, `3`, `infinite`). Pair with `animation-direction: alternate` so loops bounce back smoothly without snapping.',
        syntax: `.orb {\n  animation-iteration-count: infinite;\n  animation-direction: alternate;\n}`,
        silentBugWarning:
          'Infinite one-way (`normal`) animations jump abruptly from 100% back to 0% unless your 0% and 100% keyframes match or you use `alternate`.',
      },
      starterHtml: `<div class="stage"><div class="orb">PULSE</div></div>`,
      starterCss: `.stage { padding: 36px; display: grid; place-items: center; }\n@keyframes glowScale { from { transform: scale(0.95); } to { transform: scale(1.12); } }\n.orb { padding: 14px 22px; border-radius: 999px; background: #ff6b2b; color: white; font-weight: 800; font-family: system-ui, sans-serif; animation-name: glowScale; animation-duration: 0.9s; }`,
      targetHtml: `<div class="stage"><div class="orb">PULSE</div></div>`,
      targetCss: `.stage { padding: 36px; display: grid; place-items: center; }\n@keyframes glowScale { from { transform: scale(0.95); } to { transform: scale(1.12); } }\n.orb { padding: 14px 22px; border-radius: 999px; background: #ff6b2b; color: white; font-weight: 800; font-family: system-ui, sans-serif; animation-name: glowScale; animation-duration: 0.9s; animation-iteration-count: infinite; animation-direction: alternate; }`,
      reverseGuess: {
        targetSelector: '.orb',
        targetRuleHint: 'Watch how the orb scales up and then smoothly reverses back down endlessly.',
        chips: [
          { id: 'c1', property: 'animation-iteration-count', value: 'infinite' },
          { id: 'c2', property: 'animation-direction', value: 'alternate' },
          { id: 'c3', property: 'animation-iteration-count', value: '1' },
          { id: 'c4', property: 'animation-fill-mode', value: 'backwards' },
        ],
        requiredDeclarations: [
          { property: 'animation-iteration-count', value: 'infinite' },
          { property: 'animation-direction', value: 'alternate' },
        ],
      },
      validationRules: [
        { id: 'r1', label: 'Set animation-iteration-count: infinite', type: 'css', selector: '.orb', property: 'animationIterationCount', expected: 'infinite' },
        { id: 'r2', label: 'Set animation-direction: alternate', type: 'css', selector: '.orb', property: 'animationDirection', expected: 'alternate' },
      ],
    },
    {
      id: 'm8-boss',
      moduleId: 'module-8',
      moduleTitle: 'Keyframe Animations',
      property: 'animations-boss',
      title: 'BOSS: Entrance + Infinite Beacon',
      difficulty: 'Boss',
      isBoss: true,
      xpReward: 250,
      mode: 'bug-hunter',
      bugPrompt:
        'Final Curriculum Boss: Wire `.toast-banner` to enter smoothly via `@keyframes enterPop` (`animation-fill-mode: forwards`) AND make `.dot-ring` pulse endlessly via `@keyframes ringPulse`!',
      microConcept: {
        mentalModel:
          'Production UI combines one-shot `forwards` entrance animations on containers with infinite `alternate` ambient pulses on live status indicators.',
        syntax: `.toast-banner { animation: enterPop 0.5s ease-out forwards; }\n.dot-ring { animation: ringPulse 1.2s infinite alternate; }`,
        silentBugWarning:
          'Every `@keyframes` name must match exactly and have a non-zero `animation-duration`.',
      },
      starterHtml: `<div class="stage">\n  <div class="toast-banner">\n    <span class="dot-ring"></span>\n    <span>All 8 Modules Cleared!</span>\n  </div>\n</div>`,
      starterCss: `.stage { padding: 30px; display: grid; place-items: center; }\n@keyframes enterPop {\n  from { opacity: 0.2; transform: translateY(14px); }\n  to { opacity: 1; transform: translateY(0); }\n}\n@keyframes ringPulse {\n  from { transform: scale(0.85); opacity: 0.6; }\n  to { transform: scale(1.25); opacity: 1; }\n}\n.toast-banner {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 18px;\n  border-radius: 12px;\n  background: #262d37;\n  border: 2px solid #14b8a6;\n  color: white;\n  font-family: system-ui, sans-serif;\n  font-weight: 700;\n  animation-name: enterPop;\n  animation-duration: 0.5s;\n  animation-fill-mode: none;\n}\n.dot-ring {\n  width: 12px;\n  height: 12px;\n  border-radius: 999px;\n  background: #ff6b2b;\n  animation-name: ringPulse;\n  animation-duration: 0s;\n  animation-iteration-count: 1;\n}`,
      targetHtml: `<div class="stage">\n  <div class="toast-banner">\n    <span class="dot-ring"></span>\n    <span>All 8 Modules Cleared!</span>\n  </div>\n</div>`,
      targetCss: `.stage { padding: 30px; display: grid; place-items: center; }\n@keyframes enterPop {\n  from { opacity: 0.2; transform: translateY(14px); }\n  to { opacity: 1; transform: translateY(0); }\n}\n@keyframes ringPulse {\n  from { transform: scale(0.85); opacity: 0.6; }\n  to { transform: scale(1.25); opacity: 1; }\n}\n.toast-banner {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 18px;\n  border-radius: 12px;\n  background: #262d37;\n  border: 2px solid #14b8a6;\n  color: white;\n  font-family: system-ui, sans-serif;\n  font-weight: 700;\n  animation-name: enterPop;\n  animation-duration: 0.5s;\n  animation-fill-mode: forwards;\n}\n.dot-ring {\n  width: 12px;\n  height: 12px;\n  border-radius: 999px;\n  background: #ff6b2b;\n  animation-name: ringPulse;\n  animation-duration: 1.2s;\n  animation-iteration-count: infinite;\n}`,
      validationRules: [
        { id: 'r1', label: 'Set animation-fill-mode: forwards on .toast-banner', type: 'css', selector: '.toast-banner', property: 'animationFillMode', expected: 'forwards' },
        { id: 'r2', label: 'Bind @keyframes enterPop', type: 'keyframes', name: 'enterPop', selector: '.toast-banner' },
        { id: 'r3', label: 'Set .dot-ring animation-duration > 0s (1.2s)', type: 'css', selector: '.dot-ring', property: 'animationDuration', oneOf: ['1.2s', '1200ms'] },
        { id: 'r4', label: 'Set .dot-ring animation-iteration-count: infinite', type: 'css', selector: '.dot-ring', property: 'animationIterationCount', expected: 'infinite' },
      ],
    },
  ],
};
