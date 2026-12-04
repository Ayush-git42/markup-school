export const module7 = {
  id: 'module-7',
  number: 7,
  language: 'CSS3',
  title: 'Transitions & Transforms',
  subtitle: 'transition-property/duration/timing-function & translate/scale/rotate',
  challenges: [
    {
      id: 'm7-c1-transition-property',
      moduleId: 'module-7',
      moduleTitle: 'Transitions & Transforms',
      property: 'transition-property',
      title: 'Smooth GPU Transitions with transition-property',
      difficulty: 'Beginner',
      isBoss: false,
      xpReward: 100,
      mode: 'bug-hunter',
      bugPrompt:
        'Hovering .card snaps abruptly instead of animating smoothly, AND `transition-property` is currently set to `none`!',
      microConcept: {
        mentalModel:
          '`transition-property` picks which CSS properties animate between state changes (like `:hover`). Prefer `transform` and `opacity` because they run on the GPU without re-laying out the page.',
        syntax: `.card {\n  transition-property: transform, background-color;\n  transition-duration: 0.3s;\n}`,
        silentBugWarning:
          'Avoid `transition-property: all` on complex components—it accidentally animates width/layout changes and hurts frame rate.',
      },
      starterHtml: `<div class="stage">\n  <div class="card">Hover Me</div>\n</div>`,
      starterCss: `.stage { padding: 24px; display: grid; place-items: center; }\n.card {\n  padding: 14px 24px;\n  border-radius: 10px;\n  background: #262d37;\n  border: 2px solid #14b8a6;\n  color: white;\n  font-family: system-ui, sans-serif;\n  font-weight: 700;\n  transition-property: none;\n  transition-duration: 0.3s;\n}\n.card:hover { transform: translateY(-6px); background: #14b8a6; color: #0f172a; }`,
      targetHtml: `<div class="stage">\n  <div class="card">Hover Me</div>\n</div>`,
      targetCss: `.stage { padding: 24px; display: grid; place-items: center; }\n.card {\n  padding: 14px 24px;\n  border-radius: 10px;\n  background: #262d37;\n  border: 2px solid #14b8a6;\n  color: white;\n  font-family: system-ui, sans-serif;\n  font-weight: 700;\n  transition-property: transform;\n  transition-duration: 0.3s;\n}\n.card:hover { transform: translateY(-6px); background: #14b8a6; color: #0f172a; }`,
      validationRules: [
        { id: 'r1', label: 'Include transform in transition-property', type: 'css', selector: '.card', property: 'transitionProperty', contains: 'transform' },
      ],
    },
    {
      id: 'm7-c2-transition-duration',
      moduleId: 'module-7',
      moduleTitle: 'Transitions & Transforms',
      property: 'transition-duration',
      title: 'Pacing Motion with transition-duration',
      difficulty: 'Beginner',
      isBoss: false,
      xpReward: 100,
      mode: 'target-match',
      microConcept: {
        mentalModel:
          '`transition-duration` sets how long an interpolation takes (e.g. `0.4s` or `400ms`). Micro-interactions shine between `150ms` and `400ms`.',
        syntax: `.pill {\n  transition-property: transform;\n  transition-duration: 0.4s;\n}`,
        silentBugWarning:
          'Leaving `transition-duration` at its default `0s` means no transition plays even if `transition-property` is set.',
      },
      starterHtml: `<div class="stage">\n  <button class="pill">Boost (Hover)</button>\n</div>`,
      starterCss: `.stage { padding: 24px; display: grid; place-items: center; }\n.pill {\n  padding: 12px 22px;\n  border-radius: 999px;\n  border: 0;\n  background: #ff6b2b;\n  color: white;\n  font-weight: 700;\n  font-family: system-ui, sans-serif;\n  transition-property: transform;\n  transition-duration: 0s;\n}\n.pill:hover { transform: scale(1.1); }`,
      targetHtml: `<div class="stage">\n  <button class="pill">Boost (Hover)</button>\n</div>`,
      targetCss: `.stage { padding: 24px; display: grid; place-items: center; }\n.pill {\n  padding: 12px 22px;\n  border-radius: 999px;\n  border: 0;\n  background: #ff6b2b;\n  color: white;\n  font-weight: 700;\n  font-family: system-ui, sans-serif;\n  transition-property: transform;\n  transition-duration: 0.4s;\n}\n.pill:hover { transform: scale(1.1); }`,
      sliders: [
        { id: 'dur', label: 'Duration (s)', prop: 'transition-duration', selector: '.pill', min: 0, max: 1.0, step: 0.1, unit: 's', defaultValue: 0 },
      ],
      validationRules: [
        { id: 'r1', label: 'Set transition-duration to 0.4s on .pill', type: 'css', selector: '.pill', property: 'transitionDuration', oneOf: ['0.4s', '400ms'] },
      ],
    },
    {
      id: 'm7-c3-timing-function',
      moduleId: 'module-7',
      moduleTitle: 'Transitions & Transforms',
      property: 'transition-timing-function',
      title: 'Snappy Physics with transition-timing-function',
      difficulty: 'Intermediate',
      isBoss: false,
      xpReward: 120,
      mode: 'speed-recall',
      microConcept: {
        mentalModel:
          '`transition-timing-function` controls the speed curve: `ease-out` starts fast and settles gently (great for entrances/hovers), whereas `linear` feels robotic.',
        syntax: `.btn {\n  transition-property: transform;\n  transition-duration: 0.25s;\n  transition-timing-function: ease-out;\n}`,
        silentBugWarning:
          'Using `ease-in` for hover or UI pop-ins feels sluggish because the animation stalls right when the user clicks.',
      },
      starterHtml: `<div class="stage"><button class="btn">Ease Out Hover</button></div>`,
      starterCss: `.stage { padding: 24px; display: grid; place-items: center; }\n.btn { padding: 12px 20px; border-radius: 10px; border: 0; background: #14b8a6; color: #0f172a; font-weight: 800; }\n.btn:hover { transform: translateY(-4px); }`,
      targetHtml: `<div class="stage"><button class="btn">Ease Out Hover</button></div>`,
      targetCss: `.stage { padding: 24px; display: grid; place-items: center; }\n.btn { padding: 12px 20px; border-radius: 10px; border: 0; background: #14b8a6; color: #0f172a; font-weight: 800; transition-property: transform; transition-duration: 0.25s; transition-timing-function: ease-out; }\n.btn:hover { transform: translateY(-4px); }`,
      speedRecall: {
        timeLimitSec: 30,
        templateHtml: `<div class="stage"><button class="btn">Ease Out Hover</button></div>`,
        templateCss: `.stage { padding: 24px; display: grid; place-items: center; }\n.btn {\n  padding: 12px 20px; border-radius: 10px; border: 0; background: #14b8a6; color: #0f172a; font-weight: 800;\n  {{SLOT_1}}\n  {{SLOT_2}}\n  {{SLOT_3}}\n}\n.btn:hover { transform: translateY(-4px); }`,
        slots: [
          { id: 'SLOT_1', label: 'Property', targetToken: 'transition-property: transform;', options: ['transition-property: transform;', 'transition-property: width;', 'animate: transform;'] },
          { id: 'SLOT_2', label: 'Duration', targetToken: 'transition-duration: 0.25s;', options: ['transition-duration: 0.25s;', 'transition-delay: 0.25s;', 'speed: 250ms;'] },
          { id: 'SLOT_3', label: 'Timing Curve', targetToken: 'transition-timing-function: ease-out;', options: ['transition-timing-function: ease-out;', 'transition-timing-function: step-end;', 'curve: ease-out;'] },
        ],
      },
      validationRules: [
        { id: 'r1', label: 'Set transition-property: transform', type: 'css', selector: '.btn', property: 'transitionProperty', contains: 'transform' },
        { id: 'r2', label: 'Set transition-duration: 0.25s', type: 'css', selector: '.btn', property: 'transitionDuration', oneOf: ['0.25s', '250ms'] },
        { id: 'r3', label: 'Set transition-timing-function: ease-out', type: 'css', selector: '.btn', property: 'transitionTimingFunction', oneOf: ['ease-out', 'cubic-bezier(0, 0, 0.58, 1)'] },
      ],
    },
    {
      id: 'm7-c4-translate-scale',
      moduleId: 'module-7',
      moduleTitle: 'Transitions & Transforms',
      property: 'transform-translate-scale',
      title: 'Position & Scale via transform',
      difficulty: 'Beginner',
      isBoss: false,
      xpReward: 100,
      mode: 'reverse-guess',
      microConcept: {
        mentalModel:
          '`transform: translate(X, Y) scale(S)` moves and resizes an element visually without shifting neighboring elements in document flow.',
        syntax: `.tile {\n  transform: translate(16px, -8px) scale(1.1);\n}`,
        silentBugWarning:
          'Writing two separate `transform:` lines overwrites the first one! Combine functions space-separated in one declaration.',
      },
      starterHtml: `<div class="stage"><div class="box">Scaled &amp; Shifted</div></div>`,
      starterCss: `.stage { padding: 36px; display: grid; place-items: center; }\n.box { padding: 14px 20px; border-radius: 12px; background: #ff6b2b; color: white; font-weight: 800; font-family: system-ui, sans-serif; }`,
      targetHtml: `<div class="stage"><div class="box">Scaled &amp; Shifted</div></div>`,
      targetCss: `.stage { padding: 36px; display: grid; place-items: center; }\n.box { padding: 14px 20px; border-radius: 12px; background: #ff6b2b; color: white; font-weight: 800; font-family: system-ui, sans-serif; transform: translate(16px, -8px) scale(1.1); }`,
      reverseGuess: {
        targetSelector: '.box',
        targetRuleHint: 'The orange box is shifted slightly right/up and enlarged by 10%.',
        chips: [
          { id: 'c1', property: 'transform', value: 'translate(16px, -8px) scale(1.1)' },
          { id: 'c2', property: 'transform', value: 'rotate(45deg)' },
          { id: 'c3', property: 'opacity', value: '0.4' },
        ],
        requiredDeclarations: [{ property: 'transform', value: 'translate(16px, -8px) scale(1.1)' }],
      },
      validationRules: [
        { id: 'r1', label: 'Apply transform translate + scale on .box', type: 'transform', selector: '.box', expects: 'any' },
        { id: 'r2', label: 'Include translate(16px, -8px) and scale(1.1)', type: 'cssRuleText', pattern: 'translate\\(\\s*16px\\s*,\\s*-8px\\s*\\)\\s*scale\\(\\s*1\\.1\\s*\\)' },
      ],
    },
    {
      id: 'm7-c5-rotate',
      moduleId: 'module-7',
      moduleTitle: 'Transitions & Transforms',
      property: 'transform-rotate',
      title: 'Tilting Stickers with transform: rotate()',
      difficulty: 'Beginner',
      isBoss: false,
      xpReward: 100,
      mode: 'target-match',
      microConcept: {
        mentalModel:
          '`transform: rotate(deg)` spins an element around its `transform-origin` (center by default). Negative degrees tilt counter-clockwise.',
        syntax: `.sticker {\n  transform: rotate(-12deg);\n}`,
        silentBugWarning:
          'Rotating an inline `<span>` does nothing unless it is `display: inline-block`, `block`, or inside Flex/Grid!',
      },
      starterHtml: `<div class="stage"><span class="sticker">ARCADE 99</span></div>`,
      starterCss: `.stage { padding: 36px; display: grid; place-items: center; }\n.sticker {\n  display: inline-block;\n  padding: 10px 18px;\n  border-radius: 10px;\n  background: #14b8a6;\n  color: #0f172a;\n  font-family: system-ui, sans-serif;\n  font-weight: 900;\n  transform: rotate(0deg);\n}`,
      targetHtml: `<div class="stage"><span class="sticker">ARCADE 99</span></div>`,
      targetCss: `.stage { padding: 36px; display: grid; place-items: center; }\n.sticker {\n  display: inline-block;\n  padding: 10px 18px;\n  border-radius: 10px;\n  background: #14b8a6;\n  color: #0f172a;\n  font-family: system-ui, sans-serif;\n  font-weight: 900;\n  transform: rotate(-12deg);\n}`,
      sliders: [
        { id: 'rot', label: 'Rotation (deg)', prop: 'transform', valuePrefix: 'rotate(', valueSuffix: ')', selector: '.sticker', min: -45, max: 45, step: 3, unit: 'deg', defaultValue: 0 },
      ],
      validationRules: [
        { id: 'r1', label: 'Rotate .sticker by -12deg', type: 'transform', selector: '.sticker', expects: 'rotate' },
        { id: 'r2', label: 'Use rotate(-12deg)', type: 'cssRuleText', pattern: 'rotate\\(\\s*-12deg\\s*\\)' },
      ],
    },
    {
      id: 'm7-boss',
      moduleId: 'module-7',
      moduleTitle: 'Transitions & Transforms',
      property: 'transitions-boss',
      title: 'BOSS: Interactive Hover Lift Card',
      difficulty: 'Boss',
      isBoss: true,
      xpReward: 250,
      mode: 'bug-hunter',
      bugPrompt:
        'Transitions Boss: Fix `.tilt-card` so it uses `transition-property: transform`, `transition-duration: 0.3s`, `transition-timing-function: ease-out`, and lifts + scales smoothly on `:hover`!',
      microConcept: {
        mentalModel:
          'Put `transition-*` properties on the BASE rule (not inside `:hover`) so both hover-in and hover-out animate smoothly.',
        syntax: `.tilt-card {\n  transition: transform 0.3s ease-out;\n}\n.tilt-card:hover { transform: translateY(-8px) scale(1.04); }`,
        silentBugWarning:
          'Putting `transition` inside `:hover` makes the enter smooth but the exit snap back abruptly!',
      },
      starterHtml: `<div class="stage"><div class="tilt-card">Hover for Lift &amp; Scale</div></div>`,
      starterCss: `.stage { padding: 34px; display: grid; place-items: center; }\n.tilt-card {\n  padding: 18px 24px;\n  border-radius: 14px;\n  background: #262d37;\n  border: 2px solid #ff6b2b;\n  color: white;\n  font-family: system-ui, sans-serif;\n  font-weight: 700;\n  transition-property: none;\n  transition-duration: 0s;\n  transition-timing-function: linear;\n}\n.tilt-card:hover {\n  transform: translateY(-8px) scale(1.04);\n}`,
      targetHtml: `<div class="stage"><div class="tilt-card">Hover for Lift &amp; Scale</div></div>`,
      targetCss: `.stage { padding: 34px; display: grid; place-items: center; }\n.tilt-card {\n  padding: 18px 24px;\n  border-radius: 14px;\n  background: #262d37;\n  border: 2px solid #ff6b2b;\n  color: white;\n  font-family: system-ui, sans-serif;\n  font-weight: 700;\n  transition-property: transform;\n  transition-duration: 0.3s;\n  transition-timing-function: ease-out;\n}\n.tilt-card:hover {\n  transform: translateY(-8px) scale(1.04);\n}`,
      validationRules: [
        { id: 'r1', label: 'Set transition-property: transform', type: 'css', selector: '.tilt-card', property: 'transitionProperty', contains: 'transform' },
        { id: 'r2', label: 'Set transition-duration: 0.3s', type: 'css', selector: '.tilt-card', property: 'transitionDuration', oneOf: ['0.3s', '300ms'] },
        { id: 'r3', label: 'Set transition-timing-function: ease-out', type: 'css', selector: '.tilt-card', property: 'transitionTimingFunction', oneOf: ['ease-out', 'cubic-bezier(0, 0, 0.58, 1)'] },
      ],
    },
  ],
};
