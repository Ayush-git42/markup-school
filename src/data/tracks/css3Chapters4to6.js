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
        tagOrProperty: 'display: flex & flex-direction',
        title: 'display: flex & flex-direction',
        shortDesc: 'Turns direct children into flexible row or column items along a main axis.',
        theory: {
          defaultDisplay: 'display: flex (block-level flex container)',
          whatIsIt:
            '`display: flex` activates the Flexible Box Layout model on a container, arranging its direct children along a single main axis controlled by `flex-direction`.',
          deepTheory: [
            'The moment you set `display: flex` on a parent, its **direct children** stop stacking vertically like standard blocks and instead line up side-by-side (`flex-direction: row` by default) while sizing themselves to their content.',
            'Crucially, Flexbox only governs direct children! Grandchildren nested deeper inside a flex item remain normal block or inline elements unless their own parent also sets `display: flex`.',
            'Switching `flex-direction: column` rotates the main axis 90 degrees so items stack vertically again—while keeping Flexbox perks like `gap`, `justify-content`, `align-items`, and `flex-grow: 1` (and zero margin collapse!).',
          ],
          keyTakeaways: [
            'Flexbox controls ONLY direct children of the flex container.',
            '`flex-direction: row` (default) = horizontal main axis; `column` = vertical main axis.',
            'In `column` mode, `justify-content` becomes vertical and `align-items` becomes horizontal.',
          ],
          analogy:
            '`display: flex` puts your direct child boxes onto a rotatable track—either a horizontal conveyor (`row`) or vertical elevator (`column`).',
          explainerType: 'flex-stage',
          explainerProps: { mode: 'display' },
          playgroundPresets: [
            {
              id: 'row',
              label: 'flex-direction: row',
              note: 'Default horizontal main axis with 10px gap.',
              html: `<div class="box"><span>1</span><span>2</span><span>3</span></div>`,
              css: `.box { display: flex; flex-direction: row; gap: 10px; background: #262d37; padding: 12px; border-radius: 10px; } span { background: #ff6b2b; color: white; padding: 8px 14px; border-radius: 8px; font-weight: 800; }`,
            },
            {
              id: 'column',
              label: 'flex-direction: column',
              note: 'Rotates main axis vertically—ideal for card stacks.',
              html: `<div class="box"><span>1</span><span>2</span><span>3</span></div>`,
              css: `.box { display: flex; flex-direction: column; gap: 8px; background: #262d37; padding: 12px; border-radius: 10px; } span { background: #14b8a6; color: #0f172a; padding: 8px 14px; border-radius: 8px; font-weight: 800; }`,
            },
            {
              id: 'row-reverse',
              label: 'flex-direction: row-reverse',
              note: 'Flips visual order right-to-left without altering HTML order.',
              html: `<div class="box"><span>1st</span><span>2nd</span><span>3rd</span></div>`,
              css: `.box { display: flex; flex-direction: row-reverse; gap: 10px; background: #262d37; padding: 12px; border-radius: 10px; } span { background: #ff6b2b; color: white; padding: 8px 14px; border-radius: 8px; font-weight: 800; }`,
            },
          ],
          examples: [
            {
              title: '1. Basic Flex Row Toolbar',
              description: 'Side-by-side pills spaced with gap.',
              html: `<div class="row"><span>HTML5</span><span>CSS3</span><span>Grid</span></div>`,
              css: `.row { display: flex; gap: 12px; background: #262d37; padding: 14px; border-radius: 10px; }\n.row span { background: #ff6b2b; padding: 8px 12px; border-radius: 8px; font-weight: 700; }`,
            },
            {
              title: '2. Vertical Flex Column Card',
              description: 'Stacking card sections cleanly with zero margin collapse.',
              html: `<div class="card"><strong>Title</strong><p style="margin:0;color:#94a3b8;font-size:13px">Body text</p><button>Action</button></div>`,
              css: `.card { display: flex; flex-direction: column; gap: 10px; background: #262d37; padding: 14px; border-radius: 10px; width: 200px; } button { align-self: flex-start; padding: 6px 12px; border: 0; border-radius: 6px; background: #14b8a6; color: #0f172a; font-weight: 800; }`,
            },
            {
              title: '3. Inline Flex Badge',
              description: 'Use display: inline-flex so a button with an icon stays inline-sized.',
              html: `<button class="ibtn"><span>⚡</span><span>Boost</span></button>`,
              css: `.ibtn { display: inline-flex; align-items: center; gap: 6px; padding: 8px 14px; border: 0; border-radius: 8px; background: #ff6b2b; color: white; font-weight: 800; }`,
            },
            {
              title: '4. Common Mistake vs. Best Practice',
              description: 'Avoid row-reverse when keyboard Tab order would feel backwards—keep DOM order logical.',
              html: `<div class="row"><span>Step 1</span><span>Step 2</span></div>`,
              css: `.row { display: flex; flex-direction: row; gap: 10px; background: #262d37; padding: 12px; border-radius: 10px; } span { background: #14b8a6; color: #0f172a; padding: 6px 12px; border-radius: 6px; font-weight: 800; }`,
            },
          ],
          attributes: [
            { name: 'display: flex / inline-flex', values: 'flex | inline-flex', defaultVal: 'block', description: 'Creates a block-level or inline-level flex container.' },
            { name: 'flex-direction', values: 'row | row-reverse | column | column-reverse', defaultVal: 'row', description: 'Sets the direction of the main axis.' },
          ],
          browserSupport: {
            support: 'All browsers (CSS3 Flexbox)',
            proTip: 'Use `display: inline-flex` on buttons containing an icon + text so they stay shrink-wrapped to content while centering the icon vertically!',
          },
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
          defaultDisplay: 'flex-start',
          whatIsIt:
            '`justify-content` controls how flex items are positioned and how leftover free space is distributed along the **main axis**.',
          deepTheory: [
            'Think of `justify-content` as distributing leftover empty space inside the flex container. If your flex items already consume 100% of the container width (or if a child has `flex-grow: 1`), there is zero leftover space left—so `justify-content` has no visible effect!',
            '`space-between` pushes the first item flush to the start edge and the last item flush to the end edge (the classic navbar Logo-left / Actions-right pattern). `space-evenly` puts identical whitespace before, between, and after every item, whereas `space-around` gives outer edges half-sized gaps.',
            'Remember: you can also push just ONE item to the far right edge inside a flex row by giving it `margin-left: auto;` (auto margins absorb all leftover space on that side!).',
          ],
          keyTakeaways: [
            'Operates along the main axis (horizontal in `row`, vertical in `column`).',
            'Does nothing if leftover free space is 0 (e.g., when items use `flex-grow: 1`).',
            'Use `margin-left: auto` on a single child to split a toolbar into left and right groups.',
          ],
          analogy:
            'Think of sliding beads along a horizontal rod—`space-between` pushes the outer beads all the way to the two ends.',
          explainerType: 'flex-stage',
          explainerProps: { mode: 'justify' },
          playgroundPresets: [
            {
              id: 'space-between',
              label: 'space-between',
              note: 'Outer items sit flush against the left and right edges.',
              html: `<div class="nav"><span>LOGO</span><span>PROFILE</span></div>`,
              css: `.nav { display: flex; justify-content: space-between; background: #262d37; padding: 12px 16px; border-radius: 10px; font-weight: 800; } span:first-child { color: #ff6b2b; } span:last-child { color: #14b8a6; }`,
            },
            {
              id: 'center',
              label: 'center',
              note: 'Packs all items tightly in the horizontal middle.',
              html: `<div class="nav"><span>A</span><span>B</span><span>C</span></div>`,
              css: `.nav { display: flex; justify-content: center; gap: 10px; background: #262d37; padding: 12px; border-radius: 10px; } span { background: #14b8a6; color: #0f172a; padding: 6px 12px; border-radius: 6px; font-weight: 800; }`,
            },
            {
              id: 'space-evenly',
              label: 'space-evenly',
              note: 'Equal spacing around outer edges AND between items.',
              html: `<div class="nav"><span>1</span><span>2</span><span>3</span></div>`,
              css: `.nav { display: flex; justify-content: space-evenly; background: #262d37; padding: 12px; border-radius: 10px; } span { background: #ff6b2b; color: white; padding: 6px 12px; border-radius: 6px; font-weight: 800; }`,
            },
            {
              id: 'flex-end',
              label: 'flex-end',
              note: 'Aligns modal Save/Cancel actions cleanly to the right edge.',
              html: `<div class="nav"><span>Cancel</span><span>Save</span></div>`,
              css: `.nav { display: flex; justify-content: flex-end; gap: 10px; background: #262d37; padding: 12px; border-radius: 10px; } span { background: #1e232a; border: 1px solid #343d4b; padding: 6px 12px; border-radius: 6px; font-size: 12px; } span:last-child { background: #ff6b2b; border-color: #ff6b2b; font-weight: 800; }`,
            },
          ],
          examples: [
            {
              title: '1. Classic Navbar (space-between)',
              description: 'Brand on the left, stats on the right.',
              html: `<div class="nav"><span>LOGO</span><span>400 XP</span></div>`,
              css: `.nav { display: flex; justify-content: space-between; align-items: center; padding: 14px; background: #262d37; border-radius: 10px; font-weight: 800; }`,
            },
            {
              title: '2. Right-Aligned Modal Action Bar',
              description: 'Using flex-end + gap for dialog buttons.',
              html: `<div class="actions"><button>Cancel</button><button class="ok">Confirm</button></div>`,
              css: `.actions { display: flex; justify-content: flex-end; gap: 8px; background: #262d37; padding: 12px; border-radius: 10px; } button { padding: 6px 12px; border-radius: 6px; border: 0; background: #343d4b; color: white; } .ok { background: #14b8a6; color: #0f172a; font-weight: 800; }`,
            },
            {
              title: '3. Selective Split with margin-left: auto',
              description: 'Keeps two items on the left while pushing the 3rd item to the far right.',
              html: `<div class="bar"><span>Home</span><span>Docs</span><span class="right">Login</span></div>`,
              css: `.bar { display: flex; gap: 12px; background: #262d37; padding: 12px; border-radius: 10px; font-weight: 700; } .right { margin-left: auto; color: #ff6b2b; }`,
            },
            {
              title: '4. Common Mistake vs. Best Practice',
              description: 'Remember justify-content does nothing if a child already has flex: 1 eating all space.',
              html: `<div class="clean"><span>Left</span><span>Right</span></div>`,
              css: `.clean { display: flex; justify-content: space-between; background: #262d37; padding: 12px; border-radius: 10px; }`,
            },
          ],
          attributes: [
            { name: 'flex-start / flex-end', values: 'Start or end of main axis', defaultVal: 'flex-start', description: 'Packs items tightly at start or end edge.' },
            { name: 'center', values: 'Centered group', defaultVal: 'None', description: 'Centers all items together on main axis.' },
            { name: 'space-between', values: 'No outer gap', defaultVal: 'None', description: 'First/last items touch edges; equal space between.' },
            { name: 'space-around / space-evenly', values: 'Distributed gaps', defaultVal: 'None', description: 'space-evenly gives identical outer and inner gaps.' },
          ],
          browserSupport: {
            support: 'All browsers (CSS3 Flexbox)',
            proTip: 'Note: There is NO `justify-items` in Flexbox—use `margin-left: auto` on an individual flex child when you need asymmetric left/right grouping.',
          },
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
          defaultDisplay: 'stretch (elongates auto-height children)',
          whatIsIt:
            '`align-items` aligns flex children perpendicular to the main axis—for example, vertically centering icons and text inside a horizontal navbar.',
          deepTheory: [
            'Surprise for many beginners: `align-items` does NOT default to `flex-start`—it defaults to `stretch`! That is why badges or cards inside a tall flex row suddenly stretch from top to bottom unless you specify `align-items: center;` or `align-items: flex-start;`.',
            '`align-items: baseline` aligns items so their text baselines sit on the exact same horizontal reading line even if one badge uses `font-size: 28px` and the label uses `14px`.',
            'Need just ONE child to break rank? Put `align-self: flex-end;` directly on that child to override the parent’s `align-items`.',
          ],
          keyTakeaways: [
            'Defaults to `stretch`—set `align-items: center` to prevent tall stretched badges.',
            'Use `baseline` when mixing large prices/numbers with small captions.',
            'Override a single child with `align-self` (`start`, `center`, `end`).',
          ],
          analogy:
            'If `justify-content` slides beads left-to-right, `align-items` lifts them up-and-down onto the centerline.',
          explainerType: 'flex-stage',
          explainerProps: { mode: 'align' },
          playgroundPresets: [
            {
              id: 'center',
              label: 'align-items: center',
              note: 'Vertically centers badge and label inside 100px tall header.',
              html: `<div class="bar"><span class="tag">LIVE</span><span>Arena Ready</span></div>`,
              css: `.bar { display: flex; align-items: center; gap: 12px; height: 100px; padding: 0 16px; background: #262d37; border-radius: 10px; } .tag { background: #14b8a6; color: #0f172a; padding: 4px 10px; border-radius: 999px; font-weight: 800; font-size: 12px; }`,
            },
            {
              id: 'stretch',
              label: 'align-items: stretch (Default)',
              note: 'Default stretch pulls items to fill the full 100px container height.',
              html: `<div class="bar"><span class="tag">STRETCHED</span><span>Full Height</span></div>`,
              css: `.bar { display: flex; align-items: stretch; gap: 12px; height: 100px; padding: 0 16px; background: #262d37; border-radius: 10px; } .tag { background: #ff6b2b; color: white; padding: 4px 10px; border-radius: 8px; font-weight: 800; font-size: 12px; }`,
            },
            {
              id: 'baseline',
              label: 'align-items: baseline',
              note: 'Lines up the bottom baseline of giant numbers and small labels.',
              html: `<div class="bar"><span class="big">$19</span><span class="sm">/month</span></div>`,
              css: `.bar { display: flex; align-items: baseline; gap: 6px; height: 90px; padding: 0 16px; background: #262d37; border-radius: 10px; } .big { font-size: 32px; font-weight: 900; color: #14b8a6; } .sm { font-size: 12px; color: #94a3b8; }`,
            },
          ],
          examples: [
            {
              title: '1. Centered Navbar Items',
              description: 'Clean vertical centering inside a fixed-height header.',
              html: `<div class="bar"><span class="badge">LIVE</span><span>Match Ready</span></div>`,
              css: `.bar { display: flex; align-items: center; gap: 12px; height: 90px; padding: 0 16px; background: #262d37; border-radius: 10px; }\n.badge { background: #14b8a6; color: #0f172a; padding: 4px 10px; border-radius: 999px; font-weight: 800; }`,
            },
            {
              title: '2. Pricing Baseline Alignment',
              description: 'Large currency number aligned cleanly with "/month" text.',
              html: `<div class="price"><span class="num">$29</span><span>/mo</span></div>`,
              css: `.price { display: flex; align-items: baseline; gap: 4px; background: #262d37; padding: 14px; border-radius: 10px; } .num { font-size: 28px; font-weight: 900; color: #ff6b2b; }`,
            },
            {
              title: '3. Overriding One Child via align-self',
              description: 'Pinning a single child to flex-end while others stay centered.',
              html: `<div class="row"><span>Title</span><span class="end">Bottom Pin</span></div>`,
              css: `.row { display: flex; justify-content: space-between; align-items: center; height: 80px; background: #262d37; padding: 10px; border-radius: 10px; } .end { align-self: flex-end; color: #14b8a6; font-size: 12px; }`,
            },
            {
              title: '4. Common Mistake vs. Best Practice',
              description: 'Equal-height feature cards rely on default align-items: stretch.',
              html: `<div class="cards"><div>Short</div><div>Taller<br/>2 lines</div></div>`,
              css: `.cards { display: flex; gap: 10px; } .cards > div { flex: 1; background: #262d37; padding: 10px; border-radius: 8px; border: 1px solid #343d4b; }`,
            },
          ],
          attributes: [
            { name: 'stretch', values: 'Default', defaultVal: 'stretch', description: 'Stretches cross-axis size to fill container.' },
            { name: 'center / flex-start / flex-end', values: 'Cross-axis positions', defaultVal: 'None', description: 'Aligns items without stretching.' },
            { name: 'baseline', values: 'Text baseline', defaultVal: 'None', description: 'Aligns text baselines across mixed font sizes.' },
          ],
          browserSupport: {
            support: 'All browsers (CSS3 Flexbox)',
            proTip: 'Remember that `justify-content: center; align-items: center;` on a flex container centers any child both horizontally and vertically!',
          },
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
          defaultDisplay: 'flex-wrap: nowrap; gap: 0;',
          whatIsIt:
            '`flex-wrap: wrap` lets flex items flow onto new rows when horizontal space runs out, and `gap` inserts clean gutters strictly between items (never on outer edges).',
          deepTheory: [
            'By default, Flexbox sets `flex-wrap: nowrap`—meaning if you put 8 tag chips inside a 240px box, they either squish past readability or overflow straight out the right wall!',
            'Adding `flex-wrap: wrap` allows overflowing items to wrap naturally onto the next line like words in a paragraph. And when wrapped across multiple rows, `align-content` controls how those rows distribute vertically if the container has extra height.',
            'Pairing `flex-wrap: wrap` with `gap: 10px` (shorthand for `row-gap` and `column-gap`) adds spacing ONLY between adjacent items—eliminating the old negative-margin hacks.',
          ],
          keyTakeaways: [
            '`flex-wrap: nowrap` (default) squeezes or overflows items on one line.',
            '`flex-wrap: wrap` enables multi-line tag clouds and responsive card rows.',
            '`gap: 10px 14px` sets `row-gap` (10px) and `column-gap` (14px) without outer edge gaps.',
          ],
          analogy:
            'Just like word wrap in a text editor—when a chip doesn’t fit on the current line, it drops cleanly onto the next.',
          explainerType: 'flex-stage',
          explainerProps: { mode: 'wrap' },
          playgroundPresets: [
            {
              id: 'wrap',
              label: 'flex-wrap: wrap + gap: 10px',
              note: 'Tags flow onto multiple clean rows inside 220px container.',
              html: `<div class="cloud"><span>HTML5</span><span>Box Model</span><span>Flexbox</span><span>Grid</span><span>Keyframes</span></div>`,
              css: `.cloud { width: 220px; display: flex; flex-wrap: wrap; gap: 10px; padding: 12px; background: #262d37; border-radius: 10px; } span { background: #1e232a; border: 1px solid #343d4b; color: #14b8a6; padding: 5px 10px; border-radius: 8px; font-size: 12px; font-weight: 700; }`,
            },
            {
              id: 'nowrap',
              label: 'flex-wrap: nowrap (Overflows!)',
              note: 'Default nowrap forces all chips onto one overflowing row.',
              html: `<div class="cloud"><span>HTML5</span><span>Box Model</span><span>Flexbox</span><span>Grid</span><span>Keyframes</span></div>`,
              css: `.cloud { width: 220px; display: flex; flex-wrap: nowrap; gap: 8px; padding: 12px; background: #262d37; border: 1px solid #ef4444; border-radius: 10px; } span { background: #1e232a; color: #fca5a5; padding: 5px 10px; border-radius: 8px; font-size: 12px; white-space: nowrap; }`,
            },
          ],
          examples: [
            {
              title: '1. Wrapping Tag Cloud',
              description: 'Responsive pill list wrapping cleanly with gap.',
              html: `<div class="cloud"><span>Flex</span><span>Grid</span><span>Box Model</span><span>SVG</span><span>ARIA</span></div>`,
              css: `.cloud { width: 200px; display: flex; flex-wrap: wrap; gap: 8px; padding: 12px; background: #262d37; border-radius: 10px; }\n.cloud span { background: #1e232a; color: #14b8a6; padding: 6px 10px; border-radius: 8px; font-size: 12px; }`,
            },
            {
              title: '2. Different Row & Column Gaps',
              description: '14px vertical row gap and 8px horizontal column gap.',
              html: `<div class="cloud"><span>A</span><span>B</span><span>C</span><span>D</span><span>E</span></div>`,
              css: `.cloud { width: 160px; display: flex; flex-wrap: wrap; gap: 14px 8px; background: #262d37; padding: 12px; border-radius: 10px; } span { width: 42px; text-align: center; background: #ff6b2b; padding: 6px; border-radius: 6px; font-weight: 800; }`,
            },
            {
              title: '3. Responsive Media-Query-Free Flex Cards',
              description: 'Wrapping cards using flex: 1 1 110px.',
              html: `<div class="deck"><div>Card 1</div><div>Card 2</div><div>Card 3</div></div>`,
              css: `.deck { display: flex; flex-wrap: wrap; gap: 10px; } .deck > div { flex: 1 1 110px; background: #262d37; padding: 12px; border-radius: 8px; border: 1px solid #343d4b; text-align: center; }`,
            },
            {
              title: '4. Common Mistake vs. Best Practice',
              description: 'Use gap instead of margin-right on flex items so wrapped lines align flush.',
              html: `<div class="flush"><span>One</span><span>Two</span><span>Three</span><span>Four</span></div>`,
              css: `.flush { width: 180px; display: flex; flex-wrap: wrap; gap: 8px; background: #262d37; padding: 10px; border-radius: 8px; } span { background: #14b8a6; color: #0f172a; padding: 4px 10px; border-radius: 6px; font-weight: 700; font-size: 12px; }`,
            },
          ],
          attributes: [
            { name: 'flex-wrap', values: 'nowrap | wrap | wrap-reverse', defaultVal: 'nowrap', description: 'Controls whether items wrap onto multiple lines.' },
            { name: 'gap', values: '<row-gap> <column-gap>', defaultVal: '0', description: 'Clean gutters strictly between flex items.' },
          ],
          browserSupport: {
            support: 'All modern browsers (Flexbox gap supported in 96%+ browsers)',
            proTip: 'In `flex-wrap: wrap`, use `align-content` to align the wrapped rows as a group, while `align-items` aligns items within each individual row.',
          },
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
        tagOrProperty: 'flex-grow / flex-shrink / flex-basis',
        title: 'flex-grow, flex-shrink & flex-basis',
        shortDesc: 'Expands main search inputs (flex-grow: 1) while locking fixed icons (flex-shrink: 0).',
        theory: {
          defaultDisplay: 'flex: 0 1 auto (grow: 0, shrink: 1, basis: auto)',
          whatIsIt:
            '`flex-grow`, `flex-shrink`, and `flex-basis` (combined via the `flex` shorthand) control how individual flex children absorb extra space or resist squishing.',
          deepTheory: [
            'Default behavior is `flex: 0 1 auto`: items do NOT grow (`0`), DO shrink when cramped (`1`), and start from their content/width size (`auto`).',
            'Setting `flex-grow: 1` tells a child to absorb all remaining free space along the main axis—perfect for a search input sitting next to fixed-size icons or a `<main>` area between sidebars. Setting `flex-shrink: 0` protects fixed square avatars and icons from getting squished into ovals when text beside them is long!',
            'Be careful with `flex: 1` vs `flex-grow: 1`: `flex: 1` sets `flex: 1 1 0%` (starting from 0% basis so all `flex: 1` columns become equal width regardless of text length), whereas `flex-grow: 1` keeps `flex-basis: auto` (distributing only leftover space).',
          ],
          keyTakeaways: [
            '`flex-grow: 1` expands a main input/panel to fill remaining space.',
            '`flex-shrink: 0` stops fixed icons, logos, and avatars from squishing.',
            '`flex: 1` (`1 1 0%`) creates equal-width columns regardless of text length.',
          ],
          analogy:
            'In a search bar, the icon is rigid metal (`flex-shrink: 0`) while the text field is an elastic spring (`flex-grow: 1`).',
          explainerType: 'flex-stage',
          explainerProps: { mode: 'grow' },
          playgroundPresets: [
            {
              id: 'search-bar',
              label: 'Icon (shrink: 0) + Input (grow: 1)',
              note: 'Square icon stays 32×32 while input expands cleanly.',
              html: `<div class="bar"><div class="ico">🔍</div><div class="inp">Search CSS properties...</div></div>`,
              css: `.bar { display: flex; align-items: center; gap: 10px; width: 250px; padding: 10px; background: #262d37; border-radius: 10px; } .ico { width: 32px; height: 32px; flex-shrink: 0; background: #ff6b2b; border-radius: 8px; display: grid; place-items: center; } .inp { flex-grow: 1; background: #1e232a; padding: 7px 10px; border-radius: 8px; font-size: 12px; color: #94a3b8; }`,
            },
            {
              id: 'equal-cols',
              label: 'Equal Columns (flex: 1)',
              note: 'Even though text lengths differ, flex: 1 makes both columns 50/50.',
              html: `<div class="cols"><div>Short</div><div>Much Longer Text Label</div></div>`,
              css: `.cols { display: flex; gap: 10px; } .cols > div { flex: 1; background: #262d37; border: 1px solid #14b8a6; padding: 10px; border-radius: 8px; font-size: 12px; }`,
            },
          ],
          examples: [
            {
              title: '1. Fluid Search Input + Fixed Icon',
              description: 'Protecting icon dimensions with flex-shrink: 0.',
              html: `<div class="search"><div class="ico">🔍</div><div class="field">Search...</div></div>`,
              css: `.search { display: flex; gap: 10px; padding: 10px; background: #262d37; border-radius: 10px; }\n.ico { width: 32px; height: 32px; flex-shrink: 0; background: #ff6b2b; border-radius: 8px; display: grid; place-items: center; }\n.field { flex-grow: 1; background: #1e232a; padding: 6px 10px; border-radius: 8px; }`,
            },
            {
              title: '2. Equal-Width Columns Using flex: 1',
              description: 'Forcing equal distribution using 0% flex-basis.',
              html: `<div class="eq"><div>1/3</div><div>1/3</div><div>1/3</div></div>`,
              css: `.eq { display: flex; gap: 8px; } .eq > div { flex: 1; background: #262d37; padding: 12px; border-radius: 8px; text-align: center; color: #14b8a6; font-weight: 800; }`,
            },
            {
              title: '3. Proportional 1:2 Ratio (flex: 1 vs flex: 2)',
              description: 'Main pane gets 2x the remaining space of the sidebar.',
              html: `<div class="ratio"><div class="s">flex: 1</div><div class="m">flex: 2</div></div>`,
              css: `.ratio { display: flex; gap: 8px; } .s { flex: 1; background: #262d37; padding: 12px; border-radius: 8px; } .m { flex: 2; background: #ff6b2b; padding: 12px; border-radius: 8px; font-weight: 800; }`,
            },
            {
              title: '4. Common Mistake vs. Best Practice',
              description: 'Always put min-width: 0 on a flex: 1 child containing long truncated text or code!',
              html: `<div class="safe-row"><div class="ico">★</div><div class="txt">Long_unbreakable_code_token_truncates_cleanly</div></div>`,
              css: `.safe-row { display: flex; gap: 8px; width: 220px; background: #262d37; padding: 10px; border-radius: 8px; } .ico { flex-shrink: 0; } .txt { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: #14b8a6; }`,
            },
          ],
          attributes: [
            { name: 'flex-grow', values: 'Number (>= 0)', defaultVal: '0', description: 'Proportion of leftover free space the item absorbs.' },
            { name: 'flex-shrink', values: 'Number (>= 0)', defaultVal: '1', description: '0 prevents shrinking when container is cramped.' },
            { name: 'flex-basis', values: 'auto, 0%, px, rem', defaultVal: 'auto', description: 'Ideal starting size before grow/shrink runs.' },
          ],
          browserSupport: {
            support: 'All browsers (CSS3 Flexbox)',
            proTip: 'Classic Flexbox bug fix: Flex items default to `min-width: auto`, which blocks `text-overflow: ellipsis`! Add `min-width: 0;` to `flex: 1` children.',
          },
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
    subtitle: '2D column tracks, fr fractions, repeat/minmax, grid-area & place-items',
    lessons: [
      {
        id: 'm6-c1-grid-columns',
        trackId: 'css3',
        chapterId: 'css-ch5',
        chapterNumber: 5,
        chapterTitle: 'CSS Grid Layout',
        tagOrProperty: 'display: grid & grid-template-columns',
        title: 'display: grid & grid-template-columns',
        shortDesc: 'Defines explicit 2D column blueprints so cards align into crisp rows.',
        theory: {
          defaultDisplay: 'display: grid (2D block-level grid container)',
          whatIsIt:
            '`display: grid` creates a two-dimensional grid container where `grid-template-columns` defines the column blueprint and items snap cleanly into rows and columns.',
          deepTheory: [
            'While Flexbox excels at 1D rows/toolbars where items size themselves dynamically, CSS Grid excels at **2D page and card layouts** where the parent container enforces strict column tracks across every row.',
            'Each space-separated length in `grid-template-columns` creates one column track: `grid-template-columns: 120px 1fr 1fr;` creates a fixed 120px left column and two equal flexible columns. You don’t even need to declare `grid-template-rows` unless rows need explicit heights—CSS automatically creates implicit rows as items flow in!',
            'Important note: `getComputedStyle(grid).gridTemplateColumns` returns resolved pixel widths (like `"110px 110px 110px"`), never the raw `1fr` syntax.',
          ],
          keyTakeaways: [
            'Parent-driven 2D layout aligning items across BOTH rows and columns.',
            'Each value in `grid-template-columns` defines one column track.',
            'Supports mixing fixed (`200px`), intrinsic (`auto`), and flexible (`1fr`) tracks.',
          ],
          analogy:
            'Think of laying out an egg carton (`1fr 1fr 1fr`)—items drop neatly into aligned slots row after row.',
          explainerType: 'grid-stage',
          explainerProps: { mode: 'columns' },
          playgroundPresets: [
            {
              id: '3col',
              label: '3 Equal Columns (1fr 1fr 1fr)',
              note: '6 tiles automatically form 2 aligned rows of 3 columns.',
              html: `<div class="g"><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div></div>`,
              css: `.g { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; } .g > div { background: #262d37; border: 1px solid #343d4b; padding: 12px; border-radius: 8px; text-align: center; color: #14b8a6; font-weight: 800; }`,
            },
            {
              id: 'sidebar-main',
              label: 'Fixed Sidebar (110px 1fr)',
              note: 'Left track locks at 110px while main area takes remaining width.',
              html: `<div class="g"><aside>110px</aside><main>Fluid Main (1fr)</main></div>`,
              css: `.g { display: grid; grid-template-columns: 110px 1fr; gap: 10px; } .g > * { background: #262d37; border: 1px solid #ff6b2b; padding: 14px; border-radius: 8px; font-weight: 700; }`,
            },
          ],
          examples: [
            {
              title: '1. Basic 3-Column Card Grid',
              description: 'Equal 3-column grid auto-flowing 6 items into 2 rows.',
              html: `<div class="grid"><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div></div>`,
              css: `.grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; }\n.grid > div { background: #262d37; padding: 14px; border-radius: 8px; text-align: center; color: #14b8a6; font-weight: 800; }`,
            },
            {
              title: '2. Fixed Sidebar + Fluid Content',
              description: 'Mixing px and fr tracks cleanly.',
              html: `<div class="app"><aside>Nav</aside><main>Dashboard</main></div>`,
              css: `.app { display: grid; grid-template-columns: 90px 1fr; gap: 10px; } aside { background: #262d37; padding: 12px; border-radius: 8px; color: #ff6b2b; } main { background: #262d37; padding: 12px; border-radius: 8px; color: #14b8a6; }`,
            },
            {
              title: '3. Explicit Row Heights with grid-template-rows',
              description: 'Defining header, main (1fr), and footer row tracks.',
              html: `<div class="shell"><header>Header</header><main>Main</main><footer>Footer</footer></div>`,
              css: `.shell { display: grid; grid-template-rows: auto 1fr auto; height: 130px; gap: 6px; } .shell > * { background: #262d37; padding: 6px 10px; border-radius: 6px; font-size: 12px; }`,
            },
            {
              title: '4. Common Mistake vs. Best Practice',
              description: 'grid-template-columns has zero effect unless display: grid is set.',
              html: `<div class="ok"><div>A</div><div>B</div></div>`,
              css: `.ok { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; } .ok > div { background: #262d37; padding: 12px; border-radius: 8px; text-align: center; }`,
            },
          ],
          attributes: [
            { name: 'display: grid', values: 'grid | inline-grid', defaultVal: 'block', description: 'Activates 2D CSS Grid formatting context.' },
            { name: 'grid-template-columns', values: 'px, fr, %, auto, repeat()', defaultVal: 'none', description: 'Defines column track widths.' },
            { name: 'grid-template-rows', values: 'px, fr, auto', defaultVal: 'auto', description: 'Defines explicit row heights.' },
          ],
          browserSupport: {
            support: 'All modern browsers (CSS Grid Level 1)',
            proTip: 'Just like Flexbox, a grid child with `1fr` has `min-width: auto`—use `minmax(0, 1fr)` if wide code blocks inside a grid column cause horizontal overflow!',
          },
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
        tagOrProperty: 'fr units & repeat()',
        title: 'fr Units & repeat() Shorthand',
        shortDesc: 'Shares remaining free space proportionally without percentage + gap overflow.',
        theory: {
          defaultDisplay: 'Flexible fraction unit (1fr)',
          whatIsIt:
            'The `fr` (fraction) unit represents one share of the remaining free space inside a grid container AFTER fixed tracks and `gap` gutters are subtracted, while `repeat(n, size)` avoids typing repetitive tracks.',
          deepTheory: [
            'Why prefer `fr` over `%`? If you write `grid-template-columns: 50% 50%; gap: 16px;`, the browser computes `50% + 50% + 16px = 100% + 16px`, overflowing the right edge by 16px! With `1fr 1fr`, CSS subtracts the 16px gap FIRST, then splits the remaining width into two equal halves cleanly.',
            'Weights add proportionally: `1fr 2fr` divides leftover space into `1 + 2 = 3` shares, giving column 1 one-third (`33.3%`) and column 2 two-thirds (`66.6%`).',
            '`repeat(4, 1fr)` is clean shorthand for `1fr 1fr 1fr 1fr`, and you can combine it with asymmetric tracks like `repeat(2, 1fr) 2fr`.',
          ],
          keyTakeaways: [
            'Always prefer `fr` over `%` when using `gap` so grids never overflow.',
            '`1fr 2fr` creates a 1/3 vs 2/3 proportional split.',
            '`repeat(3, 1fr)` expands cleanly to `1fr 1fr 1fr`.',
          ],
          analogy:
            '`1fr 2fr` splits leftover pizza slices after removing the crust (`gap`)—one column gets 1 slice, the other gets 2.',
          explainerType: 'grid-stage',
          explainerProps: { mode: 'fr' },
          playgroundPresets: [
            {
              id: '1fr-2fr',
              label: '1fr 2fr (Sidebar + Main)',
              note: 'Right column is exactly 2x wider than left sidebar.',
              html: `<div class="split"><aside>1fr (33%)</aside><main>2fr (67%)</main></div>`,
              css: `.split { display: grid; grid-template-columns: 1fr 2fr; gap: 12px; } aside { background: #262d37; border: 1px solid #ff6b2b; color: #ff6b2b; padding: 14px; border-radius: 8px; font-weight: 800; } main { background: #262d37; border: 1px solid #14b8a6; color: #14b8a6; padding: 14px; border-radius: 8px; font-weight: 800; }`,
            },
            {
              id: 'repeat-4',
              label: 'repeat(4, 1fr)',
              note: 'Clean 4-column metric bar with zero repetition.',
              html: `<div class="r4"><div>Q1</div><div>Q2</div><div>Q3</div><div>Q4</div></div>`,
              css: `.r4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; } .r4 > div { background: #262d37; padding: 12px; border-radius: 8px; text-align: center; color: #14b8a6; font-weight: 800; }`,
            },
          ],
          examples: [
            {
              title: '1. Proportional 1fr 2fr Split',
              description: 'Main column spans twice the sidebar width minus gap.',
              html: `<div class="split"><aside>1fr</aside><main>2fr</main></div>`,
              css: `.split { display: grid; grid-template-columns: 1fr 2fr; gap: 12px; }\n.split > * { background: #262d37; padding: 14px; border-radius: 8px; font-weight: 700; }`,
            },
            {
              title: '2. Clean 12-Column Grid via repeat()',
              description: 'Classic editorial 12-column blueprint in one line.',
              html: `<div class="g12"><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div></div>`,
              css: `.g12 { display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px; } .g12 > div { background: #262d37; padding: 10px 0; text-align: center; border-radius: 6px; font-size: 12px; }`,
            },
            {
              title: '3. Mixing Fixed and fr Tracks',
              description: 'Centered content lane flanked by flexible gutters.',
              html: `<div class="holy"><span>L</span><main>Center 180px</main><span>R</span></div>`,
              css: `.holy { display: grid; grid-template-columns: 1fr 180px 1fr; gap: 8px; } .holy > * { background: #262d37; padding: 10px; border-radius: 8px; text-align: center; } main { color: #ff6b2b; font-weight: 800; }`,
            },
            {
              title: '4. Common Mistake vs. Best Practice',
              description: 'Replace 50% 50% + gap (overflows) with 1fr 1fr.',
              html: `<div class="no-over"><div>Exact Half</div><div>Exact Half</div></div>`,
              css: `.no-over { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; } .no-over > div { background: #262d37; border: 1px solid #14b8a6; padding: 12px; border-radius: 8px; text-align: center; }`,
            },
          ],
          attributes: [
            { name: 'fr', values: 'Positive decimal/int (0.5fr, 1fr, 2fr)', defaultVal: 'None', description: 'Distributes remaining container space after fixed tracks & gap.' },
            { name: 'repeat(count, track)', values: 'Integer + track list', defaultVal: 'None', description: 'Repeats track patterns cleanly.' },
          ],
          browserSupport: {
            support: 'All modern browsers (CSS Grid)',
            proTip: 'Writing `repeat(3, minmax(0, 1fr))` guarantees equal columns even if one card contains a super long unbreakable URL or `<pre>` code block.',
          },
          codeExample: {
            html: `<div class="split"><aside>1fr</aside><main>2fr</main></div>`,
            css: `.split { display: grid; grid-template-columns: 1fr 2fr; gap: 12px; }\n.split > * { background: #262d37; padding: 14px; border-radius: 8px; font-weight: 700; }`,
          },
        },
      },
      {
        id: 'm6-c3-repeat-minmax',
        trackId: 'css3',
        chapterId: 'css-ch5',
        chapterNumber: 5,
        chapterTitle: 'CSS Grid Layout',
        tagOrProperty: 'minmax() & auto-fit',
        title: 'minmax() & Responsive auto-fit Grids',
        shortDesc: 'Creates fluid multi-column card grids with zero CSS media queries.',
        theory: {
          defaultDisplay: 'Intrinsic responsive track sizing',
          whatIsIt:
            'Combining `repeat(auto-fit, minmax(120px, 1fr))` lets CSS Grid automatically calculate how many columns fit cleanly and stretch them across the full row with zero `@media` breakpoints.',
          deepTheory: [
            '`minmax(min, max)` clamps a grid track between a minimum floor (such as `120px`) and a flexible ceiling (`1fr`). When paired inside `repeat(auto-fit, ...)`, the browser packs as many `120px+` columns as fit, wraps extras onto new rows, and stretches remaining columns evenly.',
            'What is the difference between `auto-fit` and `auto-fill`? When you only have 2 cards inside a wide row, `auto-fit` collapses empty imaginary tracks so the 2 cards stretch across the entire width, while `auto-fill` preserves empty ghost slots on the right.',
            'Watch out for mobile overflow: if your minimum is `320px` inside a `280px` screen, `minmax(320px, 1fr)` overflows! Wrap the minimum in `min(320px, 100%)` so small screens never clip.',
          ],
          keyTakeaways: [
            '`repeat(auto-fit, minmax(120px, 1fr))` = zero-media-query responsive grid.',
            '`auto-fit` stretches items to fill empty tracks; `auto-fill` preserves empty slots.',
            'Guard wide minimums on narrow screens with `minmax(min(260px, 100%), 1fr)`.',
          ],
          analogy:
            'Think of parking cars in dynamic spaces: each spot is at least 120px wide, and any leftover asphalt expands the spots evenly.',
          explainerType: 'grid-stage',
          explainerProps: { mode: 'columns' },
          playgroundPresets: [
            {
              id: 'auto-fit',
              label: 'auto-fit + minmax(110px, 1fr)',
              note: 'Fits as many 110px+ columns as possible and stretches them cleanly.',
              html: `<div class="ag"><div>Card 1</div><div>Card 2</div><div>Card 3</div></div>`,
              css: `.ag { display: grid; grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap: 10px; } .ag > div { background: #262d37; border: 1px solid #14b8a6; padding: 14px; border-radius: 8px; text-align: center; font-weight: 700; }`,
            },
            {
              id: 'auto-fill',
              label: 'auto-fill (Keeps Empty Tracks)',
              note: 'With only 2 items in a wide box, auto-fill reserves empty slots on the right.',
              html: `<div class="ag"><div>Item 1</div><div>Item 2</div></div>`,
              css: `.ag { display: grid; grid-template-columns: repeat(auto-fill, minmax(95px, 1fr)); gap: 10px; } .ag > div { background: #262d37; border: 1px solid #ff6b2b; padding: 14px; border-radius: 8px; text-align: center; font-weight: 700; }`,
            },
          ],
          examples: [
            {
              title: '1. RAM Pattern (Repeat, Auto, Minmax)',
              description: 'Responsive 3-card grid without @media queries.',
              html: `<div class="auto-grid"><div>Card A</div><div>Card B</div><div>Card C</div></div>`,
              css: `.auto-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap: 10px; }\n.auto-grid > div { background: #262d37; border: 1px solid #343d4b; padding: 14px; border-radius: 10px; text-align: center; }`,
            },
            {
              title: '2. Overflow-Proof Mobile Minimum',
              description: 'Wrapping minmax floor in min(240px, 100%) prevents narrow viewport overflow.',
              html: `<div class="safe-grid"><div>Fluid Safe Card 1</div><div>Fluid Safe Card 2</div></div>`,
              css: `.safe-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 10px; } .safe-grid > div { background: #262d37; padding: 14px; border-radius: 8px; }`,
            },
            {
              title: '3. Sidebar Clamped Between 100px and 160px',
              description: 'Using minmax() on a single non-repeating track.',
              html: `<div class="split"><aside>Clamped</aside><main>Fluid Main</main></div>`,
              css: `.split { display: grid; grid-template-columns: minmax(100px, 160px) 1fr; gap: 10px; } aside { background: #ff6b2b; padding: 12px; border-radius: 8px; font-weight: 800; } main { background: #262d37; padding: 12px; border-radius: 8px; }`,
            },
            {
              title: '4. Common Mistake vs. Best Practice',
              description: 'Use auto-fit instead of auto-fill when you want sparse cards to stretch full width.',
              html: `<div class="fit"><div>Card 1</div><div>Card 2</div></div>`,
              css: `.fit { display: grid; grid-template-columns: repeat(auto-fit, minmax(100px, 1fr)); gap: 10px; } .fit > div { background: #262d37; border: 1px solid #14b8a6; padding: 12px; border-radius: 8px; text-align: center; }`,
            },
          ],
          attributes: [
            { name: 'minmax(min, max)', values: 'Two track lengths', defaultVal: 'None', description: 'Clamps track width between minimum floor and maximum ceiling.' },
            { name: 'auto-fit', values: 'Keyword inside repeat()', defaultVal: 'None', description: 'Collapses empty tracks so visible cards stretch.' },
            { name: 'auto-fill', values: 'Keyword inside repeat()', defaultVal: 'None', description: 'Preserves empty column tracks even when few items exist.' },
          ],
          browserSupport: {
            support: 'All modern browsers (CSS Grid)',
            proTip: 'The `repeat(auto-fit, minmax(min(260px, 100%), 1fr))` formula is known as the "RAM" pattern and eliminates ~80% of responsive grid media queries.',
          },
          codeExample: {
            html: `<div class="auto-grid"><div>Card A</div><div>Card B</div><div>Card C</div></div>`,
            css: `.auto-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap: 10px; }\n.auto-grid > div { background: #262d37; border: 1px solid #343d4b; padding: 14px; border-radius: 10px; text-align: center; }`,
          },
        },
      },
      {
        id: 'm6-c4-grid-area',
        trackId: 'css3',
        chapterId: 'css-ch5',
        chapterNumber: 5,
        chapterTitle: 'CSS Grid Layout',
        tagOrProperty: 'grid-column / grid-row & grid-area',
        title: 'grid-column, grid-row & grid-area',
        shortDesc: 'Spans featured Bento tiles across columns/rows or assigns named template areas.',
        theory: {
          defaultDisplay: 'auto placement (1×1 cell)',
          whatIsIt:
            '`grid-column` and `grid-row` let children span across multiple grid lines (`span 2`), while `grid-area` places children into ASCII-art regions defined by `grid-template-areas`.',
          deepTheory: [
            'By default, every grid child occupies a single 1×1 cell. Adding `grid-column: span 2` stretches a featured Bento tile across 2 columns, and `grid-row: span 2` stretches it vertically across 2 rows!',
            'You can also place items by explicit grid line numbers (`grid-column: 1 / -1` spans from line 1 all the way to the final column line `-1`, regardless of how many columns exist!).',
            'For full-page dashboards, `grid-template-areas` lets you draw your layout visually using quoted row strings (`"head head" "side main" "foot foot"`), then snap children in with `grid-area: foot;`. Remember: every row must list the exact same number of cell names and every named area must form a rectangle.',
          ],
          keyTakeaways: [
            '`grid-column: span 2` widens a featured tile across 2 columns.',
            '`grid-column: 1 / -1` spans full width across ANY number of explicit columns.',
            'Every `grid-template-areas` region must be rectangular (no L-shapes).',
          ],
          analogy:
            '`grid-template-areas` is sketching rooms on graph paper; `grid-column: span 2` knocks down the wall between two adjacent booths.',
          explainerType: 'grid-stage',
          explainerProps: { mode: 'bento' },
          playgroundPresets: [
            {
              id: 'span-2',
              label: 'Bento Hero (grid-column: span 2)',
              note: 'Featured card spans 2 of 3 columns cleanly.',
              html: `<div class="bento"><div class="hero">Featured (span 2)</div><div>2</div><div>3</div><div>4</div></div>`,
              css: `.bento { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; } .bento > div { background: #262d37; padding: 12px; border-radius: 8px; text-align: center; } .hero { grid-column: span 2; background: #ff6b2b !important; color: white; font-weight: 800; }`,
            },
            {
              id: 'areas',
              label: 'Named grid-template-areas',
              note: 'Header and footer span full width automatically via area map.',
              html: `<div class="map"><div class="h">Head</div><div class="s">Nav</div><div class="m">Main</div><div class="f">Foot</div></div>`,
              css: `.map { display: grid; grid-template-columns: 1fr 2fr; grid-template-areas: "h h" "s m" "f f"; gap: 6px; } .map > div { background: #262d37; padding: 8px; border-radius: 6px; font-size: 12px; } .h { grid-area: h; color: #ff6b2b; } .s { grid-area: s; } .m { grid-area: m; } .f { grid-area: f; color: #14b8a6; }`,
            },
          ],
          examples: [
            {
              title: '1. 2-Column Hero Tile in Bento Grid',
              description: 'Stretching .hero across 2 columns.',
              html: `<div class="bento"><div class="hero">Hero (span 2)</div><div>2</div><div>3</div><div>4</div></div>`,
              css: `.bento { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }\n.bento > div { background: #262d37; padding: 14px; border-radius: 8px; text-align: center; }\n.hero { grid-column: span 2; background: #ff6b2b !important; font-weight: 800; }`,
            },
            {
              title: '2. Full-Width Banner via Line Numbers (1 / -1)',
              description: 'Spans from first column line to last column line dynamically.',
              html: `<div class="g"><div class="full">Full Width (1 / -1)</div><div>A</div><div>B</div><div>C</div></div>`,
              css: `.g { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; } .g > div { background: #262d37; padding: 10px; border-radius: 6px; text-align: center; } .full { grid-column: 1 / -1; color: #14b8a6; font-weight: 800; }`,
            },
            {
              title: '3. Overlapping Grid Layers Without position: absolute',
              description: 'Placing two children into the exact same grid-area: 1 / 1 overlays them!',
              html: `<div class="stack"><div class="bg">Background</div><div class="fg">Overlay Pill</div></div>`,
              css: `.stack { display: grid; place-items: center; } .stack > * { grid-area: 1 / 1; border-radius: 10px; } .bg { width: 100%; height: 70px; background: #262d37; display: grid; place-items: center; color: #64748b; } .fg { background: #ff6b2b; color: white; padding: 4px 12px; font-weight: 800; }`,
            },
            {
              title: '4. Common Mistake vs. Best Practice',
              description: 'Keep every row in grid-template-areas equal column count and rectangular.',
              html: `<div class="shell"><div class="head">Header</div><div class="foot">Footer</div></div>`,
              css: `.shell { display: grid; grid-template-columns: 1fr 2fr; grid-template-areas: "head head" "foot foot"; gap: 8px; } .head { grid-area: head; background: #262d37; padding: 8px; } .foot { grid-area: foot; background: #14b8a6; color: #0f172a; padding: 8px; font-weight: 800; }`,
            },
          ],
          attributes: [
            { name: 'grid-column / grid-row', values: 'span 2 | 1 / 3 | 1 / -1', defaultVal: 'auto', description: 'Controls start/end grid lines or column/row span.' },
            { name: 'grid-area', values: 'Named area | row/col line shorthand', defaultVal: 'auto', description: 'Places item into named grid-template-areas cell.' },
          ],
          browserSupport: {
            support: 'All modern browsers (CSS Grid)',
            proTip: 'Using `grid-area: 1 / 1;` on multiple children inside a `display: grid` parent is the cleanest modern way to overlay captions on images without `position: absolute`!',
          },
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
        tagOrProperty: 'place-items & gap',
        title: 'place-items: center & Grid gap',
        shortDesc: 'The fastest 2-line vertical + horizontal centering technique in modern CSS.',
        theory: {
          defaultDisplay: 'place-items: stretch; gap: 0;',
          whatIsIt:
            '`place-items` is the shorthand for `align-items` (vertical) and `justify-items` (horizontal), making `display: grid; place-items: center;` the shortest perfect-centering pattern in CSS.',
          deepTheory: [
            'Before CSS Grid, centering an arbitrary box vertically and horizontally took table-cell hacks, negative margins, or 3 lines of Flexbox. In Grid, `display: grid; place-items: center;` does it in two declarations!',
            'Understand the difference between `place-items` and `place-content`: `place-items` aligns each child **inside its own grid cell**, whereas `place-content` aligns the entire grid of tracks inside a larger container when tracks don’t fill 100%.',
            'Just like Flexbox, `gap` (`row-gap` and `column-gap`) adds uniform gutters strictly between grid tracks without touching outer container borders.',
          ],
          keyTakeaways: [
            '`display: grid; place-items: center;` centers children on both axes in 2 lines.',
            '`place-items` = `align-items` + `justify-items` (for items inside cells).',
            '`gap` separates rows and columns cleanly without margin math.',
          ],
          analogy:
            'Think of a bullseye target inside every grid cell—`place-items: center` drops the item dead-center on the bullseye.',
          explainerType: 'grid-stage',
          explainerProps: { mode: 'place' },
          playgroundPresets: [
            {
              id: 'center',
              label: 'place-items: center',
              note: 'Perfect horizontal & vertical centering in 2 lines.',
              html: `<div class="stage"><div class="orb">CENTERED</div></div>`,
              css: `.stage { display: grid; place-items: center; height: 120px; background: #262d37; border: 1px solid #14b8a6; border-radius: 12px; } .orb { background: #ff6b2b; color: white; padding: 10px 18px; border-radius: 999px; font-weight: 800; }`,
            },
            {
              id: 'end-start',
              label: 'place-items: end start',
              note: 'First value = vertical (end/bottom), second = horizontal (start/left).',
              html: `<div class="stage"><div class="orb">BOTTOM-LEFT</div></div>`,
              css: `.stage { display: grid; place-items: end start; height: 120px; padding: 12px; background: #262d37; border: 1px solid #ff6b2b; border-radius: 12px; } .orb { background: #14b8a6; color: #0f172a; padding: 8px 14px; border-radius: 8px; font-weight: 800; font-size: 12px; }`,
            },
          ],
          examples: [
            {
              title: '1. Two-Line Perfect Centering',
              description: 'Centering an emblem inside a fixed stage.',
              html: `<div class="stage"><div class="orb">CENTERED</div></div>`,
              css: `.stage { display: grid; place-items: center; height: 120px; background: #262d37; border-radius: 12px; }\n.orb { background: #ff6b2b; padding: 10px 16px; border-radius: 999px; font-weight: 800; }`,
            },
            {
              title: '2. Centered Grid Cells with Gap',
              description: 'Every cell centers its icon neatly while tracks space evenly.',
              html: `<div class="icons"><span>⚡</span><span>🔥</span><span>🏆</span><span>💎</span></div>`,
              css: `.icons { display: grid; grid-template-columns: repeat(4, 1fr); place-items: center; gap: 10px; background: #262d37; padding: 14px; border-radius: 10px; font-size: 20px; }`,
            },
            {
              title: '3. Individual Cell Alignment (place-self)',
              description: 'Override alignment for a single grid child.',
              html: `<div class="cell-box"><span class="a">Top-Left</span><span class="b">Bottom-Right</span></div>`,
              css: `.cell-box { display: grid; height: 90px; padding: 10px; background: #262d37; border-radius: 10px; } .a { place-self: start; color: #14b8a6; } .b { place-self: end; color: #ff6b2b; }`,
            },
            {
              title: '4. Common Mistake vs. Best Practice',
              description: 'Pass 2 values as (vertical horizontal)—align first, justify second.',
              html: `<div class="stage"><div class="orb">center end = Mid-Right</div></div>`,
              css: `.stage { display: grid; place-items: center end; height: 100px; padding: 12px; background: #262d37; border-radius: 10px; } .orb { background: #14b8a6; color: #0f172a; padding: 6px 12px; border-radius: 8px; font-weight: 800; font-size: 12px; }`,
            },
          ],
          attributes: [
            { name: 'place-items', values: '<align-items> <justify-items>', defaultVal: 'stretch', description: 'Aligns children inside their grid cells.' },
            { name: 'place-content', values: '<align-content> <justify-content>', defaultVal: 'normal', description: 'Aligns the grid tracks inside a larger container.' },
            { name: 'gap', values: '<row-gap> <column-gap>', defaultVal: '0', description: 'Gutters between grid rows and columns.' },
          ],
          browserSupport: {
            support: 'All modern browsers (CSS Grid)',
            proTip: 'In CSS, `place-*` shorthands ALWAYS put the **block/vertical** alignment first and **inline/horizontal** alignment second (`place-items: align justify;`).',
          },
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
    title: 'Transitions, Transforms & Animations',
    subtitle: 'Smooth state transitions, GPU transforms & multi-step @keyframes timelines',
    lessons: [
      {
        id: 'm7-c2-transition-duration',
        trackId: 'css3',
        chapterId: 'css-ch6',
        chapterNumber: 6,
        chapterTitle: 'Transitions, Transforms & Animations',
        tagOrProperty: 'transition',
        title: 'transition-property, duration & timing-function',
        shortDesc: 'Animates hover and state changes smoothly on the GPU.',
        theory: {
          defaultDisplay: 'transition: all 0s ease 0s',
          whatIsIt:
            '`transition` smoothly interpolates CSS property changes over time when a state changes (such as `:hover`, `:focus`, or toggling a class in JS).',
          deepTheory: [
            'A transition needs two key ingredients on the **base selector** (NOT inside `:hover`!): which property to animate (`transition-property`), and how long it should take (`transition-duration`, defaulting to `0s`). Putting `transition` inside `:hover` makes hover-in smooth while hover-out snaps back abruptly!',
            'For silky 60fps/120fps motion, target `transform` and `opacity` instead of `width`, `height`, `top`, or `left`. `transform` and `opacity` run directly on the GPU compositor without forcing the browser to recalculate page layout every frame.',
            '`transition-timing-function` shapes the acceleration curve: `ease-out` starts fast and settles gently (best for UI entrances and hover lifts), while `cubic-bezier(0.34, 1.56, 0.64, 1)` adds a playful spring overshoot.',
          ],
          keyTakeaways: [
            'Put `transition` on the base selector so both enter and exit animate smoothly.',
            'Prefer `transform` and `opacity` (GPU-composited) over `transition: all`.',
            'Keep UI hover transitions snappy between `150ms` and `350ms` with `ease-out`.',
          ],
          analogy:
            '`transition-duration` is a smooth dimmer slider replacing a harsh light switch snap.',
          explainerType: 'motion-stage',
          explainerProps: { mode: 'transition' },
          playgroundPresets: [
            {
              id: 'hover-lift',
              label: 'Hover Lift (0.3s ease-out)',
              note: 'Hover the orange button to test smooth GPU lift.',
              html: `<button class="lift">Hover Me!</button>`,
              css: `.lift { background: #ff6b2b; color: white; border: 0; padding: 12px 22px; border-radius: 10px; font-weight: 800; cursor: pointer; transition-property: transform, box-shadow; transition-duration: 0.3s; transition-timing-function: ease-out; } .lift:hover { transform: translateY(-6px) scale(1.05); box-shadow: 0 12px 24px rgba(255,107,43,0.4); }`,
            },
            {
              id: 'spring-bezier',
              label: 'Spring cubic-bezier Overshoot',
              note: 'Playful bounce curve on hover.',
              html: `<button class="spring">Spring Hover</button>`,
              css: `.spring { background: #14b8a6; color: #0f172a; border: 0; padding: 12px 22px; border-radius: 10px; font-weight: 800; cursor: pointer; transition: transform 0.38s cubic-bezier(0.34, 1.56, 0.64, 1); } .spring:hover { transform: scale(1.12); }`,
            },
          ],
          examples: [
            {
              title: '1. Smooth Hover Lift & Scale',
              description: 'Animating transform cleanly over 0.3s ease-out.',
              html: `<button class="lift">Hover to Lift</button>`,
              css: `.lift { background: #ff6b2b; color: white; border: 0; padding: 12px 22px; border-radius: 10px; font-weight: 800; transition: transform 0.3s ease-out; }\n.lift:hover { transform: translateY(-6px) scale(1.06); }`,
            },
            {
              title: '2. Multi-Property Transition',
              description: 'Animating background-color, border-color, and transform simultaneously.',
              html: `<div class="card">Hover Card</div>`,
              css: `.card { display: inline-block; padding: 14px 20px; border-radius: 10px; background: #262d37; border: 2px solid #343d4b; transition: transform 0.25s ease-out, border-color 0.25s ease-out; } .card:hover { transform: translateY(-4px); border-color: #14b8a6; }`,
            },
            {
              title: '3. Reduced Motion Accessibility Media Query',
              description: 'Respecting users who disable motion in OS accessibility settings.',
              html: `<button class="safe-btn">Accessible Motion</button>`,
              css: `.safe-btn { padding: 10px 18px; background: #14b8a6; color: #0f172a; border: 0; border-radius: 8px; font-weight: 800; transition: transform 0.25s ease-out; } .safe-btn:hover { transform: scale(1.06); } @media (prefers-reduced-motion: reduce) { .safe-btn { transition: none; } }`,
            },
            {
              title: '4. Common Mistake vs. Best Practice',
              description: 'Put transition on .pill (base), NEVER only inside .pill:hover.',
              html: `<button class="pill">Smooth In &amp; Out</button>`,
              css: `.pill { padding: 10px 18px; background: #ff6b2b; color: white; border: 0; border-radius: 999px; font-weight: 700; transition-property: transform; transition-duration: 0.3s; } .pill:hover { transform: scale(1.08); }`,
            },
          ],
          attributes: [
            { name: 'transition-property', values: 'transform, opacity, color, all', defaultVal: 'all', description: 'Which CSS properties interpolate; prefer transform/opacity.' },
            { name: 'transition-duration', values: 's or ms (0.3s, 250ms)', defaultVal: '0s', description: 'Time taken to complete transition.' },
            { name: 'transition-timing-function', values: 'ease | ease-out | linear | cubic-bezier()', defaultVal: 'ease', description: 'Acceleration speed curve.' },
          ],
          browserSupport: {
            support: 'All modern browsers (CSS3)',
            proTip: 'Wrap `transition: none` inside `@media (prefers-reduced-motion: reduce)` for vestibular accessibility.',
          },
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
        chapterTitle: 'Transitions, Transforms & Animations',
        tagOrProperty: 'transform: translate / scale / rotate',
        title: 'transform: translate, scale & rotate',
        shortDesc: 'Moves, scales, and tilts elements visually without reflowing neighbors.',
        theory: {
          defaultDisplay: 'transform: none (requires non-inline box)',
          whatIsIt:
            '`transform` applies 2D or 3D geometric transformations—`translate(X, Y)`, `scale(S)`, and `rotate(deg)`—directly on the GPU without pushing sibling elements out of flow.',
          deepTheory: [
            'Unlike changing `margin-left` or `top`, transforming an element leaves its original layout space untouched so surrounding text and cards never jump or reflow. Additionally, `translate(50%, 50%)` percentages resolve against the element’s OWN width and height—making `translate(-50%, -50%)` ideal for centering.',
            'Transform functions apply from left to right and MUST be combined into a single space-separated `transform` declaration (`transform: translateY(-6px) scale(1.08) rotate(-4deg);`). Writing two separate `transform:` lines causes the second line to completely overwrite the first!',
            'Important gotcha: purely `inline` elements (`<span>` without `inline-block` or Flex/Grid parent) ignore `transform` completely! Also remember `transform-origin` defaults to `center` (`50% 50%`) and can be moved to `top left` or `bottom center` for door/hinge pivots.',
          ],
          keyTakeaways: [
            'Combine multiple functions space-separated in ONE `transform:` line.',
            'Inline `<span>` tags ignore `transform` unless `display: inline-block` (or Flex/Grid child).',
            'Runs on the GPU without triggering layout reflow on neighbors.',
          ],
          analogy:
            '`transform` moves a sticker resting on a sheet of glass above your webpage—nothing underneath shifts.',
          explainerType: 'motion-stage',
          explainerProps: { mode: 'transform' },
          playgroundPresets: [
            {
              id: 'rotate-neg',
              label: 'rotate(-12deg)',
              note: 'Tilts sticker counter-clockwise around its center.',
              html: `<div style="padding:18px;text-align:center"><span class="sticker">ARCADE 99</span></div>`,
              css: `.sticker { display: inline-block; background: #14b8a6; color: #0f172a; padding: 10px 18px; border-radius: 10px; font-weight: 900; transform: rotate(-12deg); }`,
            },
            {
              id: 'combo',
              label: 'translate + scale Combo',
              note: 'Combined in a single transform declaration.',
              html: `<div style="padding:18px;text-align:center"><span class="sticker">SHIFT + ZOOM</span></div>`,
              css: `.sticker { display: inline-block; background: #ff6b2b; color: white; padding: 10px 18px; border-radius: 10px; font-weight: 900; transform: translate(14px, -6px) scale(1.1); }`,
            },
          ],
          examples: [
            {
              title: '1. Tilted Sticker Badge',
              description: 'Rotating an inline-block sticker counter-clockwise.',
              html: `<span class="sticker">ARCADE 99</span>`,
              css: `.sticker { display: inline-block; background: #14b8a6; color: #0f172a; padding: 10px 18px; border-radius: 10px; font-weight: 900; transform: rotate(-12deg); }`,
            },
            {
              title: '2. Combined Translate + Scale',
              description: 'Chaining two transforms in one space-separated value.',
              html: `<div class="box">Shifted &amp; Scaled</div>`,
              css: `.box { display: inline-block; margin: 16px; padding: 12px 18px; background: #ff6b2b; color: white; border-radius: 10px; font-weight: 800; transform: translate(16px, -6px) scale(1.08); }`,
            },
            {
              title: '3. Custom Pivot via transform-origin',
              description: 'Hinging rotation from the top-left corner instead of center.',
              html: `<div class="hinge">Top-Left Pivot</div>`,
              css: `.hinge { display: inline-block; margin: 16px; padding: 10px 16px; background: #262d37; border: 2px solid #14b8a6; border-radius: 8px; transform-origin: top left; transform: rotate(8deg); }`,
            },
            {
              title: '4. Common Mistake vs. Best Practice',
              description: 'Make sure <span> is inline-block so transform actually applies!',
              html: `<span class="ok">inline-block enables rotate!</span>`,
              css: `.ok { display: inline-block; margin: 14px; padding: 8px 14px; background: #14b8a6; color: #0f172a; border-radius: 8px; font-weight: 800; transform: rotate(-6deg); }`,
            },
          ],
          attributes: [
            { name: 'translate(x, y)', values: 'px, %, rem', defaultVal: '0, 0', description: 'Offsets element visually (% relative to own size).' },
            { name: 'scale(n)', values: 'Unitless multiplier (1.1)', defaultVal: '1', description: 'Scales size proportionally without shifting neighbors.' },
            { name: 'rotate(deg)', values: 'deg, turn, rad', defaultVal: '0deg', description: 'Rotates clockwise (+) or counter-clockwise (-).' },
            { name: 'transform-origin', values: 'center, top left, 50% 50%', defaultVal: 'center', description: 'Pivot point for rotate and scale.' },
          ],
          browserSupport: {
            support: 'All modern browsers (Individual CSS transform properties translate/scale/rotate also supported in 95%+ browsers)',
            proTip: 'Modern CSS now also supports standalone `translate`, `scale`, and `rotate` properties so you can animate them independently without overwriting!',
          },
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
        chapterTitle: 'Transitions, Transforms & Animations',
        tagOrProperty: '@keyframes',
        title: '@keyframes Timeline Definitions',
        shortDesc: 'Creates reusable multi-step animation timelines that run automatically.',
        theory: {
          defaultDisplay: 'At-rule timeline (@keyframes name { ... })',
          whatIsIt:
            '`@keyframes` defines a named multi-step animation sequence using `from`/`to` or percentage stops (`0%`, `50%`, `100%`) that any CSS selector can subscribe to.',
          deepTheory: [
            'Unlike `transition`, which only interpolates between two states when triggered by `:hover` or a class change, `@keyframes` lets you choreograph multi-stop animations that start immediately on load, bounce back at `50%`, and loop endlessly.',
            'Keyframes names are **case-sensitive**! If you define `@keyframes pulse` and bind `animation-name: pulseGlow`, the browser silently ignores it with zero error messages.',
            'You can combine stops that share identical styles—like `0%, 100% { transform: scale(1); }`—so infinite pulse loops return seamlessly to their starting state.',
          ],
          keyTakeaways: [
            '`@keyframes` names are case-sensitive (`pulseGlow` ≠ `pulseglow`).',
            'Combine `0%, 100%` for seamless looping cycles.',
            'Animate `transform` and `opacity` inside keyframes for smooth 60fps performance.',
          ],
          analogy:
            '`@keyframes` is the sheet music defining every beat from `0%` to `100%`; elements pick which song to play.',
          explainerType: 'motion-stage',
          explainerProps: { mode: 'keyframes' },
          playgroundPresets: [
            {
              id: 'pulse',
              label: '@keyframes pulseGlow',
              note: '50% midpoint expands and glows smoothly back to 100%.',
              html: `<div style="padding:18px;text-align:center"><div class="beacon">LIVE</div></div>`,
              css: `@keyframes pulseGlow { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.14); opacity: 0.8; } } .beacon { display: inline-block; background: #14b8a6; color: #0f172a; padding: 10px 20px; border-radius: 999px; font-weight: 900; animation: pulseGlow 1.5s infinite; }`,
            },
            {
              id: 'shake',
              label: '@keyframes errorShake',
              note: 'Multi-stop horizontal jitter ideal for failed login inputs.',
              html: `<div style="padding:18px;text-align:center"><div class="err">Invalid Input</div></div>`,
              css: `@keyframes errorShake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-8px); } 75% { transform: translateX(8px); } } .err { display: inline-block; background: #ef4444; color: white; padding: 10px 18px; border-radius: 8px; font-weight: 800; animation: errorShake 0.45s ease-in-out infinite; }`,
            },
          ],
          examples: [
            {
              title: '1. Pulsing Live Beacon',
              description: 'Multi-stop percentage timeline scaling smoothly.',
              html: `<div class="beacon">LIVE</div>`,
              css: `@keyframes pulseGlow { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.14); } }\n.beacon { display: inline-block; margin: 14px; background: #14b8a6; color: #0f172a; padding: 10px 20px; border-radius: 999px; font-weight: 900; animation: pulseGlow 1.5s infinite; }`,
            },
            {
              title: '2. Smooth Continuous Spinner',
              description: 'from / to rotation with linear timing.',
              html: `<div class="spin"></div>`,
              css: `@keyframes spin360 { from { transform: rotate(0deg); } to { transform: rotate(360deg); } } .spin { width: 38px; height: 38px; margin: 14px; border: 4px solid #343d4b; border-top-color: #ff6b2b; border-radius: 999px; animation: spin360 1s linear infinite; }`,
            },
            {
              title: '3. Floating Levitation Effect',
              description: 'Gentle vertical bobbing for hero cards and icons.',
              html: `<div class="bob">Floating Badge</div>`,
              css: `@keyframes floatBob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } } .bob { display: inline-block; margin: 18px; background: #ff6b2b; color: white; padding: 10px 18px; border-radius: 10px; font-weight: 800; animation: floatBob 2s ease-in-out infinite; }`,
            },
            {
              title: '4. Common Mistake vs. Best Practice',
              description: 'Always verify the @keyframes identifier matches animation-name case-for-case.',
              html: `<div class="ok">Exact Name Match!</div>`,
              css: `@keyframes exactMatch { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } } .ok { display: inline-block; padding: 10px 16px; background: #262d37; border: 1px solid #14b8a6; border-radius: 8px; animation-name: exactMatch; animation-duration: 1.4s; animation-iteration-count: infinite; }`,
            },
          ],
          attributes: [
            { name: 'from / 0%', values: 'Starting CSS block', defaultVal: 'Element base style', description: 'Initial keyframe state.' },
            { name: '50% (or any %)', values: 'Intermediate stop', defaultVal: 'Optional', description: 'Mid-timeline choreography stop.' },
            { name: 'to / 100%', values: 'Ending CSS block', defaultVal: 'Element base style', description: 'Final keyframe state.' },
          ],
          browserSupport: {
            support: 'All modern browsers (CSS3 Animations)',
            proTip: 'You can skip declaring `0%` if you want the animation to start smoothly from whatever current CSS properties the element already has!',
          },
          codeExample: {
            html: `<div class="beacon">LIVE</div>`,
            css: `@keyframes pulseGlow { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.14); } }\n.beacon { display: inline-block; background: #14b8a6; color: #0f172a; padding: 10px 20px; border-radius: 999px; font-weight: 900; animation: pulseGlow 1.5s infinite; }`,
          },
        },
      },
      {
        id: 'm8-c2-animation-name',
        trackId: 'css3',
        chapterId: 'css-ch6',
        chapterNumber: 6,
        chapterTitle: 'Transitions, Transforms & Animations',
        tagOrProperty: 'animation-name & duration',
        title: 'animation-name & animation-duration',
        shortDesc: 'Binds elements to @keyframes timelines and sets cycle pacing.',
        theory: {
          defaultDisplay: 'animation-name: none; animation-duration: 0s;',
          whatIsIt:
            '`animation-name` connects an HTML element to a declared `@keyframes` timeline, while `animation-duration` sets how long one complete cycle takes.',
          deepTheory: [
            'Both properties are mandatory to see any animation: binding `animation-name: floatBob` without setting `animation-duration` leaves the duration at its `0s` default, so the animation completes instantly in 0 milliseconds with zero visible frames!',
            'You can comma-separate multiple animations on a single element (`animation-name: fadeIn, floatBob; animation-duration: 0.5s, 2.5s;`) to layer a one-shot entrance with a continuous ambient float.',
            'Pair `animation-timing-function: linear` on continuous spinners so rotation speed stays constant instead of pausing at each turn.',
          ],
          keyTakeaways: [
            'Both `animation-name` and non-zero `animation-duration` are required.',
            'Never wrap `animation-name` in quotes or pick reserved words like `none`.',
            'Comma-separate names and durations to run multiple animations concurrently.',
          ],
          analogy:
            '`animation-name` selects which playlist track to play; `animation-duration` sets the tempo.',
          explainerType: 'motion-stage',
          explainerProps: { mode: 'keyframes' },
          playgroundPresets: [
            {
              id: 'float',
              label: 'floatBob (2s cycle)',
              note: 'Gentle 2-second floating bob animation.',
              html: `<div style="padding:18px;text-align:center"><div class="orb">Floating Orb</div></div>`,
              css: `@keyframes floatBob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } } .orb { display: inline-block; padding: 10px 18px; border-radius: 12px; background: #ff6b2b; color: white; font-weight: 800; animation-name: floatBob; animation-duration: 2s; animation-iteration-count: infinite; }`,
            },
            {
              id: 'fast',
              label: 'Fast 0.7s Cycle',
              note: 'Shorter duration doubles the animation speed.',
              html: `<div style="padding:18px;text-align:center"><div class="orb">Fast Bounce</div></div>`,
              css: `@keyframes floatBob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } } .orb { display: inline-block; padding: 10px 18px; border-radius: 12px; background: #14b8a6; color: #0f172a; font-weight: 800; animation-name: floatBob; animation-duration: 0.7s; animation-iteration-count: infinite; }`,
            },
          ],
          examples: [
            {
              title: '1. Binding Name + Duration',
              description: 'Connecting .badge to @keyframes floatBob over 2s.',
              html: `<div class="badge">Floating Orb</div>`,
              css: `@keyframes floatBob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }\n.badge { display: inline-block; margin: 16px; padding: 10px 18px; border-radius: 10px; background: #ff6b2b; color: white; font-weight: 800; animation-name: floatBob; animation-duration: 2s; animation-iteration-count: infinite; }`,
            },
            {
              title: '2. Delaying Start with animation-delay',
              description: 'Staggering two pills by 0.3s using animation-delay.',
              html: `<div style="display:flex;gap:10px;padding:16px"><span class="p">1</span><span class="p p2">2</span></div>`,
              css: `@keyframes pop { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.18); } } .p { background: #14b8a6; color: #0f172a; padding: 8px 14px; border-radius: 8px; font-weight: 900; animation: pop 1.4s infinite; } .p2 { animation-delay: 0.35s; }`,
            },
            {
              title: '3. Shorthand animation Property',
              description: 'Writing name, duration, timing, and count cleanly in one line.',
              html: `<div class="sh">Shorthand</div>`,
              css: `@keyframes glow { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } } .sh { display: inline-block; padding: 10px 16px; background: #262d37; border: 1px solid #14b8a6; border-radius: 8px; animation: glow 1.4s ease-in-out infinite; }`,
            },
            {
              title: '4. Common Mistake vs. Best Practice',
              description: 'Always provide a non-zero animation-duration (never leave it at 0s).',
              html: `<div class="run">Duration 1.2s Active</div>`,
              css: `@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } } .run { display: inline-block; margin: 16px; padding: 10px; background: #ff6b2b; border-radius: 8px; animation-name: spin; animation-duration: 1.2s; animation-iteration-count: infinite; animation-timing-function: linear; }`,
            },
          ],
          attributes: [
            { name: 'animation-name', values: 'none or @keyframes identifier', defaultVal: 'none', description: 'Case-sensitive name of the @keyframes timeline.' },
            { name: 'animation-duration', values: 's or ms (e.g. 1.2s, 400ms)', defaultVal: '0s', description: 'Length of one cycle; 0s disables visible frames.' },
            { name: 'animation-delay', values: 's or ms (can be negative)', defaultVal: '0s', description: 'Waits before starting (negative starts mid-cycle).' },
          ],
          browserSupport: {
            support: 'All modern browsers (CSS3 Animations)',
            proTip: 'Negative `animation-delay: -0.5s` starts an infinite loop 0.5s into its cycle immediately—great for staggered loading dots!',
          },
          codeExample: {
            html: `<div class="badge">Floating Orb</div>`,
            css: `@keyframes floatBob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }\n.badge { display: inline-block; margin: 16px; padding: 10px 18px; border-radius: 10px; background: #ff6b2b; color: white; font-weight: 800; animation-name: floatBob; animation-duration: 2s; animation-iteration-count: infinite; }`,
          },
        },
      },
      {
        id: 'm8-c4-fill-mode',
        trackId: 'css3',
        chapterId: 'css-ch6',
        chapterNumber: 6,
        chapterTitle: 'Transitions, Transforms & Animations',
        tagOrProperty: 'animation-fill-mode & iteration-count',
        title: 'animation-fill-mode: forwards & iteration-count',
        shortDesc: 'Freezes one-shot entrance frames in place or loops smoothly with alternate.',
        theory: {
          defaultDisplay: 'fill-mode: none; iteration-count: 1; direction: normal;',
          whatIsIt:
            '`animation-fill-mode: forwards` locks an element at its final `100%` keyframe after a one-shot animation completes, while `animation-iteration-count` and `animation-direction` control looping.',
          deepTheory: [
            'Default trap: `animation-fill-mode` defaults to `none`. That means if you create a toast entrance starting at `opacity: 0; transform: translateY(16px)` and animating to `opacity: 1; transform: translateY(0)`, the moment the 0.6s animation finishes, the toast snaps right back to `opacity: 0` and disappears!',
            'Setting `animation-fill-mode: forwards` freezes the `100%` keyframe styles permanently once the animation ends. Using `both` applies the `0%` styles during any `animation-delay` BEFORE starting AND retains the `100%` styles after ending.',
            'For repeating animations, `animation-iteration-count: infinite` loops forever—and pairing it with `animation-direction: alternate` makes every even iteration play backward smoothly (0% → 100% → 0%) without harsh jump cuts.',
          ],
          keyTakeaways: [
            'Always add `animation-fill-mode: forwards` (or `both`) on one-shot fade/slide entrances.',
            '`animation-iteration-count: infinite` loops endlessly.',
            'Pair `infinite` with `animation-direction: alternate` for smooth ping-pong motion.',
          ],
          analogy:
            '`forwards` tells an actor to freeze in their final spotlight pose when the curtain drops instead of snapping back backstage.',
          explainerType: 'motion-stage',
          explainerProps: { mode: 'fill-mode' },
          playgroundPresets: [
            {
              id: 'forwards',
              label: 'fill-mode: forwards (Stays Visible)',
              note: 'Slides up to full opacity: 1 and stays locked there cleanly.',
              html: `<div style="padding:18px;text-align:center"><div class="toast">+150 XP Unlocked!</div></div>`,
              css: `@keyframes slideIn { from { opacity: 0.15; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } } .toast { display: inline-block; opacity: 0.15; background: #14b8a6; color: #0f172a; padding: 10px 18px; border-radius: 10px; font-weight: 800; animation: slideIn 0.6s ease-out forwards; }`,
            },
            {
              id: 'alternate',
              label: 'infinite + direction: alternate',
              note: 'Ping-pongs smoothly between 0.92 and 1.14 scale forever.',
              html: `<div style="padding:18px;text-align:center"><div class="orb">PING-PONG</div></div>`,
              css: `@keyframes glowScale { from { transform: scale(0.92); } to { transform: scale(1.14); } } .orb { display: inline-block; background: #ff6b2b; color: white; padding: 10px 18px; border-radius: 999px; font-weight: 800; animation: glowScale 0.85s ease-in-out infinite alternate; }`,
            },
          ],
          examples: [
            {
              title: '1. Locking Final Frame with forwards',
              description: 'Toast notification enters and stays visible at opacity: 1.',
              html: `<div class="toast">+150 XP Unlocked!</div>`,
              css: `@keyframes slideIn { from { opacity: 0.2; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }\n.toast { display: inline-block; margin: 14px; background: #14b8a6; color: #0f172a; padding: 10px 18px; border-radius: 10px; font-weight: 800; animation: slideIn 0.6s ease-out forwards; }`,
            },
            {
              title: '2. Smooth Ping-Pong Loop (infinite alternate)',
              description: 'Avoids abrupt reset jumps on two-keyframe animations.',
              html: `<div class="orb">PULSE</div>`,
              css: `@keyframes scaleUp { from { transform: scale(0.95); } to { transform: scale(1.12); } } .orb { display: inline-block; margin: 18px; background: #ff6b2b; color: white; padding: 10px 18px; border-radius: 999px; font-weight: 800; animation: scaleUp 0.9s infinite alternate; }`,
            },
            {
              title: '3. Staggered Entrance Using both',
              description: 'fill-mode: both hides delayed items at 0% before their delay expires.',
              html: `<div style="display:flex;gap:8px;padding:12px"><span class="st">1</span><span class="st st2">2</span></div>`,
              css: `@keyframes popIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } } .st { background: #262d37; border: 1px solid #14b8a6; padding: 8px 14px; border-radius: 8px; animation: popIn 0.4s ease-out both; } .st2 { animation-delay: 0.25s; }`,
            },
            {
              title: '4. Common Mistake vs. Best Practice',
              description: 'Forgetting forwards causes fade-in elements to revert to opacity: 0 after finishing.',
              html: `<div class="stay">animation-fill-mode: forwards keeps me visible!</div>`,
              css: `@keyframes appear { from { opacity: 0; } to { opacity: 1; } } .stay { display: inline-block; padding: 10px 16px; background: #14b8a6; color: #0f172a; border-radius: 8px; font-weight: 800; animation-name: appear; animation-duration: 0.6s; animation-fill-mode: forwards; }`,
            },
          ],
          attributes: [
            { name: 'animation-fill-mode', values: 'none | forwards | backwards | both', defaultVal: 'none', description: 'Retains start/end styles before delay or after completion.' },
            { name: 'animation-iteration-count', values: 'Number (1, 3) or infinite', defaultVal: '1', description: 'How many cycles the animation plays.' },
            { name: 'animation-direction', values: 'normal | reverse | alternate | alternate-reverse', defaultVal: 'normal', description: 'alternate reverses odd/even cycles smoothly.' },
          ],
          browserSupport: {
            support: 'All modern browsers (CSS3 Animations)',
            proTip: 'Pause any running keyframe animation on hover cleanly with `animation-play-state: paused;`!',
          },
          codeExample: {
            html: `<div class="toast">+150 XP Unlocked!</div>`,
            css: `@keyframes slideIn { from { opacity: 0.2; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }\n.toast { display: inline-block; background: #14b8a6; color: #0f172a; padding: 10px 18px; border-radius: 10px; font-weight: 800; animation: slideIn 0.6s ease-out forwards; }`,
          },
        },
      },
    ],
  },
];
