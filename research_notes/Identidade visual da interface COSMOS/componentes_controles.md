# Components, controls and micro-interactions with identity for COSMOS

Scope: buttons, controls, components and micro-interactions only (not page layout, colour or type). Every reference is tagged **[inspiration]** (look only) or **[code: LICENSE]** (usable). Links marked "(not re-opened this session)" are well-known references I did not re-fetch; check them before citing in the final report.

---

## 1. How have designers translated physical/scientific instruments into digital controls?

### Takeaway
The successful translations keep one mechanical idea per control (a disc that orbits, a rete that turns, a colour-coded encoder) and map it to one job, with a plain linear fallback underneath. Watchmaking (Ressence, Urwerk), Teenage Engineering and the digital astrolabe/Antikythera reconstructions give the strongest concrete vocabulary: rotating discs instead of hands, satellites crossing a fixed scale, colour linking a knob to its on-screen value.

### Cited Findings

**Celestial instruments, digitally reconstructed**
- Online astrolabe simulator built so students can practise without a physical instrument; the same site has a sine-quadrant simulator with a **draggable cord weight** (direct-manipulation precedent for a "plumb line" scrubber) — [Astrolabe Project](https://astrolabeproject.com/?p=477), [Astrolabe Project p.2](https://astrolabeproject.com/page/2) **[inspiration]**
- Alex Boxer's "Interactive Astrolabe", a browser implementation of the instrument — [alexboxer.com/astrolabe](https://alexboxer.com/astrolabe) **[inspiration]**
- Small demo with "click to rotate the rete" that reveals a star reading for the chosen position — [The Astrolabe demo](https://ai-village-agents.github.io/opus-46-world/astrolabe.html) **[inspiration]**
- ESO Astrolabe Generator produces printable parts including a transparent rete (good source of correct engraved-scale geometry) — [ESO manual](https://www.eso.org/~ohainaut/astrolabe/manual.html) **[inspiration; check credits page for terms]**
- Anatomy of the instrument (mater, plate, rete, rule/alidade) explained per part — [Museo Galileo, Astrolabe components](https://catalogue.museogalileo.it/indepth/AstrolabeComponents.html); the rete is the rotating star map and rule and rete turn together to read time — [St John's College Cambridge](https://www.joh.cam.ac.uk/node/441) **[inspiration]**
- Antikythera: Heidelberg team (Thomas Weibel et al.) published a freely accessible web/VR 3D model, also on Sketchfab, explicitly because video animations are "linear and non-interactive" — [Heidelberg arthistoricum chapter](https://books.ub.uni-heidelberg.de/arthistoricum/catalog/view/1568/2675/131230) **[inspiration; model licence not verified]**
- Earlier Unity3D interactive model (Pavlogeorgatos & Diolatzis 2018); smartphone-operated model by Skoulatos & Brandl — summarised in the same search; UCL 2021 Cosmos-panel reconstruction in *Scientific Reports* is static — [Archaeology.org](https://archaeology.org/news/2021/03/14/210315-antikythera-mechanism-model/), [Live Science](https://www.livescience.com/antikythera-mechanism-worlds-first-computer-modeled.html) **[inspiration]**

**High horology**
- Ressence ROCS (Orbital Convex System): time shown by **convex discs that orbit each other** instead of hands; no crown, set/wound via rotating caseback — [Ressence ROCS](https://ressencewatches.com/pages/rocs), [Type 1 Round](https://ressencewatches.com:443/pages/type-1-round), [Wikipedia](https://en.wikipedia.org/wiki/Ressence) **[inspiration]**
- Urwerk "satellite" wandering hours: a carousel carries satellites bearing hour numerals that **sweep past a fixed minute scale** — analogue and digital reading at once; inspired by the 17th-c. Campanus night clocks — [Monochrome, Urwerk history](https://monochrome-watches.com/retrospective-1997-2023-the-entire-urwerk-collection-explained-complete-history-chronology-all-models-overview), [Urwerk UR-101](https://urwerk.com/collections/ur-satellite/ur-101) **[inspiration]**
- Apple Digital Crown: by default "linear haptic detents — or taps" at set rotation distances; tables can use row-based detents; Apple warns that without visual feedback people assume turning does nothing — [Apple HIG Digital Crown](https://developer.apple.com/design/human-interface-guidelines/digital-crown), [Apple HIG Playing haptics](https://developer.apple.com/design/human-interface-guidelines/playing-haptics) **[inspiration / guideline]**
- Apple patent on crown haptics giving "detent-like operation" — [US11016587B2](https://patents.google.com/patent/US11016587) **[inspiration]**

**Synth / audio hardware**
- Teenage Engineering OP-1: four colour-coded encoders; each parameter on screen is drawn in the colour of the encoder that changes it ("a green graphical element hints the green encoder will change it") — [TE OP-1 layout guide](https://teenage.engineering/guides/op-1/original/layout), [Sound on Sound review](https://www.soundonsound.com/reviews/teenage-engineering-op1) **[inspiration]**
- OP-1 Field later **muted** the encoder palette and removed colour from key legends except Record and Mic (colour kept only where it carries meaning) — [Sound on Sound OP-1 Field](https://www.soundonsound.com/reviews/teenage-engineering-op-1-field) **[inspiration]**

**Evidence on knobs vs touch**
- RWTH Aachen study: users ~20% faster with tangible knobs than virtual knobs — [Voelker et al. 2015 (PDF)](https://almeida.informatik.rwth-aachen.de/publications/voelker2015c.pdf)
- 2023 flight-display study: rotary knobs fastest for small changes, but virtual keypads had lower workload than rotary knobs and drag widgets — [Lanoix 2023 (PDF)](https://publications.polymtl.ca/56777/1/2023_Lanoix_Mechanical_Device_Touchscreen_Widget_Effects.pdf)
- Knobs are the most prevalent control for fine adjustment, sliders for absolute positioning — [TUM thesis (PDF)](https://mediatum.ub.tum.de/doc/1449625/document.pdf)
- NN/g (Raluca Budiu, via Fast Company): main problem with touch replacements of knobs is lack of haptic feedback — [Fast Company](https://www.fastcompany.com/90356020/3-reasons-why-teslas-dashboard-touch-screens-suck); carmakers re-introducing physical controls — [IEEE Spectrum](https://spectrum.ieee.org/touchscreens)

**Explorable explanations (not re-opened this session)**
- Bret Victor, "Explorable Explanations" and "Up and Down the Ladder of Abstraction": scrub numbers inline by dragging, direct manipulation of parameters — [worrydream.com/ExplorableExplanations](https://worrydream.com/ExplorableExplanations/), [worrydream.com/LadderOfAbstraction](https://worrydream.com/LadderOfAbstraction/) **[inspiration]**
- Tangle.js (Bret Victor's reactive-document library, draggable inline numbers) — [worrydream.com/Tangle](https://worrydream.com/Tangle/) **[code: MIT per its site — verify]**

### Inferences
- Pattern to copy: **fixed scale + moving carrier** (Urwerk satellites, astrolabe rete over plate, Ressence discs). This is more legible than a rotating pointer because the reading point never moves; the user always looks at the same "index" mark. Good for Antikythera timeline and any scrubber.
- OP-1's lesson maps to Aurora: tie **one colour to one meaning** (gold = Fio de Ariadne only; green = live/active Argonauta; blue = navigation/selection) and, like OP-1 Field, mute everything else.
- Virtual knobs lose to physical ones and to keypads for workload, so every dial in COSMOS must also accept typing and arrow keys; the dial is a display + coarse input, not the only path.

### Gaps
- Could not confirm the licence of the Heidelberg Antikythera 3D model or Alex Boxer's astrolabe code.
- No primary NN/g article on skeuomorphic knobs found in this session (only the Fast Company report of NN/g views).
- Did not research camera apps (e.g. Halide's manual focus dial) or cockpit HUD sources specifically; Halide's inertial focus/exposure wheel is a known example worth checking (not verified here).

---

## 2. Concrete component proposals for COSMOS

### Takeaway
Each control below = one instrument metaphor + a standard accessible primitive underneath. Sizes assume a 4 px grid, 44×44 px minimum touch target (24×24 px minimum per WCAG 2.2 AA "Target Size (Minimum)"), desktop pointer controls can be visually 28–32 px with a padded hit area.

### Cited Findings (foundations the proposals rest on)
- ARIA slider: `role="slider"`, `aria-valuenow/min/max`, `aria-valuetext` when the number isn't meaningful (e.g. "Monday"), arrows ±1 step, PageUp/PageDown larger steps, Home/End to bounds — [WAI-ARIA APG Slider](https://www.w3.org/WAI/ARIA/apg/patterns/slider/)
- APG has no dedicated rotary pattern; knobs are built on the slider pattern — [APG Slider](https://www.w3.org/WAI/ARIA/apg/patterns/slider/), [react-knob-headless README: "Follows ARIA Slider pattern"](https://github.com/satelllte/react-knob-headless)
- Multi-thumb slider pattern (for ranges) — [APG multi-thumb](https://www.w3.org/WAI/ARIA/apg/patterns/slider-multithumb/)
- Marking/pie menus: marks averaged 3.5× faster than menu selection in Kurtenbach & Buxton's CHI'94 case study (only 2 users, 1 app) — [Autodesk Research](https://research.autodesk.com/publications/user-learning-and-performance-with-marking-menus), caveat in [Berkeley summary](https://people.eecs.berkeley.edu/~fox/summaries/ui/marking_menus.html); depth limits: 4 items/level → max 4 levels, 8 items → max 2 levels at <10% error — [Limits of expert performance (PDF)](https://research.autodesk.com/app/uploads/2023/03/the-limits-of-expert.pdf_recyw5wL6ekPqcE4Q.pdf), [Bill Buxton on pie menus](https://billbuxton.com/PieMenus.html)

### Inferences — the catalogue (proposals, not sourced facts)

**Buttons**
- *Engraved button (secondary)*: no fill; label in small caps with a 1 px inset "engraved" stroke (dark inner shadow top, light bottom). Hover: stroke brightens, 120 ms. Press: translateY(1px) + inner shadow deepens, 60 ms. Use: toolbar actions.
- *Inlaid button (primary)*: flat metal-tone plate with a hairline bezel and a tiny graduation tick at each side (like a scale's end-stops). Pressed: plate "sinks" 1 px and the ticks close in 2 px. Height 32 px desktop / 44 px touch.
- *Bezel button (icon)*: circular 32 px with a 24-tick outer ring at 20% opacity; on hover the ring rotates 15° (one detent) in 160 ms with ease-out; on press ring snaps back. Use: Argonauta actions, close/expand. Reduced motion (Ataraxia): ring does not rotate, only opacity change.
- *Thread button (gold)*: the only gold control, reserved for "follow / edit the Fio de Ariadne". A thin gold line runs under the label and extends 8 px left/right on hover.

**Toggles — eclipse/phase toggle**
- Track 36×20 px; thumb is a disc; "off" = new moon (dark disc with lit rim), "on" = full disc lit (green). Transition = a second disc sliding across (eclipse) 200 ms, cubic-bezier(.2,.8,.2,1). Must keep `role="switch"` + `aria-checked`, a text label, and a non-colour cue (filled vs outline) for colour-blind users. Use: Ataraxia on/off, sync on/off.

**Sliders and steppers — rete / graduated scale**
- *Graduated scale slider*: linear track engraved with minor ticks every step and major ticks every 5; thumb is an alidade (thin bar with a sight notch) that reads the value at the index. Value shown in a small cartouche above. Drag snaps to ticks with a 1-step "magnetic detent" (snap when within 30% of a tick). Keyboard per APG. Use: font size, context budget, recency weighting.
- *Rete dial (circular)*: fixed outer scale (the "mater"), an inner openwork disc that rotates; reading index fixed at 12 o'clock (Urwerk/astrolabe pattern: carrier moves, index stays). Drag = vertical or circular drag (audio-plugin convention), wheel = 1 step, Shift = fine. `role="slider"` with `aria-valuetext`. 64–96 px diameter. Use: time-window ("last 7 days"), zoom of the star map.
- *Stepper*: two small bezel buttons flanking a numeric cartouche; holding repeats with acceleration; the cartouche number "rolls" vertically (odometer) 120 ms.

**Tabs / segmented controls — orbit rings, zodiac sectors**
- *Orbit tabs*: tabs sit on a thin horizontal arc; the active tab is marked by a small planet that travels along the arc to the new tab (220 ms, ease-in-out). Underneath: standard `role="tablist"`, arrow keys move focus, automatic or manual activation per APG Tabs.
- *Zodiac segmented control*: a ring divided into 3–8 sectors for filters (e.g. Planets / Nómoi / Kháos / Argonautas); `role="radiogroup"` with arrow-key navigation. Only use as a ring when ≤8 items; otherwise fall back to a linear segmented control.

**Tooltips / annotations — star-chart labels**
- Label offset from target with a 1 px leader line ending in a 3 px dot, like engraved atlas labels; leader is drawn (stroke-dashoffset) in 120 ms after 300 ms hover delay. Must follow WCAG 1.4.13: dismissable with Esc, hoverable, persistent. Use `role="tooltip"` + `aria-describedby`; never put essential info only in tooltips.

**Progress indicators**
- *Orbit sweep* (determinate): a ring with a planet at the progress angle and an engraved scale; `role="progressbar"` with `aria-valuenow`.
- *Comet trail* (indeterminate): a dot travelling an ellipse with a fading tail; in Ataraxia replace with a static ring + "Working…" text.
- *Gear train* (multi-step agent run): 3–5 small gears, each step's gear turns while active and locks (stops, gains a fill) when done; equals a stepper/list with `aria-current="step"`.

**Date/time pickers — Antikythera dials, volvelles**
- *Volvelle date picker*: two or three concentric paper-like rings (year / month / day) rotated independently; index window at top shows the selected date. Always paired with a typed date field and a regular grid calendar fallback (dial for scanning, grid for picking a specific day). Each ring = a slider with `aria-valuetext="March 2026"`.
- *Antikythera timeline scrub*: a large front dial for the session range plus a small subsidiary dial (like the Metonic/Saros dials) for fine time; the main dial turns the small one via an implied gear ratio. Use: Antikythera view, scrub through project history.

**Status chips for Argonautas**
- Chip = small ship glyph + name + status. States: docked (outline, grey), sailing/running (green, a 2 px "wake" line animating behind the glyph), waiting for input (blue, pulsing beacon every 2 s), error (red/orange with an icon, never colour-only), finished (gold tick only if it touched the Fio). Text status always present for screen readers; use `role="status"` / live region politely for changes.

**Notifications — constellation toasts**
- Toast enters as a few points connecting into a small constellation outline (300 ms), then text fades in. Stack max 3. `role="status"` (polite) for info, `role="alert"` only for errors. Auto-dismiss ≥ 6 s, pausable on hover/focus; in Ataraxia, no line-drawing animation.

**Empty states**
- An empty Kháos inbox = an unlit star chart with a faint grid of right ascension/declination and one CTA; an empty Sistema = a single star with no planets and a "Create first planet" engraved button.

**Loading states**
- Skeletons as faint engraved outlines of the final shape; shimmer replaced by a slow (2 s) sweep of a "meridian" line across them; static in Ataraxia.

**Focus rings**
- Two-ring "bezel" focus: 2 px solid high-contrast ring at 2 px offset + an outer 1 px ring with 12 small ticks (static). Must meet WCAG 2.4.11/2.4.13 focus appearance (≥ 3:1 contrast against adjacent colours). Never animate the focus ring's presence.

**Scrollbars**
- Thin track with graduation ticks every 10% of the document; thumb is an alidade bar. Headings (planets) appear as small dots on the track for long docs. Keep native scrolling; style only (`scrollbar-width`, `::-webkit-scrollbar`).

**Menus — radial/pie menu**
- Context pie menu with 4–8 sectors (respecting the depth limits cited above), centre shows the hovered item's label. Press-drag-release for experts (marking menu), click-to-open for novices. Keyboard: menu opens with the context-menu key/Shift+F10, arrows or number keys select, Esc closes. Expose as `role="menu"` + `menuitem` with a linear DOM order so screen readers get a normal list.

**Command palette — Oráculo**
- Centre-modal text input with an engraved circular glyph that rotates one detent per keystroke (Ataraxia: none). Results as a list (not radial) with category sigils (Telescópio search, Nómoi, planets). Pattern: APG combobox with listbox popup.

**Text inputs**
- Baseline-only field (engraved line) that becomes a full bezel on focus; character count shown as a tiny scale filling. Labels always visible above (no placeholder-only labels).

**Checkboxes — lighting a star**
- 20 px box shows an unlit 4-point star outline; checked = star fills and emits 4 short rays (150 ms). Indeterminate = half-lit star. Native `<input type="checkbox">` underneath; check shape differs from unchecked, not just colour.

### Gaps
- No usability study found that tests volvelle-style date pickers; the grid fallback is a precaution, not evidence-based.
- No sourced timing values from watch/synth makers; durations above are proposals.

---

## 3. Interaction details: feedback, detents, sound, timing

### Takeaway
"Instrument feel" comes from three cues working together: visible detents (ticks + snap), a short settle motion at the end of a drag, and optional click sounds — all of which must degrade to instant changes in Ataraxia.

### Cited Findings
- Apple: default crown feedback is linear detents at fixed rotation intervals; row-based detents when items scroll in; disable detents if they clash with app motion; give visual feedback or users think rotation does nothing — [Apple HIG Digital Crown](https://developer.apple.com/design/human-interface-guidelines/digital-crown)
- Haptics guidance (when to use, matching feedback to visuals) — [Apple HIG Playing haptics](https://developer.apple.com/design/human-interface-guidelines/playing-haptics)
- Tactile/haptic feedback is the main thing touch replacements of knobs lose (NN/g via Fast Company) — [Fast Company](https://www.fastcompany.com/90356020/3-reasons-why-teslas-dashboard-touch-screens-suck)
- Audio knob convention: drag gesture handling (react-knob-headless uses @use-gesture for mouse and touch) — [react-knob-headless](https://github.com/satelllte/react-knob-headless)

### Inferences
- **Visual detents** substitute for haptics on desktop: on each step crossed, the nearest tick brightens for 80 ms and the value cartouche ticks; at the bounds, an "end-stop" bump (2 px overshoot then back, 120 ms).
- **Timing palette** (proposal): micro feedback 60–120 ms; state change 160–240 ms; travel (orbit tab planet, toast constellation) 220–320 ms; easing ease-out for responses (`cubic-bezier(.2,.8,.2,1)`), gentle spring only on release of drags (settle into detent). Ataraxia (`prefers-reduced-motion` or user toggle): replace all travel with cross-fade ≤ 100 ms or instant.
- **Sound (opt-in, off by default)**: one soft mechanical click per detent, rate-limited (max ~20/s) so fast spins don't buzz; a low chime for Fio updates. Respect a global mute.
- **Drag mapping for dials**: vertical drag (audio-plugin norm, predictable) as primary; circular drag optional. Show the value while dragging.
- **Tauri desktop**: macOS trackpads can provide haptic feedback only through native APIs (NSHapticFeedbackManager); possible via a Tauri plugin but not needed for v1 (not verified here).

### Gaps
- No primary source found on u-he/Arturia/Ableton knob drag conventions (vertical vs circular, fine-mode modifier); this is common practice but unverified in this session.

---

## 4. Accessibility and usability

### Takeaway
Use instrument visuals as skins over standard ARIA patterns (slider, switch, radiogroup, tablist, menu, combobox). Radial/rotary controls fail when they are the only input, have more than ~8 sectors, rely on circular dragging, or hide labels; avoid those.

### Cited Findings
- APG Slider keyboard: Right/Up +1, Left/Down −1, Home/End to min/max, PageUp/PageDown larger steps; `aria-valuetext` for human-readable values; `aria-labelledby` to visible label — [APG Slider](https://www.w3.org/WAI/ARIA/apg/patterns/slider/)
- APG examples worth copying for dial semantics: vertical temperature slider, rating slider, media seek slider — [Temperature](https://www.w3.org/WAI/ARIA/apg/patterns/slider/examples/slider-temperature/), [Rating](https://www.w3.org/WAI/ARIA/apg/patterns/slider/examples/slider-rating/), [Seek](https://www.w3.org/WAI/ARIA/apg/patterns/slider/examples/slider-seek/)
- WCAG working example: custom slider built on top of a native slider — [W3C WCAG 2.1 working example](https://www.w3.org/WAI/WCAG21/working-examples/providing-single-point-control-slider)
- React Aria `useSlider` = behaviour + accessibility for linear sliders; React Aria has `useColorWheel` as the closest circular reference (thumb on a ring, keyboard support) — [useSlider](https://react-spectrum.adobe.com/react-aria/useSlider.html), [useColorWheel](https://react-aria.adobe.com/ColorWheel/useColorWheel)
- Marking menu depth/breadth limits (see §2) — [Autodesk Research PDF](https://research.autodesk.com/app/uploads/2023/03/the-limits-of-expert.pdf_recyw5wL6ekPqcE4Q.pdf)
- Experts still revert to the visible menu to refresh their memory of layout — [Autodesk Research, CHI'94](https://research.autodesk.com/publications/user-learning-and-performance-with-marking-menus)
- Virtual keypads produced lower workload than rotary knobs and drag widgets — [Lanoix 2023](https://publications.polymtl.ca/56777/1/2023_Lanoix_Mechanical_Device_Touchscreen_Widget_Effects.pdf)

### Inferences (checklist)
- **Dials**: `role="slider"`; single tab stop; arrows/Home/End/PageUp/PageDown; double-click or Enter opens a numeric input; WCAG 2.5.7 "Dragging movements" requires a non-drag alternative — arrows + clickable ticks satisfy it.
- **Radial menu**: DOM in a linear order; arrows move clockwise/counter-clockwise; numbers 1–8 jump; Esc closes and returns focus; labels visible (not icon-only); always also reachable via Oráculo.
- **Volvelle / Antikythera pickers**: one ring = one slider; never require rotating several rings in sync to reach a value; provide a typed field.
- **Hit targets**: ≥ 24×24 CSS px (WCAG 2.2 2.5.8), 44 px on touch; for small dials, make the whole dial face the hit area, not the thumb.
- **Contrast**: engraved/inset looks tend to fall under 3:1 for UI component boundaries (WCAG 1.4.11) — engraved strokes are decoration; add a solid boundary or label that passes.
- **Motion**: honour `prefers-reduced-motion` and the in-app Ataraxia; nothing essential conveyed by motion (e.g. "running" also shown as text).
- **Colour**: states never colour-only (green vs blue vs gold) — pair with shape/icon/text.
- **Known failure modes to avoid**: circular drag as the only input (hard with trackpads/motor impairments); dials with no numeric readout; >8 radial items; deep nested pie menus; tiny bezel ticks as the only affordance; skeuomorphic toggles whose on/off state is ambiguous (e.g. moon phase without label).

### Gaps
- No usability study found specifically on radial menus with screen readers; the linear-DOM approach is a reasoned recommendation.

---

## 5. Open-source libraries to adapt

### Takeaway
Best base: headless primitives (Radix / React Aria / Ark UI) for semantics + a headless knob (react-knob-headless, MIT) for rotary input; for radial menus, ray-menu (MIT) or Kando (MIT, desktop app, study only). Verify each repo's LICENSE file before vendoring.

### Cited Findings
- **react-knob-headless** — MIT; unstyled knob primitive for audio apps; "follows ARIA Slider pattern"; drag via @use-gesture — [GitHub](https://github.com/satelllte/react-knob-headless), [npm](https://npmjs.com/package/react-knob-headless) **[code: MIT]**
- **react-dial-knob** — MIT per README; SVG; mouse, touch and keyboard; several skins — [npm](https://www.npmjs.org/package/react-dial-knob), [README on unpkg](https://unpkg.com/react-dial-knob@1.3.0/README.md) **[code: MIT]**
- **rc-knob** — mouse, wheel, arrow keys, Tab-focusable; licence not confirmed — [GitHub](https://github.com/vallsv/rc-knob) **[licence unverified]**
- **svg-knob** (vanilla SVG knob) — [GitHub](https://github.com/francoisgeorgy/svg-knob/) **[licence unverified]**
- **@fseehawer/react-circular-slider** — circular slider — [README](https://app.unpkg.com/@fseehawer/react-circular-slider@3.3.3/files/README.md) **[licence unverified]**
- **react-simple-knob** — MIT, minimal, v0.0.1, no a11y claims — [GitHub](https://github.com/TimDaub/react-simple-knob) **[code: MIT, low maturity]**
- **useDial** hook (rotary dial hook, standalone) — [gertalot sliders docs](https://gertalot.github.io/sliders/reference/usedial) **[licence unverified]**
- **React Aria** `useSlider`, `useColorWheel` (Adobe React Spectrum, Apache-2.0 — licence from general knowledge, verify) — [useSlider](https://react-spectrum.adobe.com/react-aria/useSlider.html), [useColorWheel](https://react-aria.adobe.com/ColorWheel/useColorWheel)
- **Angle slider (Ark UI based) and circular slider** listed on shadcn.io; React Aria has no angle-slider primitive — [angle slider](https://www.shadcn.io/ui/aria/angle-slider), [circular slider](https://www.shadcn.io/ui/circular-slider) **[licence unverified]**
- **ray-menu** — framework-agnostic radial menu, no deps, arrow keys, number keys, Esc, CSS-variable theming, edge detection; MIT — [GitHub](https://github.com/agmmnn/ray-menu) **[code: MIT]**
- **react-pie-menu** — configurable React radial menu; no a11y claims seen — [npm](https://www.npmjs.com/package/react-pie-menu) **[licence unverified]**
- **fvitali/radialMenu** — pure CSS circular layout; MPL-2.0 — [GitHub](https://github.com/fvitali/radialMenu) **[code: MPL-2.0, file-level copyleft]**
- **Pie Menu** (shadcn registry; claims ARIA menu keyboard support, press-drag-release) and **21st.dev Radial Menu** (Base UI, licence "unknown") — [shadcn](https://www.shadcn.io/awesome/item/pie-menu), [21st.dev](https://21st.dev/@arhamkhnz/components/radial-menu.md) **[licence unverified / unknown]**
- **Kando** — cross-platform desktop pie menu (Win/macOS/Linux), MIT, by Simon Schneegans (also Gnome-Pie, Fly-Pie); mouse, stylus, touch, controller, keyboard — [GitHub kando-menu/kando](https://github.com/kando-menu/kando), [SignPath listing (MIT)](https://signpath.org/projects/kando), [Fly-Pie](https://github.com/Schneegans/Fly-Pie) **[code: MIT; a whole app — study its interaction design rather than embed]**
- Radix UI primitives (Slider, Switch, Tabs, ToggleGroup, DropdownMenu, Tooltip) — MIT (general knowledge, verify) — [radix-ui.com/primitives](https://www.radix-ui.com/primitives) (not re-opened this session) **[code: MIT]**
- Tangle.js — [worrydream.com/Tangle](https://worrydream.com/Tangle/) (not re-opened) **[code: MIT claimed — verify]**

### Inferences
- Recommended stack: Radix (or React Aria if COSMOS isn't Radix-based already) for switch/tabs/toggle-group/menu/tooltip/combobox semantics; react-knob-headless for rete dials and volvelle rings (keeps `role="slider"` semantics, custom SVG skin); ray-menu or a small in-house pie menu built on Radix `DropdownMenu` semantics with radial positioning.
- Avoid canvas-only knobs (e.g. react-touch-knob) — not reachable by assistive tech.

### Gaps
- Did not open LICENSE files directly for most repos; licence statuses come from READMEs/npm/registry listings and must be re-checked.
- Did not verify the actual ARIA/keyboard implementation in react-dial-knob, ray-menu or the shadcn Pie Menu; claims are self-reported.
