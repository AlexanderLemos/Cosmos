# FUI and HUD design in sci-fi film and TV: a catalog of devices for COSMOS

Scope note: about 19 tool calls. Primary sources were designer interviews (Pushing Pixels, Territory, Perception), HUDS+GUIS galleries, and the 99% Invisible episode with the Make It So authors. Several studios and works on the list returned nothing usable in the time available; see the Gaps sections. Exact specs (stroke weights in px, timings in ms, grid units) are almost never published by the studios. Every number below is a COSMOS proposal and appears under Inferences, not as a sourced fact.

## 1. What are the signature devices of the major studios and works?

### Takeaway
The best-documented teams (Territory, GMUNK, Perception, The Expanse art department) describe systems more than ornaments. Their tools are a single modular grid or dot grid, a widget library, a palette and form language taken from one source idea, a separate dialect for each faction or location inside one OS, and context-driven sizing (gloves, distance, a "read" in under a second). The look follows from these rules. It is not the starting point.

### Cited Findings
**Territory Studio, The Martian (2015)**
- Around 400 on-set playback screens, built with NASA and ESA input. The aim was "a more restrained, scientifically grounded near future design." — [Territory / CIO](https://cio.de/a/territory-delivers-realistic-nasa-screens-for-the-martian-as-they-will-be-in-20-years-time,3248899); [Territory project page](https://territorystudio.com/project/the-martian/)
- One modular visual language with shared "user architecture rules" for layout, colour and font size. Grid layouts led to a "widget-based approach," which was "a shortcut… to designing a huge amount of stuff." Marti Romances on its scaling across screens: "it's the responsiveness of the language that you create." — [Pushing Pixels interview](https://www.pushing-pixels.org/?p=11034)
- Mission control's most critical data was a spreadsheet of events. Designers built maps, satellite views and a 3D Mars around the same data rather than showing the table as is. — [Pushing Pixels](https://www.pushing-pixels.org/?p=11034)
- Controls for gloved hands used large, bold buttons and dials. Interactive buttons triggered specific graphic loops. — [Pushing Pixels](https://www.pushing-pixels.org/?p=11034)
- On HUD lessons from games: information should be "not so bold that it distracts," and key numbers should read without looking. For film, "if something is going to fail, we want the whole audience to notice," so warning states were added. — [Pushing Pixels](https://www.pushing-pixels.org/?p=11034)
- The HAB on Mars used a less data-driven style than NASA mission control. Different places got different dialects. — [search summary of Territory sources](https://territorystudio.com/project/the-martian/)

**Territory Studio, Prometheus and Guardians of the Galaxy** (David Sheldon-Hicks)
- Prometheus shapes and colour came from one source, "underwater sea life like corals and anemones," which he called "almost an extension of Giger's work." Data management used "organic node forms." — [Pushing Pixels](https://www.pushing-pixels.org/?p=9769)
- Rooms had different styles, but "they all still had to feel part of the same operating system." — [Pushing Pixels](https://www.pushing-pixels.org/?p=9769)
- Guardians: screens look "hacked and chopped for the owner's own purposes." Glass is "worn and scratched, with a bit of misty fuzziness." Hard overlays echo jet-cockpit projection. Design starts from the question of what the ship looks like "in the hands of this character." — [Pushing Pixels](https://www.pushing-pixels.org/?p=9769)
- On restraint: "a fine line between crazy and flamboyant." Graphics should be "supporting rather than hijacking the story." — [Pushing Pixels](https://www.pushing-pixels.org/?p=9769)

**Territory Studio, Blade Runner 2049**
- Villeneuve wanted computer technology "reinvented," without quoting the 1982 film. Popplestone described the look as "organic and grubby," with more analogue feel, and reference photos were painted over in Photoshop. About 100 screens. — [Adobe blog](https://blog.adobe.com/en/publish/2017/12/11/screens-help-define-the-world-of-blade-runner-2049); [It's Nice That](https://www.itsnicethat.com/articles/nicer-tuesdays-december-2017-territory-studio-170118); [Territory](https://territorystudio.com/project/blade-runner-2049/)

**GMUNK / Bradley G. Munkowitz, Oblivion (2013)**
- A dot grid "to hang all the design elements on" gives a structured, consistent system. The style comes from type, icons, palette and thin detail lines. It reads as "futuristic but believable, like a system refined over years." One data view (the rogue signal) is deliberately more graphic and less technical. — [HUDS+GUIS](https://www.hudsandguis.com/2013/05/02/oblivion-interface-design/)
- The light table was built practically and filmed in camera. Credits: GMUNK as graphics design director, with Jake Sargeant as co-lead. — [gmunk.com (search snippet; the page returned 403 on fetch)](https://gmunk.com/OBLIVION-GFX)

**Perception, Black Panther (2018)**
- "it shouldn't just be something that is made of light–it should be physical matter" (John Lepore). Vibranium sand is moved by sound, based on real acoustic levitation, and was tested on a physical sand table. They chose "function before final look." The lab UI dropped rectangular windows for hexagonal and Voronoi organic patterns. The Royal Talon sand cycles continuously like a conveyor. — [Fast Company](https://www.fastcompany.com/40518344/black-panther-perception); [Perception](https://www.experienceperception.com/?p=112196)

**Jayse Hansen / Cantina Creative, Iron Man and Avengers HUD**
- Hansen led the Mark 7 HUD. It had to match earlier HUDs "but with amplified sophistication and detail," and he consulted an A-10 pilot. In stereo, depth-of-field blur stopped working, so "the amount of detail… needed to hold up to close scrutiny." He works in layers (Illustrator to After Effects shape layers, driven by expressions). — [ProVideo Coalition](https://www.provideocoalition.com/Marvels_The_Avengers_Taking_the_HUD_to_new_heights/); [ProVideo Coalition, Mitchells](https://www.provideocoalition.com/creating-futuristic-uis-huds-and-languages-for-netflixs-the-mitchells-vs-the-machines-with-adobe-creative-cloud/)

**The Expanse**
- Each ship or faction has its own UI dialect. The Agatha King is mostly clean blue with small orange and green accents, a short, wide main screen, and small angular panels drawn from WWII battleships. The Rocinante uses command-line text for an "under-the-hood" feel. Holographic star maps show orbit lines over a faint grid as a distance reference. A handheld is edge-lit glass with variable opacity. Style guides allowed turnaround in one to two days, and background screens could be promoted to hero screens. The designer drew on military and NASA guidelines. — [HUDS+GUIS](https://www.hudsandguis.com/home/2021/theexpanse)
- Rhys Yorke said the Martian ships' red interfaces were hard to design for. — [Pushing Pixels](https://www.pushing-pixels.org/?p=18324)

**Alien (1979), Alien: Isolation, Alien: Romulus (cassette futurism)**
- Isolation used "big, push button consoles and CRT screens rather than holograms." It allowed no gadget that couldn't have existed on the 1979 set and was filmed through a 1970s Sony CRT. Ivor Hope: "CRT, not LCD." The original props were kit-bashed. — [Engadget](https://www.engadget.com/2014-10-07-alien-isolation-launch-interview.html); [GameSpot](https://www.gamespot.com/articles/baked-in-the-past-the-lo-fi-sci-fi-of-alien-isolation/1100-6418409/)
- The motion tracker followed Aliens rather than Alien because the original tracker was hard to read. Readability won over fidelity. — [GameSpot via search](https://www.gamespot.com/articles/baked-in-the-past-the-lo-fi-sci-fi-of-alien-isolation/1100-6418409/)
- Romulus: cockpit displays, handheld scanners, CRT feeds, and a "glitchy, low-resolution screen encased in a grimy shell." — [HUDS+GUIS](https://www.hudsandguis.com/home/2025/alien-romulus)
- Territory aged its Prometheus graphics by ten years toward the original Alien look (Martin Crouch interview). — [Pushing Pixels](https://www.pushing-pixels.org/?p=14451)

**Severance (retro)**
- CRT-style glass monitor that is also a touchscreen, plus a trackball and a keyboard with no Escape key. The contradictions are deliberate. The production wrote its own software. The animation suggests comprehension even when the text doesn't make sense. — [Creative Bloq](https://www.creativebloq.com/entertainment/movies-tv-shows/5-perfect-severance-prop-designs-that-shaped-the-apple-series); [HUDS+GUIS](https://www.hudsandguis.com/home/2022/severance); [Dezeen](https://www.dezeen.com/2025/03/11/severance-production-design-jeremy-hindle/amp/)

### Inferences
Devices distilled into rebuildable specs for COSMOS. Numbers are proposals. Each entry ends with "Source principle" naming what it is derived from.

1. **Dot-grid substrate ("Campo de Poeira").** A 1px dot every 8px at 6–8% white opacity on the navy background. It is visible only in empty zones and behind panels as a registration layer. Panels, rails and brackets snap to it. Source principle: Oblivion's dot grid. In COSMOS it gives the Firmamento and the System view a shared "instrument" feel without card chrome. Turn it off at high zoom on the starfield to avoid moiré.
2. **Corner-bracket panels instead of rounded cards.** Replace the full border with four L-shaped corner marks: arm length 10–14px, 1px stroke, colour #9ad7ff at 60%. Add a hairline top edge only where a header exists. Square corners (radius 0–2px). Focus state: brackets animate outward 3px and turn solid green #7cf2a0 within about 120ms. Reduced motion: the colour change happens instantly. Source principle: thin-line detail in Oblivion and The Expanse. This brings personality without the generic SaaS card.
3. **One OS, several dialects.** Each zone keeps the same grid and type but changes one variable. Firmamento (galaxies): cool blue, thin lines, sparse. Sistema Estelar: green instrument detail and orbital rings. Kháos (inbox): looser, rotated by 1–2°, irregular "nebula" grouping, no rails. Argonautas: terminal or command-line text (Rocinante). Fio de Ariadne: the only gold element anywhere. Source principle: Prometheus rooms "part of the same operating system," The Expanse per-ship UI, and The Martian's HAB versus mission control.
4. **Data rail ("Trilho de telemetria").** A thin vertical rail, 1px line plus 4px ticks every 8px and longer 8px ticks every 40px, on the left edge of a panel. It carries tiny mono labels (10–11px, tracking +0.08em, uppercase) for metadata: last agent touch, number of linked notes, token count of the hand-off. Ticks fill to show progress or recency. Source principle: telemetry ticks and HUD ladders (Iron Man, A-10 reference). It is legible because the labels sit outside the decoration.
5. **Segmented ring as a status or progress control.** A 24–48px ring divided into 12–24 segments with 2px gaps. Filled segments use the accent colour and empty ones sit at 20% opacity. It wraps a planet thumbnail to show document health (freshness, links, tasks). Keyboard: the ring is a `role="meter"` with a text value. Reduced motion: no sweep, just a final state. Source principle: HUD radial gauges. Pair it with a numeric label so meaning never depends on the arc alone.
6. **Orbital list layout.** In a Sistema Estelar, documents sit on two or three concentric elliptical orbits around the project's "star" (the README or context file). An orbit line is a 1px dashed line at 25% opacity, with a faint grid behind for distance (The Expanse star maps). There is always a parallel linear list view (Tab or L toggle) so keyboard and screen-reader users get an ordered list. Arrow keys move along an orbit, and Page Up and Page Down move between orbits.
7. **Widget library over bespoke screens.** Define 10–12 widgets (rail, ring, readout, bracket panel, scan list, log tape, map, command line, alert bar, Fio strip) and build every screen by composing them on the grid. Source principle: The Martian's "widget-based approach" and Mark Coleran's grid plus prebuilt layouts. This also keeps the design system shippable.
8. **Readout typography.** A mono or semi-mono display face for numbers, IDs, coordinates and timestamps, uppercase small caps with wide tracking. A humanist sans for Markdown body text, which is never mono and never uppercase. Body stays at 15–16px or larger, AAA where possible. Source principle: FUI uses type as the main texture. For an open alternative to Nothing's proprietary dot face, a dot-matrix display font should be limited to one H1 per screen or a numeric readout.
9. **Warning states that the whole room notices.** Alerts are the one place where saturation and motion grow: a full-width hairline bar plus a pulse (two cycles at 1Hz, then static). Everything else stays calm. Source principle: The Martian ("we want the whole audience to notice") and Coleran's "read." Reserve red or orange for this only. Gold stays exclusive to the Fio.
10. **Worn and scratched glass, used sparingly.** A very subtle noise or scratch texture at 3–4% opacity on large glass panels only, never behind text blocks. Source principle: Guardians. This gives "lived-in" personality, which is the missing piece in generic dark SaaS. Check contrast with the texture on.
11. **Physical-matter interaction (Kháos).** Loose ideas behave as particles that drift and settle into clusters when dragged. They are "matter, not light." Reduced motion: clusters appear in final positions. Keyboard: a cluster list with move commands. Source principle: Perception's vibranium sand and its continuous conveyor motion.
12. **Command line as a first-class panel (Argonautas).** Agent sessions are shown as a log tape: monospace, timestamp column, status glyph column, and a blinking block cursor that becomes static under reduced motion. Source principle: Rocinante's "under-the-hood" command text and the Severance numbered menus.
13. **Cassette-futurist accents, as a seasoning only.** Physical-feeling primary buttons, the "big push button." These are rectangular keys with a 1px inner highlight on top and a 2px darker bottom edge, plus a pressed state that drops 1px. Use them only for a few irreversible actions, such as "Enviar Fio" or "Arquivar Universo." Source principle: Alien: Isolation consoles, Severance. Physicality marks consequence.
14. **Boot sequence ("Ignição").** On first launch or vault open, show a 600–900ms staged reveal: the grid fades in, brackets draw, rails tick, then content appears. Content must be usable at t=0 (progressive, not blocking), it is skipped on later opens or with any key, and reduced motion replaces it with a 150ms fade. Source principle: FUI boot motifs. Coleran says animation should answer "Where am I? How did I get here?"
15. **Scan sweep as a search affordance.** During search, a single 1px line sweeps across the result list once (about 400ms) as results resolve. It is a loading cue, not ambient decoration. Reduced motion: a static "scanning…" label.

### Gaps
- The search found no usable sources for these works and studios, so their devices are not documented here: Interstellar/TARS (the search returned only physics papers), Arrival, Dune (2021), Andor (no interview found), Ad Astra, Moon, For All Mankind, Foundation, and Cantina Creative's own principles beyond Iron Man. From general knowledge, unverified in this session: TARS's monolith with a minimal text display, Arrival's logogram circles, and the Moon base computer GERTY's emoticon face. These should be verified before the report relies on them.
- GMUNK's own breakdown page (gmunk.com/OBLIVION-GFX) returned 403, so his own words on Oblivion and TRON Legacy are missing.
- No studio published stroke weights, grid units or animation timings. All numeric specs above are proposals.
- Typefaces used in these productions were not confirmed, except Microgramma in 2001, which came from a reader comment and is weak.

## 2. Which devices translate well to real software?

### Takeaway
Structural devices translate well: grids, brackets, rails, rings tied to values, mono readouts, orbit or map views with a list twin, and alert hierarchy. Devices made for feeling do not. Constant ambient motion, dense decorative numbers, blur-based depth and text over busy imagery exist in film to convey mood, and in real software they become noise. Every decorative mark should either encode data or show focus or state.

### Cited Findings
- Coleran: film interfaces are "not an interface… not designed to be used," and they carry more detail than needed "to convey a feeling." Real software aims to be simpler. What carries over is how it feels, especially animation answering "Where am I? How did I get here? What can I do? Where can I go?" — [Pushing Pixels](https://www.pushing-pixels.org/?p=18414)
- Coleran recommends a grid system with prebuilt layouts and styling layered on top. — [Pushing Pixels](https://www.pushing-pixels.org/?p=18414)
- Make It So, Lesson 3: avoid gestural interfaces, because arm-waving tires people ("it's called cardio"). Lesson 5: interfaces should interpret input, as in 2001's videophone ignoring a child's random presses. — [99% Invisible](https://99percentinvisible.org/episode/future-screens-are-mostly-blue/transcript)
- In stereo, blur-for-depth fails and detail must "hold up to close scrutiny." — [ProVideo Coalition](https://www.provideocoalition.com/Marvels_The_Avengers_Taking_the_HUD_to_new_heights/)
- Alien: Isolation dropped the original tracker's look because it was hard to read. — [GameSpot](https://www.gamespot.com/articles/baked-in-the-past-the-lo-fi-sci-fi-of-alien-isolation/1100-6418409/)

### Inferences
- **Translates well:** corner brackets (focus and selection), crosshair registration marks (only at 4 corners of the canvas or map viewport, as an alignment frame), data rails (metadata and recency), segmented rings (bound to a real metric), dot-matrix or mono readouts (numbers and IDs only), orbital diagrams (with a linear list twin), telemetry ticks (scrollbars, timelines, zoom level indicator in the Firmamento), and layered translucent panels (at most 2 layers, with blur behind text replaced by a near-opaque 88–92% panel fill so text sits on a uniform background).
- **Translate only conditionally:** scan sweeps (once, tied to loading), boot sequences (skippable, non-blocking), and glitch (never on text, only on error transitions under 200ms, removed under reduced motion).
- **Does not translate:** ambient random number streams, rotating decorative rings that encode nothing, text over starfields without a panel, and gestures as the only input.
- A rule for COSMOS: every decorative stroke must encode data, show focus or state, or align content. If it does none, delete it.
- Contrast check: #7cf2a0 and #9ad7ff on near-black navy (around #0a0f1c) should clear 4.5:1 easily for text. Lines at 25–60% opacity are non-text decoration, but focus indicators need 3:1 (WCAG 1.4.11). So focus brackets should be at full opacity, not 60%. The 1.4.11 threshold is my addition from WCAG knowledge, not from the sources above.

### Gaps
- No usability studies of FUI-styled productivity software were found.

## 3. What do FUI designers say about restraint, hierarchy and readability? What feels cheap versus distinctive?

### Takeaway
The consensus across sources is context, story and a single "read." Cheap FUI is decoration without a user or a reason, made of default blue holograms, meaningless numbers and arbitrary HUD shapes. Distinctive FUI comes from one strong source idea (sea life, sound-driven sand, WWII battleships, a 1979 set) applied consistently with grounded "hooks" to familiar things.

### Cited Findings
- Coleran on cheapness: online HUD concepts are "HUDs with no context, and no reason, and no users, and no backgrounds… design work without context." Also: "Certain looks become common, and it's because most people don't know how to deal with it," and "we fall in love with the aesthetic, and we think that the good looks are what makes it work." — [Pushing Pixels](https://www.pushing-pixels.org/?p=18414)
- Coleran on distinctiveness: "pragmatic futurism." Look for "a genuine hook where it feels like it could be something real." Citing Noessel's idea of hooks: "You look for those hooks where people are familiar with something, and then add to that." "You can't go too abstract." — [Pushing Pixels](https://www.pushing-pixels.org/?p=18414)
- Coleran on readability: each screen needs a read that "has to tell the viewer exactly what is happening. And it has to happen instantly," directed by light, shape, form, movement and sound. — [Pushing Pixels](https://www.pushing-pixels.org/?p=18414)
- Sheldon-Hicks: "a fine line between crazy and flamboyant." A standard-looking UI won't earn screen time, but graphics must not become generic. Aim for "simplicity and purity of information." — [Pushing Pixels](https://www.pushing-pixels.org/?p=9769)
- Make It So catalogued sci-fi interfaces from 1968 to 2011 (a database of over 10,000 images). Blue dominates because it feels "inhuman, future looking, kind of mystical" and is rare in nature. Exceptions: amber in 1973, tangerine in 1977, red in 1991. — [99% Invisible](https://99percentinvisible.org/episode/future-screens-are-mostly-blue/transcript); [Rosenfeld Media](https://rosenfeldmedia.com/?p=187487)
- Make It So, Lesson 2: a consistent "visual syntax" (LCARS, the Borg's green) makes technology recognizable. — [99% Invisible](https://99percentinvisible.org/episode/future-screens-are-mostly-blue/transcript)
- Noessel: apparent "failures" in sci-fi interfaces can be the most rewarding to analyse. — [Rosenfeld Media FAQ](https://rosenfeldmedia.com/make-it-so-frequently-asked-questions/)
- The Martian: "not so bold that it distracts." Readability depends on context (gloves, distance). — [Pushing Pixels](https://www.pushing-pixels.org/?p=11034)

### Inferences
- COSMOS's current "generic dark SaaS" problem matches Coleran's diagnosis: a common look adopted by default. The fix is a source idea. COSMOS already has one in its Greek-myth and astronomy vocabulary (Kháos, Argonautas, Ariadne). The FUI analogue is to derive form from that, not from generic HUD parts. Examples: the Fio as a literal continuous thread line connecting panels, Argonautas panels shaped like ship instrument consoles, and Kháos as particulate matter.
- Blue is the cliché default. Aurora's green #7cf2a0 as the primary instrument colour, with blue secondary, is already more distinctive, so keep green dominant.
- A "visual syntax" means one stroke weight family (1px hairline plus 2px emphasis), one corner treatment (brackets), and one numeric type style. Consistency matters more than richness.
- A hierarchy recipe: one hero element per view (the star or galaxy), one bright accent per state, and everything else as 1px lines at 25–40% opacity.

### Gaps
- The HUDS+GUIS editors' own stated principles and the full Make It So lesson list (only some lessons were retrieved) were not accessed directly.
- Talks at OFFF and Semi-Permanent were not found.

## 4. Which real-world interfaces borrowed FUI successfully, and why were they usable?

### Takeaway
The successful cases borrow one or two FUI traits (dark glass, a dot-matrix voice, colour-coded linkage, glove-sized controls) and pair them with strict function: critical tasks broken into simple screens, physical backups for emergencies, and colour that maps directly to controls.

### Cited Findings
- SpaceX Crew Dragon: the UI runs on Chromium and JavaScript with web components and a custom reactive framework. The design started from critical functions (emergency deorbit, executing or cancelling a command, cabin fire) broken into simple screens. Touchscreens work with gloves, and there are a limited number of mechanical switches plus a physical abort handle. — [InfoQ](https://www.infoq.com/news/2020/06/javascript-spacex-dragon/); [TechCrunch](https://techcrunch.com/2020/05/04/this-is-certainly-different-astronauts-on-controlling-the-dragon-spacecraft-via-touchscreen/embed/); [Space.com](https://www.space.com/spacex-crew-dragon-touchscreen-astronaut-thoughts.html). The claim that its colour scheme is dark blue was not confirmed.
- Nothing OS: Ndot is a proprietary dot-matrix typeface from 2021. By OS 3.0 it was limited to settings titles, while dots moved into animations and widgets. It is Latin-only. The open bitmap font Silkscreen is used as a stand-in. — [Fonts In Use](https://www.fontsinuse.com/typefaces/233367/ndot); [Android Authority](https://androidauthority.com/nothing-os-3-hands-on-3488739); [Made Good](https://madegooddesigns.com/nothing-brand-guidelines/)
- Teenage Engineering OP-1: four colour-coded encoders map directly to same-coloured parameters on the AMOLED screen. All modes share one small screen, and colour cues the user. It is held in SFMOMA's collection. — [Sound On Sound](https://www.soundonsound.com/reviews/teenage-engineering-op1); [MusicRadar](https://musicradar.com/reviews/teenage-engineering-op-1); [Wikiwand](https://wikiwand.com/en/Teenage_Engineering_OP-1)
- The Expanse production built some functional interactive screens and promoted background screens to hero screens, which shows style guides scaling like a design system. — [HUDS+GUIS](https://www.hudsandguis.com/home/2021/theexpanse)

### Inferences
- **Nothing lesson:** a signature display type works as a seasoning. Nothing itself pulled it back to titles. For COSMOS, a dot-matrix face only for system-level labels (Universe name, counters), and it needs a Portuguese-diacritic check (á, ã, ç). Ndot's Latin-only limit suggests choosing an open face with full Latin Extended.
- **OP-1 lesson:** colour as a binding between a control and its effect. In COSMOS, each Argonauta (agent) gets a hue chip. That same hue marks its edits in documents and its segment on project rings. Gold stays reserved for the Fio.
- **Dragon lesson:** list the critical functions first (create or hand off the Fio, resume context, search memory, capture to Kháos) and give each a dedicated, large, always-reachable control plus a keyboard shortcut. That is the "abort handle" principle.
- Game launchers were in scope but not researched in this session.

### Gaps
- Game launchers (for example Steam Big Picture and the Destiny or Halo menus) and other OS skins were not researched.
- No reliable primary source was found for the Dragon UI's visual style, only its architecture and design process.
