<div align="center">

<img src="public/favicon.svg" alt="Markup School Logo" width="84" height="84" />

# Markup School

### **Interactive HTML5 & CSS3 Studio · Arcade · Live Sandboxes**

*A vibrant, hands-on web development learning platform blending **W3Schools-grade structured tutorials**, **Duolingo-style gamified progression**, **real browser-computed validation**, and a **Socratic Gemini AI Coach**.*

<p>
  <img src="https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=0f172a" alt="React 18" />
  <img src="https://img.shields.io/badge/Vite-7.3-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Framer_Motion-11-FF6B2B?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/Firebase-Auth_%26_Firestore-FFCA28?style=for-the-badge&logo=firebase&logoColor=0f172a" alt="Firebase" />
  <img src="https://img.shields.io/badge/Gemini-2.5_Flash-14B8A6?style=for-the-badge&logo=google-gemini&logoColor=white" alt="Gemini 2.5 Flash" />
  <img src="https://img.shields.io/badge/PWA-Installable-A855F7?style=for-the-badge&logo=pwa&logoColor=white" alt="PWA Ready" />
</p>

[Features](#-core-platform-features) · [Curriculum](#-structured-curriculum) · [CSS Arcade](#-css-arcade--interactive-visualizers) · [Capstones](#-mini-capstone-ui-projects) · [Quick Start](#-quick-start) · [Project Structure](#-project-structure)

</div>

---

## ✨ Why Markup School?

Most tutorials rely on static text or brittle string-matching quizzes. **Markup School** renders your actual HTML5 & CSS3 inside an isolated `<iframe>` sandbox (`sandbox="allow-same-origin"`) and inspects real DOM nodes, `getComputedStyle()`, CSS grid tracks, `@keyframes` rules, and bounding-rect collisions in real time.

Every solution you build earns **XP**, builds daily **Streaks**, levels up your **3D Rank Prism**, climbs the **Live Peer Leaderboard**, and unlocks **Verifiable Track Mastery Certificates**.

---

## 🚀 Core Platform Features

| Pillar | What's Inside |
| :--- | :--- |
| **📚 Guided Language Tracks** | **60 deep interactive lessons** (**29 HTML5** + **31 CSS3** across 12 chapters) with multi-paragraph browser mechanics, live toggleable playgrounds, 4 progressive `"Try It Yourself »"` sandboxes per lesson, and complete reference tables. |
| **🕹️ 3 Playable CSS Arcade Games** | **30 sandbox levels** across *Flexbox Jet-Dock*, *Grid Rover*, and *Selector Sniper* using live `getBoundingClientRect()` overlap detection and real `querySelectorAll()` matching. |
| **🎛️ 3 Interactive CSS Visualizers** | Standalone real-time playgrounds with copy-ready CSS for **Flexbox Axes**, **CSS Grid Tracks & Spans**, and **Box Model (`content-box` vs `border-box`)**. |
| **🏗️ 5 Capstone UI Projects** | Real-world HTML5 + CSS3 builds (+250 XP each) audited automatically via DOM & computed styles (*Glass Navbar*, *Pricing Grid*, *Accessible Login*, *Animated Badge*, *Sticky Blog*). |
| **🤖 Socratic Gemini AI Coach** | *"Why Did My CSS Break?"* tutor powered by **Gemini 2.5 Flash** that explains the exact browser rendering rule behind a failed check without spoiling the answer—plus an **On-Demand Custom AI Drill** generator for any tag or property. |
| **🏆 Social & Credentials** | Real-time Firestore **Top-25 Peer Leaderboard**, **Skill Mastery Heatmap**, custom nicknames, and downloadable/printable **Track Mastery Certificates** with unique Verification IDs. |
| **🧊 Pure-CSS 3D Craftsmanship** | Zero heavy WebGL dependencies: GPU-accelerated CSS `preserve-3d` sculptures including a rotating **Orbital Cube**, interactive cursor-tracking **Markup Bot** companion, **TiltCard3D** cards, **TrackHeader3D**, and **RankPrism3D**. |

---

## 📖 Structured Curriculum

Each lesson inside [`LessonView.jsx`](src/pages/LessonView.jsx) opens with a track sidebar navigator, browser rendering deep-dive, live preset playground, 4 editable examples in [`TryItModal.jsx`](src/components/TryItModal.jsx), attribute/property reference table, browser support tips, and a graded challenge.

<details>
<summary><strong>HTML5 Track — 6 Chapters · 29 Tag & Concept Lessons</strong></summary>

1. **Page Skeleton (5):** `<!DOCTYPE html>`, `<html>`, `<head>`, `<meta>` / `<title>`, `<body>`
2. **Text & Links (5):** `<h1>–<h6>`, `<p>`, `<a>`, `<strong> / <em>`, `<ul> / <ol> / <li>`
3. **Media & Embeds (4):** `<img>`, `<figure> / <figcaption>`, `<video> / <audio>`, `<iframe>`
4. **Tables & Containers (4):** `<table> / <tr> / <th> / <td>`, `<thead> / <tbody> / <tfoot>`, `<div>`, `<span>`
5. **Interactive Forms (6):** `<form>`, `<label>`, `<input>` types, `<textarea> / <select>`, `<button>`, HTML5 Validation (`required`, `minlength`, `pattern`)
6. **Semantic HTML5 (5):** `<header> & <nav>`, `<main>`, `<section> & <article>`, `<aside> & <footer>`, `<details> & <summary>`

</details>

<details>
<summary><strong>CSS3 Track — 6 Chapters · 31 Property & Layout Lessons</strong></summary>

1. **Colors, Units & Typography (5):** `color & background-color`, `font-family & font-size`, `font-weight & line-height`, `text-align & text-decoration`, CSS Units (`px`, `rem`, `em`, `%`, `vh/vw`)
2. **The CSS Box Model (6):** `width & height`, `padding`, `border & border-radius`, `margin` & collapse, `box-sizing: border-box`, `overflow`
3. **Display & Positioning (5):** `display` modes, `position: static / relative`, `position: fixed / sticky`, `position: absolute`, `z-index` & stacking contexts
4. **Flexbox Layout (5):** `display: flex & flex-direction`, `justify-content`, `align-items`, `flex-wrap & gap`, `flex-grow / flex-shrink / flex-basis`
5. **CSS Grid Layout (5):** `display: grid & grid-template-columns`, `fr` & `repeat()`, `minmax()` & `auto-fit`, `grid-column / grid-row / grid-area`, `place-items & gap`
6. **Transitions, Transforms & Animations (5):** `transition`, `transform`, `@keyframes`, `animation-name & duration`, `animation-fill-mode & iteration-count`

</details>

> **JavaScript Track:** Listed on the Home roadmap with an **UPCOMING** badge and Launch Notification toggle.

---

## 🕹️ CSS Arcade & Interactive Visualizers

### Playable Mini-Games (30 Levels)
* **✈️ Flexbox Jet-Dock (10 Levels):** Guide color-coded drones onto dashed docking pads using `justify-content`, `align-items`, `flex-direction`, `row-reverse`, `flex-wrap`, `align-content`, `align-self`, and `order`. Any valid CSS solution passes bounding-rect inspection.
* **🤖 Grid Rover (10 Levels):** Steer space rovers across planetary coordinates onto teal Energy Cores using `repeat()`, `fr`, `grid-column`, `grid-row`, spans, and `grid-template-areas` while avoiding red plasma Hazards.
* **🎯 Selector Sniper (10 Levels):** Inspect a live DOM tree and fire exact CSS selectors (`>`, `+`, `~`, `[attr^="..."]`, `:nth-child()`, `:not()`) using real browser `querySelectorAll()` matching.

### Standalone Visualizers
* **Flexbox Axis & Alignment Studio:** Flip between `row`, `row-reverse`, `column`, and `column-reverse` with live **Main Axis** & **Cross Axis** indicator arrows and 1-click Copy CSS.
* **CSS Grid Track & Span Studio:** Adjust column/row counts, per-column `fr` ratios, independent column/row gaps, and featured tile col/row spans.
* **CSS Box Model Inspector:** Drag `width`, `padding`, `border`, and `margin` sliders while comparing rendered width calculations between `content-box` and `border-box`.

---

## 🏗️ Mini Capstone UI Projects

Available under the **Projects** tab in the Navbar (`/projects`), each awarding **+250 XP** upon passing automated DOM & `getComputedStyle()` checks:

1. **Responsive Glass Navbar** — Semantic `<header>` + `<nav>`, Flexbox spacing, frosted `backdrop-filter: blur(...)`
2. **3-Column Pricing Card Grid** — Equal `1fr` Grid columns, generous padding, featured border highlight
3. **Accessible Login Card** — Explicit `<label for>` associations, `type="email"`, `required`, `minlength="8"`, `box-sizing: border-box`
4. **Animated Profile Badge Card** — Flex avatar alignment, circular badge geometry, `@keyframes pulseRing` status dot
5. **Sticky Article Blog Layout** — 2-column CSS Grid, `align-items: start`, `position: sticky` TOC, readable `line-height`

---

## ⌨️ Keyboard Shortcuts & PWA

* **`Cmd / Ctrl + Enter`** — Instantly run & verify code in Challenges, Arcade Games, and Capstone Projects
* **`Esc`** — Dismiss open modals & drawers (*Try It Yourself*, *Custom AI Drill*, *AI Coach*, *Certificate Viewer*, *Arena Picker*)
* **PWA Installable** — Includes [`public/manifest.json`](public/manifest.json), `192×192` & `512×512` PNG app icons, and SVG icon metadata

---

## ⚡ Quick Start

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/Ayush-git42/markup-school.git
cd markup-school
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and fill in your Firebase project config and Google Gemini API key:

```bash
cp .env.example .env
```

```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_GEMINI_API_KEY=your_gemini_api_key
```

### 3. Run Locally or Build for Production

```bash
# Start Vite development server
npm run dev

# Build optimized production bundle
npm run build

# Preview production bundle locally
npm run preview
```

---

## 🗂️ Project Structure

```text
markup-school/
├── public/
│   ├── favicon.svg
│   ├── icon-192.png
│   ├── icon-512.png
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── games/               # FlexboxJetDockGame, GridRoverGame, SelectorSniperGame
│   │   ├── modes/               # TargetMatchMode, BugHunterMode, SpeedRecallMode, ReverseGuessMode
│   │   ├── visualizers/         # FlexboxVisualizer, GridVisualizer, BoxModelVisualizer
│   │   ├── AiCoachDrawer.jsx    # Socratic Gemini 2.5 Flash diagnostic drawer
│   │   ├── ChallengeArena.jsx   # Graded challenge runner + combo XP HUD
│   │   ├── CursorTrackingBot.jsx# Interactive 3D visor companion ("Markup Bot")
│   │   ├── CustomDrillModal.jsx # On-demand AI drill generator modal
│   │   ├── MasteryCertificateModal.jsx # Verifiable downloadable/printable certificates
│   │   ├── Navbar.jsx           # Top navigation + streak/XP/sound pills
│   │   ├── RankPrism3D.jsx      # 3D rank prism badge
│   │   ├── SandboxFrame.jsx     # Isolated iframe DOM & getComputedStyle() evaluator
│   │   ├── TiltCard3D.jsx       # Pointer-reactive 3D card wrapper
│   │   ├── TrackHeader3D.jsx    # Isometric 3D DOM/Box-Model track header
│   │   ├── TryItModal.jsx       # Split-screen HTML/CSS example sandbox
│   │   └── WebDevOrbitalCube.jsx# Pure-CSS 3D rotating cube centerpiece
│   ├── context/
│   │   └── AuthContext.jsx      # Firebase Auth + real-time Firestore user profile sync
│   ├── data/
│   │   ├── modules/             # 8 core curriculum practice modules (48 drills)
│   │   ├── tracks/              # 60 W3Schools-grade HTML5 & CSS3 lessons
│   │   ├── arcadeGamesData.js   # 30 progressive Arcade game levels
│   │   ├── capstoneProjectsData.js # 5 UI Capstone specifications & rules
│   │   ├── curriculum.js
│   │   └── tracks.js
│   ├── pages/
│   │   ├── ArcadeGames.jsx      # Mini-games & interactive CSS visualizers hub
│   │   ├── CapstoneProjects.jsx # Guided HTML5 + CSS3 UI project builder
│   │   ├── Home.jsx             # Personalized hub, language tracks & quick-launch cards
│   │   ├── LandingAuth.jsx      # Animated 3D landing + Firebase sign-in/sign-up
│   │   ├── Leaderboard.jsx      # Real-time Firestore Top-25 peer rankings
│   │   ├── LessonView.jsx       # W3Schools-grade tutorial view + live playgrounds
│   │   ├── ProfileDashboard.jsx # Stats, Skill Heatmap, nickname editor & Certificates
│   │   └── TrackExplorer.jsx    # Chapter-by-chapter HTML5/CSS3 roadmap
│   ├── services/
│   │   └── geminiCoach.js       # @google/genai (gemini-2.5-flash) coach & drill generator
│   └── utils/
│       ├── progressUpdater.js   # Atomic Firestore XP, level, streak & mastery updates
│       ├── sandboxEvaluator.js  # Real browser DOM & computed-style rule engine
│       └── soundEngine.js       # Web Audio API synth sound effects
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

<div align="center">

Built with **React**, **Tailwind CSS**, **Framer Motion**, **Firebase**, and **Google Gemini** by [Ayush-git42](https://github.com/Ayush-git42).

</div>
