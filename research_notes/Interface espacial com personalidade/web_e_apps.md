# Distinctive space-themed web experiences and identity-driven apps: buildable patterns for COSMOS

Scope note: 20 searches/fetches. Only the Igloo Inc case study was fetched in full; the rest relies on search snippets from primary sources (official docs, changelogs, Codrops, Awwwards). Claims marked "(unverified)" come from my own background knowledge and need checking before they are used in decisions.

## 1. Award-level space/galaxy/planet experiences: navigation, buttons, text over moving backgrounds

### Takeaway
The strongest award work does not dress a normal page in stars. It makes one spatial action carry the navigation: scroll moves the camera past objects (Igloo Inc), you drive a vehicle (Bruno Simon), or you scrub time and orbits (NASA Eyes). Transitions come from shaders (frost, chromatic aberration, displacement) rather than DOM fades. UI text is kept minimal and often rendered in WebGL so it can glitch or scramble cheaply. For an app open all day, COSMOS should take the *navigation idea* (scroll/zoom = travel, link = morph the scene) and leave heavy intros and audio as opt-in.

### Cited Findings
- **Igloo Inc (Abeto + Bureaux): Awwwards Site of the Year 2024 and Developer Site of the Year 2024.** A jury member praised how it pairs an immersive 3D experience with easy scroll navigation. — [Awwwards SOTY 2024](https://www.awwwards.com/annual-awards-2024/site-of-the-year); [Awwwards site page](https://www.awwwards.com/sites/igloo-inc)
- Igloo navigation: the landing has three sections. The portfolio is a scroll path where each project is an ice-encased 3D object the camera passes, and each object has a distinct silhouette so they don't blend together. — [Igloo Inc case study](https://www.awwwards.com/igloo-inc-case-study.html)
- Igloo transitions: scene changes mix chromatic aberration, "tech displacement" and a frost effect. The intro is rendered in real time with shaders and flows straight into the main experience. — [Igloo Inc case study](https://www.awwwards.com/igloo-inc-case-study.html)
- Igloo UI: the UI is drawn in WebGL, not HTML/CSS, so glitch and text-scramble effects are cheap. Glitch is a simple shader, which avoids DOM clipping and masking. Scramble works by shifting the offset into an SDF glyph texture, which avoids style recalculation. In the links section, a particle simulation morphs into the volume shape of whichever link is selected. — [Igloo Inc case study](https://www.awwwards.com/igloo-inc-case-study.html)
- Igloo performance: continuous perf measurement with low-end adjustments; a custom VDB-volume exporter compressed below the size of a typical image; procedural geometry; staged texture loading; background shader compilation. Stack: Three.js, three-mesh-bvh, Svelte, GSAP, Vite. Sound effects are synced to particle motion. — [Igloo Inc case study](https://www.awwwards.com/igloo-inc-case-study.html)
- **Bruno Simon folio 2025:** a rebuild of his 2019 "drive a car around a world" portfolio. It is written in TSL (Three.js Shading Language), so it runs on WebGPU when the browser supports it and falls back otherwise. Music is CC0. The code is MIT on GitHub (seen via a mirror). Awwwards SOTD score about 8.05, plus Site of the Month listings. — [Codrops: how I turned my portfolio into a game](https://tympanus.net/codrops/2025/10/06/self-doubt-and-the-quest-for-fun-how-i-ended-up-turning-my-portfolio-into-a-game/); [Awwwards listing](https://www.awwwards.com/sites/bruno-simon-portfolio); [mirror of folio-2025 repo](https://gitee.com/hoppin/folio-2025)
- A three.js forum showcase describes "an open world space experience as a portfolio", i.e. a navigable space scene used as site navigation. — [three.js forum](https://discourse.threejs.org/t/an-open-world-space-experience-as-a-portfolio/74951.md)
- **NASA Eyes on the Solar System** (browser app): its signature controls are a time scrubber (speed up, reverse, 1950–2050), event links that jump the clock and camera to a moment, scrollable guided "story" tours (e.g. Voyager Grand Tour), a trajectory view, and an embed generator with toggles such as time controls and minor moons. — [JPL news on the 2022 revamp](https://www.jpl.nasa.gov/news/explore-the-solar-system-with-nasas-new-and-improved-3d-eyes/); [NASA Eyes hub](https://science.nasa.gov/eyes/); [phys.org](https://phys.org/news/2022-09-explore-solar-nasa-new-and-improved-3d.html)
- Other space-themed Awwwards entries found: Gravity (WebGL "Spacewalk"), NASA Spacecrafts (SOTD Jun 2018, mostly black palette), Space Advisor (SOTD Aug 2016, explorable 3D space), SpaceForce.com, and Virgin Galactic (FWA SOTD, built from multiple WebGL "subscenes"). — [Gravity](https://www.awwwards.com/sites/gravity); [NASA Spacecrafts](https://www.awwwards.com/sites/nasa-spacecrafts); [Space Advisor](https://www.awwwards.com/sites/space-advisor); [Virgin Galactic / DEPT](https://www.deptagency.com/?p=4294147)
- Codrops tutorial: a particle galaxy recreated from the Viverse site (made by OHZI). — [Codrops: Creating a Particles Galaxy with Three.js](https://tympanus.net/codrops/2022/06/21/creating-a-particles-galaxy-with-three-js)
- Three.js Journey has a "Galaxy Generator" lesson (procedural spiral galaxy, regenerated by parameters). — [Three.js Journey](https://threejs-journey.com/lessons/galaxy-generator)
- "Making 100,000 Stars" (Google/web.dev case study) covers rendering a navigable star field in WebGL. — [web.dev](https://web.dev/case-studies/100000stars?hl=en)

### Inferences (mapped to COSMOS screens)
- **Firmamento (galaxies of Universos):** use the Igloo rule that every navigable object needs a *distinct silhouette*. Each Universe galaxy gets a procedurally different shape (spiral arm count, bar, elliptical, ring) seeded from its id. Use the Three.js Journey galaxy-generator approach (instanced points), not one generic galaxy sprite.
- **Sistema Estelar entry = "travel" transition:** replace route fades with a short shader transition (300–500 ms radial displacement or chromatic aberration). Under `prefers-reduced-motion`, fall back to a plain crossfade.
- **Fio de Ariadne:** borrow the Igloo "particles morph into the selected link's shape". When an agent hand-off is selected, gold particles flow along the thread to its target. Keep gold exclusive to this thread.
- **Time scrubber (from NASA Eyes):** a timeline scrubber on a Sistema Estelar that replays document and agent activity (commits, hand-offs) is a strong, non-cheesy space idiom that fits "project memory". Event chips jump the camera and the clock together.
- **Text over moving backgrounds:** keep all reading text in DOM, for accessibility. Use WebGL text only for decorative labels (galaxy names at far zoom), and use scramble only on hover or reveal. Put text on solid or high-opacity glass plates, never directly on particles.
- **Performance for all-day use:** render the 3D scene on demand, only on camera change or animation, and freeze when idle or blurred. Compile shaders in the background and stage textures (Igloo). Audio is off by default.

### Gaps
- Could not verify specific Active Theory, Lusion, Immersive Garden or Resn space projects. No searches were spent on them, so nothing about them is cited.
- No Awwwards SOTD explicitly themed "galaxy" was found; search results said none was clearly identifiable.
- The NASA Eyes UI layout (exact control placement) was not documented in the sources.

## 2. Productivity and creative apps with a signature element

### Takeaway
Each memorable app has *one* ownable system: OP-1 maps encoder colours to on-screen elements, Arc gives every Space its own colour, Nothing uses dot-matrix type, Warp uses blocks, Linear generates a theme from 3 variables, visionOS uses glass ornaments, and Heptabase uses zoom-dependent card titles. COSMOS can make its own system *colour as meaning*: green, blue and gold each bound to a role (like OP-1's encoders), plus one structural unit (like Warp's blocks).

### Cited Findings
- **Teenage Engineering OP-1:** four colour-coded rotary encoders correspond to the graphics on screen. A green element on screen hints that the green encoder changes it. The design is "intuitive and non-technical". The display is a 320×160 colour vector UI. Reviewers describe a stark function-over-form aesthetic. — [TE OP-1 guide: layout](https://teenage.engineering/guides/op-1/original/layout); [TE OP-1 overview](https://teenage.engineering/products/op-1/original/overview); [Juno retrospective](https://www.juno.co.uk/reviews/2020/01/24/teenage-engineering-op1-review-modern-classics/)
- **Arc:** a vertical sidebar that groups content by context, not recency. Each Space has its own tabs, pins and colour theme (solid or gradient, with adjustable grain and opacity). A coloured ring around the window shows the current Space. Design intent was to "evoke the feeling of a movie opening". — [Wikipedia: Arc](https://en.wikipedia.org/wiki/Arc_(web_browser)); [TidBITS](https://tidbits.com/2023/05/01/arc-will-change-the-way-you-work-on-the-web/); [Chris Coyier](https://chriscoyier.net/2022/12/08/whats-good-about-the-arc-browser/); [Inverse interview](https://www.inverse.com/input/design/the-browser-company-arc-design-interview)
- **Linear (2024 refresh):** themes are generated in LCH from 3 inputs (base, accent, contrast) instead of 98 variables. LCH was chosen because it is perceptually close to the eye and handles surface elevations (background, panel, dialog). Later posts: "Behind the latest design refresh" and "Linear liquid glass". — [Linear: How we redesigned the Linear UI (part II)](https://linear.app/now/how-we-redesigned-the-linear-ui); [changelog 2024-03-20](https://linear.app/changelog/2024-03-20-new-linear-ui); [A design reset](https://linear.app/blog/a-design-reset); [Linear liquid glass](https://linear.app/blog/linear-liquid-glass)
- **Nothing OS:** a dot-matrix type language (Ndot / "Ndot 57"). The font is proprietary and not downloadable. It is used for wordmarks and as an optional font for settings titles in Nothing OS 3.0. It is Latin-only, and pixel fonts like Silkscreen are used as stand-ins. — [Nothing community: Ndot57](https://nothing.community/d/104-ndot57-the-nothing-typeface); [Fonts in Use](https://www.fontsinuse.com/typefaces/233367/ndot); [brand guide analysis](https://madegooddesigns.com/nothing-brand-guidelines/)
- **Warp:** a Block groups a command and its output into one atomic unit. The model is a typed list mixing terminal blocks and rich blocks (agent conversations) in one stream. There is a Compact mode, plus a command palette that can toggle UI settings. A user complaint says block chrome adds clutter, which shows the density trade-off. — [Warp docs: blocks](https://docs.warp.dev/features/blocks/block-basics); [Warp blog: block model behind the ADE](https://www.warp.dev/blog/block-model-behind-warps-agentic-development-environment); [How Warp Works](https://www.warp.dev/blog/how-warp-works); [GitHub issue](https://de.github.com/warpdotdev/Warp/issues/4894)
- **Heptabase (semantic zoom on a whiteboard):** below 30% zoom only card titles show, and titles get *larger* at 15% and 10% ("Large text at small zoom"). Hovering a card reveals action buttons. The team claims smooth zoom with nearly 1,000 cards. A sub-whiteboard preview mode is on the roadmap. — [Heptabase newsletter 2024-08-02](https://wiki.heptabase.com/newsletters/2024-08-02); [changelog 2025](https://wiki.heptabase.com/changelog/2025); [roadmap](https://wiki.heptabase.com/roadmap); [ZUI / semantic zoom (Wikipedia)](https://www.wikipedia.org/wiki/ZUI)
- **Kinopio:** click anywhere to create a card, then drag from a card's connector to another card to link them. Cards and connections are unlimited. Users describe it as "cute and quirky". — [Kinopio help](https://help.kinopio.club/posts/creating-cards-and-connections/); [OEG Connect](https://connect.oeglobal.org/t/tagged-for-oeg-connect-kinopio/6650)
- **Apple visionOS ornaments:** ornament backgrounds are glass by default, so buttons on them should be borderless. The system applies a hover highlight when the user looks at one. Toolbars and tab bars become ornaments automatically. Tabs expand to show labels on gaze, so each tab needs a symbol and a short label. — [Apple HIG: ornaments](https://developer.apple.com/design/human-interface-guidelines/ornaments.md); [Create with Swift](https://www.createwithswift.com/creating-ornaments-in-visionos/)
- Secondary/unverified visionOS numbers: ornaments overlap the window by 20 pt; 60×60 pt minimum target. — [WWDC23 notes](https://github.com/WWDCNotes/Content/blob/main/content/notes/wwdc23/10076.md)

### Inferences (mapped to COSMOS screens)
- **Colour-as-function (OP-1 → COSMOS):** bind each Aurora colour to a role across the whole app. Green = create/ignite (new note, new planet), blue = navigate/inspect (focus, zoom, links), gold = Fio de Ariadne only. Every control and on-canvas element of that role uses the same hue, so the colour itself teaches the UI. This is more personal than the generic accent-on-everything SaaS style.
- **Universe colour ring (Arc → COSMOS):** each Universo gets its own nebula tint. A thin aurora ring around the window edge shows which Universo you are in, replacing the generic icon rail. Generate the tints with Linear-style LCH and 3 inputs (base navy, accent, contrast) so that custom Universe themes stay legible.
- **Elevation in LCH:** derive panel, glass and dialog surfaces from the navy base by stepping L in LCH/OKLCH (CSS `oklch()` is native). This avoids hand-tuned grey ramps.
- **Typographic signature (Nothing → COSMOS):** a dot-matrix or star-dot display face for system labels (system names, counters, agent status), with a highly readable sans for body text. Ndot is proprietary, so use an OFL dot-matrix font (e.g. "DotGothic16" or "Doto" on Google Fonts, OFL; unverified) or render the labels as point sprites, like stars.
- **Kháos inbox (Kinopio → COSMOS):** click anywhere in the nebula to drop an idea card, and drag its connector onto a planet to file it. Zero-structure capture.
- **Argonauta log (Warp → COSMOS):** an agent session is a typed list of blocks (command block, file-diff block, hand-off block in gold). Each block is atomic: copy, link or pin it into a planet. Offer a compact density mode from day one.
- **Semantic zoom (Heptabase → COSMOS):** at Firmamento zoom only galaxy names show, scaled up as you zoom out. At Sistema zoom you see planets plus titles. At planet zoom you see the note preview. Hover reveals actions, never permanent buttons on every card.
- **Floating glass ornaments (visionOS → COSMOS):** replace the fixed toolbar with a borderless glass "ornament" bar that hangs off the bottom edge of the focused panel and overlaps it slightly. Icons are borderless with labels that expand on hover or focus.

### Gaps
- Not researched in this pass (no cited sources): Raycast, Things 3, Muse, tldraw, Figma UI3, Cosmos.so, Are.na, Obsidian themes (Minimal, AnuPpuccin, Things). Background knowledge, unverified: Raycast's signature is a single centred command window with a bottom "action bar" (⌘K for secondary actions). Things 3 is known for its "Magic Plus" button, which you drag to the insert position. Muse uses nested boards you zoom into. Cosmos.so and Are.na use minimal-chrome masonry of saved images or blocks. Verify these before citing.
- **License caution (unverified):** since v2, tldraw's SDK uses its own license (production use needs a licence key or shows a watermark), not MIT. Check this before adopting it. MIT-compatible alternatives worth checking: React Flow / xyflow (MIT), Excalidraw (MIT).
- The exact OP-1 mode-to-colour mapping was not confirmed in official docs.

## 3. Patterns for spatial/zoomable apps (galaxy → system → planet → note)

### Takeaway
Three established patterns map directly onto the hierarchy: a zooming UI with semantic zoom, where the level of detail changes with scale (Heptabase thresholds); camera "travel" between levels driven by scroll or clicks (Igloo); and time as a second navigation axis (NASA Eyes). Wrap them with a keyboard-first command palette (Warp/Linear-style) so the spatial view is never the only way to get somewhere.

### Cited Findings
- A ZUI with semantic zoom changes the level of detail of an object to fit its current on-screen size, rather than just scaling it. — [Wikipedia: Zooming user interface](https://www.wikipedia.org/wiki/ZUI)
- Heptabase thresholds: titles only below 30%, enlarged titles at 15% and 10%. The 2022 changelog removed auto-zoom-in when clicking a card at small zoom, so clicking selects and does not jump. — [Heptabase newsletter](https://wiki.heptabase.com/newsletters/2024-08-02); [changelog 2022](https://wiki.heptabase.com/changelog/2022)
- Igloo: scroll is a camera path past distinct objects, and the jury called the navigation easy despite being fully 3D. — [Igloo case study](https://www.awwwards.com/igloo-inc-case-study.html); [Awwwards SOTY](https://www.awwwards.com/annual-awards-2024/site-of-the-year)
- NASA Eyes: time scrubbing, event deep links and guided scroll tours run as separate modes on top of one 3D scene. — [JPL](https://www.jpl.nasa.gov/news/explore-the-solar-system-with-nasas-new-and-improved-3d-eyes/)
- Warp exposes UI toggles through a command palette. — [Warp docs](https://docs.warp.dev/guides/getting-started/how-to-make-warps-ui-more-minimal.md)
- Arc organises by context (Spaces) rather than recency. — [Wikipedia: Arc](https://en.wikipedia.org/wiki/Arc_(web_browser))

### Inferences (concrete COSMOS layout proposal)
- **Zoom levels with explicit thresholds:**
  1. Firmamento: galaxies plus enlarged names.
  2. Universo: star systems as glowing nodes plus names.
  3. Sistema Estelar: planets orbiting, with titles; Argonaut ships visible as moving points.
  4. Planeta: a glass planet docked to the left, and the note editor opening as a glass panel beside it (focus+context: the system stays dimmed behind).
- **Clicking selects; double-click or Enter "travels".** This follows Heptabase's lesson of not auto-zooming on click. Escape or Backspace goes up one level. Breadcrumb as an "orbit path": Firmamento › Universo › Sistema › Planeta, with each crumb a small orbit-ring glyph.
- **Replace the file tree** with an orbit list: in the side panel, a system's planets appear as a vertical list sorted by orbit (recency or importance), with the tree available as a toggle for Obsidian users.
- **Command palette ("Navegador", ⌘K)** as the primary accessible route to any level: fuzzy jump to a planet, run an agent action, toggle density. All spatial navigation has a palette equivalent.
- **Timeline ("Cronógrafo")** docked at the bottom of a Sistema view to scrub project-memory history, with gold markers for Fio hand-offs.
- **Radial menu on a planet** (right-click or hold): 4–6 actions on an orbit ring. It must also open from the keyboard (Shift+F10 / Menu key) as a linear menu for accessibility. No source was found specifically for radial menus in productivity apps (see Gaps).

### Gaps
- No primary research or source was found on radial menu efficiency in desktop apps.
- No sources were found on the performance of 3D canvases kept open all day in Tauri WebViews specifically (WebKitGTK/WebView2 WebGPU support varies; unverified).

## 4. Space-flavoured button and control treatments with documented code

### Takeaway
Several treatments are documented with MIT code or tutorials: magnetic buttons (Codrops, MIT), SVG-filter liquid-glass refraction (CSS + `feDisplacementMap`, multiple tutorials), WebGL glass panes (liquidGL), WebGPU/TSL liquid-glass grids (Codrops), and image-to-particle interactive fields (Codrops). Use glass on a few chrome surfaces only. Refraction costs real performance, and `backdrop-filter` with SVG displacement is Chromium-only (Tauri on macOS/Linux uses WebKit; unverified, needs testing).

### Cited Findings
- **Magnetic Buttons (Codrops, 2020, MIT):** buttons follow the pointer within a radius and come with hover animations, inspired by Cuberto. Repo: github.com/codrops/MagneticButtons. — [Codrops: Magnetic Buttons](https://tympanus.net/codrops/2020/08/05/magnetic-buttons); [mirror/README](https://gitee.com/mirrors_codrops/MagneticButtons); npm alternative [phucbm/magnetic-button](https://cdn.jsdelivr.net/gh/phucbm/magnetic-button@1.1.0/README.md)
- **Liquid glass via SVG filters:** `feDisplacementMap` used as a backdrop filter for refraction, `feGaussianBlur`, and a reflective rim-light step. — [LogRocket](https://blog.logrocket.com/how-create-liquid-glass-effects-css-and-svg/); [Tuts+](https://webdesign.tutsplus.com/liquid-glass-effect-svg-filters--cms-109200t)
- **liquidGL:** WebGL library that turns fixed-position elements into refracted glass panes. — [GitHub naughtyduk/liquidGL](https://github.com/naughtyduk/liquidGL); [README](https://cdn.jsdelivr.net/npm/liquid-gl@2.0.1/README.md)
- **css-liquid-glass:** iOS-style live refraction for buttons and pills. — [CSSScript](https://www.cssscript.com/css-liquid-glass/)
- **Codrops infinite liquid glass grid** (Three.js, WebGPU, TSL): rounded corners, bevels and refraction faked in the material. — [Codrops](https://tympanus.net/codrops/?p=120372)
- **Interactive particles (Codrops):** an instanced particle field that reacts to mouse and touch through an off-screen texture. — [Codrops](https://tympanus.net/codrops/2019/01/17/interactive-particles-with-three-js/)
- **Igloo text scramble via SDF offset** and **particles-morph-to-link** as cheap WebGL UI feedback. — [Igloo case study](https://www.awwwards.com/igloo-inc-case-study.html)
- **visionOS:** borderless buttons on glass, with system hover highlight. — [Apple HIG ornaments](https://developer.apple.com/design/human-interface-guidelines/ornaments.md)

### Inferences (control catalogue for COSMOS)
- **Primary action "Ignite" (green):** a pill becomes a *capsule with a glowing edge*. Use a 1px inner border in a conic gradient, rotated with `@property --angle`, so the glow orbits the edge on hover (pure CSS, cheap). On press, scale to 0.97 with a 120 ms inner flash. Reduced motion: static glow.
- **Orbit-ring toggle:** a switch drawn as a small planet on a ring. The ON state moves the planet around half the orbit (CSS `offset-path` or a rotate transform, 200 ms) and tints the ring green. It stays a native `<button role="switch" aria-checked>`.
- **Star-ignite checkbox:** unchecked is a hollow 4-point star outline. Checked fills it, with a 6-ray burst (SVG stroke-dashoffset, 250 ms). Reduced motion: instant fill.
- **Comet-trail hover on list rows / orbit list:** a 2px gradient streak that follows the pointer along the row's left edge (a CSS custom property set from pointer x). Low cost, and it signals "travel".
- **Magnetic pull, only on the few big canvas targets** (planet, "travel" button), using the Codrops MIT pattern with a small radius (≤12px displacement). Never on dense toolbars, because it hurts precision. Disable under reduced motion.
- **Glass with refraction, only for floating ornaments, the palette and the planet editor frame.** Use the SVG `feDisplacementMap` approach where supported. Fall back to `backdrop-filter: blur()` plus a noise grain (Arc-like grain/opacity controls). Final fallback is a solid surface for low-power mode.
- **Gravity on drag:** when dragging a note from Kháos toward a planet, the planet nearest the pointer grows a halo and the card eases toward it within a snap radius (simple distance easing). Drop to file the note.
- **Fio de Ariadne control:** the only gold element. A hand-off button rendered as a thread spool; hovering draws the gold thread toward its target (SVG path dash animation).
- **Focus states:** use a visible 2px blue (#9ad7ff) "orbit" focus ring with offset, on every control. Never rely on glow alone, because glow on a dark background can fall below non-text contrast requirements.

### Gaps
- No tutorials were found for "warp"/hyperspace route transitions or comet-trail cursors specifically. These are common CodePen material, but nothing authoritative was retrieved.
- Browser support for SVG filters inside `backdrop-filter` (Chromium-only as far as I know) and for WebGPU in Tauri's WebKit WebViews was not verified in this session. Test on macOS (WKWebView), Windows (WebView2) and Linux (WebKitGTK).
- Licenses of css-liquid-glass, liquidGL and @ybouane/liquidglass were not checked. Check their LICENSE files before use.
