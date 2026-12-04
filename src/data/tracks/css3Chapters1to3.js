export const css3Chapters1to3 = [
  {
    id: 'css-ch1',
    number: 1,
    title: 'Colors & Text',
    subtitle: 'Foreground/background colors, typography scale, line-height & alignment',
    lessons: [
      {
        id: 'css-color-bg',
        trackId: 'css3',
        chapterId: 'css-ch1',
        chapterNumber: 1,
        chapterTitle: 'Colors & Text',
        tagOrProperty: 'color & background-color',
        title: 'color & background-color',
        shortDesc: 'Controls text foreground color and surface fill with readable contrast.',
        theory: {
          whatIsIt:
            '`color` paints the text foreground of an element, while `background-color` fills its padding + content box. Always maintain strong contrast (at least 4.5:1) so text stays crisp.',
          analogy:
            '`background-color` is the painted wall; `color` is the neon sign mounted on it.',
          explainerType: 'color-text',
          explainerProps: { mode: 'colors' },
          attributesTable: [
            { name: 'Hex (#FF6B2B)', description: '6-digit hexadecimal RGB color code.', example: 'color: #FF6B2B;' },
            { name: 'RGB / RGBA', description: 'Red, Green, Blue channels plus optional alpha opacity.', example: 'background-color: rgba(20, 184, 166, 0.2);' },
          ],
          codeExample: {
            html: `<div class="pill">Teal Surface + Dark Text</div>`,
            css: `.pill {\n  background-color: #14b8a6;\n  color: #0f172a;\n  padding: 12px 18px;\n  border-radius: 10px;\n  font-weight: 800;\n  font-family: system-ui, sans-serif;\n}`,
          },
        },
        challenge: {
          id: 'css-color-bg',
          moduleId: 'css-ch1',
          moduleTitle: 'Colors & Text',
          language: 'CSS3',
          property: 'color & background-color',
          title: 'Fix Low-Contrast Button Colors',
          difficulty: 'Beginner',
          isBoss: false,
          xpReward: 100,
          mode: 'bug-hunter',
          bugPrompt: 'Dark text on a dark #1e232a background is barely readable! Switch .cta background-color to #14b8a6 and text color to #0f172a.',
          microConcept: {
            mentalModel: 'Pair light/bright background-color with dark text color (or dark surface with light text).',
            syntax: '.cta { background-color: #14b8a6; color: #0f172a; }',
            silentBugWarning: 'Low contrast fails WCAG accessibility and washes out on mobile screens in sunlight.',
          },
          starterHtml: `<button class="cta">Launch Sandbox</button>`,
          starterCss: `.cta {\n  background-color: #1e232a;\n  color: #334155;\n  padding: 12px 20px;\n  border-radius: 10px;\n  border: 0;\n  font-weight: 800;\n}`,
          targetHtml: `<button class="cta">Launch Sandbox</button>`,
          targetCss: `.cta {\n  background-color: #14b8a6;\n  color: #0f172a;\n  padding: 12px 20px;\n  border-radius: 10px;\n  border: 0;\n  font-weight: 800;\n}`,
          validationRules: [
            { id: 'r1', label: 'Set background-color to #14b8a6', type: 'css', selector: '.cta', property: 'backgroundColor', expected: 'rgb(20, 184, 166)' },
            { id: 'r2', label: 'Set text color to #0f172a', type: 'css', selector: '.cta', property: 'color', expected: 'rgb(15, 23, 42)' },
          ],
        },
      },
      {
        id: 'css-font-size',
        trackId: 'css3',
        chapterId: 'css-ch1',
        chapterNumber: 1,
        chapterTitle: 'Colors & Text',
        tagOrProperty: 'font-size & font-family',
        title: 'font-size & font-family',
        shortDesc: 'Sets type scale and font stack (sans-serif vs. monospace code).',
        theory: {
          whatIsIt:
            '`font-size` sets text height (`px`, `rem`), while `font-family` lists preferred fonts in fallback order (e.g. `monospace` for code blocks, `system-ui, sans-serif` for UI).',
          analogy:
            '`font-family` is a backup roster: if the first font isn’t installed, the browser falls back to the next one.',
          explainerType: 'color-text',
          explainerProps: { mode: 'fonts' },
          attributesTable: [
            { name: 'font-size', description: 'Sets text height (16px = 1rem default body size).', example: 'font-size: 20px;' },
            { name: 'font-family', description: 'Comma-separated font stack ending in a generic family.', example: 'font-family: "JetBrains Mono", monospace;' },
          ],
          codeExample: {
            html: `<code class="snippet">display: grid;</code>`,
            css: `.snippet {\n  display: inline-block;\n  padding: 10px 16px;\n  background: #262d37;\n  color: #14b8a6;\n  font-family: monospace;\n  font-size: 18px;\n  border-radius: 8px;\n}`,
          },
        },
        challenge: {
          id: 'css-font-size',
          moduleId: 'css-ch1',
          moduleTitle: 'Colors & Text',
          language: 'CSS3',
          property: 'font-size & font-family',
          title: 'Scale Typography with Sliders',
          difficulty: 'Beginner',
          isBoss: false,
          xpReward: 100,
          mode: 'target-match',
          microConcept: {
            mentalModel: 'Use font-size for visual hierarchy and always end font-family with a generic fallback like sans-serif or monospace.',
            syntax: '.headline { font-size: 24px; font-family: monospace; }',
            silentBugWarning: 'Using tiny <12px font-size on body copy makes paragraphs exhausting to read.',
          },
          starterHtml: `<div class="headline">CSS3 Typography</div>`,
          starterCss: `.headline {\n  background: #262d37;\n  color: #f8fafc;\n  padding: 14px 18px;\n  border-radius: 10px;\n  font-family: monospace;\n  font-size: 14px;\n}`,
          targetHtml: `<div class="headline">CSS3 Typography</div>`,
          targetCss: `.headline {\n  background: #262d37;\n  color: #f8fafc;\n  padding: 14px 18px;\n  border-radius: 10px;\n  font-family: monospace;\n  font-size: 24px;\n}`,
          sliders: [
            { id: 'fs', label: 'Font Size (px)', prop: 'font-size', selector: '.headline', min: 12, max: 36, step: 2, unit: 'px', defaultValue: 14 },
          ],
          validationRules: [
            { id: 'r1', label: 'Set font-size: 24px on .headline', type: 'cssPx', selector: '.headline', property: 'fontSize', expected: 24, tolerance: 1 },
          ],
        },
      },
      {
        id: 'css-weight-lineheight',
        trackId: 'css3',
        chapterId: 'css-ch1',
        chapterNumber: 1,
        chapterTitle: 'Colors & Text',
        tagOrProperty: 'font-weight & line-height',
        title: 'font-weight & line-height',
        shortDesc: 'Controls stroke boldness (400–800) and vertical line breathing room.',
        theory: {
          whatIsIt:
            '`font-weight` ranges from `400` (normal) to `700`/`800` (bold). Unitless `line-height` (like `1.6`) multiplies the font size so multi-line paragraphs stay airy and readable.',
          analogy:
            '`line-height` is the vertical spacing between ruled notebook lines—`1.0` cramps letters together; `1.6` lets them breathe.',
          explainerType: 'color-text',
          explainerProps: { mode: 'lineHeight' },
          attributesTable: [
            { name: 'font-weight', description: '400 = normal, 600 = semibold, 700 = bold, 800 = extrabold.', example: 'font-weight: 700;' },
            { name: 'line-height', description: 'Unitless multiplier (1.5–1.7 recommended for body text).', example: 'line-height: 1.6;' },
          ],
          codeExample: {
            html: `<p class="copy">Clean typography uses unitless line-height so nested headings scale naturally.</p>`,
            css: `.copy {\n  background: #262d37;\n  padding: 14px;\n  border-radius: 10px;\n  font-weight: 600;\n  line-height: 1.6;\n}`,
          },
        },
        challenge: {
          id: 'css-weight-lineheight',
          moduleId: 'css-ch1',
          moduleTitle: 'Colors & Text',
          language: 'CSS3',
          property: 'font-weight & line-height',
          title: 'Snap Bold Weight & Airy Line-Height',
          difficulty: 'Beginner',
          isBoss: false,
          xpReward: 100,
          mode: 'speed-recall',
          microConcept: {
            mentalModel: 'Use unitless line-height (like 1.6) so child elements calculate spacing proportionally.',
            syntax: '.card-title { font-weight: 700; line-height: 1.5; }',
            silentBugWarning: 'Fixed pixel line-height (e.g. 20px) causes giant text to collide vertically if font-size grows.',
          },
          starterHtml: `<div class="note">Readability matters!</div>`,
          starterCss: `.note { background: #262d37; padding: 14px; border-radius: 10px; font-size: 16px; }`,
          targetHtml: `<div class="note">Readability matters!</div>`,
          targetCss: `.note { background: #262d37; padding: 14px; border-radius: 10px; font-size: 16px; font-weight: 700; line-height: 1.6; }`,
          speedRecall: {
            timeLimitSec: 30,
            templateHtml: `<div class="note">Readability matters!</div>`,
            templateCss: `.note {\n  background: #262d37; padding: 14px; border-radius: 10px; font-size: 16px;\n  {{SLOT_1}}\n  {{SLOT_2}}\n}`,
            slots: [
              { id: 'SLOT_1', label: 'Bold Stroke', targetToken: 'font-weight: 700;', options: ['font-weight: 700;', 'text-bold: true;', 'weight: heavy;'] },
              { id: 'SLOT_2', label: 'Unitless Line Height', targetToken: 'line-height: 1.6;', options: ['line-height: 1.6;', 'line-gap: 1.6;', 'height-line: 1.6;'] },
            ],
          },
          validationRules: [
            { id: 'r1', label: 'Set font-weight: 700', type: 'css', selector: '.note', property: 'fontWeight', expected: '700' },
            { id: 'r2', label: 'Set line-height: 1.6 (25.6px at 16px font)', type: 'cssPx', selector: '.note', property: 'lineHeight', expected: 25.6, tolerance: 1 },
          ],
        },
      },
      {
        id: 'css-text-align',
        trackId: 'css3',
        chapterId: 'css-ch1',
        chapterNumber: 1,
        chapterTitle: 'Colors & Text',
        tagOrProperty: 'text-align & text-decoration',
        title: 'text-align & text-decoration',
        shortDesc: 'Aligns inline text horizontally and removes default link underlines.',
        theory: {
          whatIsIt:
            '`text-align` (`left`, `center`, `right`) aligns inline text inside a block box. `text-decoration: none` strips the default underline off `<a>` buttons.',
          analogy:
            '`text-align` is your document alignment toolbar; `text-decoration: none` polishes navigation links into clean pills.',
          explainerType: 'color-text',
          explainerProps: { mode: 'align' },
          attributesTable: [
            { name: 'text-align', description: 'left | center | right | justify.', example: 'text-align: center;' },
            { name: 'text-decoration', description: 'none | underline | line-through.', example: 'text-decoration: none;' },
          ],
          codeExample: {
            html: `<div style="text-align:center;background:#262d37;padding:14px;border-radius:10px">\n  <a href="#go" style="color:#ff6b2b;font-weight:800;text-decoration:none">Centered Clean Link</a>\n</div>`,
            css: '',
          },
        },
        challenge: {
          id: 'css-text-align',
          moduleId: 'css-ch1',
          moduleTitle: 'Colors & Text',
          language: 'CSS3',
          property: 'text-align & text-decoration',
          title: 'Center Banner & Strip Link Underline',
          difficulty: 'Beginner',
          isBoss: false,
          xpReward: 100,
          mode: 'reverse-guess',
          microConcept: {
            mentalModel: 'Use text-align: center on the container and text-decoration: none on clean nav links.',
            syntax: '.banner { text-align: center; }\n.banner a { text-decoration: none; }',
            silentBugWarning: 'Putting text-align: center on an inline <a> does nothing unless it is block/inline-block with width.',
          },
          starterHtml: `<div class="banner"><a class="nav-link" href="#start">Press Start</a></div>`,
          starterCss: `.banner { background: #262d37; border: 1px solid #343d4b; padding: 16px; border-radius: 10px; }\n.nav-link { color: #ff6b2b; font-weight: 800; font-family: system-ui, sans-serif; }`,
          targetHtml: `<div class="banner"><a class="nav-link" href="#start">Press Start</a></div>`,
          targetCss: `.banner { background: #262d37; border: 1px solid #343d4b; padding: 16px; border-radius: 10px; text-align: center; }\n.nav-link { color: #ff6b2b; font-weight: 800; font-family: system-ui, sans-serif; text-decoration: none; }`,
          reverseGuess: {
            targetSelector: '.nav-link',
            targetRuleHint: 'Notice the link has no underline and sits centered as an inline-block/center combo.',
            chips: [
              { id: 'c1', property: 'text-decoration', value: 'none' },
              { id: 'c2', property: 'display', value: 'block' },
              { id: 'c3', property: 'text-align', value: 'center' },
              { id: 'c4', property: 'font-style', value: 'italic' },
            ],
            requiredDeclarations: [
              { property: 'text-decoration', value: 'none' },
              { property: 'display', value: 'block' },
              { property: 'text-align', value: 'center' },
            ],
          },
          validationRules: [
            { id: 'r1', label: 'Center align .nav-link text', type: 'css', selector: '.nav-link', property: 'textAlign', expected: 'center' },
            { id: 'r2', label: 'Remove underline via text-decoration: none', type: 'css', selector: '.nav-link', property: 'textDecorationLine', expected: 'none' },
          ],
        },
      },
    ],
  },
  {
    id: 'css-ch2',
    number: 2,
    title: 'Box Model & Sizing',
    subtitle: 'border-box geometry, padding vs. border, margin collapse & overflow',
    lessons: [
      {
        id: 'm3-c1-box-sizing',
        trackId: 'css3',
        chapterId: 'css-ch2',
        chapterNumber: 2,
        chapterTitle: 'Box Model & Sizing',
        tagOrProperty: 'box-sizing: border-box',
        title: 'box-sizing: border-box',
        shortDesc: 'Keeps padding and border inside your declared width instead of expanding it.',
        theory: {
          whatIsIt:
            'By default (`content-box`), CSS adds `padding` and `border` ON TOP of `width`, making a `240px` card swell to `288px`! Setting `box-sizing: border-box` locks the total outer box to `240px`.',
          analogy:
            'Think of buying a 12-inch picture frame: `border-box` measures the outer frame; `content-box` adds the frame thickness outside 12 inches.',
          explainerType: 'box-model',
          explainerProps: { mode: 'border-box' },
          attributesTable: [
            { name: 'content-box (default)', description: 'Total width = width + padding + border.', example: 'box-sizing: content-box;' },
            { name: 'border-box', description: 'Total width = width (padding & border shrink inward).', example: 'box-sizing: border-box;' },
          ],
          codeExample: {
            html: `<div class="box">Locked at 240px outer width!</div>`,
            css: `.box {\n  box-sizing: border-box;\n  width: 240px;\n  padding: 20px;\n  border: 4px solid #14b8a6;\n  background: #262d37;\n  border-radius: 10px;\n}`,
          },
        },
      },
      {
        id: 'm3-c3-padding-vs-border',
        trackId: 'css3',
        chapterId: 'css-ch2',
        chapterNumber: 2,
        chapterTitle: 'Box Model & Sizing',
        tagOrProperty: 'padding & border',
        title: 'padding vs. border',
        shortDesc: 'Inner background cushion (padding) vs. outer edge frame (border).',
        theory: {
          whatIsIt:
            '`padding` creates space INSIDE an element’s background around its content, while `border` draws a visible stroke around that padding.',
          analogy:
            'In a framed photo, `padding` is the inner matte board and `border` is the wooden frame.',
          explainerType: 'box-model',
          explainerProps: { mode: 'padding-border' },
          attributesTable: [
            { name: 'padding: 16px;', description: 'Adds 16px internal cushion on all 4 sides.', example: 'padding: 12px 24px;' },
            { name: 'border: 4px solid #14b8a6;', description: 'Width, style, and color shorthand.', example: 'border: 2px solid #FF6B2B;' },
          ],
          codeExample: {
            html: `<button class="btn">Padded &amp; Framed</button>`,
            css: `.btn {\n  padding: 16px 24px;\n  border: 4px solid #14b8a6;\n  background: #262d37;\n  color: white;\n  border-radius: 10px;\n  font-weight: 700;\n}`,
          },
        },
      },
      {
        id: 'm3-c2-margin-collapse',
        trackId: 'css3',
        chapterId: 'css-ch2',
        chapterNumber: 2,
        chapterTitle: 'Box Model & Sizing',
        tagOrProperty: 'margin & gap',
        title: 'Margin Collapse & Flex gap',
        shortDesc: 'Why adjacent vertical margins merge—and how Flex/Grid gap solves it.',
        theory: {
          whatIsIt:
            'In standard block layout, vertical margins between two siblings overlap (collapse) into the single larger margin (`24px` + `24px` = `24px`, not `48px`). Flex and Grid containers disable margin collapse and offer predictable `gap`.',
          analogy:
            'Two people each demanding 1 meter of personal space only stand 1 meter apart, not 2 meters.',
          explainerType: 'box-model',
          explainerProps: { mode: 'margin' },
          attributesTable: [
            { name: 'margin-inline: auto;', description: 'Horizontally centers a fixed/max-width block.', example: 'margin-inline: auto;' },
            { name: 'gap: 24px;', description: 'Consistent spacing between Flex/Grid children.', example: 'display: flex; flex-direction: column; gap: 24px;' },
          ],
          codeExample: {
            html: `<div class="stack"><div>Card A</div><div>Card B</div></div>`,
            css: `.stack {\n  display: flex;\n  flex-direction: column;\n  gap: 24px;\n}\n.stack > div { background: #262d37; padding: 12px; border-radius: 8px; }`,
          },
        },
      },
      {
        id: 'm3-c4-overflow',
        trackId: 'css3',
        chapterId: 'css-ch2',
        chapterNumber: 2,
        chapterTitle: 'Box Model & Sizing',
        tagOrProperty: 'overflow & max-width',
        title: 'overflow & max-width',
        shortDesc: 'Clips overflowing corners, adds scrollbars, and caps fluid width.',
        theory: {
          whatIsIt:
            '`overflow: hidden` clips child content at rounded `border-radius` corners, `overflow: auto` adds scrollbars only when needed, and `max-width` keeps containers responsive.',
          analogy:
            '`overflow: hidden` is a cookie cutter trimming dough at the rounded border edge.',
          explainerType: 'image-box',
          explainerProps: { mode: 'overflow' },
          attributesTable: [
            { name: 'overflow: hidden', description: 'Clips overflowing children cleanly.', example: 'overflow: hidden;' },
            { name: 'overflow: auto', description: 'Shows scrollbars only when content exceeds height.', example: 'overflow: auto;' },
          ],
          codeExample: {
            html: `<div class="scroll-box">Line 1<br/>Line 2<br/>Line 3<br/>Line 4<br/>Line 5</div>`,
            css: `.scroll-box {\n  height: 76px;\n  overflow: auto;\n  padding: 10px;\n  background: #262d37;\n  border: 2px solid #14b8a6;\n  border-radius: 10px;\n}`,
          },
        },
      },
    ],
  },
  {
    id: 'css-ch3',
    number: 3,
    title: 'Positioning & Stacking',
    subtitle: 'relative anchors, absolute offsets, fixed/sticky & z-index layers',
    lessons: [
      {
        id: 'm4-c1-relative',
        trackId: 'css3',
        chapterId: 'css-ch3',
        chapterNumber: 3,
        chapterTitle: 'Positioning & Stacking',
        tagOrProperty: 'position: relative',
        title: 'position: relative',
        shortDesc: 'Turns a parent card into the coordinate anchor for absolute badges.',
        theory: {
          whatIsIt:
            '`position: relative` keeps an element in normal layout flow while establishing a containing block so `position: absolute` children stay pinned inside it instead of flying to the viewport edge.',
          analogy:
            'Setting `position: relative` on a card puts a fence around it so corner badges stay inside the yard.',
          explainerType: 'position-stage',
          explainerProps: { mode: 'relative' },
          attributesTable: [
            { name: 'position: relative', description: 'Creates containing block for absolute descendants.', example: '.card { position: relative; }' },
          ],
          codeExample: {
            html: `<div class="card"><span class="badge">NEW</span>Card Content</div>`,
            css: `.card { position: relative; padding: 20px; background: #262d37; border-radius: 12px; }\n.badge { position: absolute; top: 10px; right: 10px; background: #ff6b2b; padding: 2px 8px; border-radius: 999px; font-size: 11px; }`,
          },
        },
      },
      {
        id: 'm4-c2-absolute',
        trackId: 'css3',
        chapterId: 'css-ch3',
        chapterNumber: 3,
        chapterTitle: 'Positioning & Stacking',
        tagOrProperty: 'position: absolute',
        title: 'position: absolute',
        shortDesc: 'Pins badges, icons, and overlays to exact top/right/bottom/left offsets.',
        theory: {
          whatIsIt:
            '`position: absolute` removes an element from normal document flow and positions it at exact `top`, `right`, `bottom`, or `left` coordinates relative to its nearest positioned ancestor.',
          analogy:
            'It is like sticking a corner label onto a framed photo—it floats above the normal content without pushing text aside.',
          explainerType: 'position-stage',
          explainerProps: { mode: 'absolute' },
          attributesTable: [
            { name: 'top / right / bottom / left', description: 'Offsets from the nearest positioned parent edge.', example: 'top: 12px; right: 12px;' },
          ],
          codeExample: {
            html: `<div class="tile"><span class="dot"></span>Avatar</div>`,
            css: `.tile { position: relative; width: 120px; height: 80px; background: #262d37; border-radius: 12px; display: grid; place-items: center; }\n.dot { position: absolute; top: 10px; right: 10px; width: 14px; height: 14px; border-radius: 999px; background: #14b8a6; }`,
          },
        },
      },
      {
        id: 'm4-c4-sticky',
        trackId: 'css3',
        chapterId: 'css-ch3',
        chapterNumber: 3,
        chapterTitle: 'Positioning & Stacking',
        tagOrProperty: 'position: sticky & fixed',
        title: 'position: sticky & fixed',
        shortDesc: 'Creates sticky section headers (with top offset) and floating viewport buttons.',
        theory: {
          whatIsIt:
            '`position: sticky` scrolls normally until hitting a threshold like `top: 0`, then pins inside its container. `position: fixed` stays locked to the browser viewport.',
          analogy:
            '`sticky` is a bookmark tab stopping at the top of its folder; `fixed` is a permanent HUD overlay on your screen.',
          explainerType: 'position-stage',
          explainerProps: { mode: 'sticky' },
          attributesTable: [
            { name: 'position: sticky; top: 0;', description: 'Sticks to the top edge while parent scrolls.', example: 'position: sticky; top: 0;' },
            { name: 'position: fixed;', description: 'Pins permanently to the viewport.', example: 'position: fixed; bottom: 16px; right: 16px;' },
          ],
          codeExample: {
            html: `<div class="feed"><div class="bar">Sticky Header</div><div style="height:180px;padding:12px">Scroll down...</div></div>`,
            css: `.feed { height: 110px; overflow-y: auto; border: 1px solid #343d4b; border-radius: 10px; }\n.bar { position: sticky; top: 0; background: #262d37; color: #14b8a6; padding: 8px 12px; font-weight: 700; }`,
          },
        },
      },
      {
        id: 'm4-c5-z-index',
        trackId: 'css3',
        chapterId: 'css-ch3',
        chapterNumber: 3,
        chapterTitle: 'Positioning & Stacking',
        tagOrProperty: 'z-index',
        title: 'z-index & Stacking Contexts',
        shortDesc: 'Controls front-to-back layer order (and why static elements ignore it).',
        theory: {
          whatIsIt:
            '`z-index` controls which overlapping element paints on top—higher numbers sit closer to the user. Crucially, `z-index` ONLY works on positioned (`relative`/`absolute`/`fixed`/`sticky`) or Flex/Grid items.',
          analogy:
            'Think of `z-index` as floor numbers in a glass elevator—if an element stays `position: static`, it isn’t even in the elevator!',
          explainerType: 'position-stage',
          explainerProps: { mode: 'z-index' },
          attributesTable: [
            { name: 'z-index: 10;', description: 'Higher integer paints above lower siblings in the same stacking context.', example: 'position: relative; z-index: 10;' },
          ],
          codeExample: {
            html: `<div class="a">z-index: 10</div><div class="b">z-index: 2</div>`,
            css: `.a { position: relative; z-index: 10; background: #ff6b2b; padding: 14px; border-radius: 8px; width: 140px; }\n.b { position: relative; z-index: 2; top: -18px; left: 30px; background: #14b8a6; color: #0f172a; padding: 14px; border-radius: 8px; width: 140px; }`,
          },
        },
      },
    ],
  },
];
