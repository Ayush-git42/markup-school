/**
 * 30 Progressive CSS Arcade Levels across 3 Playable Mini-Games:
 * 1. Flexbox Jet-Dock (10 levels)
 * 2. Grid Rover (10 levels)
 * 3. Selector Sniper (10 levels)
 */

export const FLEXBOX_JET_DOCK_LEVELS = [
  {
    id: 'arcade-flex-1',
    level: 1,
    title: 'Orbital Right Dock',
    property: 'justify-content',
    xpReward: 80,
    brief:
      'Align the orange jet drone onto the teal docking pad on the far right side of the bay.',
    hint: 'Use justify-content: flex-end; on #dock-bay along the horizontal main axis.',
    drones: [{ id: 'd1', label: 'JET-01', match: 'a', tone: 'orange' }],
    pads: [{ id: 'p1', label: 'PAD A', match: 'a', tone: 'orange' }],
    starterCss: `#dock-bay {\n  display: flex;\n  \n}`,
    targetCss: `#dock-bay {\n  display: flex;\n  justify-content: flex-end;\n}`,
    solutionNote: 'justify-content: flex-end; pushes items to the end of the main axis.',
  },
  {
    id: 'arcade-flex-2',
    level: 2,
    title: 'Center Wing Formation',
    property: 'justify-content',
    xpReward: 85,
    brief: 'Center both jet drones horizontally in the middle of the landing bay.',
    hint: 'Use justify-content: center; inside #dock-bay.',
    drones: [
      { id: 'd1', label: 'JET-01', match: 'a', tone: 'orange' },
      { id: 'd2', label: 'JET-02', match: 'b', tone: 'amber' },
    ],
    pads: [
      { id: 'p1', label: 'PAD A', match: 'a', tone: 'orange' },
      { id: 'p2', label: 'PAD B', match: 'b', tone: 'amber' },
    ],
    starterCss: `#dock-bay {\n  display: flex;\n  gap: 14px;\n  \n}`,
    targetCss: `#dock-bay {\n  display: flex;\n  gap: 14px;\n  justify-content: center;\n}`,
    solutionNote: 'justify-content: center; groups flex items at the horizontal midpoint.',
  },
  {
    id: 'arcade-flex-3',
    level: 3,
    title: 'Perimeter Split',
    property: 'justify-content',
    xpReward: 95,
    brief:
      'Spread all three drones evenly from edge to edge with maximum space between them.',
    hint: 'justify-content: space-between; pins first & last drones to edges.',
    drones: [
      { id: 'd1', label: 'J1', match: 'a', tone: 'orange' },
      { id: 'd2', label: 'J2', match: 'b', tone: 'amber' },
      { id: 'd3', label: 'J3', match: 'c', tone: 'sky' },
    ],
    pads: [
      { id: 'p1', label: 'P1', match: 'a', tone: 'orange' },
      { id: 'p2', label: 'P2', match: 'b', tone: 'amber' },
      { id: 'p3', label: 'P3', match: 'c', tone: 'sky' },
    ],
    starterCss: `#dock-bay {\n  display: flex;\n  \n}`,
    targetCss: `#dock-bay {\n  display: flex;\n  justify-content: space-between;\n}`,
    solutionNote: 'space-between distributes remaining space strictly between items.',
  },
  {
    id: 'arcade-flex-4',
    level: 4,
    title: 'Lower Hangar Drop',
    property: 'align-items',
    xpReward: 100,
    brief: 'Drop the drone vertically to the bottom floor along the cross axis.',
    hint: 'Use align-items: flex-end; on #dock-bay.',
    drones: [{ id: 'd1', label: 'JET-01', match: 'a', tone: 'orange' }],
    pads: [{ id: 'p1', label: 'PAD A', match: 'a', tone: 'orange' }],
    starterCss: `#dock-bay {\n  display: flex;\n  \n}`,
    targetCss: `#dock-bay {\n  display: flex;\n  align-items: flex-end;\n}`,
    solutionNote: 'align-items controls vertical cross-axis placement when direction is row.',
  },
  {
    id: 'arcade-flex-5',
    level: 5,
    title: 'Zero-G Bullseye',
    property: 'justify-content + align-items',
    xpReward: 110,
    brief: 'Lock both drones right into the dead center (both horizontally and vertically).',
    hint: 'Combine justify-content: center; and align-items: center;.',
    drones: [
      { id: 'd1', label: 'ALPHA', match: 'a', tone: 'orange' },
      { id: 'd2', label: 'BETA', match: 'b', tone: 'sky' },
    ],
    pads: [
      { id: 'p1', label: 'PAD A', match: 'a', tone: 'orange' },
      { id: 'p2', label: 'PAD B', match: 'b', tone: 'sky' },
    ],
    starterCss: `#dock-bay {\n  display: flex;\n  gap: 16px;\n  \n}`,
    targetCss: `#dock-bay {\n  display: flex;\n  gap: 16px;\n  justify-content: center;\n  align-items: center;\n}`,
    solutionNote: 'Centering on both main and cross axes creates the classic Flexbox bullseye.',
  },
  {
    id: 'arcade-flex-6',
    level: 6,
    title: 'Vertical Launch Tower',
    property: 'flex-direction',
    xpReward: 115,
    brief:
      'Switch the main axis vertical and pin the three drones to top, middle, and bottom pads.',
    hint: 'Set flex-direction: column; with justify-content: space-between; and align-items: center;.',
    drones: [
      { id: 'd1', label: 'TOP', match: 'a', tone: 'orange' },
      { id: 'd2', label: 'MID', match: 'b', tone: 'amber' },
      { id: 'd3', label: 'BOT', match: 'c', tone: 'sky' },
    ],
    pads: [
      { id: 'p1', label: 'TOP', match: 'a', tone: 'orange' },
      { id: 'p2', label: 'MID', match: 'b', tone: 'amber' },
      { id: 'p3', label: 'BOT', match: 'c', tone: 'sky' },
    ],
    starterCss: `#dock-bay {\n  display: flex;\n  \n}`,
    targetCss: `#dock-bay {\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  align-items: center;\n}`,
    solutionNote:
      'flex-direction: column rotates the main axis vertically so justify-content becomes top-to-bottom.',
  },
  {
    id: 'arcade-flex-7',
    level: 7,
    title: 'Reverse Polarity',
    property: 'flex-direction: row-reverse',
    xpReward: 120,
    brief:
      'Match each drone color to its colored pad! Sky-pad sits on the left, Orange-pad sits next to it—reverse the drone order and dock on the left.',
    hint: 'With flex-direction: row-reverse;, justify-content: flex-end; pulls the reversed row to the visual left!',
    drones: [
      { id: 'd1', label: 'ORG', match: 'a', tone: 'orange' },
      { id: 'd2', label: 'SKY', match: 'b', tone: 'sky' },
    ],
    pads: [
      { id: 'p1', label: 'ORG', match: 'a', tone: 'orange' },
      { id: 'p2', label: 'SKY', match: 'b', tone: 'sky' },
    ],
    starterCss: `#dock-bay {\n  display: flex;\n  gap: 14px;\n  \n}`,
    targetCss: `#dock-bay {\n  display: flex;\n  gap: 14px;\n  flex-direction: row-reverse;\n  justify-content: flex-end;\n}`,
    solutionNote:
      'row-reverse flips both start/end directions, so flex-end aligns items to the left edge.',
  },
  {
    id: 'arcade-flex-8',
    level: 8,
    title: 'Squadron Wrap Bay',
    property: 'flex-wrap + align-content',
    xpReward: 130,
    brief:
      'Four drones exceed a single narrow bay row. Allow wrapping and pack the wrapped rows cleanly in the vertical center.',
    hint: 'Use flex-wrap: wrap; justify-content: center; align-content: center; and gap: 14px;.',
    stageClass: 'narrow-bay',
    drones: [
      { id: 'd1', label: 'D1', match: 'a', tone: 'orange' },
      { id: 'd2', label: 'D2', match: 'a', tone: 'orange' },
      { id: 'd3', label: 'D3', match: 'a', tone: 'orange' },
      { id: 'd4', label: 'D4', match: 'a', tone: 'orange' },
    ],
    pads: [
      { id: 'p1', label: 'P1', match: 'a', tone: 'orange' },
      { id: 'p2', label: 'P2', match: 'a', tone: 'orange' },
      { id: 'p3', label: 'P3', match: 'a', tone: 'orange' },
      { id: 'p4', label: 'P4', match: 'a', tone: 'orange' },
    ],
    starterCss: `#dock-bay {\n  display: flex;\n  max-width: 150px;\n  gap: 14px;\n  \n}`,
    targetCss: `#dock-bay {\n  display: flex;\n  max-width: 150px;\n  gap: 14px;\n  flex-wrap: wrap;\n  justify-content: center;\n  align-content: center;\n}`,
    solutionNote:
      'align-content controls spacing across wrapped flex lines (unlike align-items).',
  },
  {
    id: 'arcade-flex-9',
    level: 9,
    title: 'VIP Emergency Drop',
    property: 'align-self',
    xpReward: 140,
    brief:
      'Keep normal drones aligned at the top, but override only .drone-vip so it drops down to the bottom emergency pad.',
    hint: 'Keep #dock-bay aligned at flex-start, and add align-self: flex-end; on .drone-vip.',
    drones: [
      { id: 'd1', label: 'REG-1', match: 'a', tone: 'sky' },
      { id: 'd2', label: 'VIP', match: 'vip', tone: 'orange', extraClass: 'drone-vip' },
      { id: 'd3', label: 'REG-2', match: 'a', tone: 'sky' },
    ],
    pads: [
      { id: 'p1', label: 'TOP', match: 'a', tone: 'sky' },
      { id: 'p2', label: 'VIP', match: 'vip', tone: 'orange', extraClass: 'drone-vip' },
      { id: 'p3', label: 'TOP', match: 'a', tone: 'sky' },
    ],
    starterCss: `#dock-bay {\n  display: flex;\n  justify-content: space-around;\n  align-items: flex-start;\n}\n\n.drone-vip {\n  \n}`,
    targetCss: `#dock-bay {\n  display: flex;\n  justify-content: space-around;\n  align-items: flex-start;\n}\n\n.drone-vip {\n  align-self: flex-end;\n}`,
    solutionNote: 'align-self overrides the container align-items value for a single flex child.',
  },
  {
    id: 'arcade-flex-10',
    level: 10,
    title: 'Fleet Priority Reorder',
    property: 'order + align-items',
    xpReward: 160,
    brief:
      'Center the fleet vertically with space-around, then reorder .drone-sky first and .drone-orange last without touching HTML!',
    hint: 'All items start at order: 0. Give .drone-sky { order: -1; } and .drone-orange { order: 1; }.',
    drones: [
      { id: 'd1', label: 'ORG', match: 'org', tone: 'orange', extraClass: 'drone-orange' },
      { id: 'd2', label: 'AMB', match: 'amb', tone: 'amber', extraClass: 'drone-amber' },
      { id: 'd3', label: 'SKY', match: 'sky', tone: 'sky', extraClass: 'drone-sky' },
    ],
    pads: [
      { id: 'p1', label: 'ORG', match: 'org', tone: 'orange', extraClass: 'drone-orange' },
      { id: 'p2', label: 'AMB', match: 'amb', tone: 'amber', extraClass: 'drone-amber' },
      { id: 'p3', label: 'SKY', match: 'sky', tone: 'sky', extraClass: 'drone-sky' },
    ],
    starterCss: `#dock-bay {\n  display: flex;\n  justify-content: space-around;\n  align-items: center;\n}\n\n.drone-sky {\n  \n}\n\n.drone-orange {\n  \n}`,
    targetCss: `#dock-bay {\n  display: flex;\n  justify-content: space-around;\n  align-items: center;\n}\n\n.drone-sky {\n  order: -1;\n}\n\n.drone-orange {\n  order: 1;\n}`,
    solutionNote:
      'Flexbox order sorts visual rendering ascending from lowest integer (-1 < 0 < 1).',
  },
];

export const GRID_ROVER_LEVELS = [
  {
    id: 'arcade-grid-1',
    level: 1,
    title: 'Triple Column Launch',
    property: 'grid-template-columns',
    xpReward: 85,
    brief:
      'Activate CSS Grid on #rover-board and split it into 3 equal columns so each rover settles onto an Energy Core.',
    hint: 'Use display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px;.',
    rovers: [
      { id: 'r1', label: 'R1', className: 'rover-1' },
      { id: 'r2', label: 'R2', className: 'rover-2' },
      { id: 'r3', label: 'R3', className: 'rover-3' },
    ],
    hazards: [],
    starterCss: `#rover-board {\n  display: grid;\n  gap: 12px;\n  \n}`,
    targetCss: `#rover-board {\n  display: grid;\n  gap: 12px;\n  grid-template-columns: repeat(3, 1fr);\n}`,
    solutionNote: 'repeat(3, 1fr) or 1fr 1fr 1fr divides available width into 3 equal columns.',
  },
  {
    id: 'arcade-grid-2',
    level: 2,
    title: 'Wide Core Reactor',
    property: 'fr ratios',
    xpReward: 95,
    brief:
      'The center Energy Core is twice as wide as the flanking side cores! Size the three columns proportionally.',
    hint: 'Set grid-template-columns: 1fr 2fr 1fr; on #rover-board.',
    rovers: [
      { id: 'r1', label: 'SIDE', className: 'rover-1' },
      { id: 'r2', label: 'CORE', className: 'rover-2' },
      { id: 'r3', label: 'SIDE', className: 'rover-3' },
    ],
    hazards: [],
    starterCss: `#rover-board {\n  display: grid;\n  gap: 12px;\n  \n}`,
    targetCss: `#rover-board {\n  display: grid;\n  gap: 12px;\n  grid-template-columns: 1fr 2fr 1fr;\n}`,
    solutionNote: 'fr shares free space proportionally: 2fr receives 50% of 4 total shares.',
  },
  {
    id: 'arcade-grid-3',
    level: 3,
    title: 'Dodge Plasma Crater',
    property: 'grid-column',
    xpReward: 100,
    brief:
      'The 4-column surface grid is active, but a red plasma crater sits in Column 1 & 2! Move .rover to Column 3.',
    hint: 'Set grid-column: 3; on .rover.',
    rovers: [{ id: 'r1', label: 'ROVER', className: 'rover' }],
    hazards: [
      { id: 'h1', label: 'HAZARD', css: 'grid-column: 1; grid-row: 1;' },
      { id: 'h2', label: 'HAZARD', css: 'grid-column: 2; grid-row: 1;' },
    ],
    lockedCss: `#rover-board { display: grid; grid-template-columns: repeat(4, 1fr); grid-template-rows: repeat(3, 1fr); gap: 10px; }`,
    starterCss: `.rover {\n  grid-row: 1;\n  \n}`,
    targetCss: `.rover {\n  grid-row: 1;\n  grid-column: 3;\n}`,
    solutionNote: 'grid-column places a grid item explicitly starting at column line 3.',
  },
  {
    id: 'arcade-grid-4',
    level: 4,
    title: 'Deep Sector Coordinates',
    property: 'grid-column + grid-row',
    xpReward: 110,
    brief:
      'Navigate the rover diagonally across the 4x4 hazard field into Column 4, Row 3.',
    hint: 'Set grid-column: 4; and grid-row: 3; on .rover.',
    rovers: [{ id: 'r1', label: 'ROVER', className: 'rover' }],
    hazards: [
      { id: 'h1', label: 'LASER', css: 'grid-column: 1; grid-row: 1;' },
      { id: 'h2', label: 'LASER', css: 'grid-column: 2; grid-row: 2;' },
      { id: 'h3', label: 'LASER', css: 'grid-column: 3; grid-row: 3;' },
      { id: 'h4', label: 'LASER', css: 'grid-column: 4; grid-row: 2;' },
    ],
    lockedCss: `#rover-board { display: grid; grid-template-columns: repeat(4, 1fr); grid-template-rows: repeat(4, 1fr); gap: 8px; }`,
    starterCss: `.rover {\n  \n}`,
    targetCss: `.rover {\n  grid-column: 4;\n  grid-row: 3;\n}`,
    solutionNote: 'Explicit grid-column and grid-row coordinates pinpoint any cell without HTML edits.',
  },
  {
    id: 'arcade-grid-5',
    level: 5,
    title: 'Heavy Solar Bridge',
    property: 'grid-column span',
    xpReward: 115,
    brief:
      'Stretch the solar bridge .rover horizontally across Columns 2 and 3 in Row 2 to power the double core.',
    hint: 'Use grid-column: 2 / 4; (or 2 / span 2) and grid-row: 2;.',
    rovers: [{ id: 'r1', label: 'BRIDGE', className: 'rover' }],
    hazards: [
      { id: 'h1', label: 'PIT', css: 'grid-column: 1; grid-row: 2;' },
      { id: 'h2', label: 'PIT', css: 'grid-column: 4; grid-row: 2;' },
    ],
    lockedCss: `#rover-board { display: grid; grid-template-columns: repeat(4, 1fr); grid-template-rows: repeat(3, 1fr); gap: 10px; }`,
    starterCss: `.rover {\n  \n}`,
    targetCss: `.rover {\n  grid-column: 2 / 4;\n  grid-row: 2;\n}`,
    solutionNote: 'grid-column: 2 / 4 spans from vertical line 2 to line 4 (2 columns wide).',
  },
  {
    id: 'arcade-grid-6',
    level: 6,
    title: 'Vertical Relay Pylon',
    property: 'grid-row span',
    xpReward: 120,
    brief:
      'Extend the relay rover vertically across Rows 1 through 3 down the far right Column 4.',
    hint: 'Set grid-column: 4; and grid-row: 1 / 4; (or 1 / span 3).',
    rovers: [{ id: 'r1', label: 'PYLON', className: 'rover' }],
    hazards: [
      { id: 'h1', label: 'MINE', css: 'grid-column: 3; grid-row: 1;' },
      { id: 'h2', label: 'MINE', css: 'grid-column: 3; grid-row: 2;' },
      { id: 'h3', label: 'MINE', css: 'grid-column: 4; grid-row: 4;' },
    ],
    lockedCss: `#rover-board { display: grid; grid-template-columns: repeat(4, 1fr); grid-template-rows: repeat(4, 1fr); gap: 8px; }`,
    starterCss: `.rover {\n  \n}`,
    targetCss: `.rover {\n  grid-column: 4;\n  grid-row: 1 / 4;\n}`,
    solutionNote: 'grid-row: 1 / 4 stretches vertically from horizontal line 1 to line 4.',
  },
  {
    id: 'arcade-grid-7',
    level: 7,
    title: 'Titan 2x2 Containment',
    property: 'grid-area (4-value)',
    xpReward: 130,
    brief:
      'Dock the 2x2 Titan Rover strictly inside the center safe zone (Rows 2–4, Columns 2–4) surrounded by perimeter hazards.',
    hint: 'grid-area takes row-start / col-start / row-end / col-end -> 2 / 2 / 4 / 4.',
    rovers: [{ id: 'r1', label: 'TITAN 2x2', className: 'rover' }],
    hazards: [
      { id: 'h1', label: 'HEAT', css: 'grid-column: 1; grid-row: 2;' },
      { id: 'h2', label: 'HEAT', css: 'grid-column: 4; grid-row: 3;' },
      { id: 'h3', label: 'HEAT', css: 'grid-column: 2; grid-row: 1;' },
      { id: 'h4', label: 'HEAT', css: 'grid-column: 3; grid-row: 4;' },
    ],
    lockedCss: `#rover-board { display: grid; grid-template-columns: repeat(4, 1fr); grid-template-rows: repeat(4, 1fr); gap: 8px; }`,
    starterCss: `.rover {\n  \n}`,
    targetCss: `.rover {\n  grid-area: 2 / 2 / 4 / 4;\n}`,
    solutionNote: 'grid-area: r1 / c1 / r2 / c2 combines row and column start/end into one line.',
  },
  {
    id: 'arcade-grid-8',
    level: 8,
    title: 'Named Blueprint Sectors',
    property: 'grid-template-areas',
    xpReward: 140,
    brief:
      'Define a 3-column, 2-row named template where "core" spans Row 2 Columns 2–3, then assign .rover to grid-area: core.',
    hint: 'On #rover-board: grid-template-areas: "wall wall wall" "wall core core"; and on .rover { grid-area: core; }.',
    rovers: [{ id: 'r1', label: 'CORE', className: 'rover' }],
    hazards: [
      { id: 'h1', label: 'WALL', css: 'grid-column: 1; grid-row: 1;' },
      { id: 'h2', label: 'WALL', css: 'grid-column: 1; grid-row: 2;' },
    ],
    starterCss: `#rover-board {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  grid-template-rows: repeat(2, 1fr);\n  gap: 10px;\n  \n}\n\n.rover {\n  \n}`,
    targetCss: `#rover-board {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  grid-template-rows: repeat(2, 1fr);\n  gap: 10px;\n  grid-template-areas:\n    "wall wall wall"\n    "wall core core";\n}\n\n.rover {\n  grid-area: core;\n}`,
    solutionNote: 'Named grid-template-areas let you sketch 2D UI layouts directly in CSS.',
  },
  {
    id: 'arcade-grid-9',
    level: 9,
    title: 'Dual Escort Formation',
    property: 'multi-item grid placement',
    xpReward: 150,
    brief:
      'Place .rover-alpha horizontally across Row 1 Columns 1–3, and .rover-beta vertically in Column 4 across Rows 2–4!',
    hint: '.rover-alpha { grid-column: 1 / 4; grid-row: 1; } and .rover-beta { grid-column: 4; grid-row: 2 / 4; }.',
    rovers: [
      { id: 'r1', label: 'ALPHA', className: 'rover-alpha' },
      { id: 'r2', label: 'BETA', className: 'rover-beta' },
    ],
    hazards: [
      { id: 'h1', label: 'PIT', css: 'grid-column: 2; grid-row: 2;' },
      { id: 'h2', label: 'PIT', css: 'grid-column: 3; grid-row: 3;' },
      { id: 'h3', label: 'PIT', css: 'grid-column: 4; grid-row: 1;' },
    ],
    lockedCss: `#rover-board { display: grid; grid-template-columns: repeat(4, 1fr); grid-template-rows: repeat(4, 1fr); gap: 8px; }`,
    starterCss: `.rover-alpha {\n  \n}\n\n.rover-beta {\n  \n}`,
    targetCss: `.rover-alpha {\n  grid-column: 1 / 4;\n  grid-row: 1;\n}\n\n.rover-beta {\n  grid-column: 4;\n  grid-row: 2 / 4;\n}`,
    solutionNote: 'Independent grid items can span horizontal and vertical tracks simultaneously.',
  },
  {
    id: 'arcade-grid-10',
    level: 10,
    title: 'Command Deck Architecture',
    property: 'Fixed + Fluid Grid + Area',
    xpReward: 175,
    brief:
      'Build a mixed fixed + fluid deck: Columns 70px 1fr 70px, Rows 64px 1fr, gap 10px, and stretch .rover in Row 2 Column 2!',
    hint: '#rover-board { grid-template-columns: 70px 1fr 70px; grid-template-rows: 64px 1fr; gap: 10px; } and .rover { grid-column: 2; grid-row: 2; }.',
    rovers: [{ id: 'r1', label: 'CMD DECK', className: 'rover' }],
    hazards: [
      { id: 'h1', label: 'RAIL', css: 'grid-column: 1; grid-row: 2;' },
      { id: 'h2', label: 'RAIL', css: 'grid-column: 3; grid-row: 2;' },
    ],
    starterCss: `#rover-board {\n  display: grid;\n  gap: 10px;\n  \n}\n\n.rover {\n  \n}`,
    targetCss: `#rover-board {\n  display: grid;\n  gap: 10px;\n  grid-template-columns: 70px 1fr 70px;\n  grid-template-rows: 64px 1fr;\n}\n\n.rover {\n  grid-column: 2;\n  grid-row: 2;\n}`,
    solutionNote: 'Mixing fixed px rails with a fluid 1fr center powers classic Holy Grail dashboards.',
  },
];

export const SELECTOR_SNIPER_LEVELS = [
  {
    id: 'arcade-sniper-1',
    level: 1,
    title: 'Class Tag Lock',
    property: 'element.class',
    xpReward: 75,
    brief:
      'Snipe ONLY the <p> warning elements with class "alert"—do not hit the <div> with class "alert" or regular paragraphs!',
    hint: 'Chain the tag name and class without any space: p.alert',
    sampleSolution: 'p.alert',
    nodes: [
      { id: 'n1', tag: 'div', className: 'alert', label: 'div.alert (Container)', target: false },
      { id: 'n2', tag: 'p', className: 'alert', label: 'p.alert — Voltage Spike!', target: true },
      { id: 'n3', tag: 'p', className: 'info', label: 'p.info — System nominal', target: false },
      { id: 'n4', tag: 'p', className: 'alert', label: 'p.alert — Coolant low!', target: true },
    ],
  },
  {
    id: 'arcade-sniper-2',
    level: 2,
    title: 'Direct Child Combinator',
    property: 'A > B',
    xpReward: 85,
    brief:
      'Hit ONLY top-level <a> links directly inside <nav>, leaving nested submenu links inside .dropdown untouched.',
    hint: 'Use the direct child combinator (>): nav > a',
    sampleSolution: 'nav > a',
    nodes: [
      { id: 'n1', tag: 'nav', className: 'top-nav', label: '<nav class="top-nav">', target: false, children: [
        { id: 'n2', tag: 'a', label: 'a — Home', target: true },
        { id: 'n3', tag: 'a', label: 'a — Tracks', target: true },
        { id: 'n4', tag: 'div', className: 'dropdown', label: '<div class="dropdown">', target: false, children: [
          { id: 'n5', tag: 'a', label: 'a — Nested Profile Link', target: false },
          { id: 'n6', tag: 'a', label: 'a — Nested Settings Link', target: false },
        ]},
      ]},
    ],
  },
  {
    id: 'arcade-sniper-3',
    level: 3,
    title: 'Adjacent Sibling Strike',
    property: 'A + B',
    xpReward: 95,
    brief:
      'Target ONLY the <p> lead paragraph that immediately follows an <h2> heading.',
    hint: 'Use the adjacent sibling combinator (+): h2 + p',
    sampleSolution: 'h2 + p',
    nodes: [
      { id: 'n1', tag: 'article', label: '<article>', target: false, children: [
        { id: 'n2', tag: 'h2', label: 'h2 — Chapter Intro', target: false },
        { id: 'n3', tag: 'p', label: 'p — Lead paragraph (immediately after h2)', target: true },
        { id: 'n4', tag: 'p', label: 'p — Second body paragraph', target: false },
        { id: 'n5', tag: 'p', label: 'p — Closing note', target: false },
      ]},
    ],
  },
  {
    id: 'arcade-sniper-4',
    level: 4,
    title: 'Trailing Sibling Sweep',
    property: 'A ~ B',
    xpReward: 105,
    brief:
      'Snipe ALL <li> items that come AFTER the .checkpoint list item inside the same <ul>.',
    hint: 'Use the general sibling combinator (~): .checkpoint ~ li',
    sampleSolution: '.checkpoint ~ li',
    nodes: [
      { id: 'n1', tag: 'ul', className: 'steps', label: '<ul class="steps">', target: false, children: [
        { id: 'n2', tag: 'li', label: 'li — Step 1 (Cleared)', target: false },
        { id: 'n3', tag: 'li', className: 'checkpoint', label: 'li.checkpoint — Current Stage', target: false },
        { id: 'n4', tag: 'li', label: 'li — Step 3 (Locked)', target: true },
        { id: 'n5', tag: 'li', label: 'li — Step 4 (Locked)', target: true },
      ]},
    ],
  },
  {
    id: 'arcade-sniper-5',
    level: 5,
    title: 'Attribute Equality Lock',
    property: '[attr="val"]',
    xpReward: 110,
    brief:
      'Isolate ONLY <input> fields whose type attribute is exactly "email".',
    hint: 'Use square brackets: input[type="email"]',
    sampleSolution: 'input[type="email"]',
    nodes: [
      { id: 'n1', tag: 'form', label: '<form>', target: false, children: [
        { id: 'n2', tag: 'input', attrs: { type: 'text' }, label: 'input[type="text"] — Username', target: false },
        { id: 'n3', tag: 'input', attrs: { type: 'email' }, label: 'input[type="email"] — Primary Email', target: true },
        { id: 'n4', tag: 'input', attrs: { type: 'password' }, label: 'input[type="password"] — Secret', target: false },
        { id: 'n5', tag: 'input', attrs: { type: 'email' }, label: 'input[type="email"] — Backup Email', target: true },
      ]},
    ],
  },
  {
    id: 'arcade-sniper-6',
    level: 6,
    title: 'HTTPS Prefix Scanner',
    property: '[href^="https"]',
    xpReward: 120,
    brief:
      'Snipe ONLY <a> links whose href starts with "https"—leave internal "/docs" and "http://" links untouched!',
    hint: 'Use the starts-with attribute operator (^=): a[href^="https"]',
    sampleSolution: 'a[href^="https"]',
    nodes: [
      { id: 'n1', tag: 'div', className: 'links', label: '<div class="links">', target: false, children: [
        { id: 'n2', tag: 'a', attrs: { href: '/tracks' }, label: 'a[href="/tracks"] — Internal Track', target: false },
        { id: 'n3', tag: 'a', attrs: { href: 'https://developer.mozilla.org' }, label: 'a[href="https://developer.mozilla.org"]', target: true },
        { id: 'n4', tag: 'a', attrs: { href: 'http://legacy.local' }, label: 'a[href="http://legacy.local"] — Unencrypted', target: false },
        { id: 'n5', tag: 'a', attrs: { href: 'https://w3.org' }, label: 'a[href="https://w3.org"]', target: true },
      ]},
    ],
  },
  {
    id: 'arcade-sniper-7',
    level: 7,
    title: 'Zebra Table Striping',
    property: ':nth-child(even)',
    xpReward: 125,
    brief:
      'Highlight every EVEN row (<li> #2, #4) inside <ul class="grid-list"> using a structural pseudo-class.',
    hint: 'Try .grid-list > li:nth-child(even) (or 2n).',
    sampleSolution: '.grid-list > li:nth-child(even)',
    nodes: [
      { id: 'n1', tag: 'ul', className: 'grid-list', label: '<ul class="grid-list">', target: false, children: [
        { id: 'n2', tag: 'li', label: 'li — Row #1 (Odd)', target: false },
        { id: 'n3', tag: 'li', label: 'li — Row #2 (Even)', target: true },
        { id: 'n4', tag: 'li', label: 'li — Row #3 (Odd)', target: false },
        { id: 'n5', tag: 'li', label: 'li — Row #4 (Even)', target: true },
      ]},
    ],
  },
  {
    id: 'arcade-sniper-8',
    level: 8,
    title: 'Terminal Edge Node',
    property: ':last-child',
    xpReward: 130,
    brief:
      'Target ONLY the final <li> item inside <ol class="crumb"> (to remove its trailing slash divider).',
    hint: 'Use :last-child -> .crumb > li:last-child',
    sampleSolution: '.crumb > li:last-child',
    nodes: [
      { id: 'n1', tag: 'ol', className: 'crumb', label: '<ol class="crumb">', target: false, children: [
        { id: 'n2', tag: 'li', label: 'li — Home', target: false },
        { id: 'n3', tag: 'li', label: 'li — CSS3 Track', target: false },
        { id: 'n4', tag: 'li', label: 'li — Grid Layout (Last)', target: true },
      ]},
    ],
  },
  {
    id: 'arcade-sniper-9',
    level: 9,
    title: 'Active Action Filter',
    property: ':not()',
    xpReward: 140,
    brief:
      'Select every <button> with class "btn" EXCEPT any button that also has class "locked".',
    hint: 'Combine class and negation pseudo-class: button.btn:not(.locked)',
    sampleSolution: 'button.btn:not(.locked)',
    nodes: [
      { id: 'n1', tag: 'div', className: 'toolbar', label: '<div class="toolbar">', target: false, children: [
        { id: 'n2', tag: 'button', className: 'btn', label: 'button.btn — Run Code', target: true },
        { id: 'n3', tag: 'button', className: 'btn locked', label: 'button.btn.locked — Pro Only', target: false },
        { id: 'n4', tag: 'button', className: 'btn', label: 'button.btn — Format CSS', target: true },
        { id: 'n5', tag: 'button', className: 'ghost', label: 'button.ghost — Cancel', target: false },
      ]},
    ],
  },
  {
    id: 'arcade-sniper-10',
    level: 10,
    title: 'Sniper Master Shot',
    property: 'Combined Combinator + :not + :nth-child',
    xpReward: 175,
    brief:
      'Snipe ODD-numbered direct child <li> items inside ul.queue, EXCLUDING any item marked .archived!',
    hint: 'Combine direct child, nth-child(odd), and :not(.archived): ul.queue > li:nth-child(odd):not(.archived)',
    sampleSolution: 'ul.queue > li:nth-child(odd):not(.archived)',
    nodes: [
      { id: 'n1', tag: 'ul', className: 'queue', label: '<ul class="queue">', target: false, children: [
        { id: 'n2', tag: 'li', label: 'li #1 — Active Odd Job', target: true },
        { id: 'n3', tag: 'li', label: 'li #2 — Even Job', target: false },
        { id: 'n4', tag: 'li', className: 'archived', label: 'li #3.archived — Old Odd Job', target: false },
        { id: 'n5', tag: 'li', label: 'li #4 — Even Job', target: false },
        { id: 'n6', tag: 'li', label: 'li #5 — Active Odd Job', target: true },
      ]},
    ],
  },
];
