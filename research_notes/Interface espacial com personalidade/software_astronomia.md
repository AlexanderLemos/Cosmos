# Astronomy software, mission control and space-agency identity as interface references for COSMOS

Research date: 2026-12-04. Scope: layout, navigation, controls, data display and identity only. Photoreal 3D rendering is out of scope. Tags: **[inspiration]** means look but do not copy assets. **[code: LICENSE]** means the code could be reused under that licence. **[asset: terms]** means media that can be reused under the stated terms.
Method note: about 20 searches and fetches. Several official doc URLs returned 404 (OpenSpace "user-interface", Gaia Sky readthedocs), so I used the versioned doc pages that did load. Where a claim comes only from secondary press or aggregators, I say so.

---

## 1. How are the major astronomy and space-visualization apps organized, and how do they show "where you are" across scales?

### Takeaway
The best tools share one skeleton. The 3D view fills the whole screen. A thin bar shows the current state (time, focus object, distance to the focus). Panels collapse into a column or toolbar of icon buttons, each with a one-letter shortcut. The "where am I" problem is solved less by breadcrumbs than by three always-visible readouts: the **focus object**, the **distance to the focus**, and the **current time and rate**. Gaia Sky adds a toggleable minimap. None of the sources I found documents a true breadcrumb trail, so that is open ground for COSMOS (Firmamento > Universo > Sistema Estelar > planet).

### Cited Findings

**OpenSpace (AMNH / Linköping / NASA-funded)**
- The official docs call the UI "unconventional, but straightforward and easy to learn." A Toolbar sits at the bottom of the window and opens panels for data, navigation, time and more. — [OpenSpace docs, Toolbar](https://docs.openspaceproject.com/latest/using-openspace/toolbar/index.html)
- A **Dashboard** shows live readouts: date and time, simulation speed, distance to the focus, frame rate, and the focus's latitude, longitude and altitude. `Shift+F1` toggles it, and `F1` toggles the top bar, toolbar and friction status (a "chrome off" presentation mode). — [OpenSpace docs, Orientation](https://docs.openspaceproject.com/latest/getting-started/orientation/index.html)
- **Focus** is the object that navigation centres on and "needs to be set as Focus" in every session. **Anchor & Aim** is a two-object mode: the anchor works like the focus, and the aim sets where the camera points. — [OpenSpace docs, Orientation](https://docs.openspaceproject.com/latest/getting-started/orientation/index.html)
- **Friction status** indicators show whether rotation, zoom and roll ease to a stop (keys `f`, `Shift+f`, `Ctrl+f`). An **Idle Motion** button orbits the focus until the user takes over. — [OpenSpace docs, Navigation](https://docs.openspaceproject.com/latest/using-openspace/toolbar/navigation/index.html); [Orientation](https://docs.openspaceproject.com/latest/getting-started/orientation/index.html)
- **Time panel:** sets date, time and simulation speed. A **Realtime** button restores 1 second per second, and **Now** resets to the current date. Changes animate the view as a transition. A **Lock** button changes the time without moving the view. — [OpenSpace docs, Time Panel](https://docs.openspaceproject.com/latest/using-openspace/toolbar/time/index.html)
- The **Mission panel** appears only when a loaded asset needs it. It shows a clickable timeline of mission events, and clicking an event jumps time to it. A **Record** panel records and replays sessions. **Actions** groups command buttons by topic. — [OpenSpace docs, Orientation](https://docs.openspaceproject.com/latest/getting-started/orientation/index.html)
- `Ctrl+Q` quits after a three-second countdown that the user can cancel. — [OpenSpace docs, Orientation](https://docs.openspaceproject.com/latest/getting-started/orientation/index.html)
- Version 0.21.0 redesigned the UI with dockable, resizable windows and full keyboard navigation with TAB and ENTER. — [OpenSpace 0.21.0 changelog](https://docs.openspaceproject.com/releases-v0.22/about/releases/changelogs/0.21.0/index.html)
- Licence: listed as MIT only on an aggregator. I did not confirm it from the repo LICENSE file. — [AlternativeTo](https://alternativeto.net/software/openspace); repo: [github.com/OpenSpace/OpenSpace](https://github.com/OpenSpace/OpenSpace)

**Gaia Sky (ARI Heidelberg)**
- Seven control panes open from buttons "anchored to the top-left of the screen," each with a one-letter shortcut: Time (`t`), Camera (`c`), Type visibility (`v`), Visual settings (`l`), Datasets (`d`), Location log, and Bookmarks (`b`). — [Gaia Sky 3.7.3 quickstart, UI](https://gaia.ari.uni-heidelberg.de/gaiasky/docs/3.7.3/quickstart/Qs-user-interface.html)
- A **Quick info bar** at the top shows "the current time and your primary targets": the focus object, the closest object and the home object. **Label colours match the crosshair colours** in the 3D view. — [Gaia Sky 3.7.3 quickstart](https://gaia.ari.uni-heidelberg.de/gaiasky/docs/3.7.3/quickstart/Qs-user-interface.html)
- A **Camera / focus info panel** is anchored bottom-right. It shows the focus, the object under the pointer and the camera state, including the distance from the camera to the focus. — [Gaia Sky 3.7.3 quickstart](https://gaia.ari.uni-heidelberg.de/gaiasky/docs/3.7.3/quickstart/Qs-user-interface.html); [Camera info panel 3.6.5](https://gaia.ari.uni-heidelberg.de/gaiasky/docs/3.6.5/Camera-info-panel.html)
- A **minimap** toggles with `Tab`. Bottom-left holds six action buttons: minimap, load dataset, preferences, session log, help and exit. — [Gaia Sky 3.7.3 quickstart](https://gaia.ari.uni-heidelberg.de/gaiasky/docs/3.7.3/quickstart/Qs-user-interface.html)
- Time keys: `Space` plays and pauses. `,` and `.` halve and double the time warp. `Home` returns to Earth. A reset returns to real UTC at x1. — [Gaia Sky 3.7.3 quickstart](https://gaia.ari.uni-heidelberg.de/gaiasky/docs/3.7.3/quickstart/Qs-user-interface.html)
- Licence: Mozilla Public License 2.0 for Gaia Sky, catgen and the documentation. — [gaiasky.space/licenses](https://gaiasky.space/licenses/) **[code: MPL-2.0]**

**ESASky (ESA ESDC)**
- The top bar has a Science/Explorer **mode switch**, a coordinate-frame menu, a projection menu, a grid toggle and a search field that resolves object names via SIMBAD. A bookmark icon copies a **shareable URL** of the current view. — [ESASky Interface](https://cosmos.esa.int/web/esdc/esasky-interface)
- Top-left shows the **cursor coordinates**. When the mouse leaves the window it shows the field-of-view centre in blue instead. The field of view appears on the top bar. — [ESASky Interface](https://cosmos.esa.int/web/esdc/esasky-interface)
- Skies are picked in **two panels**: wavelength band ("from Gamma-ray to Radio") first, then the sky. Skies can be **stacked** with opacity and blend controls, and a play button with a slider steps through the stack. — [ESASky Interface](https://cosmos.esa.int/web/esdc/esasky-interface)
- Data availability is shown as **treemaps**. Box size is proportional to the number of observations, with the largest "always appearing in the top left." Boxes are colour-coded by wavelength: gamma, X-ray and UV in blue or purple, optical in green, IR to radio in orange and red. A bottom slider filters by wavelength range. — [ESASky Interface](https://cosmos.esa.int/web/esdc/esasky-interface)
- In the **results panel**, selecting a table row highlights its footprint on the sky, and the reverse. A **filter funnel turns red when active**, and the remaining row count shows at the bottom. Each row offers "Centre on source" and a postcard preview. — [ESASky Interface](https://cosmos.esa.int/web/esdc/esasky-interface)
- Area selection draws **green to select and red with Ctrl held to deselect**. — [ESASky Interface](https://cosmos.esa.int/web/esdc/esasky-interface)
- A Time-series Viewer arrived in 7.3.4 (May 2025), and folding was added in 7.5.1 and 7.6.1 (April 2026). — [ESASky release notes](https://www.cosmos.esa.int/web/esdc/esasky-release-notes)

**NASA Eyes on the Solar System (JPL, web app, 2022 relaunch)**
- The 2022 web version was "more than two years in the making" and brought "better controls, improved navigation." — [JPL news](https://www.jpl.nasa.gov/news/explore-the-solar-system-with-nasas-new-and-improved-3d-eyes/)
- Time runs live by default. Buttons or a **slider at the bottom** speed up or reverse time, by up to three years per second according to one review. Users can explore 1950 to 2050, including past and future missions. — [JPL news](https://www.jpl.nasa.gov/news/explore-the-solar-system-with-nasas-new-and-improved-3d-eyes/); [NASA Eyes hub](https://science.nasa.gov/eyes/)
- The home screen shows a live oblique view of the inner solar system, with interactive **mission tours on the left**. Object panels have a **"Learn More"** button that expands the description, and they link to related missions. — [Vatican Observatory review](https://www.vaticanobservatory.org/sacred-space-astronomy/nasas-new-web-based-solar-system-exploration-app/)
- Eyes is NASA software. I found no reusable code licence.

**WorldWide Telescope (AAS, originally Microsoft Research)**
- The web client's top menu runs Explore, Guided Tours, Search, Community, Telescope, View and Settings. A **context panel of thumbnails** sits at the bottom. A context search reruns whenever the view changes and lists the objects in the current view. — [WWT Screen Layout](https://docs.worldwidetelescope.org/user-manual/1/screenlayout/)
- **Guided tours** are "annotated and animated slide-shows" that users can author in the web client. — [WWT Guided Tours](https://docs.worldwidetelescope.org/user-manual/1/guidedtours/)
- The web client runs on a reusable JavaScript library, the WWT WebGL Engine. — [WWT docs hub](https://docs.worldwidetelescope.org/)
- Licence: open-sourced by Microsoft Research. I could not confirm the exact licence (believed MIT). Check the LICENSE file in the `WorldWideTelescope` GitHub org. — [WWT Wikipedia](https://EN.wikipedia.com/wiki/WorldWide_Telescope)

**Stellarium**
- Desktop features include zoom, time control, scripting, an HTTP remote-control API, and constellation cultures for 40+ cultures. — [stellarium.org](https://stellarium.org/)
- Licence: GPL-2.0. — [SourceForge](https://sourceforge.net/p/stellarium/); [GitHub](https://github.com/Stellarium/stellarium) **[code: GPL-2.0, copyleft, so not MIT-compatible for embedding]**

**SpaceEngine**
- Marketed as a "1:1 scale universe simulator" with seamless travel "from surface to orbit to interstellar and intergalactic space." — [Steam](https://store.steampowered.com/app/314650)
- Labels, orbits and clouds **fade smoothly** when toggled. The HUD can be reskinned through interface skin configs. There are Map Mode and Fish Eye modes. — [Softpedia changelog](https://games.softpedia.com/progChangelog/SpaceEngine-Changelog-131437.html); [ModDB](https://www.moddb.com/games/spaceengine/images/new-customization-options) (secondary sources)
- SpaceEngine is proprietary. **[inspiration]** only.

### Inferences
- **The "state strip" is the shared core component.** OpenSpace's Dashboard, Gaia Sky's Quick info bar and ESASky's coordinate area all keep the current focus, distance and time visible at all times. For COSMOS this becomes one strip: `◉ Sistema: cosmos-app › Planeta: ADR-012 · 3 saltos do Firmamento · sessão 14:02 ▸ x1`. "Distance" can be measured in hops (Universo to Sistema to doc) or in time since the last edit, playing the role of light-time.
- **Focus plus Anchor & Aim maps neatly onto COSMOS.** The Focus is the project (Sistema Estelar) the user orbits. The Aim is the document or agent being inspected. This also gives a clean model for split views.
- **Single-letter pane toggles (Gaia Sky) and F1 "chrome off" (OpenSpace)** suit a keyboard-first productivity app. For example: `t` timeline/Fio, `k` Kháos, `a` Argonautas, `/` search, `Tab` minimap of the Firmamento, `F1` hide all chrome.
- **ESASky's colour-coded treemap**, sized by count and coloured by band, could show a Universo's composition: projects sized by number of documents and coloured by doc type or maturity. Its two-step "band then sky" picker is a good pattern for filtering the Firmamento by tag, then picking a project.
- **The OpenSpace Mission panel**, a clickable event timeline that jumps time, is the closest existing analogue to the Fio de Ariadne: a golden horizontal track of session events, where clicking an event restores that hand-off context.
- **Linked selection** (ESASky's table row lighting up the sky footprint) should link the document list and the planet in the 3D or 2D view.
- **"Lock" time without moving the camera** (OpenSpace) suggests letting users scrub the Fio timeline while staying on the current planet.
- **Session recording and guided tours** (OpenSpace Record, WWT tours) suggest a "replay this agent session" feature on the Fio.

### Gaps
- I found no primary documentation for **breadcrumbs, scale bars or light-time readouts** in Eyes on the Solar System. A review mentions only a planned distance tool.
- **Universe Sandbox, Celestia, Eyes on Exoplanets, the JWST/Webb image viewers and NASA Solar System Treks** were not researched in depth, because I kept within the tool-call budget. Celestia's licence (believed GPL-2.0) is only indirectly evidenced.
- **Stellarium Web** UI and licence (the engine is believed to be AGPL-3.0) were not confirmed.
- I did not find a source that describes how SpaceEngine or Celestia show scale transitions in the HUD (for example unit switching from km to AU to ly). That is a well-known behaviour, but uncited here.
- OpenSpace and WWT licences need checking in their LICENSE files.

---

## 2. What do mission-control and flight software look like, and which conventions can become COSMOS components?

### Takeaway
Three conventions recur. **Red, yellow and green as escalating severity**, always paired with a non-colour cue such as an arrow, asterisks or a symbol. A **fixed status block** that tells you what program is running and whether the machine is busy or waiting on you (the DSKY's PROG and COMP ACTY). **Generous whitespace**, with critical commands placed predictably at the top (Dragon). These map directly onto Argonauta status and the hand-off.

### Cited Findings
- **NASA display standards:** a yellow or red **up or down arrow after a telemetry value** shows that it is outside the Caution or Warning limits. Text that overflows its field is replaced by **yellow asterisks**. Missing or stale data must carry a standard colour or symbol so operators are not misled about system state. — [NASA display standard, NTRS 2014](https://ntrs.nasa.gov/api/citations/20140011443/downloads/20140011443.pdf) (via search snippet; full table not read)
- A 1988 NASA technical memo on mission-control displays says red, yellow and green are read in Western cultures as escalating danger levels. It warns that **using colour decoratively elsewhere makes operators screen out colour**, even when it matters. — [NTRS 1983/1988 memo](https://ntrs.nasa.gov/api/citations/19830011206/downloads/19830011206.pdf) (via snippet)
- **Apollo DSKY:** commands were **Verb + Noun** pairs: the verb is the action and the noun is the data. A two-digit **PROG** display showed the running program. **COMP ACTY** lit while the computer was computing. Separate VERB and NOUN displays echoed the input. — [NASA History, Computers in Spaceflight](https://www.nasa.gov/wp-content/uploads/static/history/computers/Ch2-7.html); [Discover](https://www.discovermagazine.com/how-verbs-and-nouns-got-apollo-to-the-moon-963); [ibiblio yaDSKY](https://www.ibiblio.org/apollo/yaDSKY.html)
- Sources disagree on some DSKY light meanings. One says a light signalled that the computer was waiting for crew input. — [NASSP DSKY](https://nassp.space/index.php/DSKY) (caveat noted)
- **SpaceX Crew Dragon:** the crew display runs on **Chromium with HTML, JavaScript and CSS**, using Web Components and an in-house reactive library. Chromium is only the UI layer, and fault-tolerant flight software runs separately. — [InfoQ](https://www.infoq.com/news/2020/06/javascript-spacex-dragon/); [Hackaday](https://hackaday.com/2020/06/08/displaying-html-interfaces-and-managing-network-nodes-in-space) (sourced from an informal Reddit AMA)
- Dragon designers said they "designed the interface with a lot of padding and white space to let the information breathe," and put command buttons at the top. They identified critical functions first and broke them into simple screens. — [Adobe blog, UX in space](https://blog.adobe.com/en/publish/2022/01/20/ux-in-space-the-role-of-human-centered-design-in-space-exploration)
- Astronauts on the touchscreen: "This is certainly different." — [TechCrunch](https://techcrunch.com/?p=1983603); [Space.com](https://www.space.com/spacex-crew-dragon-touchscreen-astronaut-thoughts.html)

### Inferences
- **Argonauta status chip, DSKY style:** a fixed block per agent with `PROG` (current task code or name), an activity light (blinking while the agent writes, like COMP ACTY), and a "waiting on you" light for pending approval. This reads as distinctive without being kitsch.
- **Verb + Noun command palette:** COSMOS's command bar could literally take `verb noun`, for example `handoff ADR-012`, `orbit Universo:Clientes`, `pin Fio`. That matches keyboard-first use and gives the app a recognisable grammar.
- **Severity colours separate from brand colours.** The 1988 memo suggests Aurora green #7cf2a0 should not double as "OK": keep a dedicated status triad and always add a glyph (▲ ▼ ✱ ⌀) so the cue survives colour blindness. Use gold strictly for the Fio, as planned.
- **Stale-data marking** (NASA standard) maps onto memory freshness: a document or agent context not touched in N days gets a "stale" marker, not just a dim colour.
- **Overflow as `✱✱✱`** is a quirky but honest way to signal truncated values in dense telemetry rows.
- **Cancelable countdowns** (OpenSpace's three-second quit, launch-style T-minus) suit destructive actions and the hand-off: "Passando o Fio em 3…2…1 — Esc para cancelar".
- **Dragon's lesson:** a sci-fi look works when there is a lot of space and few, large, predictable command zones. That fits a productivity app.

### Gaps
- I found no primary visual reference for **ESA ESOC operations consoles** or **Artemis/Orion displays** within budget.
- I did not read the full NASA Display Standard colour table, only snippets, so exact hex values and the blue/white/magenta roles are unverified.
- The Dragon details come from an AMA and press, not SpaceX documentation.

---

## 3. What makes space-agency identity systems feel scientific and premium?

### Takeaway
A single, rigorously used sans-serif (Helvetica for NASA's 1975 manual, Notes ESA for ESA), a strict grid, a mark used sparingly, and colour as code rather than decoration. All the agency marks are trademarks and **not reusable**. The *method* is the takeaway. JWST's "chromatic ordering" (shorter wavelength = bluer) is a principled, data-driven colour rule that COSMOS could adopt for its own scales.

### Cited Findings
- The NASA "worm" logotype was designed by Richard Danne and Bruce Blackburn (Danne & Blackburn) and was the official logo from 1976 to 1992. Then NASA returned to the "meatball". — [NASA Brand Center, logo use](https://www.nasa.gov/nasa-brand-center/nasa-logo-use/); [MoMA](https://www.moma.org/collection/works/467404)
- The Graphics Standards Manual (NHB 1430.2) took effect in January 1976. It came from the National Endowment for the Arts' Federal Graphics Improvement program. — [NASA PDF of the manual](https://www.nasa.gov/wp-content/uploads/2015/01/nasa_graphics_manual_nhb_1430-2_jan_1976.pdf); [MoMA](https://www.moma.org/collection/works/467404)
- The manual used **Helvetica throughout**, with Futura, Times Roman and Garamond allowed as text faces. The worm was shown in black on a grey technical grid. — [We Are the Mutants](https://wearethemutants.com/2020/01/09/unity-precision-thrust-the-nasa-graphics-standards-manual-1975/)
- Current NASA brand guidelines still require Helvetica for the identifier and the web address. — [NASA brand guidelines](https://www.nasa.gov/nasa-brand-center/brand-guidelines)
- Standards Manual reissued the manual in 2015, scanned from Danne's archive. — [standardsmanual.com](https://standardsmanual.com/products/nasa-graphics-standards-manual)
- **ESA:** the brand is "not only the logo" but a system of typefaces, colours and applications. The typeface is **Notes ESA**: bold capitals for titles, bold names and regular job titles in lower thirds. Corporate identity guidelines were first issued in 1977, and today there is one logo for all uses. — [ESA Brand Centre](https://brand.esa.int/?p=30); [ESA video CVI rules](https://tvdownload.esa.int/marco_temp/CVI_rules_for_ESA_videos.pdf); [Life story of the ESA logo](https://www.esa.int/About_Us/Branding_and_Partnerships/Life_story_of_the_ESA_logo). The full typography page is restricted.
- **JWST colour:** each filter is a greyscale image. Filters are ordered by wavelength, and the shortest infrared becomes blue, then green, then the longest red ("chromatic ordering"). Joe DePasquale (STScI) prefers "representative colour" to "false colour". It is a starting point, not a strict rule: one published key maps the longest filter to yellow. — [NASA, How Webb's images are made](https://science.nasa.gov/mission/webb/science-overview/science-explainers/how-are-webbs-full-color-images-made); [Astronomy.com](https://astronomy.com/science/jwst-sees-light-invisible-to-the-eye-these-scientists-decide-how-to-color-it); [Space.com](https://www.space.com/what-are-true-colors-image-james-webb-space-telescope-jwst)

**Licensing**
- NASA content (images, audio, video) is generally not subject to US copyright. However, the **NASA insignia (meatball), logotype (worm) and seal are not public domain** and may not be used without permission. Third-party material on NASA sites is marked with its copyright holder. — [NASA images and media guidelines](https://nasa.gov/nasa-brand-center/images-and-media) **[asset: PD with exceptions]**
- ESA/Webb images are **CC BY 4.0** with a visible, unaltered credit. Music, papers and code are excluded, and the ESA/Webb logo needs permission. Some individual images carry other terms, so check each image page. — [esawebb.org/copyright](https://esawebb.org/copyright) **[asset: CC BY 4.0, per-image check]**

### Inferences
- **Typographic rule for COSMOS:** one neo-grotesque or grotesk as the voice, plus a monospaced face for telemetry rows (IDs, timestamps, token counts). This echoes NASA's single-typeface discipline and the DSKY's numeric displays. Titles could take ESA-style bold uppercase with letter-spacing.
- **Grid as visible identity:** the 1975 manual presents marks on a technical grid. COSMOS could expose a faint measurement grid or tick rulers in empty states and panel edges, not an antique atlas engraving, which the user rejected.
- **"Representative colour" as a principle:** adopt a documented ordering, such as blue for new or short, then green, then gold or red for old or long. Apply it to doc age, context size or agent session length, with a legend, as JWST publishes filter keys.
- Do **not** use the meatball, the worm or ESA/Webb logos in COSMOS, even as easter eggs.

### Gaps
- I did not research JAXA, SpaceX/Blue Origin brand, or the Planetary Society identities, given the budget.
- I could not access the full Notes ESA specification or ESA colour palette, because the page is restricted.
- I did not extract the 1975 manual's exact grid dimensions or the colour specs for NASA Red and others from the PDF.

---

## 4. How do scientific visualizations represent orbits, timelines, spectra and uncertainty, and what could be reused for progress, maturity, quota or memory size?

### Takeaway
The patterns I could cite are wavelength-as-colour-band (ESASky, JWST), count-proportional treemaps, event timelines that jump time (OpenSpace Mission panel, Eyes tours), and time-rate controls (x1, halve/double, Realtime/Now). Uncertainty visualization was not covered by sources within budget.

### Cited Findings
- ESASky encodes wavelength as a fixed colour ramp from blue/purple through green to orange/red, filtered by a wavelength-range slider. — [ESASky Interface](https://cosmos.esa.int/web/esdc/esasky-interface)
- JWST maps filter wavelength to hue in order. — [NASA Webb explainer](https://science.nasa.gov/mission/webb/science-overview/science-explainers/how-are-webbs-full-color-images-made)
- Time-rate controls: Gaia Sky halves and doubles the warp with `,` and `.`. OpenSpace has Realtime and Now buttons. Eyes allows up to about three years per second with a bottom slider and supports reverse. — [Gaia Sky](https://gaia.ari.uni-heidelberg.de/gaiasky/docs/3.7.3/quickstart/Qs-user-interface.html); [OpenSpace Time](https://docs.openspaceproject.com/latest/using-openspace/toolbar/time/index.html); [JPL](https://www.jpl.nasa.gov/news/explore-the-solar-system-with-nasas-new-and-improved-3d-eyes/)
- OpenSpace's mission timeline is a clickable list of events that jumps time to each. — [OpenSpace Orientation](https://docs.openspaceproject.com/latest/getting-started/orientation/index.html)
- ESASky sizes treemap tiles by observation count. — [ESASky Interface](https://cosmos.esa.int/web/esdc/esasky-interface)

### Inferences
- **Memory or quota as a "spectrum bar":** a horizontal band divided by content type (notes, ADRs, agent logs), each a hue in a documented order, with width proportional to size. This is ESASky's range slider turned into a meter.
- **Maturity as orbital distance:** documents that are drafts orbit far out, and settled ones orbit close. Progress is shown as an orbit arc that fills, a ring rather than a bar.
- **Fio de Ariadne as a mission timeline:** a gold track with event ticks (session start, decision, hand-off). It has `Now` and `Realtime` buttons, x0.5 and x2 replay for session playback, and a lock that scrubs without moving the view.
- **Uncertainty or confidence**, for example of agent-generated summaries, could borrow the error-ellipse idea: a soft halo whose radius shows low confidence. This is uncited and needs a source.

### Gaps
- I found no primary sources on how astronomy software draws **uncertainty** (error ellipses, orbit-uncertainty cones such as asteroid or JPL Horizons covariance), or on spectrum-plot conventions. A follow-up search is needed.
- I did not study the visual specifics of orbit-line styling (dashed future against solid past, for example in Eyes) from a primary source.
