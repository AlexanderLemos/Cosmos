# Design directions for COSMOS: celestial cartography, ancient instruments and Greek myth in modern interfaces

Scope: overall design direction and visual language only. Generic layout patterns, component catalogues, fonts/themes and effect libraries are covered by other researchers and are not repeated here.
Legend: **[INSPIRATION]** = look at, do not copy or redistribute. **[USABLE PD]** = public domain or free licence that can be used as an asset (check per-item terms). **[USABLE w/ licence]** = free licence with conditions (attribution, share-alike, non-commercial).

---

## 1. Which modern projects use celestial or classical visual languages without looking kitsch?

### Takeaway
The references that avoid kitsch share three habits. They restrain colour and ornament: Co–Star is monochrome and its text carries the weight. Their decoration is functional: the rulers in "If the Moon Were Only 1 Pixel" and the dials of the Antikythera Mechanism are instruments, not decoration. And they put the historical material in a frame of modern typography and white space, as Taschen's Cellarius facsimile and the Linda Hall Library's digital exhibitions do. Kitsch tends to appear when the ornament stands in for content instead of carrying it.

### Cited Findings
**Apps (astrology and astronomy)**
- Co–Star [INSPIRATION] is described as "tidy and crisp" with a monochrome palette. The writing carries the visual weight rather than bright colours or heavy display type. Charts show planets in relation to the moon, and unexpected images (owls, stones) sit beside the text. Co-founder Banu Guler says the app almost "feels like paper", with "this sort of tactile richness and depth", and that the aim was to "re-conceptualize what digital can look like" — [34th Street, 2019](https://www.34st.com/article/2019/01/costar-app-astrology-horoscope-aesthetic-minimalism-tech-social-media-banu-guler)
- The Pattern [INSPIRATION]: a Bustle reviewer first found it "a bit boring and clinical" and then realised it "looks that way by design". App Store reviews of the Version 5 redesign complain of "too much color and too many titles", and some call it "tacky". This is a warning that adding colour and ornament to a restrained astro UI can make it look cheaper — [Bustle](https://www.bustle.com/life/pattern-app-review-features-price); [App Store](https://apps.apple.com/us/app/the-pattern/id1071085727). (Bustle also credits Lisa Donavan as founder and says she created Co–Star. That conflicts with the 34th Street piece, which names Banu Guler as Co–Star's co-founder. Treat the Bustle attribution as unreliable.)
- Sky Guide (Fifth Star Labs) [INSPIRATION] is an AR sky identifier that works offline. One App Store listing shows an Editors' Choice badge. I found no evidence of an Apple Design Award — [App Store](https://apps.apple.com/app/id576588894)

**Science outreach and visualisation**
- NASA's Eyes on the Solar System [INSPIRATION] was relaunched in 2022 as a browser app with "simpler controls and navigation" after more than two years of work, rendering 126 spacecraft. It runs on phones, tablets and laptops — [NASA](https://www.nasa.gov/solar-system/explore-the-solar-system-with-nasas-new-and-improved-3d-eyes); [80.lv](https://80.lv/articles/nasa-s-eyes-on-the-solar-system-vizualization-tool-gets-a-major-update); [NASA Eyes FAQ](https://science.nasa.gov/eyes/faq). Updates in 2026 added 3D Mars terrain, a free-fly camera and visitable Lagrange points, and made "Follow" the default camera for event bookmarks — [NASA release notes](https://science.nasa.gov/blogs/eyes/2026/06/02/may_release_notes/)
- "If the Moon Were Only 1 Pixel" by Josh Worth [INSPIRATION] is a horizontally scrolling solar system at true scale, with 1 px ≈ 3,474.8 km. It has rulers every 100,000 and 1,000,000 km and an auto-scroll at light speed that takes almost five hours to reach the end. Coverage calls it "meditative" — [Universe Today](https://www.universetoday.com/articles/if-the-moon-were-only-one-pixel-a-scale-model-of-the-solar-system); [PC Gamer](https://www.pcgamer.com/gaming-industry/this-tediously-accurate-map-of-our-solar-system-with-the-moon-scaled-to-a-single-pixel-would-still-take-665-monitors-laid-end-to-end-to-show-all-at-once)

**Horology**
- Van Cleef & Arpels "Poetic Astronomy" / Poetic Complications [INSPIRATION]. The *Midnight in Paris* watch shows the time alongside "the actual position of the stars in the Paris sky", using aventurine and blue quartz. The *Lady Arpels Planétarium* uses enamel, mother-of-pearl and aventurine, and the *Midnight Jour Nuit Phase de Lune* combines a moonphase with a day/night display and "on-demand animation" — [Van Cleef & Arpels](https://www.vancleefarpels.com/us/en/watches/poetry-of-time/poetic-astronomy.html). (I found no model called "Midnight Planétarium".)

**Ancient instruments**
- The Antikythera Mechanism Research Project (AMRP) published the front dial and parapegma inscriptions in 2016. CT imaging read text hidden under accretion and gave "a clearer and more secure reconstruction of the appearance of the Mechanism's front face". The parapegma is a star-calendar listing risings and settings — [ISAW Papers / AMRP, Bitsakis & Jones 2016](https://archive.nyu.edu/bitstream/2451/71597/6/IAM%203%20bitsakis-jones-2016-the-front-dial-and-parapegma-inscriptions.pdf); [general preface](https://archive.nyu.edu/bitstream/2451/71597/4/IAM%201%202016-general-preface-to-the-inscriptions.pdf)
- A 2021 UCL-led paper in Scientific Reports reports that X-ray CT revealed inscriptions describing the motions of the Sun, Moon and all five planets known in antiquity, and proposes a new gearing model of the "cosmos" display — [Freeth et al. 2021, PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC7955085)
- Voulgaris et al. (Archeomatica, 2019) built a physical reconstruction of the front-plate calendar dial and the Zodiac ring — [DOAJ](https://doaj.org/article/b84b5e79a2fa46a09200e1ddaebd6924)

**Historical star atlases (digital editions)**
- Linda Hall Library: Hevelius's *Firmamentum Sobiescianum sive Uranographia* (Gdańsk, 1690) is one of the "Grand Atlases" of the golden age of celestial cartography. Hevelius added 11 new constellations, and 7 are still used today. The library's Digital Collections hold the full Uranometria, Uranographia and others, and it runs the online exhibition "Out of This World: The Golden Age of the Celestial Atlas" — [Linda Hall: Hevelius](https://www.lindahall.org/about/news/scientist-of-the-day/johannes-hevelius); [Out of This World: Cellarius](https://www.lindahall.org/experience/digital-exhibitions/out-of-this-world/09-bayer-s-uranometria-and-its-legacy-1603-1705/14-cellarius-andreas-harmonia-macrocosmica/)
- Cellarius, *Harmonia Macrocosmica* (1660) has 29 double-folio plates of the Ptolemaic, Copernican and Tychonic world systems — [Public Domain Review](https://publicdomainreview.org/collection/the-celestial-atlas-of-andreas-cellarius-1660)
- Taschen's Cellarius Atlas (text by Robert van Gent; 2006 edition, reprinted 2026) is a large-format facsimile of all 29 plates. Retailers give its size as 29×48 cm and 3.72 kg on heavyweight paper; another listing gives 32×53 cm, so the dimensions conflict between sources. It is a model of "historic plate + calm modern editorial frame" — [Taschen](https://www.taschen.com/en/books/classics/08194/cellarius-atlas/); [Bookshop](https://bookshop.org/p/books/cellarius-atlas-robert-van-gent/d879d619c8d89615)

**Games**
- Outer Wilds (Mobius Digital) [INSPIRATION]: the ship's computer has a **Map Mode** and a **Rumor Mode**. In Rumor Mode each entry is a card for an area or concept, and "curiosities" are larger and coloured. The two modes share a photo square and a description field, and the computer opens in Rumor Mode when new facts have been revealed. The press describes the log as an "ever-expanding web of rumours". Sources are mod documentation and a review, not official design docs — [New Horizons ship-log guide](https://nh.outerwildsmods.com/guides/ship-log); [Custom Ship Log Modes](https://outerwildsmods.com/mods/customshiplogmodes/); [Edge via PressReader](https://www.pressreader.com/australia/edge/20190620/282278141843961)
- Hades: see section 3.

### Inferences
- Co–Star and the Taschen and Linda Hall editions point to the most transferable lesson for COSMOS. Use the historical or celestial material as **illustrative plates and instrument marks**, set inside calm, modern typographic space. Don't turn every surface into a "themed" texture.
- The Pattern's redesign backlash suggests that colour and decoration should not grow with feature count. COSMOS's Aurora palette should stay a small set of accents, not fills.
- Outer Wilds is the closest functional analogue to COSMOS. A knowledge base of rumours and facts linked into a web, with a map mode and a card/rumour mode, maps directly onto Firmamento (graph) vs. Notas or Kháos (cards).
- NASA Eyes and "1 Pixel" show that real scale and real measurement (rulers, distances, time) can be the ornament.

### Gaps
- I could not verify Stellarium's UI design rationale or official design statements; only the art licensing was found (section 2).
- I found no design case studies for Star Walk, Night Sky, ESA/Hubble/JWST outreach sites, the Science Museum London, Assassin's Creed Odyssey UI or Journey in this pass. These are left as unverified inspiration and should not be cited as fact.
- I found no specific Awwwards or FWA space or museum winners in this pass.

---

## 2. Concrete visual devices and how each can become a COSMOS UI element

### Takeaway
Celestial cartography and ancient instruments supply a ready vocabulary of *functional* marks: graduated scales, coordinate grids, ecliptic and zodiac rings, leader-line labels, cartouches, constellation figure overlays, engraved hatching and inscribed bands. Each can become a UI primitive with a real job (progress, time, selection, labelling, grouping), and that is what keeps them from reading as decoration.

### Cited Findings
- The front face of the Antikythera Mechanism carried concentric rings: a zodiac ring and an Egyptian calendar ring, with pointers for the Sun, the Moon and the planets. The parapegma inscription keyed star risings and settings to zodiac positions. CT-revealed text describes the planetary motions — [Bitsakis & Jones 2016](https://archive.nyu.edu/bitstream/2451/71597/6/IAM%203%20bitsakis-jones-2016-the-front-dial-and-parapegma-inscriptions.pdf); [Freeth et al. 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC7955085); [Voulgaris et al. 2019](https://doaj.org/article/b84b5e79a2fa46a09200e1ddaebd6924)
- Cellarius plates show cosmological systems as concentric orbits with cherubs, cartouches and border scales. The 29 plates cover the Ptolemaic, Copernican and Tychonic systems — [Public Domain Review](https://publicdomainreview.org/collection/the-celestial-atlas-of-andreas-cellarius-1660); [Robert van Gent's plate captions](https://www.phys.uu.nl/~vgent/cellarius/cellarius_plates.htm)
- Hevelius's Uranographia combines constellation figures with star positions — [Linda Hall](https://www.lindahall.org/johannes-hevelius)
- "1 Pixel" uses rulers at 100,000 km and 1,000,000 km as the only chrome — [Universe Today](https://www.universetoday.com/articles/if-the-moon-were-only-one-pixel-a-scale-model-of-the-solar-system)
- Van Cleef & Arpels pair aventurine (a dark stone with sparkling inclusions), enamel and mother-of-pearl, and they animate astronomy (moonphase, day/night) as a slow mechanical display — [VCA](https://www.vancleefarpels.com/us/en/watches/poetry-of-time/poetic-astronomy.html)

**Asset licensing**
- Cellarius plates: widely public domain. Some Public Domain Review plates come from the Glen McLaughlin collection under the Public Domain Mark. The NYPL copy is treated as PD in the US with no determination for other countries. The Hamburg and Heidelberg digitisations are under the PD Mark — [Public Domain Review](https://publicdomainreview.org/collection/the-celestial-atlas-of-andreas-cellarius-1660); [NYPL](https://gopher.nypl.org/events/exhibitions/galleries/explorations/item/5385); [Deutsche Digitale Bibliothek](https://www.deutsche-digitale-bibliothek.de/item/4GP6HYML6VA5T64NKI3KB47P5QTDONHR?lang=en). **[USABLE PD]**, after checking the terms of the chosen scan.
- Linda Hall "Constellations from Great Celestial Atlases" images: "free for non-commercial use with credit". This is **not** a public domain dedication, so for COSMOS it is **[USABLE w/ licence: non-commercial]**. Use other PD scans of the same atlases for anything commercial — [UNLV mirror of Linda Hall page](https://www.physics.unlv.edu/~jeffery/astro/constellation/linda_hall.html)
- Stellarium sky-culture art: Johan Meuris's Western and Inuit constellation art is under the Free Art License (copyleft); some other cultures are GPLv2. Stellarium asks each sky culture to state its licence and prefers CC BY-SA or more permissive — [Stellarium skycultures repo](https://github.com/Stellarium/stellarium-skycultures); [Debian copyright file](https://sources.debian.org/src/stellarium/24.3-1/debian/copyright). **[USABLE w/ licence: copyleft]**, which means attribution and share-alike obligations.
- Wikimedia Commons "Constellations" category: a mixed-licence pool, so check each file — [Commons](https://commons.wikimedia.org/wiki/Category:Constellations)
- AMRP papers and figures: academic publications with their own copyright, **[INSPIRATION]** only. Redraw dial geometry from scratch. The underlying ancient object's design is not copyrightable, but the photos and drawings are.
- Taschen, VCA, Co–Star, Hades, Outer Wilds and NASA Eyes UI: **[INSPIRATION]** only. NASA imagery is generally PD in the US, but I did not verify the Eyes UI assets here.

### Inferences: device → UI element map
| Historical device | COSMOS UI element |
|---|---|
| Graduated scale / degree ticks on a dial rim | Progress and "maturity" meters on Sistema Estelar; scrollbar rail with tick marks; time ruler on Antikythera timeline (like the "1 Pixel" rulers) |
| Ecliptic / zodiac ring, concentric calendar rings | Circular Início dashboard ("dial" of recent activity: inner ring = today, outer ring = week); Oráculo opening as a ring of results |
| Pointer / gnomon | Active-selection indicator; current-time needle on Antikythera; agent position marker in Argonautas |
| Coordinate grid (RA/Dec graticule) | Faint background graticule on Firmamento and Sistema Estelar canvases, with coordinates as tiny labels; snaps for node layout |
| Leader-line annotations (atlas labels) | Hover labels in the graph that connect to nodes with thin lines; inline footnote callouts in Notas; tooltip style system-wide |
| Cartouche (framed title plate) | Screen and page title plates; empty states; the "Fio de Ariadne" summary card as a cartouche; CLI banner |
| Constellation figure overlay | Optional faint line-art "figure" drawn over a cluster of related notes or planets (a tag or cluster = a constellation); toggle in Aparência |
| Engraved hatch shading | Inactive or disabled states, depth on panels, chart fills (hatch rather than flat fill); a monochrome "engraving" icon style |
| Parapegma (star calendar with peg holes) | Nómoi / decisions log as a parapegma: a column of dated entries with "peg" bullets; reminders |
| Inscribed band of Greek text around a dial | Rotating meta-text on rings (project name, counts) using small caps; loading states |
| Gold leaf / gilded line | Reserved exclusively for Fio de Ariadne (#ffd27a), so gold always means "the thread" |
| Bronze patina (verdigris green) | A natural bridge to Aurora green #7cf2a0: a "patina" tint for ageing or stale documents |
| Aventurine / night enamel (VCA) | Background texture of sparse glints for the night canvas, a richer alternative to a flat #000 |
| Marble veining | Light-mode surfaces only (risk of kitsch: see section 4) |

### Gaps
- I found no source on exact Hevelius or Bayer typographic conventions (label lettering). Treat lettering style as a designer's choice.

---

## 3. How Hades builds a modern Greek-myth UI, and what COSMOS can learn

### Takeaway
Public, verifiable detail on Hades's UI typography is scarce. Supergiant has not published a font breakdown, and fan sites' font identifications (Cinzel, Marcellus, EB Garamond) are unconfirmed. What is documented points to three things: menus treated as part of the world ("an opportunity to draw you into its world"), a menu animation and sound designed per menu theme, and legible text that is stylised without losing readability. Hades II has drawn criticism for UI density and legibility, which is a useful counter-lesson.

### Cited Findings
- Supergiant credits its UI and VFX artist (handle @kirbyLFO, making menu animations since *Transistor*) and says: "Even the simple act of opening a menu screen in a game is an opportunity for that game to draw you into its world" — [Kotaku, The Art of Hades](https://kotaku.com/the-art-of-hades-1845443438)
- Art director Jen Zee: the move to a pen-and-ink-style rendering made asset production faster for the larger game. Josh Barnett is credited with FX art, UI design and animations — [MCV/Develop](https://mcvuk.com/business-news/behind-the-art-of-hades-we-value-artistic-integrity-and-excellence-in-artistic-craft-at-supergiant-however-were-first-and-foremost-a-game-design-lead-team/)
- Each menu's opening animation is under a second long, matches its theme (e.g. the boon screen) and has its own sound — [WhatCulture](https://whatculture.com/gaming/hades-14-awesome-details-you-totally-missed?page=5) (secondary source)
- A Siliconera review says the font is large enough to read comfortably and is stylised to fit the UI without hurting legibility — [Siliconera](https://siliconera.com/hades-review)
- The Hades logo is custom lettering. Fan-attributed fonts (Cinzel, Marcellus, EB Garamond) are unconfirmed by Supergiant — [MadeGoodDesigns](https://madegooddesigns.com/hades-font/) (low reliability)
- Hades II has been critiqued for a legibility problem driven by on-screen density — [nex-3.com](https://nex-3.com/tag/hades). Players also found the boon menu rules thinly explained at launch — [Steam discussion](https://steamcommunity.com/app/1145360/discussions/0/2245552720303899429)

### Inferences (lessons for COSMOS)
1. **Thematic per-surface entrance, under a second.** Give each COSMOS surface its own short, signature opening: Oráculo, Telescópio, Kháos and Firmamento each get one. Keep them under about 400 ms and replace them with fades under Ataraxia.
2. **Ornament on the frame, not in the content.** From the screenshots I know of, Hades confines Greek-style borders and portrait frames to the chrome and keeps the information panels as plain, high-contrast text on dark. This is an unverified observation, so validate it against screenshots. COSMOS can do the same: ornamented cartouche headers, plain body.
3. **Colour coding by deity, translated to COSMOS.** Hades associates gods with signature colours and icons (verify against the game). COSMOS can colour-code *kinds* of entity instead: green for documents, blue for agents, gold only for the thread.
4. **Custom display lettering for one word only.** Custom wordmark lettering (as with the "HADES" logo) is reserved for the brand mark, and the UI uses a readable face. COSMOS should keep any lapidary/inscriptional face for titles and cartouches only.
5. **Counter-lesson from Hades II:** density kills the mood. Keep agent and decision panels sparse.

### Gaps
- I did not find Supergiant GDC talks or art-book text describing the UI frame system, Greek-key borders or type choices. Verify against the official *Art of Hades* book and GDC Vault.
- I found no verifiable source for the Assassin's Creed Odyssey UI.

---

## 4. Proposed design directions for COSMOS

### Takeaway
Four directions follow, all built on the Aurora night palette and the existing luminous-glass planets. **Atlas Vivo** (engraved star atlas) and **Mecanismo de Antikythera** (bronze instrument) are the strongest and most distinctive. **Observatório** is the safest and most usable. **Templo de Mármore** has the highest kitsch risk and suits a light theme rather than Aurora. Recommended: Atlas Vivo as the base identity, with Antikythera instrument motifs for time and progress components. The two combine naturally because historical star atlases and the Mechanism share the same vocabulary of rings, scales and inscriptions.

### Cited Findings (anchors for the directions)
- Restrained, paper-like, text-led astro UI works (Co–Star) — [34th Street](https://www.34st.com/article/2019/01/costar-app-astrology-horoscope-aesthetic-minimalism-tech-social-media-banu-guler)
- Adding colour and titles to a restrained astro UI drew "tacky" complaints (The Pattern v5) — [App Store](https://apps.apple.com/us/app/the-pattern/id1071085727)
- Antikythera concentric dials, zodiac ring and parapegma — [AMRP 2016](https://archive.nyu.edu/bitstream/2451/71597/6/IAM%203%20bitsakis-jones-2016-the-front-dial-and-parapegma-inscriptions.pdf); [Freeth et al. 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC7955085)
- Cellarius and Hevelius plates as PD-usable atlas material — [Public Domain Review](https://publicdomainreview.org/collection/the-celestial-atlas-of-andreas-cellarius-1660); [Linda Hall](https://www.lindahall.org/johannes-hevelius)
- The Outer Wilds Map vs. Rumor modes as a model for the graph-vs-cards duality — [NH ship-log guide](https://nh.outerwildsmods.com/guides/ship-log)
- Measurement as ornament ("1 Pixel") — [Universe Today](https://www.universetoday.com/articles/if-the-moon-were-only-one-pixel-a-scale-model-of-the-solar-system)
- Night stone and enamel materials with slow astronomical animation (VCA) — [VCA](https://www.vancleefarpels.com/us/en/watches/poetry-of-time/poetic-astronomy.html)
- Thematic, under-one-second menu transitions (Hades) — [Kotaku](https://kotaku.com/the-art-of-hades-1845443438)

### Inferences: the four directions
(These are design proposals synthesised from the findings above, not sourced facts.)

#### A. ATLAS VIVO: "the living star atlas"
**Concept.** COSMOS is a 17th-century celestial atlas that redraws itself at night. Each project is a plate. The UI is engraved line-work glowing faintly on deep ink, with the luminous glass planets as the only "painted" objects, like hand-coloured stars on an engraved plate.
**Layout motifs.** Each screen is a *plate* with a hairline double border and a graduated margin scale (degree ticks) on two edges. A faint RA/Dec graticule sits in the background of canvases. Titles sit in a top-left cartouche, and plate numbers ("Tab. IV") act as breadcrumbs.
**Component motifs.** Cards become plate inserts with a hairline frame and a corner tick. Pills become small labels with leader lines to their target. Lists use Roman numerals or star-magnitude dots as bullets. Disabled and empty states use engraved hatching. Buttons are text plus an underline, filled only for the primary action.
**Typography and ornament mood.** Calm editorial serif or sans for text, with an inscriptional capitals style for cartouche titles only (Taschen facsimile feel). Ornament is limited to hairlines, ticks, compass roses at around 8% opacity, and an optional constellation-figure overlay drawn from PD Hevelius or Cellarius line art (redrawn as SVG strokes).
**Motion language.** "Engraving": lines draw on with stroke-dashoffset, labels fade in after their leader lines, and the graticule rotates slowly with time of day. Ataraxia turns all of this into opacity fades.
**Screens.**
- *Início*: a frontispiece plate. The Fio de Ariadne summary of the active system sits in a central gold cartouche, recent Sistemas Estelares are small numbered plates in a grid, and a date and moon-phase complication sits in a corner.
- *Sistema Estelar*: an orbital diagram in the Cellarius style. Documents (planets) sit on concentric orbits grouped by type, the Fio de Ariadne is a single gold line threading through them, and Nómoi are listed in a side "legend" column like an atlas key.
- *Firmamento*: the main star chart. Notes are stars sized by connections ("magnitude"), tags or clusters can show a constellation figure, hover gives a leader-line label, and a graticule plus a scale bar sit in the corner.
- *Notas*: a reading page in the style of an atlas commentary. A wide margin holds leader-line footnotes and backlinks, and the title sits in a small cartouche.
- *Kháos*: deliberately *un-engraved*. Loose, unframed, slightly rotated scraps on a dusty field with no grid. Promoting an item "draws" a frame around it (chaos → cosmos, literalising the motto).
- *Argonautas*: a nautical-celestial chart. Agents are ship glyphs on dashed rhumb lines between Sistemas Estelares, with a logbook table using engraved rules.
- *Aparência*: a "plate legend" page. Theme previews are mini plates, with toggles for graticule, constellation figures and hatching.
- *Oráculo*: a cartouche drops into centre screen, and results are listed as atlas index entries ("Andromeda … Tab. VII").
- *CLI*: ASCII double-rule cartouche banners, tick-mark progress bars (`├┼┼┼┼┤`) and dotted leader lines in tables (`name ........ 12 notes`).
**What makes it unique.** No dev tool looks like an engraved atlas, and the gold thread becomes a hero motif.
**Risks.** Antique-map clichés (parchment, sepia, cherubs) would read as fantasy-RPG kitsch. Keep it ink-dark, never parchment-yellow, and use figures only as optional overlays. Fine hairlines can disappear on low-DPI screens, so set a minimum stroke of 1 device px and test contrast.
**Aurora fit.** Excellent. Engraved hairlines in desaturated blue #9ad7ff at low alpha, planets in green and blue glow, and gold reserved for the thread.

#### B. MECANISMO DE ANTIKYTHERA: "the bronze computer"
**Concept.** COSMOS is a calculating instrument. Every screen is a face of the Mechanism: concentric dials, pointers, inscribed bands and a parapegma. Material is dark oxidised bronze with verdigris (patina) highlights, which is literally Aurora green.
**Layout motifs.** Circular and annular regions inside rectangular windows. The main navigation is a dial or ring, or a vertical "gear train" of nav items with a toothed rail. The "front face" is for overview and the "back face" for history and detail (flip transition between them).
**Component motifs.** Rings with graduated scales as progress or metrics; pointer needles as selection; inscribed text running around arcs; the parapegma as a decisions and reminder list with peg-hole bullets; gear-tooth separators; tabular numerals in all metrics.
**Typography and ornament mood.** Epigraphic, all-caps, widely tracked small labels (as if punched into bronze) for scales and ring text. A plain modern sans for content. Ornament is mechanical (ticks, teeth, rivets), never floral.
**Motion language.** Geared, deterministic motion: dials rotate with eased ratchet steps, related rings turn at gear ratios (e.g. Firmamento zoom turns the outer ring), and a single tick sound is optional. Ataraxia stops rotation and shows static positions.
**Screens.**
- *Início*: a front face. Outer ring = calendar (last 30 days of activity, ticks per day), inner zodiac-like ring = Sistemas Estelares as 12-ish sectors, pointers = active agents, centre = Fio de Ariadne of the current focus.
- *Sistema Estelar*: a "planetarium" (orrery) dial. Documents orbit at radii by type with pointers to the latest edits, and Nómoi are a parapegma strip beside it ("Decision ✱ adopted 03 Dec").
- *Firmamento*: the graph inside a circular lens with a degree ring around it. Panning rotates the ring, and zoom level is shown as a pointer on an arc.
- *Notas*: a "back plate" layout with dense inscribed metadata on a spiral or arc header and clean text below.
- *Kháos*: the "fragment drawer". Inbox items are irregular corroded fragments (rough-edged cards); "restoring" one aligns it into a gear slot.
- *Argonautas*: a spiral dial like the back of the Mechanism (Saros/Metonic style). Each agent's session is a turn of the spiral, so you read agent history as cycles.
- *Antikythera (timeline)*: this direction's flagship. A long horizontal or circular dial with a crank handle to scrub time.
- *Aparência*: an "adjustment" panel with knurled-knob sliders and a patina-intensity slider.
- *Oráculo*: a ring of results around the input that rotates the chosen item to the pointer at 12 o'clock.
- *CLI*: progress shown as `[◜ ◝ ◞ ◟]` spinners plus tick dials, and a status line in ring style.
**What makes it unique.** It is the most ownable direction, because "Antikythera" is already a COSMOS term, and it gives time and metrics a real visual metaphor.
**Risks.** Steampunk. Avoid brass gears, rivets everywhere and sepia. Circular layouts hurt scanning and keyboard navigation and waste space for long text, so keep the circles for overviews and time and use rectangles for reading and editing. Rotating text is hard to read, so use it only for short labels.
**Aurora fit.** Very good if the bronze stays near-black and highlights are verdigris green #7cf2a0 (patina), with gold strictly for the thread.

#### C. OBSERVATÓRIO: "the instrument room at night"
**Concept.** A modern observatory control room, after the manner of NASA Eyes, "1 Pixel" and planetarium consoles. COSMOS is a set of precise instruments for watching your projects. It is the most "pro tool" direction, with myth only in names and a few marks.
**Layout motifs.** Full-bleed dark canvases with HUD-like overlays. Readouts in corners, crosshair reticles, scale bars and coordinates. The Telescópio and Oráculo views behave like eyepieces (a circular vignette).
**Component motifs.** Readout panels with tabular numerals and units; reticle selection; scale bars; time sliders; red-light (night vision) mode as a special Ataraxia or low-light variant.
**Typography and ornament mood.** Technical sans plus mono for readouts, almost no ornament except ticks and reticles. Greek names are set in small caps as labels.
**Motion language.** Camera-like: smooth dolly and zoom between levels (system → planet → note), "focus pulls" (blur to sharp) on selection, and slow star-field parallax.
**Screens.**
- *Início*: an "observing log" with tonight's sky (active systems), a list of recent observations and status lights for agents.
- *Sistema Estelar*: a 3D or 2.5D orrery with free camera (like Eyes), documents as planets, the thread as an orbit trail in gold, and Nómoi as a pinned readout.
- *Firmamento*: a star-field graph with a scale bar ("1 cm = 10 links") and a reticle on hover.
- *Notas*: a clean reading mode, with the eyepiece vignette removed.
- *Kháos*: a "unidentified objects" queue with a blinking discovery marker, triaged by classifying each object.
- *Argonautas*: a mission-control style telemetry list per agent, with tracks on a mini-map.
- *Aparência*: observatory settings, including red-light mode.
- *Oráculo*: the eyepiece. A circular search field with results coming into focus.
- *CLI*: telemetry-style key/value readouts and an aligned mono layout.
**What makes it unique.** Least unique of the four, but most coherent with a developer tool and with the existing glass planets.
**Risks.** Generic "sci-fi HUD" (Iron-Man interfaces), and drifting back to dark SaaS. It needs at least one strong signature (the eyepiece Oráculo and the gold orbit thread) to avoid blandness.
**Aurora fit.** Native. Aurora is already a night-sky observing palette.

#### D. TEMPLO DE MÁRMORE: "the temple of the Nómoi"
**Concept.** Greek architecture and inscription. COSMOS is a temple where knowledge is carved: Nómoi as stelae, the Fio de Ariadne as the thread through the labyrinth, and the Oráculo as the Delphic adyton. Materials are marble, bronze and gold, with inscriptional capitals.
**Layout motifs.** Column grids (literal intercolumniation as a 12-column grid), a pediment header, stelae (tall narrow cards) for decisions, a meander (Greek key) as section dividers only, and a labyrinth plan for the thread view.
**Component motifs.** Stelae cards with inscribed headings; a meander rule; laurel or palmette as success marks; a lapidary inscription face for titles; a "carve" effect (inner shadow) for pressed states.
**Typography and ornament mood.** Strong inscriptional capitals (Trajan-like) for titles, which is the highest-risk choice, and a humanist sans body.
**Motion language.** Stone and light: slow light sweeps across surfaces (as sunlight crossing a frieze), slabs slide, and text is "carved" letter by letter for new Nómoi.
**Screens.**
- *Início*: a temple facade. Columns are Sistemas Estelares, and the pediment holds the motto.
- *Sistema Estelar*: a cella layout with Nómoi as a row of stelae and the Fio de Ariadne as a labyrinth path through documents.
- *Firmamento*: weakest fit. It could become a ceiling fresco or celestial vault.
- *Notas*: a scroll or papyrus reading mode.
- *Kháos*: rubble or ostraca (pottery shards with notes).
- *Argonautas*: the Argo as a ship frieze, with agents as oarsmen. Charming but cramped.
- *Oráculo*: Delphi, with smoke and a tripod. Very high kitsch risk.
- *CLI*: meander-border banners.
**What makes it unique.** Directly Greek and strongly mythological, and pairs with the naming.
**Risks.** Highest kitsch risk (Greek-restaurant menus, Trajan "epic movie" posters, marble textures). Marble textures carry heavy visual noise behind text. Its architectural (rectilinear, monumental) language clashes with the astronomical canvas.
**Aurora fit.** Poor on dark: night marble reads as grey mush. It fits better as an alternate **light theme** ("Dia" / Hélios) where white marble, gold leaf and black-figure-pottery accents can work.

#### Recommendation and combination
- **Primary identity: Atlas Vivo.** It fits the night palette, the planets and graph-heavy screens, and its engraved hairline language is light enough for a productivity tool.
- **Borrow from Mecanismo de Antikythera** for every *time, metric and progress* component: dial rings, parapegma decisions list, timeline crank, verdigris patina for ageing. Atlases and the Mechanism share rings, scales and inscriptions, so the merge feels native.
- **Use Observatório as the "focus / pro" density mode** (e.g. under Ataraxia or a "compact" setting): fewer ornaments, more readouts.
- **Keep Templo de Mármore for a future light theme** and for isolated moments such as Nómoi stelae and the Fio de Ariadne labyrinth, not as the base.
- Cross-direction rules: gold = Fio de Ariadne only; ornament on frames, never in body text (Hades lesson); one signature sub-second transition per surface; every ornament must encode something (scale, time, selection, link).

### Gaps
- No user testing or quantitative evidence was found on usability of circular dial navigation in productivity apps. Treat the circular Início and Argonautas spiral as hypotheses to prototype.
- I did not verify specific licensed SVG or vector sets of constellation figures beyond Stellarium (copyleft) and PD scans (raster). Converting PD engravings to clean vector line art will likely need in-house tracing.
