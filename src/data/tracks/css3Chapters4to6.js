export const css3Chapters4to6 = [
  {
    id: 'css-ch4',
    number: 4,
    title: 'Flexbox Layout',
    subtitle: '1D rows & columns, axis alignment, wrapping & fluid item growth',
    lessons: [
      {
        id: 'm5-c1-display-flex',
        trackId: 'css3',
        chapterId: 'css-ch4',
        chapterNumber: 4,
        chapterTitle: 'Flexbox Layout',
        tagOrProperty: 'display: flex',
        title: 'display: flex',
        shortDesc: 'Turns block children into a flexible horizontal row (or vertical column).',
        theory: {
          whatIsIt:
            'Adding `display: flex` to a parent container places its direct children side-by-side on the main horizontal axis and unlocks alignment and `gap` superpowers.',
          analogy:
            'Instead of stacking boxes vertically like bricks, `display: flex` puts them on a horizontal conveyor belt.',
          explainerType: 'flex-stage',
          explainerProps: { mode: 'display' },
          attributesTable: [
            { name: 'display: flex;', description: 'Activates Flexbox formatting context for direct children.', example: 'display: flex; gap: 12px;' },
            { name: 'flex-direction', description: 'row (default) | column | row-reverse.', example: 'flex-direction: column;' },
          ],
          codeExample: {
            html: `<div class="row"><span>HTML5</span><span>CSS3</span><span>Grid</span></div>`,
            css: `.row { display: flex; gap: 12px; background: #262d37; padding: 14px; border-radius: 10px; }\n.row span { background: #ff6b2b; padding: 8px 12px; border-radius: 8px; font-weight: 700; }`,
          },
        },
      },
      {
        id: 'm5-c2-justify-content',
        trackId: 'css3',
        chapterId: 'css-ch4',
        chapterNumber: 4,
        chapterTitle: 'Flexbox Layout',
        tagOrProperty: 'justify-content',
        title: 'justify-content',
        shortDesc: 'Distributes free space along the main axis (start, center, space-between).',
        theory: {
          whatIsIt:
            '`justify-content` controls how flex items spread across the main axis: packed at `flex-start`, grouped in `center`, or pushed to opposite edges via `space-between`.',
          analogy:
            'Think of sliding beads along a horizontal rod—`space-between` pushes the first and last beads to the outer ends.',
          explainerType: 'flex-stage',
          explainerProps: { mode: 'justify' },
          attributesTable: [
            { name: 'flex-start / center / flex-end', description: 'Packs items at start, middle, or end.', example: 'justify-content: center;' },
            { name: 'space-between', description: 'Puts all leftover space evenly BETWEEN items.', example: 'justify-content: space-between;' },
          ],
          codeExample: {
            html: `<div class="nav"><span>LOGO</span><span>400 XP</span></div>`,
            css: `.nav { display: flex; justify-content: space-between; align-items: center; padding: 14px; background: #262d37; border-radius: 10px; font-weight: 800; }`,
          },
        },
      },
      {
        id: 'm5-c3-align-items',
        trackId: 'css3',
        chapterId: 'css-ch4',
        chapterNumber: 4,
        chapterTitle: 'Flexbox Layout',
        tagOrProperty: 'align-items',
        title: 'align-items',
        shortDesc: 'Aligns flex items vertically (or across the cross axis).',
        theory: {
          whatIsIt:
            '`align-items` aligns items perpendicular to the main axis. By default it is `stretch` (pulling items to full container height); `center` centers them cleanly vertically.',
          analogy:
            'If `justify-content` slides beads left-to-right, `align-items` lifts them up-and-down to sit on the centerline.',
          explainerType: 'flex-stage',
          explainerProps: { mode: 'align' },
          attributesTable: [
            { name: 'align-items: center;', description: 'Vertically centers items inside a flex row.', example: 'align-items: center;' },
            { name: 'align-items: stretch;', description: 'Default—stretches auto-height items to match tallest sibling.', example: 'align-items: stretch;' },
          ],
          codeExample: {
            html: `<div class="bar"><span class="badge">LIVE</span><span>Match Ready</span></div>`,
            css: `.bar { display: flex; align-items: center; gap: 12px; height: 90px; padding: 0 16px; background: #262d37; border-radius: 10px; }\n.badge { background: #14b8a6; color: #0f172a; padding: 4px 10px; border-radius: 999px; font-weight: 800; }`,
          },
        },
      },
      {
        id: 'm5-c4-flex-wrap-gap',
        trackId: 'css3',
        chapterId: 'css-ch4',
        chapterNumber: 4,
        chapterTitle: 'Flexbox Layout',
        tagOrProperty: 'flex-wrap & gap',
        title: 'flex-wrap & gap',
        shortDesc: 'Allows crowded items to wrap cleanly onto multiple spaced rows.',
        theory: {
          whatIsIt:
            'Flexbox defaults to `nowrap`, squishing items onto a single line. Setting `flex-wrap: wrap` + `gap: 10px` lets tag pills flow onto new lines automatically.',
          analogy:
            'Just like word wrap in a text editor—words jump to the next line instead of poking off the right edge.',
          explainerType: 'flex-stage',
          explainerProps: { mode: 'wrap' },
          attributesTable: [
            { name: 'flex-wrap: wrap;', description: 'Wraps overflowing flex items onto new lines.', example: 'flex-wrap: wrap;' },
            { name: 'gap: 10px;', description: 'Adds both row and column gutters cleanly.', example: 'gap: 10px;' },
          ],
          codeExample: {
            html: `<div class="cloud"><span>Flex</span><span>Grid</span><span>Box Model</span><span>SVG</span></div>`,
            css: `.cloud { width: 200px; display: flex; flex-wrap: wrap; gap: 8px; padding: 12px; background: #262d37; border-radius: 10px; }\n.cloud span { background: #1e232a; color: #14b8a6; padding: 6px 10px; border-radius: 8px; font-size: 12px; }`,
          },
        },
      },
      {
        id: 'm5-c5-flex-grow',
        trackId: 'css3',
        chapterId: 'css-ch4',
        chapterNumber: 4,
        chapterTitle: 'Flexbox Layout',
        tagOrProperty: 'flex-grow & flex-shrink',
        title: 'flex-grow & flex-shrink',
        shortDesc: 'Expands main search inputs (flex-grow: 1) while locking fixed icons (flex-shrink: 0).',
        theory: {
          whatIsIt:
            '`flex-grow: 1` lets a child stretch to eat leftover space, while `flex-shrink: 0` protects fixed-size icons or avatars from getting squashed when space gets tight.',
          analogy:
            'In a search bar, the magnifying-glass icon stays fixed (`flex-shrink: 0`) while the text input stretches (`flex-grow: 1`).',
          explainerType: 'flex-stage',
          explainerProps: { mode: 'grow' },
          attributesTable: [
            { name: 'flex-grow: 1;', description: 'Absorbs remaining horizontal free space.', example: '.input { flex-grow: 1; }' },
            { name: 'flex-shrink: 0;', description: 'Prevents fixed icons/buttons from shrinking.', example: '.icon { flex-shrink: 0; }' },
          ],
          codeExample: {
            html: `<div class="search"><div class="ico">🔍</div><div class="field">Search...</div></div>`,
            css: `.search { display: flex; gap: 10px; padding: 10px; background: #262d37; border-radius: 10px; }\n.ico { width: 32px; height: 32px; flex-shrink: 0; background: #ff6b2b; border-radius: 8px; display: grid; place-items: center; }\n.field { flex-grow: 1; background: #1e232a; padding: 6px 10px; border-radius: 8px; }`,
          },
        },
      },
    ],
  },
  {
    id: 'css-ch5',
    number: 5,
    title: 'CSS Grid Layout',
    subtitle: '2D column tracks, fr fractions, repeat/minmax, named areas & place-items',
    lessons: [
      {
        id: 'm6-c1-grid-columns',
        trackId: 'css3',
        chapterId: 'css-ch5',
        chapterNumber: 5,
        chapterTitle: 'CSS Grid Layout',
        tagOrProperty: 'grid-template-columns',
        title: 'display: grid & grid-template-columns',
        shortDesc: 'Defines explicit 2D column blueprints so cards align into crisp rows.',
        theory: {
          whatIsIt:
            '`display: grid` + `grid-template-columns` creates a true 2D grid. Unlike Flexbox (1D), CSS Grid aligns items cleanly across BOTH rows and columns simultaneously.',
          analogy:
            'Think of laying out an egg carton (`1fr 1fr 1fr`)—items drop neatly into each cell.',
          explainerType: 'grid-stage',
          explainerProps: { mode: 'columns' },
          attributesTable: [
            { name: 'display: grid;', description: 'Enables 2D CSS Grid formatting.', example: 'display: grid;' },
            { name: 'grid-template-columns', description: 'Sets track widths separated by spaces.', example: 'grid-template-columns: 1fr 1fr 1fr;' },
          ],
          codeExample: {
            html: `<div class="grid"><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div></div>`,
            css: `.grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; }\n.grid > div { background: #262d37; padding: 14px; border-radius: 8px; text-align: center; color: #14b8a6; font-weight: 800; }`,
          },
        },
      },
      {
        id: 'm6-c2-fr-units',
        trackId: 'css3',
        chapterId: 'css-ch5',
        chapterNumber: 5,
        chapterTitle: 'CSS Grid Layout',
        tagOrProperty: 'fr & repeat() / minmax()',
        title: 'fr Units & repeat(auto-fit, minmax())',
        shortDesc: 'Shares remaining free space proportionally without percentage + gap overflow.',
        theory: {
          whatIsIt:
            '`fr` divides leftover space AFTER `gap` is subtracted (`1fr 2fr` makes column 2 twice as wide as column 1). `repeat(3, 1fr)` avoids repetition, and `auto-fit + minmax()` builds responsive grids with zero media queries.',
          analogy:
            '`1fr 2fr` splits a pizza into 3 equal slices—column 1 gets 1 slice, column 2 gets 2 slices.',
          explainerType: 'grid-stage',
          explainerProps: { mode: 'fr' },
          attributesTable: [
            { name: '1fr 2fr', description: 'Allocates 1/3 and 2/3 of available space minus gap.', example: 'grid-template-columns: 1fr 2fr;' },
            { name: 'repeat(auto-fit, minmax(120px, 1fr))', description: 'Auto-wraps responsive columns without media queries.', example: 'grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));' },
          ],
          codeExample: {
            html: `<div class="split"><aside>1fr</aside><main>2fr</main></div>`,
            css: `.split { display: grid; grid-template-columns: 1fr 2fr; gap: 12px; }\n.split > * { background: #262d37; padding: 14px; border-radius: 8px; font-weight: 700; }`,
          },
        },
      },
      {
        id: 'm6-c4-grid-area',
        trackId: 'css3',
        chapterId: 'css-ch5',
        chapterNumber: 5,
        chapterTitle: 'CSS Grid Layout',
        tagOrProperty: 'grid-area & span',
        title: 'grid-template-areas & grid-column: span',
        shortDesc: 'Names entire dashboard regions and spans hero tiles across multiple columns.',
        theory: {
          whatIsIt:
            '`grid-template-areas` lets you sketch a readable layout map in CSS strings, while `grid-area` or `grid-column: span 2` stretches featured cards across multiple columns.',
          analogy:
            'It is like drawing a floor plan on graph paper and assigning each room by name.',
          explainerType: 'grid-stage',
          explainerProps: { mode: 'bento' },
          attributesTable: [
            { name: 'grid-area: foot;', description: 'Places element into the named template region.', example: '.foot { grid-area: foot; }' },
            { name: 'grid-column: span 2;', description: 'Stretches tile across 2 grid columns.', example: '.hero { grid-column: span 2; }' },
          ],
          codeExample: {
            html: `<div class="bento"><div class="hero">Hero (span 2)</div><div>2</div><div>3</div><div>4</div></div>`,
            css: `.bento { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }\n.bento > div { background: #262d37; padding: 14px; border-radius: 8px; text-align: center; }\n.hero { grid-column: span 2; background: #ff6b2b !important; font-weight: 800; }`,
          },
        },
      },
      {
        id: 'm6-c5-place-items',
        trackId: 'css3',
        chapterId: 'css-ch5',
        chapterNumber: 5,
        chapterTitle: 'CSS Grid Layout',
        tagOrProperty: 'place-items',
        title: 'place-items: center',
        shortDesc: 'The fastest 2-line vertical + horizontal centering technique in modern CSS.',
        theory: {
          whatIsIt:
            '`place-items: center` combines `align-items: center` and `justify-items: center` into one declaration—centering items horizontally and vertically inside their grid cell.',
          analogy:
            'Two lines of CSS replace decades of table-cell and negative-margin centering hacks.',
          explainerType: 'grid-stage',
          explainerProps: { mode: 'place' },
          attributesTable: [
            { name: 'place-items: center;', description: 'Centers items on both vertical and horizontal axes.', example: 'display: grid; place-items: center;' },
          ],
          codeExample: {
            html: `<div class="stage"><div class="orb">CENTERED</div></div>`,
            css: `.stage { display: grid; place-items: center; height: 120px; background: #262d37; border-radius: 12px; }\n.orb { background: #ff6b2b; padding: 10px 16px; border-radius: 999px; font-weight: 800; }`,
          },
        },
      },
    ],
  },
  {
    id: 'css-ch6',
    number: 6,
    title: 'Transitions & Animations',
    subtitle: 'Smooth state transitions, GPU transforms & multi-step @keyframes timelines',
    lessons: [
      {
        id: 'm7-c2-transition-duration',
        trackId: 'css3',
        chapterId: 'css-ch6',
        chapterNumber: 6,
        chapterTitle: 'Transitions & Animations',
        tagOrProperty: 'transition',
        title: 'transition-property, duration & timing',
        shortDesc: 'Animates hover and state changes smoothly on the GPU.',
        theory: {
          whatIsIt:
            '`transition` interpolates CSS property changes smoothly over time instead of snapping instantly. Put `transition` on the base selector (not `:hover`) and target GPU properties like `transform` and `opacity`.',
          analogy:
            '`transition-duration` is the glide speed of a dimmer switch—`0s` is a snap switch, `0.3s ease-out` is a smooth glide.',
          explainerType: 'motion-stage',
          explainerProps: { mode: 'transition' },
          attributesTable: [
            { name: 'transition-property', description: 'Properties to animate (prefer transform, opacity).', example: 'transition-property: transform;' },
            { name: 'transition-duration', description: 'How long the transition takes (e.g. 0.3s, 250ms).', example: 'transition-duration: 0.4s;' },
            { name: 'transition-timing-function', description: 'Speed curve: ease-out feels snappy for UI.', example: 'transition-timing-function: ease-out;' },
          ],
          codeExample: {
            html: `<button class="lift">Hover to Lift</button>`,
            css: `.lift { background: #ff6b2b; color: white; border: 0; padding: 12px 22px; border-radius: 10px; font-weight: 800; transition: transform 0.3s ease-out; }\n.lift:hover { transform: translateY(-6px) scale(1.06); }`,
          },
        },
      },
      {
        id: 'm7-c5-rotate',
        trackId: 'css3',
        chapterId: 'css-ch6',
        chapterNumber: 6,
        chapterTitle: 'Transitions & Animations',
        tagOrProperty: 'transform: translate / scale / rotate',
        title: 'transform: translate, scale & rotate',
        shortDesc: 'Moves, scales, and tilts elements visually without reflowing neighbors.',
        theory: {
          whatIsIt:
            '`transform` lets you `translate(X, Y)`, `scale(1.1)`, and `rotate(-12deg)` an element directly on the GPU compositor without pushing surrounding cards around.',
          analogy:
            'Transform moves a sticker floating on glass above the layout—nothing underneath shifts.',
          explainerType: 'motion-stage',
          explainerProps: { mode: 'transform' },
          attributesTable: [
            { name: 'translate(x, y)', description: 'Shifts element horizontally/vertically.', example: 'transform: translate(16px, -8px);' },
            { name: 'scale(n) / rotate(deg)', description: 'Resizes or tilts around transform-origin.', example: 'transform: rotate(-12deg);' },
          ],
          codeExample: {
            html: `<span class="sticker">ARCADE 99</span>`,
            css: `.sticker { display: inline-block; background: #14b8a6; color: #0f172a; padding: 10px 18px; border-radius: 10px; font-weight: 900; transform: rotate(-12deg); }`,
          },
        },
      },
      {
        id: 'm8-c1-keyframes',
        trackId: 'css3',
        chapterId: 'css-ch6',
        chapterNumber: 6,
        chapterTitle: 'Transitions & Animations',
        tagOrProperty: '@keyframes & animation-name',
        title: '@keyframes & animation-name',
        shortDesc: 'Creates reusable multi-step animation timelines that run automatically.',
        theory: {
          whatIsIt:
            'Unlike `transition` (which needs a hover/state trigger), `@keyframes` defines a multi-step timeline (`0%`, `50%`, `100%`) that elements bind to via matching `animation-name`.',
          analogy:
            '`@keyframes` is the choreography sheet; `animation-name` tells an element which dance to perform.',
          explainerType: 'motion-stage',
          explainerProps: { mode: 'keyframes' },
          attributesTable: [
            { name: '@keyframes name { ... }', description: 'Declares percentage timeline stops.', example: '@keyframes pulseGlow { 50% { transform: scale(1.15); } }' },
            { name: 'animation-name', description: 'Case-sensitive name matching @keyframes.', example: 'animation-name: pulseGlow;' },
          ],
          codeExample: {
            html: `<div class="beacon">LIVE</div>`,
            css: `@keyframes pulseGlow { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.14); } }\n.beacon { display: inline-block; background: #14b8a6; color: #0f172a; padding: 10px 20px; border-radius: 999px; font-weight: 900; animation: pulseGlow 1.5s infinite; }`,
          },
        },
      },
      {
        id: 'm8-c4-fill-mode',
        trackId: 'css3',
        chapterId: 'css-ch6',
        chapterNumber: 6,
        chapterTitle: 'Transitions & Animations',
        tagOrProperty: 'animation-fill-mode & iteration-count',
        title: 'animation-fill-mode: forwards & iteration-count',
        shortDesc: 'Freezes one-shot entrance frames in place or loops infinitely.',
        theory: {
          whatIsIt:
            'By default (`animation-fill-mode: none`), elements snap back to their starting CSS once a one-shot animation ends. Setting `forwards` locks the final `100%` frame in place. Use `animation-iteration-count: infinite` for ambient loops.',
          analogy:
            '`forwards` tells an actor to freeze in their final pose when the scene ends instead of teleporting back backstage.',
          explainerType: 'motion-stage',
          explainerProps: { mode: 'fill-mode' },
          attributesTable: [
            { name: 'animation-fill-mode: forwards;', description: 'Retains final 100% keyframe styles after completion.', example: 'animation-fill-mode: forwards;' },
            { name: 'animation-iteration-count: infinite;', description: 'Repeats the animation endlessly.', example: 'animation-iteration-count: infinite;' },
          ],
          codeExample: {
            html: `<div class="toast">+150 XP Unlocked!</div>`,
            css: `@keyframes slideIn { from { opacity: 0.2; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }\n.toast { display: inline-block; background: #14b8a6; color: #0f172a; padding: 10px 18px; border-radius: 10px; font-weight: 800; animation: slideIn 0.6s ease-out forwards; }`,
          },
        },
      },
    ],
  },
];
