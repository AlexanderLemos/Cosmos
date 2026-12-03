# Layout, navigation and screen organization patterns for COSMOS

Scope: layout, navigation and screen structure only (not colour, typography, effects or planet rendering). Research run 2026-12-03, about 17 tool calls. Items marked **[unverified]** come from the researcher's prior knowledge of the product and were NOT re-checked against a source in this session; the report writer should treat them as leads rather than as cited fact.

## 1. Which real products use spatial, canvas, zoomable, radial, orbital, timeline or instrument-like navigation well, and how could COSMOS adapt them?

### Takeaway
The strongest references keep one stable spatial frame and change only the level of detail: Muse/Allume (nested boards, zoom in and out), Mass Effect (galaxy, cluster, system, planet), Outer Wilds (one log shown two ways: by place and by clue), Stellarium (full-bleed sky, auto-hiding instrument bars, a status strip), lazygit/btop (fixed panels that build spatial memory). None of them is "sidebar + card grid + right panel". COSMOS can borrow these: drill down from the cosmos to a star system to a planet, two lenses on one dataset, the instrument shown full-bleed with retractable chrome, and fixed "instrument stations".

### Cited Findings

**Outer Wilds: Ship Log (Mobius Digital, 2019)**
- The Ship Log has two modes over the same data. **Map mode** lists by place: you pick a planet, then see its list of entries. **Rumor mode** shows entries as cards for areas or concepts, joined by arrows. One key toggles between the two. Child entries look smaller in Rumor mode and are indented in Map mode. — [New Horizons ship log guide](https://nh.outerwildsmods.com/guides/ship-log); [Custom Ship Log Modes](https://outerwildsmods.com/mods/customshiplogmodes/)
- By default, Rumor mode lays entries out in rows, one row per planet. Auto layout puts planets that orbit the star in a row, then the bodies that orbit those planets in a column, alternating row and column. — [New Horizons ship log guide](https://nh.outerwildsmods.com/guides/ship-log)
- Design rationale: the "detective board" maps discoveries "by how they point to each other" rather than by location. Arrows link entries; an undiscovered entry appears as a placeholder ("?"). It was added because playtesters missed that the text held clues. In other words, it makes the structure of knowledge visible. — [Mobius Digital news, Jan 2018](https://www.mobiusdigitalgames.com/news/archives/01-2018)
- The log builds up across loops and records discovered locations, translated notes, signals and unresolved rumor connections. — [Game Developer critical analysis](https://gamedeveloper.com/design/outer-wilds-critical-analysis)
- Adaptation: on the Sistema Estelar page, the **"Map" lens** lists planets (context, decisions, tasks, progress, requirements, sessions) by orbit; the **"Rumor/Fio" lens** shows the same documents as a clue graph (decision → task → session), with unresolved items as dimmed "?" nodes. One key (e.g. `Tab`) switches lens, like the Ship Log's single toggle.

**Mass Effect: Galaxy Map (BioWare, 2007–2021 Legendary Edition)**
- The map zooms through fixed semantic levels: galaxy → cluster → system → planet. Sources differ on whether there are 3 or 4 levels. — [Gamicus](https://gamicus.gamepedia.com/09:_The_Galaxy_Map); [Fextralife ME1 Locations](https://masseffect1.wiki.fextralife.com/Locations); [Gamepressure ME3](https://www.gamepressure.com/masseffect3/galaxy-map/z33a69)
- In ME1 you aim a reticle at a destination and click to zoom in; right-click zooms out. Cluster level is for travel only: no scanning, no orbiting. — [Prima eGuide](https://primagames.com/eguides/mass-effect-pc-eguide/essentials/spectre-orientation-department/transportation); [Gamerguides ME3 LE](https://gamerguides.com/mass-effect-3-legendary-edition/guide/exploration)
- Status overlays sit on the map at aggregate level: e.g. a Reaper icon over a cluster icon. — [Gamerguides ME3 LE](https://gamerguides.com/mass-effect-3-legendary-edition/guide/exploration)
- Critique: ME1's galaxy map was "little more than a glorified menu". — [Gamepressure](https://www.gamepressure.com/masseffect3/galaxy-map/z33a69)
- Adaptation: give Início → Sistema Estelar → Planeta (doc) **discrete zoom levels**, each with its own verbs. At cosmos level you only choose a system and see aggregate status (an Argonauta active? stale thread?). At system level you see the orbits. At planet level you edit. Right-click / `Esc` / `Backspace` always goes up one level. The "glorified menu" critique is a warning that a spatial skin with no extra information is just decoration.

**Muse / Allume (Ink & Switch spin-off)**
- A board is both document and folder. Any card can itself be a board, so nesting has no depth limit. Zooming moves between levels. The outermost board is a zoomed-out view of everything. — [Muse "nested boards"](https://podcast-preview--muse-website.netlify.app/how/nestedboards)
- Orientation: board space is "anchored to the top left, fixed to a single zoom level" and "expands gradually as you work". The team deliberately rejected a truly infinite canvas. — [Muse nested boards](https://podcast-preview--muse-website.netlify.app/how/nestedboards); [Allume memo "Infinite canvas"](https://allume.com/memos/2020-12-infinite-canvas/)
- A persistent **inbox stack on the left** holds set-aside cards and travels with you between boards. — [Muse nested boards](https://podcast-preview--muse-website.netlify.app/how/nestedboards)
- Linked cards act as shortcuts to deeply nested boards. Breadcrumbs move up the hierarchy. — [Muse guide](https://museapp.com/guide); [Ink & Switch](https://www.inkandswitch.com/muse/)
- Adaptation: Kháos (inbox) is a **persistent "debris tray"** that floats on every screen, like Muse's inbox stack, rather than a separate page. Each Sistema Estelar is a bounded, top-left-anchored board, not an unbounded void.

**Heptabase**
- Layout: left sidebar with apps (Inbox, Journal, Whiteboard, Card Library, Tag DB, Chat) above browser-like tabs (pinned, grouped, tab groups per context). Each tab can open tool panels on the right (Chat, Library, TOC, Info, "Whiteboard location"). Cmd+O opens global search; Cmd+K opens the command palette. — [Heptabase UI logic](https://wiki.heptabase.com/user-interface-logic)
- Whiteboards don't own cards: one card can sit on many boards. Heptabase recommends a 2-level nesting and warns against adding a third level too early. Sections (Cmd/Ctrl+G) keep their titles readable when zoomed out. — [Heptabase nested whiteboard](https://wiki.heptabase.com/nested-whiteboard); [Organize knowledge](https://wiki.heptabase.com/organize-knowledge-and-projects)
- One user reports feeling overwhelmed past about 100 cards per board. A reviewer recommends capturing linearly first (Journal), then promoting cards to a board. — [dev.to review](https://dev.to/pickuma/heptabase-review-visual-note-taking-for-thinking-through-problems-5daa)
- Recent: dotted grid, snap-to-grid and smart guides (v1.114–1.115, Oct 2026). — [Heptabase roadmap](https://wiki.heptabase.com/roadmap)
- Adaptation: the "one note, many constellations" model fits Firmamento. A note can belong to several hand-drawn constellations. "Whiteboard location" maps to an "Onde brilha" panel listing every constellation and system a note appears in. Capture first in Kháos, arrange in Firmamento later.

**Kinopio**
- A spatial "thinking canvas" of cards, connections and boxes, based on the idea that people associate thoughts with places. The author rejects "clean" minimalism as a rule: important controls should be visible as "upfront buttons and dials" and not buried in menus. — [Kinopio Q&A (pketh.org)](https://pketh.org/kinopio-qa.html); [kinopio.club](https://kinopio.club/)
- Boxes group cards and "guide collaborators around your spaces". — [kinopio.club llms.txt](https://kinopio.club/llms.txt)
- Adaptation: this backs up the instrument metaphor. Visible dials and rings (an astrolabe bezel) are a principled alternative to hidden kebab menus.

**Stellarium (planetarium, 26.x)**
- Full-bleed sky. A **bottom status bar** shows observer location, FOV, FPS and simulation date/time, and can be moved to the top. A **left side toolbar** auto-hides and appears when the mouse goes to the bottom-left. Its buttons open floating dialogs (Location F6, Date/Time F5, etc.). Both bars can be locked open with the L-shaped tab in the corner. — [Stellarium user guide](https://stellarium.org/guide/); [BottomStelBar docs](https://stellarium.org/doc/26.0/classBottomStelBar.html); [ch_interface.tex](https://sources.debian.org/src/stellarium/25.4-1/guide/ch_interface.tex)
- Adaptation: Firmamento as **full-bleed sky**, with an L-shaped retractable instrument corner (filters, depth, time) and a one-line "coordinates" strip: current system / note / zoom / date of the vault snapshot. Every panel has a function-key shortcut. Offer a "lock bars" option for users who find auto-hide hard to use (an accessibility toggle).

**Elite Dangerous: galaxy/system map (Frontier)**
- The UX lead discussed designing the map in a 2015 interview: e.g. since players can't bookmark planets, the map highlights relevant ones. — [UXmatters interview with Louise McLennan](https://www.uxmatters.com/mt/archives/2015/09/an-interview-with-louise-mclennan-designer-of-elite-dangerous.php)
- The Odyssey (2021) map redesign drew heavy criticism for performance and usability, and Frontier published its UI/UX thinking afterwards. — [Frontier forum thread](https://forums.frontier.co.uk/threads/interesting-and-maybe-promising-they-seem-to-realize-the-new-ui-is-bad.578267/); [Thinking Behind UI Design in Odyssey](https://forums.frontier.co.uk/goto/post?id=9176634)
- A player describes the camera as a standard orbit camera (Mario 64-style), not isometric. — [Steam discussion](https://steamcommunity.com/app/359320/discussions/0/523083364935234323/?ctp=2)
- Adaptation / warning: a free 3D orbit camera is powerful but disorienting. COSMOS should prefer 2D or 2.5D orbital planes (orrery style) with fixed camera presets, and keep full 3D as an optional view.

**NASA Eyes on the Solar System (JPL, 2022 rebuild)**
- A browser-based 3D solar system. The 2022 upgrade took over two years and focused on controls and navigation. It adds guided "journeys" (e.g. Voyager Grand Tour) and the Artemis I trajectory. — [NASA](https://www.nasa.gov/solar-system/explore-the-solar-system-with-nasas-new-and-improved-3d-eyes)
- Adaptation: **guided journeys**. The Fio de Ariadne can be played as a journey through a system's history, a scrubbable route across sessions and decisions, rather than a static summary card.

**Territory Studio: film FUI (The Martian, 2015)**
- About 400 screens across 8 sets, with almost 100 for Mission Control. "Dialogue, action and factual accuracy governed the placement, interface design and content of each screen". The team inverted the process: story first, aesthetics after. Each screen had one clear purpose. — [Pushing Pixels interview](https://www.pushing-pixels.org/?p=11034); [Territory project page](https://territorystudio.com/project/the-martian/); [VFXWorld](https://d1xfgk3mh635yx.cloudfront.net/vfxworld/interfacing-mars-territory-studio-and-martian)
- Adaptation: give each COSMOS screen one "station purpose" (navigation console, mission log, telemetry, comms), as on a ship bridge. Don't make every screen a generic dashboard.

**Arc browser (The Browser Company)**
- A vertical sidebar organizes by context, not by recency. **Spaces** are tab collections, switched by shortcuts or icons at the bottom of the sidebar. A unified **Command Bar** (Cmd+T) searches tabs, history and actions in one box. **Little Arc** is a small secondary window for links opened from other apps, which can be promoted to the main window. — [Blake Crosley Arc design guide](https://blakecrosley.com/guides/design/arc); [TidBITS](https://tidbits.com/2023/05/01/arc-will-change-the-way-you-work-on-the-web/); [SupaSidebar comparison](https://supasidebar.com/blog/which-browsers-have-arc-features)
- Arc has been sunset in favour of Dia. — [SupaSidebar](https://supasidebar.com/blog/which-browsers-have-arc-features)
- Adaptation: a **"Little Kháos" quick-capture window** (global hotkey, small floating window) that can be promoted into the vault. Systems map to Spaces, switched with `Ctrl+1..9`.

**Teenage Engineering OP-1 Field**
- A UI described as "incredibly purpose-built": no arrow keys or cursor, and only the key parameters exposed. Every screen was reworked screen by screen for the Field. Hardware: four colour-coded encoders mapped to on-screen parameters. — [Magazin Mehatronika review](https://magazinmehatronika.com/en/op-1-field-review); [Thisispaper](https://www.thisispaper.com/mag/op-1-field-teenage-engineering); [TE product page](https://teenage.engineering/products/op-1); [MusicRadar](https://musicradar.com/reviews/teenage-engineering-op-1)
- Adaptation: each instrument screen exposes **max ~4 primary controls** with a fixed screen position. This suits Aparência (theme dials) and the Argonautas status panel.

### Inferences
- The recurring winning move is **one dataset, multiple lenses, one toggle** (Outer Wilds Map/Rumor) plus **discrete semantic zoom** (Mass Effect, Muse). Both are cheaper to build and more accessible than a free 3D camera (the Elite Odyssey backlash).
- Bounded, anchored canvases (Muse) beat infinite ones for orientation. Heptabase's limits (2 nesting levels, about 100 cards) suggest COSMOS should cap depth to Cosmos → System → Planet → (section) and cluster the graph above about 100 visible nodes.

### Gaps
- **[unverified] leads not checked this session** (official URLs given for follow-up):
  - tldraw: infinite canvas, frames, minimap-free with zoom-to-fit/`Shift+1`. https://tldraw.com
  - Obsidian Canvas: JSON canvas, groups, a note embedded as a card. https://obsidian.md/canvas
  - Scrintal: card plus side-by-side "open card" docked. https://scrintal.com
  - Raycast and Linear: Cmd+K palette with nested pages and contextual actions. https://raycast.com, https://linear.app
  - Things 3: "Magic Plus" button and a calm single-column list. https://culturedcode.com/things/
  - Homeworld: sensors manager zoom-out to a tactical overlay.
  - Kerbal Space Program: map view with maneuver nodes on orbits. https://www.kerbalspaceprogram.com
  - No Man's Sky: galaxy map with filter "paths".
  - SpaceEngine and Universe Sandbox: time-scale controls.
  - Game UI Database: https://www.gameuidatabase.com, a searchable screenshot archive and a good place for the designer to browse star-map and codex screens.
- Could not find an official Mobius/Outer Wilds design talk on the exact vanilla Map mode layout; the descriptions come from modding docs.
- Awwwards/FWA space-themed sites and Perception case studies were not reached within the tool budget.
- The Kinopio "5 design principles" page was not fetched; only the Q&A was.

## 2. Layout options per COSMOS screen (2–3 each)

### Takeaway
Replace the shared "sidebar + cards + right panel" shell with **a different instrument per screen** inside a minimal, consistent frame: a top "coordinates" breadcrumb, a bottom status/keys strip, and a floating Kháos tray. Each option below is derived from the cited references in section 1. The mapping itself is the researcher's design proposal, not a sourced fact.

### Cited Findings
(Patterns used are cited in section 1. Below, each option names its source pattern.)

**Início (home)**
- A. **Orrery home (Mass Effect galaxy level)**: the star systems are placed on one 2D plane, arranged by recency (closer to the centre = more recent) or as a fixed grid of "constellation slots". Aggregate badges only, such as an Argonauta docked or an unread Kháos count. One click or Enter zooms into a system. — pattern: [Gamicus galaxy map](https://gamicus.gamepedia.com/09:_The_Galaxy_Map)
- B. **Logbook-first home (Ship Log Map mode)**: the left column is a list of systems. Selecting one shows its latest entries and Fio de Ariadne excerpt on the right. The layout is plain but strongly keyboard-friendly. — pattern: [NH ship log guide](https://nh.outerwildsmods.com/guides/ship-log)
- C. **Today's sky (Stellarium)**: full-bleed view of "what's moving now" (active sessions, recent decisions), with the bottom strip showing vault, date and agents online.

**Sistema Estelar (project page)**
- A. **Orrery with two lenses**: the planets (doc types) sit on fixed orbits around the project star; their positions are stable so users build spatial memory, as in lazygit. `Tab` flips to the **Rumor/Fio lens**, where the same docs become a clue graph with arrows and "?" placeholders for open questions. — [Mobius 2018](https://www.mobiusdigitalgames.com/news/archives/01-2018)
- B. **Fio de Ariadne as spine**: a horizontal golden timeline runs along the bottom (sessions as beads, decisions as knots). Scrubbing it re-highlights which planets changed at that time. It can be played as a "journey" (NASA Eyes). — [NASA Eyes](https://www.nasa.gov/solar-system/explore-the-solar-system-with-nasas-new-and-improved-3d-eyes)
- C. **Bridge stations (Territory)**: a fixed 3-zone console with Navigation (planets) left, Mission log (Fio + sessions) centre and Telemetry (Argonautas, tasks progress) right. Each zone has one purpose. — [Pushing Pixels](https://www.pushing-pixels.org/?p=11034)

**Firmamento (graph)**
- A. **Full-bleed sky + L-corner instruments (Stellarium)**: filters, depth and time sit in a retractable corner with an option to lock it. The bottom strip shows the selected note, zoom and number of visible stars. — [Stellarium guide](https://stellarium.org/guide/)
- B. **Hand-drawn constellations (Heptabase sections + multi-board cards)**: the user names constellations; a note can belong to several. Titles stay legible when zoomed out. — [Heptabase nested whiteboard](https://wiki.heptabase.com/nested-whiteboard)
- C. **Semantic zoom tiers**: far away, only constellations and tags show as labelled regions. Mid zoom shows notes as stars. Close zoom opens a card preview inline (Muse). — [Muse](https://podcast-preview--muse-website.netlify.app/how/nestedboards)

**Notas (editor)**
- A. **Focused manuscript + marginalia**: a single centred text column, with backlinks and "where this note shines" (Heptabase Whiteboard location) shown as margin notes in a star atlas's marginal tables, not a right sidebar. — [Heptabase UI logic](https://wiki.heptabase.com/user-interface-logic)
- B. **Card-in-sky**: the note opens as a card over a dimmed Firmamento, so the user stays oriented (Muse zoom-into-card). `Esc` zooms back out to the same spot.
- C. **Browser-like tabs with tab groups per system (Heptabase/Arc)**, kept as the "power user" fallback.

**Kháos (inbox)**
- A. **Persistent debris tray**: a floating stack docked at the left edge on every screen (Muse inbox). Drag items onto a planet or star to file them. — [Muse](https://podcast-preview--muse-website.netlify.app/how/nestedboards)
- B. **Little Kháos**: a global-hotkey mini window for capture (Little Arc), with an option to promote the item into the vault. — [SupaSidebar](https://supasidebar.com/blog/which-browsers-have-arc-features)
- C. **Linear triage queue (Heptabase Journal-first workflow)**: one item at a time, with single-key verbs: file, link, discard, snooze. — [dev.to review](https://dev.to/pickuma/heptabase-review-visual-note-taking-for-thinking-through-problems-5daa)

**Argonautas (integrations)**
- A. **Harbour/dock**: each agent (Claude Code, Codex, Antigravity, OpenCode) is a ship docked at a berth, in fixed positions. Each berth shows status, last session and the system it's working on. Clicking a ship opens its log (drill-down stack, k9s). — [dev.to TUI patterns](https://dev.to/hyperb1iss/the-terminal-renaissance-designing-beautiful-tuis-in-the-age-of-ai-24do)
- B. **Flight paths on the Início orrery**: active Argonautas are drawn as ships travelling to the system they are writing to. A separate "Comms" list provides the accessible equivalent.
- C. **Widget dashboard (btop)**: one self-contained widget per agent, with connection status, MCP/config path and recent writes. — [dev.to TUI patterns](https://dev.to/hyperb1iss/the-terminal-renaissance-designing-beautiful-tuis-in-the-age-of-ai-24do)

**Aparência (settings/themes)**
- A. **Instrument panel with ≤4 dials (OP-1)**: palette, density, motion and glass intensity, with a live preview of a system next to it. — [Magazin Mehatronika](https://magazinmehatronika.com/en/op-1-field-review)
- B. **Astrolabe/armillary rings**: concentric rings each hold one category (theme, layout, motion, accessibility); rotate a ring to change its value. This needs a linear list fallback for accessibility.
- C. **Plain sectioned page + live specimen**: settings are a utility. Spend the identity budget elsewhere.

**Oráculo (command palette)**
- A. **Centered palette with nested pages (Arc / Heptabase Cmd+K)**: one box searches notes, systems and actions, with scopes. — [Heptabase UI logic](https://wiki.heptabase.com/user-interface-logic); [Arc guide](https://blakecrosley.com/guides/design/arc)
- B. **Radial "oracle ring"**: results are arranged around the cursor or screen centre on an astrolabe bezel. Use this only for ≤8 contextual actions; full search stays linear.
- C. **Bottom "invocation line"** (vim `:` / Stellarium status bar), which keeps the canvas unobstructed.

**CLI/TUI**: see section 4.

### Inferences
- A common frame across screens (coordinates breadcrumb at the top, keys/status strip at the bottom, Kháos tray, Oráculo) keeps the app usable even if each screen's centre is a different instrument.
- Recommended defaults: Início A, Sistema A+B combined (orrery plus golden timeline spine), Firmamento A+C, Notas A, Kháos A+B, Argonautas A, Aparência A, Oráculo A, with B as a contextual addition.

### Gaps
- No user testing data exists for orrery-style project dashboards. Their effectiveness is an inference from the game and app references.

## 3. Orientation and usability in spatial layouts

### Takeaway
The references keep users oriented with **bounded, anchored spaces, breadcrumbs, discrete zoom levels with a consistent "up" action, fixed panel positions, linked shortcuts and keyboard-first navigation**. Free 3D cameras and auto-hiding chrome are the main risks.

### Cited Findings
- Anchored top-left board that grows gradually (rather than infinite space) "to make sure you stay oriented". Breadcrumbs move up nested levels. Linked cards act as shortcuts to deep boards. — [Muse](https://podcast-preview--muse-website.netlify.app/how/nestedboards); [Muse guide](https://museapp.com/guide)
- Older criticism of Muse: the only way to move between boards was to zoom in, then zoom in again elsewhere. In other words, pure spatial navigation needs jump shortcuts. — [anagora Muse node](https://anagora.org/node/muse)
- Limit nesting to about 2 levels. Group items into sections whose titles stay readable at low zoom. Boards with more than ~100 cards overwhelm users. — [Heptabase](https://wiki.heptabase.com/nested-whiteboard); [dev.to review](https://dev.to/pickuma/heptabase-review-visual-note-taking-for-thinking-through-problems-5daa)
- Snap-to-grid and smart guides keep hand-made layouts tidy. — [Heptabase roadmap](https://wiki.heptabase.com/roadmap)
- Discrete zoom levels with one consistent "out" action (right-click). — [Prima ME1](https://primagames.com/eguides/mass-effect-pc-eguide/essentials/spectre-orientation-department/transportation)
- A status bar that always shows where and when you are (location, FOV, date). Function-key shortcuts for every panel. Bars can be locked to defeat auto-hide. — [Stellarium guide](https://stellarium.org/guide/)
- Fixed panel positions build spatial memory; never rearrange panels without user action. — [dev.to TUI article](https://dev.to/hyperb1iss/the-terminal-renaissance-designing-beautiful-tuis-in-the-age-of-ai-24do)
- Zoom levels "mimic stepping in and away in the real world". Frames act as the canvas equivalent of folders. — [Lucid tech blog](https://lucid.co/techblog/2023/08/25/design-for-canvas-based-applications); [Wattenberger, evolving the infinite canvas](https://www.wattenberger.com/thoughts/evolving-the-infinite-canvas)
- Free 3D map redesigns can create usability backlash (Elite Odyssey). — [Frontier forum](https://forums.frontier.co.uk/threads/interesting-and-maybe-promising-they-seem-to-realize-the-new-ui-is-bad.578267/)

### Inferences
- COSMOS checklist:
  1. A "coordinates" breadcrumb, always visible (Cosmos › Sistema X › Decisões).
  2. `Esc`/`Backspace` = up one level everywhere.
  3. Number keys or `g`-prefixed jumps, so users never need to pan.
  4. A minimap/"star chart" only on Firmamento.
  5. Every spatial view has a list twin (Outer Wilds Map vs Rumor) for screen readers and for `prefers-reduced-motion`, which swaps zoom animations for cross-fades.
  6. A "lock instrument bars" setting.
  7. Planet and ship positions stay deterministic, never random.

### Gaps
- No sourced data was found on screen-reader support in tldraw, Heptabase or Muse canvases. The list-twin recommendation is an inference.

## 4. CLI/TUI: terminal apps with strong layout identity, and what transfers

### Takeaway
TUI layout archetypes are well established: persistent multi-panel (lazygit, btop), Miller columns (yazi, ranger), drill-down stack (k9s), widget dashboard (btop), IDE three-panel (Harlequin), overlay popup (fzf, atuin), header + list (htop, tig). COSMOS CLI should pick a **fixed-station layout plus a drill-down stack**, with footer key hints.

### Cited Findings
- The seven archetypes and their examples are as listed above. — [dev.to "Terminal Renaissance"](https://dev.to/hyperb1iss/the-terminal-renaissance-designing-beautiful-tuis-in-the-age-of-ai-24do)
- Lazygit: five stacked left panels (status, files, branches, commits, stash) plus a right detail column. — [louietui lazygit example](https://docs.rs/crate/louietui/latest/source/examples/lazygit.rs); [dev.to](https://dev.to/hyperb1iss/the-terminal-renaissance-designing-beautiful-tuis-in-the-age-of-ai-24do)
- Key layering: L0 universal (arrows, Enter, Esc, q) and L1 vim motions shown in the footer; L2 mnemonic actions shown by `?`; L3 documented only. The footer shows 3–5 hints and changes with focus. — [dev.to](https://dev.to/hyperb1iss/the-terminal-renaissance-designing-beautiful-tuis-in-the-age-of-ai-24do)
- Design for 80 columns. Degrade in tiers (monochrome → 16 ANSI → truecolor). Respect `$NO_COLOR`. — [dev.to](https://dev.to/hyperb1iss/the-terminal-renaissance-designing-beautiful-tuis-in-the-age-of-ai-24do)
- Resize strategies: proportional splits, priority collapse (less important panels hide first), and stacking (inactive panels collapse to title bars). — [Monospace TUI pattern library](https://coreyt.github.io/monospace-design-tui/patterns/)

### Inferences
- COSMOS TUI options:
  - (A) **Ship-log TUI**: left column of systems (the Map mode list); centre shows the selected planet doc rendered as Markdown; a bottom one-line gold "Fio" thread shows the latest sessions; `Tab` toggles the clue-graph lens rendered as an ASCII tree.
  - (B) **Bridge stations**: four fixed panels (Systems / Fio / Argonautas / Kháos), as in btop. Enter drills down k9s-style, with a breadcrumb in the header (`cosmos › sistema › decisões`).
  - (C) **Oráculo popup**: an fzf-style overlay invoked from the shell (`cosmos o`) that does one job and exits.
  - All options: an ASCII orrery header at ≥100 columns that collapses to one status line at 80 columns (priority collapse).

### Gaps
- Charm tools (Glow, Gum, Soft Serve), Posting, Warp blocks and the Textual showcase were not fetched within the budget. **[unverified]** Glow renders Markdown with a pager and file-stash list; Soft Serve is an SSH-served git TUI with tabbed repo views; Posting (Textual) is a Postman-like three-pane TUI with a collection tree, request editor and response pane, and a command palette; Harlequin is a three-pane SQL IDE in Textual; Warp groups commands and outputs into "blocks". URLs: https://github.com/charmbracelet/glow, https://github.com/charmbracelet/soft-serve, https://posting.sh, https://harlequin.sh, https://www.warp.dev, https://textual.textualize.io

## 5. Anti-patterns: what makes a dark app look generic, and how the references avoid it

### Takeaway
"Generic" comes from **structure, not colour**: an identical shell on every screen, cards as the only container, everything hidden in menus, and decorative spatial skins that add no information. The references escape this by giving each view one purpose, exposing the instrument's controls, and making space carry meaning.

### Cited Findings
- Territory: each screen has one clear purpose, and story governs placement. In other words, not every screen is a dashboard. — [Pushing Pixels](https://www.pushing-pixels.org/?p=11034)
- Kinopio's author rejects "clean" minimal UI as a default; controls should be "upfront buttons and dials". — [pketh Q&A](https://pketh.org/kinopio-qa.html)
- A spatial map with no added information becomes "a glorified menu" (ME1 critique). — [Gamepressure](https://www.gamepressure.com/masseffect3/galaxy-map/z33a69)
- OP-1: a purpose-built UI that exposes only key parameters, with no generic cursor and arrow conventions. — [Magazin Mehatronika](https://magazinmehatronika.com/en/op-1-field-review)
- Outer Wilds shows knowledge structure (arrows, "?" unknowns) rather than a flat list of documents. — [Mobius 2018](https://www.mobiusdigitalgames.com/news/archives/01-2018)

### Inferences
- Generic tells to avoid in COSMOS:
  1. The same left sidebar on every screen.
  2. A grid of equal rounded cards with icon + title + 3 stats.
  3. A right "details" drawer as the default inspector.
  4. Empty-state illustrations instead of structure.
  5. Spatial or 3D views that are just backgrounds.
- Replace them with:
  - position that means something (orbit = doc type, distance = recency, arrows = dependency);
  - one instrument per screen;
  - persistent but small global chrome (breadcrumb, status strip, Kháos tray, Oráculo);
  - a list twin for every spatial view (an accessibility and power-user fallback).

### Gaps
- Awwwards/FWA/CSS Design Awards space-themed case studies were not researched (out of budget). There is no sourced "generic dark SaaS" critique article; the anti-pattern list is synthesis.
