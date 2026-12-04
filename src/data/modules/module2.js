export const module2 = {
  id: 'module-2',
  number: 2,
  language: 'HTML5',
  title: 'HTML5 Forms & Validation',
  subtitle: 'Native browser constraints, regex patterns, number bounds & autocomplete',
  challenges: [
    {
      id: 'm2-c1-required',
      moduleId: 'module-2',
      moduleTitle: 'HTML5 Forms & Validation',
      property: 'required',
      title: 'Native required Constraint',
      difficulty: 'Beginner',
      isBoss: false,
      xpReward: 100,
      mode: 'bug-hunter',
      bugPrompt:
        'Users can submit an empty email address because the input lacks native HTML5 constraint attributes and a proper label association.',
      microConcept: {
        mentalModel:
          'Boolean attribute `required` prevents form submission until the field has a value, and pairs with CSS :invalid / :valid pseudo-classes automatically.',
        syntax: `<label for="email">Email</label>\n<input id="email" type="email" required />`,
        silentBugWarning:
          'Adding a visual red asterisk (*) in HTML does not enforce anything—without `required` and `type="email"`, empty or malformed strings submit silently.',
      },
      starterHtml: `<form class="form-box">\n  <label for="user-email">Arcade Email *</label>\n  <input id="user-email" type="text" placeholder="player@arcade.dev" />\n  <button type="submit">Join Arena</button>\n</form>`,
      starterCss: `.form-box { display: grid; gap: 10px; background: #262d37; border: 1px solid #343d4b; padding: 16px; border-radius: 12px; font-family: system-ui, sans-serif; color: #e2e8f0; }\nlabel { font-size: 12px; font-weight: 600; color: #94a3b8; }\ninput { padding: 8px 12px; border-radius: 8px; border: 1px solid #343d4b; background: #1e232a; color: white; }\ninput:valid { border-color: #14b8a6; }\nbutton { padding: 9px 14px; border-radius: 8px; border: 0; background: #ff6b2b; color: white; font-weight: 700; }`,
      targetHtml: `<form class="form-box">\n  <label for="user-email">Arcade Email *</label>\n  <input id="user-email" type="email" required placeholder="player@arcade.dev" />\n  <button type="submit">Join Arena</button>\n</form>`,
      targetCss: `.form-box { display: grid; gap: 10px; background: #262d37; border: 1px solid #343d4b; padding: 16px; border-radius: 12px; font-family: system-ui, sans-serif; color: #e2e8f0; }\nlabel { font-size: 12px; font-weight: 600; color: #94a3b8; }\ninput { padding: 8px 12px; border-radius: 8px; border: 1px solid #343d4b; background: #1e232a; color: white; }\ninput:valid { border-color: #14b8a6; }\nbutton { padding: 9px 14px; border-radius: 8px; border: 0; background: #ff6b2b; color: white; font-weight: 700; }`,
      validationRules: [
        { id: 'r1', label: 'Change input type to "email"', type: 'attr', selector: '#user-email', attr: 'type', expected: 'email' },
        { id: 'r2', label: 'Add required attribute to #user-email', type: 'attr', selector: '#user-email', attr: 'required', exists: true },
      ],
    },
    {
      id: 'm2-c2-pattern',
      moduleId: 'module-2',
      moduleTitle: 'HTML5 Forms & Validation',
      property: 'pattern',
      title: 'Regex pattern Validation',
      difficulty: 'Beginner',
      isBoss: false,
      xpReward: 100,
      mode: 'speed-recall',
      microConcept: {
        mentalModel:
          'The `pattern` attribute validates text input against a JavaScript-style regex anchored across the entire string automatically. Pair it with `title` so users see why it failed.',
        syntax: `<input type="text" pattern="[A-Za-z0-9]{4,12}" title="4-12 letters or digits" required />`,
        silentBugWarning:
          'Writing ^ and $ inside `pattern` is redundant because HTML5 wraps the entire pattern in ^(?:...)$—and adding /slashes/ around the regex breaks matching!',
      },
      starterHtml: `<form class="form-box">\n  <label for="handle">Arcade Tag (4-10 letters/numbers)</label>\n  <input id="handle" type="text" />\n</form>`,
      starterCss: `.form-box { display: grid; gap: 8px; background: #262d37; border: 1px solid #343d4b; padding: 16px; border-radius: 12px; font-family: system-ui, sans-serif; color: #e2e8f0; }\ninput { padding: 8px 12px; border-radius: 8px; border: 1px solid #343d4b; background: #1e232a; color: white; }`,
      targetHtml: `<form class="form-box">\n  <label for="handle">Arcade Tag (4-10 letters/numbers)</label>\n  <input id="handle" type="text" pattern="[A-Za-z0-9]{4,10}" title="4 to 10 alphanumeric characters" required />\n</form>`,
      targetCss: `.form-box { display: grid; gap: 8px; background: #262d37; border: 1px solid #343d4b; padding: 16px; border-radius: 12px; font-family: system-ui, sans-serif; color: #e2e8f0; }\ninput { padding: 8px 12px; border-radius: 8px; border: 1px solid #343d4b; background: #1e232a; color: white; }`,
      speedRecall: {
        timeLimitSec: 30,
        templateHtml: `<form class="form-box">\n  <label for="handle">Arcade Tag (4-10 alphanumeric)</label>\n  <input id="handle" type="text" {{SLOT_1}} {{SLOT_2}} {{SLOT_3}} />\n</form>`,
        templateCss: `.form-box { display: grid; gap: 8px; background: #262d37; border: 1px solid #343d4b; padding: 16px; border-radius: 12px; font-family: system-ui, sans-serif; color: #e2e8f0; }\ninput { padding: 8px 12px; border-radius: 8px; border: 1px solid #343d4b; background: #1e232a; color: white; }`,
        slots: [
          {
            id: 'SLOT_1',
            label: 'Regex Pattern',
            targetToken: 'pattern="[A-Za-z0-9]{4,10}"',
            options: ['pattern="[A-Za-z0-9]{4,10}"', 'regex="/[A-Z]{4}/"', 'match="alphanumeric"'],
          },
          {
            id: 'SLOT_2',
            label: 'Helper Message',
            targetToken: 'title="4 to 10 alphanumeric characters"',
            options: ['title="4 to 10 alphanumeric characters"', 'alt="4 to 10 chars"', 'error="Invalid"'],
          },
          {
            id: 'SLOT_3',
            label: 'Mandatory Flag',
            targetToken: 'required',
            options: ['required', 'must-fill', 'validate="true"'],
          },
        ],
      },
      validationRules: [
        { id: 'r1', label: 'Set pattern="[A-Za-z0-9]{4,10}"', type: 'attr', selector: '#handle', attr: 'pattern', expected: '[A-Za-z0-9]{4,10}' },
        { id: 'r2', label: 'Provide helpful title attribute', type: 'attr', selector: '#handle', attr: 'title', notEmpty: true },
        { id: 'r3', label: 'Mark input required', type: 'attr', selector: '#handle', attr: 'required', exists: true },
      ],
    },
    {
      id: 'm2-c3-novalidate',
      moduleId: 'module-2',
      moduleTitle: 'HTML5 Forms & Validation',
      property: 'novalidate',
      title: 'Custom JS Validation with novalidate',
      difficulty: 'Beginner',
      isBoss: false,
      xpReward: 100,
      mode: 'bug-hunter',
      bugPrompt:
        'A form uses custom React validation UI, but the browser still pops up native tooltip bubbles on submit—and one submit button lacks type="submit".',
      microConcept: {
        mentalModel:
          'Adding `novalidate` on <form> disables the browser’s default validation popups while keeping semantic `required` / `type` attributes intact for CSS :invalid and JS checkValidity().',
        syntax: `<form novalidate>\n  <input type="email" required />\n</form>`,
        silentBugWarning:
          'Deleting `required` instead of adding `novalidate` strips away accessibility metadata and CSS :valid/:invalid hooks.',
      },
      starterHtml: `<form class="custom-form">\n  <label for="work-email">Work Email</label>\n  <input id="work-email" type="email" required placeholder="dev@studio.io" />\n  <button class="submit-btn">Verify in JS</button>\n</form>`,
      starterCss: `.custom-form { display: grid; gap: 10px; background: #262d37; border: 1px solid #343d4b; padding: 16px; border-radius: 12px; font-family: system-ui, sans-serif; color: #e2e8f0; }\ninput { padding: 8px 12px; border-radius: 8px; border: 1px solid #343d4b; background: #1e232a; color: white; }\n.submit-btn { padding: 9px 14px; border-radius: 8px; border: 0; background: #14b8a6; color: #0f172a; font-weight: 700; }`,
      targetHtml: `<form class="custom-form" novalidate>\n  <label for="work-email">Work Email</label>\n  <input id="work-email" type="email" required placeholder="dev@studio.io" />\n  <button class="submit-btn" type="submit">Verify in JS</button>\n</form>`,
      targetCss: `.custom-form { display: grid; gap: 10px; background: #262d37; border: 1px solid #343d4b; padding: 16px; border-radius: 12px; font-family: system-ui, sans-serif; color: #e2e8f0; }\ninput { padding: 8px 12px; border-radius: 8px; border: 1px solid #343d4b; background: #1e232a; color: white; }\n.submit-btn { padding: 9px 14px; border-radius: 8px; border: 0; background: #14b8a6; color: #0f172a; font-weight: 700; }`,
      validationRules: [
        { id: 'r1', label: 'Add novalidate to <form>', type: 'attr', selector: 'form.custom-form', attr: 'novalidate', exists: true },
        { id: 'r2', label: 'Keep required on #work-email', type: 'attr', selector: '#work-email', attr: 'required', exists: true },
        { id: 'r3', label: 'Explicitly set type="submit" on button', type: 'attr', selector: 'button.submit-btn', attr: 'type', expected: 'submit' },
      ],
    },
    {
      id: 'm2-c4-type-min-max',
      moduleId: 'module-2',
      moduleTitle: 'HTML5 Forms & Validation',
      property: 'type-min-max',
      title: 'Numeric Bounds (type, min, max, step)',
      difficulty: 'Beginner',
      isBoss: false,
      xpReward: 100,
      mode: 'target-match',
      microConcept: {
        mentalModel:
          'Input `type="number"` paired with `min`, `max`, and `step` enforces numeric ranges natively and opens the numeric keypad on mobile devices.',
        syntax: `<input type="number" min="1" max="10" step="1" value="3" />`,
        silentBugWarning:
          'Using type="text" with placeholder="1-10" allows letters, negative numbers, and decimals to pass validation.',
      },
      starterHtml: `<form class="qty-form">\n  <label for="team-size">Squad Size (2 to 8 players)</label>\n  <input id="team-size" type="text" value="4" />\n</form>`,
      starterCss: `.qty-form { display: grid; gap: 8px; background: #262d37; border: 1px solid #343d4b; padding: 16px; border-radius: 12px; font-family: system-ui, sans-serif; color: #e2e8f0; }\ninput { padding: 8px 12px; border-radius: 8px; border: 1px solid #343d4b; background: #1e232a; color: white; width: 120px; }`,
      targetHtml: `<form class="qty-form">\n  <label for="team-size">Squad Size (2 to 8 players)</label>\n  <input id="team-size" type="number" min="2" max="8" step="1" value="4" />\n</form>`,
      targetCss: `.qty-form { display: grid; gap: 8px; background: #262d37; border: 1px solid #343d4b; padding: 16px; border-radius: 12px; font-family: system-ui, sans-serif; color: #e2e8f0; }\ninput { padding: 8px 12px; border-radius: 8px; border: 1px solid #343d4b; background: #1e232a; color: white; width: 120px; }`,
      sliders: [],
      validationRules: [
        { id: 'r1', label: 'Set type="number" on #team-size', type: 'attr', selector: '#team-size', attr: 'type', expected: 'number' },
        { id: 'r2', label: 'Set min="2"', type: 'attr', selector: '#team-size', attr: 'min', expected: '2' },
        { id: 'r3', label: 'Set max="8"', type: 'attr', selector: '#team-size', attr: 'max', expected: '8' },
        { id: 'r4', label: 'Set step="1"', type: 'attr', selector: '#team-size', attr: 'step', expected: '1' },
      ],
    },
    {
      id: 'm2-c5-autocomplete',
      moduleId: 'module-2',
      moduleTitle: 'HTML5 Forms & Validation',
      property: 'autocomplete',
      title: 'Password Manager autocomplete Tokens',
      difficulty: 'Beginner',
      isBoss: false,
      xpReward: 100,
      mode: 'speed-recall',
      microConcept: {
        mentalModel:
          'Semantic `autocomplete` tokens ("email", "new-password", "current-password") tell browsers and password managers exactly which credential to autofill or generate.',
        syntax: `<input type="email" autocomplete="email" />\n<input type="password" autocomplete="new-password" />`,
        silentBugWarning:
          'Omitting `autocomplete="new-password"` on signup forms makes password managers overwrite the user’s existing login password instead of suggesting a fresh one.',
      },
      starterHtml: `<form class="signup-box">\n  <input id="reg-email" type="email" placeholder="Email" />\n  <input id="reg-pass" type="password" placeholder="Create password" />\n</form>`,
      starterCss: `.signup-box { display: grid; gap: 10px; background: #262d37; border: 1px solid #343d4b; padding: 16px; border-radius: 12px; }\ninput { padding: 9px 12px; border-radius: 8px; border: 1px solid #343d4b; background: #1e232a; color: white; }`,
      targetHtml: `<form class="signup-box">\n  <input id="reg-email" type="email" autocomplete="email" placeholder="Email" />\n  <input id="reg-pass" type="password" autocomplete="new-password" placeholder="Create password" />\n</form>`,
      targetCss: `.signup-box { display: grid; gap: 10px; background: #262d37; border: 1px solid #343d4b; padding: 16px; border-radius: 12px; }\ninput { padding: 9px 12px; border-radius: 8px; border: 1px solid #343d4b; background: #1e232a; color: white; }`,
      speedRecall: {
        timeLimitSec: 30,
        templateHtml: `<form class="signup-box">\n  <input id="reg-email" type="email" {{SLOT_1}} placeholder="Email" />\n  <input id="reg-pass" type="password" {{SLOT_2}} placeholder="Create password" />\n</form>`,
        templateCss: `.signup-box { display: grid; gap: 10px; background: #262d37; border: 1px solid #343d4b; padding: 16px; border-radius: 12px; }\ninput { padding: 9px 12px; border-radius: 8px; border: 1px solid #343d4b; background: #1e232a; color: white; }`,
        slots: [
          {
            id: 'SLOT_1',
            label: 'Email Autofill Token',
            targetToken: 'autocomplete="email"',
            options: ['autocomplete="email"', 'autocomplete="off"', 'autofill="mail"'],
          },
          {
            id: 'SLOT_2',
            label: 'Signup Password Token',
            targetToken: 'autocomplete="new-password"',
            options: ['autocomplete="new-password"', 'autocomplete="current-password"', 'password-mode="new"'],
          },
        ],
      },
      validationRules: [
        { id: 'r1', label: '#reg-email has autocomplete="email"', type: 'attr', selector: '#reg-email', attr: 'autocomplete', expected: 'email' },
        { id: 'r2', label: '#reg-pass has autocomplete="new-password"', type: 'attr', selector: '#reg-pass', attr: 'autocomplete', expected: 'new-password' },
      ],
    },
    {
      id: 'm2-boss',
      moduleId: 'module-2',
      moduleTitle: 'HTML5 Forms & Validation',
      property: 'html5-forms-boss',
      title: 'BOSS: Arcade Account Gate',
      difficulty: 'Boss',
      isBoss: true,
      xpReward: 250,
      mode: 'bug-hunter',
      bugPrompt:
        'Forms Boss: Wire this registration form with proper email validation, a 4-12 char username pattern, numeric age bounds (13-99), and new-password autocomplete.',
      microConcept: {
        mentalModel:
          'Strong HTML5 forms offload format checks, numeric ranges, and password-manager hints to the browser before a single line of JS runs.',
        syntax: `<input type="email" required autocomplete="email" />\n<input type="number" min="13" max="99" required />`,
        silentBugWarning:
          'Leaving inputs as plain type="text" skips mobile keyboards, autofill hints, and native constraint APIs.',
      },
      starterHtml: `<form class="boss-form">\n  <input id="b-user" type="text" placeholder="Username (4-12 chars)" />\n  <input id="b-email" type="text" placeholder="Email" />\n  <input id="b-age" type="text" placeholder="Age (13-99)" />\n  <input id="b-pass" type="password" placeholder="Password" />\n  <button type="submit">Create Arcade ID</button>\n</form>`,
      starterCss: `.boss-form { display: grid; gap: 10px; background: #262d37; border: 1px solid #343d4b; padding: 16px; border-radius: 12px; }\ninput { padding: 9px 12px; border-radius: 8px; border: 1px solid #343d4b; background: #1e232a; color: white; }\nbutton { padding: 10px; border-radius: 8px; border: 0; background: #ff6b2b; color: white; font-weight: 700; }`,
      targetHtml: `<form class="boss-form">\n  <input id="b-user" type="text" pattern="[A-Za-z0-9]{4,12}" required placeholder="Username (4-12 chars)" />\n  <input id="b-email" type="email" required autocomplete="email" placeholder="Email" />\n  <input id="b-age" type="number" min="13" max="99" required placeholder="Age (13-99)" />\n  <input id="b-pass" type="password" autocomplete="new-password" required placeholder="Password" />\n  <button type="submit">Create Arcade ID</button>\n</form>`,
      targetCss: `.boss-form { display: grid; gap: 10px; background: #262d37; border: 1px solid #343d4b; padding: 16px; border-radius: 12px; }\ninput { padding: 9px 12px; border-radius: 8px; border: 1px solid #343d4b; background: #1e232a; color: white; }\nbutton { padding: 10px; border-radius: 8px; border: 0; background: #ff6b2b; color: white; font-weight: 700; }`,
      validationRules: [
        { id: 'r1', label: '#b-user enforces pattern="[A-Za-z0-9]{4,12}" + required', type: 'attr', selector: '#b-user', attr: 'pattern', expected: '[A-Za-z0-9]{4,12}' },
        { id: 'r2', label: '#b-email has type="email" and autocomplete="email"', type: 'attr', selector: '#b-email', attr: 'type', expected: 'email' },
        { id: 'r3', label: '#b-email has required', type: 'attr', selector: '#b-email', attr: 'required', exists: true },
        { id: 'r4', label: '#b-age uses type="number" with min="13" and max="99"', type: 'attr', selector: '#b-age', attr: 'min', expected: '13' },
        { id: 'r5', label: '#b-age enforces max="99"', type: 'attr', selector: '#b-age', attr: 'max', expected: '99' },
        { id: 'r6', label: '#b-pass sets autocomplete="new-password"', type: 'attr', selector: '#b-pass', attr: 'autocomplete', expected: 'new-password' },
      ],
    },
  ],
};
