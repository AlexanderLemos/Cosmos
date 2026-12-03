# Typography, Iconography, Ornament and Theme Systems for COSMOS

Scope: type, icons, ornament/texture, colour themes and colour science. Not layout, component behaviour or effect libraries.
Method note: font licences and script coverage were read directly from each family's `METADATA.pb` in the google/fonts GitHub repo (URL pattern `https://github.com/google/fonts/blob/main/ofl/<family>/METADATA.pb`). In Google Fonts metadata, subset `greek` = monotonic Greek block (U+0370–03FF) and `greek-ext` = Greek Extended (U+1F00–1FFF), i.e. polytonic. Portuguese (ã õ ç á â ê ô à) is covered by plain `latin` in every family below. Icon licences were read from each repo's LICENSE file. Contrast numbers were computed locally with the WCAG 2.x relative-luminance formula and the APCA 0.0.98G-4g formula (script, not a third-party checker) — figures are reproducible but should be re-checked in a tool such as apcacontrast.com before shipping.

---

## Q1. Typography: free fonts that fit an engraved-atlas / Greek-inscription / scientific-instrument identity, with Greek (polytonic) + Portuguese, and 3 complete pairings

### Takeaway
Two of the current four fonts have no Greek at all (Instrument Serif and Newsreader are Latin-only), so any Greek name (Kháos, Hēmérā, Νύξ) rendered in them silently falls back to a system font — a direct cause of the "generic" feel. The strongest free, OFL, polytonic-capable candidates are GFS Didot (Didone, the actual typographic idiom of the Bode/Sidney Hall era atlases), EB Garamond, Junicode 2 (variable, polytonic, smcp/onum), Literata and Piazzolla (both optical-size variable), Commissioner (Greek designer, "flair" axis) and Inter (already in use, has greek-ext). Fontshare's "ITF Free Font License" is not an open licence and should be avoided for a redistributed desktop app.

### Cited Findings

**Current stack — Greek coverage check**
- Instrument Serif: OFL, subsets `latin latin-ext` only — no Greek — [google/fonts METADATA](https://github.com/google/fonts/blob/main/ofl/instrumentserif/METADATA.pb)
- Newsreader: OFL, `latin latin-ext vietnamese`, axes opsz+wght — no Greek — [METADATA](https://github.com/google/fonts/blob/main/ofl/newsreader/METADATA.pb)
- Inter: OFL, includes `greek greek-ext` (polytonic), axes opsz+wght — [METADATA](https://github.com/google/fonts/blob/main/ofl/inter/METADATA.pb)
- JetBrains Mono: OFL, `greek` (monotonic only, no greek-ext), axis wght — [METADATA](https://github.com/google/fonts/blob/main/ofl/jetbrainsmono/METADATA.pb)

**Candidate families (all verified OFL on google/fonts unless noted)**

| Family | Greek | Variable axes | Character / why it fits | Source |
|---|---|---|---|---|
| GFS Didot | greek + greek-ext | static | Greek Font Society Didone; high-contrast "engraved" modern face matching 1800–1830 atlases (Bode, Urania's Mirror) | [METADATA](https://github.com/google/fonts/blob/main/ofl/gfsdidot/METADATA.pb) |
| GFS Neohellenic | greek + greek-ext | static | Humanist Greek-native sans/serif hybrid, good for Greek labels | [METADATA](https://github.com/google/fonts/blob/main/ofl/gfsneohellenic/METADATA.pb) |
| EB Garamond | greek + greek-ext | wght | Renaissance (Cellarius/Hevelius era) old-style; reading & display | [METADATA](https://github.com/google/fonts/blob/main/ofl/ebgaramond/METADATA.pb) |
| Junicode 2 | polytonic (Greek Extended included); Greek design "Foulis Greek" after Alexander Wilson's Double Pica | wdth, wght, custom "Enlarge" (ENLA) | Antiquarian/scholarly; rich OpenType: smcp, c2sc, pcap, onum, lnum, tnum, pnum, zero | OFL per [repo OFL.txt](https://github.com/psb1558/Junicode-font/blob/master/OFL.txt); features per [CTAN manual](https://ctan.math.washington.edu/tex-archive/fonts/junicode/doc/JunicodeManual.pdf) and [Junicode Greek project](https://junicode.sourceforge.io/greek.html); axes per [Wikipedia](https://en.wikipedia.org/wiki/Junicode) / [README](https://raw.githubusercontent.com/psb1558/Junicode-font/HEAD/README.md). Not on google/fonts (self-host). |
| Literata | greek + greek-ext | opsz, wght | TypeTogether e-reading serif; best long-form candidate with polytonic | [METADATA](https://github.com/google/fonts/blob/main/ofl/literata/METADATA.pb) |
| Piazzolla | greek + greek-ext | opsz, wght | Sharp, compact, "chiselled" serif; works small and large | [METADATA](https://github.com/google/fonts/blob/main/ofl/piazzolla/METADATA.pb) |
| Gentium Book Plus | greek + greek-ext | static | SIL scholarly serif, very complete polytonic | [METADATA](https://github.com/google/fonts/blob/main/ofl/gentiumbookplus/METADATA.pb) |
| Cardo | greek + greek-ext (+ gothic, runic, old-italic) | static | Classicist's scholarly face | [METADATA](https://github.com/google/fonts/blob/main/ofl/cardo/METADATA.pb) |
| Alegreya / Alegreya SC | greek + greek-ext | wght | Calligraphic serif; true small-caps companion family | [METADATA](https://github.com/google/fonts/blob/main/ofl/alegreya/METADATA.pb), [SC](https://github.com/google/fonts/blob/main/ofl/alegreyasc/METADATA.pb) |
| Commissioner | greek (no greek-ext) | wght, slnt, FLAR (flair), VOLM (volume) | By Greek designer Kostas Bartsokas; FLAR axis adds flared, inscription-like terminals — sans that can "go lapidary" | [METADATA](https://github.com/google/fonts/blob/main/ofl/commissioner/METADATA.pb) |
| Ysabeau (+ Infant, Office, SC) | greek + math + symbols subsets | wght | Christian Thalmann's Garamond-derived sans; dedicated SC family | [METADATA](https://github.com/google/fonts/blob/main/ofl/ysabeau/METADATA.pb) |
| Brygada 1918 | greek | wght | Polish 1918 revival, warm bookish serif | [METADATA](https://github.com/google/fonts/blob/main/ofl/brygada1918/METADATA.pb) |
| Noto Serif / Noto Serif Display | greek + greek-ext (+ math) | wdth, wght | Safe fallback with complete Greek | [Noto Serif](https://github.com/google/fonts/blob/main/ofl/notoserif/METADATA.pb), [Display](https://github.com/google/fonts/blob/main/ofl/notoserifdisplay/METADATA.pb) |
| Source Serif 4 | greek (monotonic) | opsz, wght | Neutral reading serif | [METADATA](https://github.com/google/fonts/blob/main/ofl/sourceserif4/METADATA.pb) |
| Source Sans 3 | greek + greek-ext | wght | UI sans with polytonic | [METADATA](https://github.com/google/fonts/blob/main/ofl/sourcesans3/METADATA.pb) |
| IBM Plex Sans | greek (monotonic) | wdth, wght | Engineered "instrument" sans | [METADATA](https://github.com/google/fonts/blob/main/ofl/ibmplexsans/METADATA.pb) |
| Syne | greek | wght | Greek by George Triantafyllakos; expressive display sans | [METADATA](https://github.com/google/fonts/blob/main/ofl/syne/METADATA.pb) |
| Manrope | greek | wght | Geometric UI sans | [METADATA](https://github.com/google/fonts/blob/main/ofl/manrope/METADATA.pb) |
| Fira Code | greek + greek-ext + symbols2 | wght | Mono with polytonic | [METADATA](https://github.com/google/fonts/blob/main/ofl/firacode/METADATA.pb) |
| Noto Sans Mono | greek + greek-ext | wdth, wght | Mono with polytonic + width axis (condensed data tables) | [METADATA](https://github.com/google/fonts/blob/main/ofl/notosansmono/METADATA.pb) |
| Roboto Mono | greek | wght | | [METADATA](https://github.com/google/fonts/blob/main/ofl/robotomono/METADATA.pb) |
| Commit Mono | Latin only (not checked for Greek) | | Repo LICENSE file is MIT | [LICENSE](https://github.com/eigilnikolajsen/commit-mono/blob/main/LICENSE) |
| Noto Sans Symbols / Symbols 2 | symbols subset | wght (Symbols) | Fallback for ☉☽♃ etc. | [Symbols](https://github.com/google/fonts/blob/main/ofl/notosanssymbols/METADATA.pb), [Symbols 2](https://github.com/google/fonts/blob/main/ofl/notosanssymbols2/METADATA.pb) |

**Fit-but-no-Greek (use only for Latin, with explicit Greek fallback)**
- Cinzel (inscriptional Roman capitals, wght axis): `latin latin-ext` only — [METADATA](https://github.com/google/fonts/blob/main/ofl/cinzel/METADATA.pb)
- Cormorant / Cormorant Garamond: no Greek (cyrillic, latin, vietnamese) — [METADATA](https://github.com/google/fonts/blob/main/ofl/cormorant/METADATA.pb)
- Fraunces (opsz, SOFT, WONK axes): no Greek — [METADATA](https://github.com/google/fonts/blob/main/ofl/fraunces/METADATA.pb)
- IBM Plex Mono, IBM Plex Serif, Geist, Geist Mono, Martian Mono, Spectral, Playfair, Old Standard TT (Google build), Crimson Pro, Vollkorn SC: no Greek subset on Google Fonts — e.g. [IBM Plex Mono](https://github.com/google/fonts/blob/main/ofl/ibmplexmono/METADATA.pb), [Geist](https://github.com/google/fonts/blob/main/ofl/geist/METADATA.pb), [Old Standard TT](https://github.com/google/fonts/blob/main/ofl/oldstandardtt/METADATA.pb)

**Greek Font Society**
- GFS is a non-profit founded in 1992 to improve Greek digital typography; its fonts are fully polytonic; families include GFS Didot, Bodoni, Porson, Neohellenic, Artemisia, Baskerville, Theokritos — [Wikipedia: Greek Font Society](https://en.wikipedia.org/wiki/Greek_Font_Society); [CTAN GFS directory](https://ctan.org/tex-archive/fonts/greek/gfs?lang=en)
- Only GFS Didot and GFS Neohellenic are confirmed OFL on Google Fonts (above); some older GFS releases were described only as "freeware", so licence must be checked per font — [search summary of localfonts.eu / Devroye](https://localfonts.eu/freefonts/greek-free-fonts/)

**Other free foundries**
- Velvetyne: FAQ says fonts may be used, modified and redistributed for personal and commercial work, but licences vary per font (mostly OFL; Velvelyne uses the "CUTE" licence); Le Murmure got Greek from George Triantafyllakos; Sporting Grotesque and Lack (both with Greek) were retired from VTF in Nov 2023 — [Velvetyne FAQ](https://velvetyne.fr/about/faq/); [George Triantafyllakos page](https://velvetyne.fr/authors/george-triantafyllakos/); [Lack story](https://velvetyne.fr/news/the-short-but-real-vtf-lack-story/). Velvetyne's display faces are experimental; useful only for a single wordmark, not for the UI system.
- Fontshare: catalogue mixes ITF "Free Font License" (closed-source) and SIL OFL fonts. Third-party summaries say the ITF FFL restricts redistribution, font serving and modification of the files — [licenseorg.com Fontshare guide](https://licenseorg.com/guide/fonts/fontshare); [Fontshare vs Google Fonts](https://licenseorg.com/compare/fontshare-vs-google-fonts). The official licence page (fontshare.com/licenses/itf-ffl) rendered empty to my fetcher (JS-only), so this is **UNCLEAR / not verified at source** → flag as non-free for bundling inside an open-source Tauri app.

### Inferences — three complete pairings

Common rules for all three:
- Base UI size 14px (desktop dense) / 15px (web); note body 17–18px; line-height 1.55–1.65 for prose, 1.35 for UI. Modular scale 1.25 (major third): 12 / 14 / 15 / 17.5 / 22 / 27 / 34 / 43 / 54px.
- Always `font-variant-numeric: tabular-nums lining-nums` in tables/CLI output/timestamps; `oldstyle-nums proportional-nums` inside prose (where the font supports onum).
- Small caps (`font-variant-caps: all-small-caps; letter-spacing: 0.06–0.08em`) for section labels instead of uppercase Inter — this alone removes much of the "SaaS" look.
- Greek letters as decorative ordinals: α β γ δ ε for list markers / step numbers (`list-style-type: lower-greek` is native CSS), Greek capitals with keraia (Α´ Β´ Γ´) for chapter numerals in the display face, and Bayer-style labels (α Lyrae → "α" next to the most important item in a cluster, β next, …) as a ranking idiom for memory items.
- A `unicode-range`-scoped fallback stack so Greek never falls to the OS font: e.g. `font-family: "Instrument Serif", "GFS Didot", serif`.

**Pairing A — "Uranometria" (engraved atlas, closest to current identity; minimal migration)**
- Display (H1/H2, wordmark, empty-state titles; 34–54px, tracking −0.01em): **GFS Didot** (polytonic Didone; matches 1820s atlas lettering). Keep Instrument Serif only if wanted for Latin headlines, but with GFS Didot as the Greek fallback.
- UI text (14px/500 labels, 12px/500 small-caps captions): **Inter** (already polytonic; enable `ss01`/`cv11` alternates and `tnum` for data). Use Inter's opsz axis at 14px.
- Long-form reading (notes; 17–18px, measure 66ch, line-height 1.6): **Literata** (opsz axis auto-optimises 12–72px; polytonic) — replaces Newsreader, which has no Greek.
- Mono/data (13px code, 12px CLI tables): **Fira Code** (polytonic + symbols2) or keep JetBrains Mono (monotonic Greek is enough for code).
- Why: one Didone + one neutral sans + one opsz reading serif = the visual grammar of a 19th-c. atlas plate (titles in modern face, tables in plain type), with zero Greek fallback gaps.

**Pairing B — "Inscriptio" (Greek inscription / humanist scholarship; most distinctive)**
- Display: **Junicode 2 variable** (self-hosted, OFL) — use wdth 75–100 for condensed title caps, `smcp`/`c2sc` for lapidary labels, Foulis Greek for names like Ἀριάδνη. 32–48px.
- UI text: **Commissioner** variable, FLAR ≈ 0 for 13–14px UI, FLAR 60–100 + VOLM for 18–24px section heads (flared terminals evoke carved letters while staying a sans). Note: monotonic Greek only; set Junicode as polytonic fallback.
- Long-form: **EB Garamond** (17–19px; onum + smcp for abbreviations), or Alegreya + Alegreya SC if a darker text colour is needed on dark themes (Garamond's hairlines thin out on dark backgrounds — inference).
- Mono: **Noto Sans Mono** (polytonic; wdth axis lets data tables go condensed at 87.5%).

**Pairing C — "Antikythera" (scientific instrument / dials / graduations; most "product-like")**
- Display: **Syne** 700 at 28–40px for numerals and dial labels, or **Ysabeau SC** for small-caps titling (Ysabeau ships math + symbols subsets — useful for ± ° ′ ″).
- UI text: **IBM Plex Sans** (wdth axis: 85 for dense sidebars, 100 for body UI), 13–14px.
- Long-form: **Piazzolla** (opsz, polytonic; crisp at 16–18px on low-DPI Windows screens) or **Source Serif 4**.
- Mono/data: **JetBrains Mono** (OFL, Greek) — not IBM Plex Mono, which has no Greek on Google Fonts.
- Why: engineering-grade sans + mono reads as "instrument panel"; Ysabeau SC/Syne numerals give the engraved-scale feeling to counters, version numbers and clocks.

### Gaps
- Could not verify Fontshare's ITF FFL text at the source (JS-rendered page); treat as non-open until read.
- Did not verify which of these fonts implement `smcp`/`onum` in the Google-served build (Google often strips features); EB Garamond, Alegreya SC, Junicode and Ysabeau SC are the safe bets for true small caps — confirm with wakamaifondue.com.
- Collletttivo, Use & Modify and League of Moveable Type were not checked for Greek coverage (no time budget); The League's fonts are generally OFL but Greek coverage is rare — unverified.
- Velvetyne per-font licence/Greek coverage not verified individually.

---

## Q2. Iconography: free icon sets and a custom icon language

### Takeaway
Use one thin-stroke MIT/ISC base set for UI verbs (Phosphor "thin"/"light" weights, Tabler, or Lucide), add Unicode astronomical/alchemical symbols as typographic glyphs (rendered via font, not SVG), and draw ~20–30 bespoke "constellation" icons for COSMOS-specific concepts. game-icons.net has strong on-theme drawings (astrolabe, orrery, sextant, armillary-like, trireme, lyre, Greek temple) but is CC BY 3.0 (attribution required) and filled/silhouette style — use for illustrations/empty states, not toolbar icons.

### Cited Findings
- **Phosphor** — MIT ([LICENSE](https://github.com/phosphor-icons/core/blob/main/LICENSE)); six weights including thin/light; on-theme glyphs available in `@phosphor-icons/core`: `compass-rose`, `compass-tool`, `globe-stand`, `planet`, `moon-stars`, `shooting-star`, `meteor`, `star-four`, `sparkle`, `asterisk`, `hourglass*`, `scroll`, `spiral`, `infinity`, `atom`, `sun-horizon` — listing via [jsDelivr @phosphor-icons/core@2.1.1](https://www.jsdelivr.com/package/npm/@phosphor-icons/core)
- **Tabler** — MIT ([LICENSE](https://github.com/tabler/tabler-icons/blob/main/LICENSE)); 24px grid, adjustable stroke; includes all 12 `zodiac-*` icons, `planet`, `galaxy`, `comet`, `meteor`, `telescope`, `moon-stars`, `north-star`, `stars`, `spiral`, `building-arch`, `topology-star-*` (constellation-like node graphs) — listing via [jsDelivr @tabler/icons@3.24.0 icons.json](https://cdn.jsdelivr.net/npm/@tabler/icons@3.24.0/icons.json)
- **Lucide** — ISC ([LICENSE](https://github.com/lucide-icons/lucide/blob/main/LICENSE)); includes `amphora`, `orbit`, `telescope`, `moon-star`, `sun-moon`, `drafting-compass`, `landmark` (columned building), `scroll-text`, `columns-*`, `sparkles`, `infinity` — listing via [lucide-static tags.json](https://cdn.jsdelivr.net/npm/lucide-static@0.460.0/tags.json)
- Other MIT sets verified: Iconoir ([LICENSE](https://github.com/iconoir-icons/iconoir/blob/main/LICENSE)), Feather ([LICENSE](https://github.com/feathericons/feather/blob/main/LICENSE)), Radix Icons ([LICENSE](https://github.com/radix-ui/icons/blob/main/LICENSE)), Octicons, Fluent System Icons, Bootstrap Icons, Ionicons, Majesticons (all MIT per repo LICENSE). Material Design Icons and IBM Carbon icons: Apache-2.0 ([MDI](https://github.com/google/material-design-icons/blob/master/LICENSE), [Carbon](https://github.com/carbon-design-system/carbon/blob/main/LICENSE)).
- **game-icons.net** — "provided under the terms of the Creative Commons 3.0 BY license"; credit format "Icons made by {author}. Available on https://game-icons.net" — [game-icons.net/about](https://game-icons.net/about.html). On-theme files in [game-icons/icons repo](https://github.com/game-icons/icons): `caro-asercion/astrolabe`, `caro-asercion/orrery`, `delapouite/sextant`, `delapouite/telescope`, `delapouite/galaxy`, `delapouite/moon-orbit`, `delapouite/star-formation`, `delapouite/classical-knowledge`, `delapouite/greek-temple`, `delapouite/greek-sphinx`, `delapouite/amphora`, `delapouite/trireme`, `delapouite/caduceus`, `delapouite/laurels-trophy`, `delapouite/scroll-quill`, `lorc/lyre`, `lorc/owl`, `lorc/laurel-crown`, `lorc/eclipse`, `lorc/nested-eclipses`, `lorc/ringed-planet`, `lorc/star-prominences`, `lorc/star-swirl`, `lorc/minotaur`, `lorc/hourglass`, `lorc/compass`, `lorc/tied-scroll`, `skoll/pegasus`, `cathelineau/medusa-head`. (Attribution must be per author: Lorc, Delapouite, Caro Asercion, Skoll, Cathelineau.)
- **Unicode symbols** verified in UnicodeData.txt ([unicode.org UCD](https://www.unicode.org/Public/UCD/latest/ucd/UnicodeData.txt)):
  - Miscellaneous Symbols: ☉ U+2609 SUN, ☌ U+260C CONJUNCTION, ☍ U+260D OPPOSITION, ☽ U+263D / ☾ U+263E moons, ☿ U+263F MERCURY, ♀ U+2640, ♁ U+2641 EARTH, ♂ U+2642, ♃ U+2643 JUPITER, ♄ U+2644 SATURN, ♅ U+2645, ♆ U+2646, ♇ U+2647, zodiac ♈–♓ U+2648–2653, ⛢ U+26E2 astronomical Uranus.
  - Dingbats stars: ✦ U+2726, ✧ U+2727, ✴ U+2734, ✶ U+2736; ★☆ U+2605/2606.
  - Misc Symbols and Arrows: U+2BD3–2BE7 (Pluto forms, Proserpina, Astraea, Hygiea, Pholus, Nessus, and "Hamburg school" Cupido, Hades, Zeus, Kronos, Apollon, Admetos, Vulcanus, Poseidon) and half-black stars U+2BE8–2BEB.
  - Alchemical Symbols block U+1F700–1F77F (136 assigned in range checked), e.g. 🜀 quintessence, 🜁 air, 🜂 fire, 🜃 earth, 🜄 water, 🜚 gold U+1F71A, 🜨 verdigris U+1F728, plus astronomical additions U+1F774–1F77F (Lot of Fortune, Occultation, Lunar Eclipse, Haumea, Makemake, Gonggong, Quaoar, Orcus).
  - Greek: 𐅵 U+10175 GREEK ONE HALF SIGN (Ancient Greek Numbers block) — Attic numerals exist for decorative counters.
- Noto Sans Symbols / Symbols 2 are OFL and carry the `symbols` subset — [Symbols 2 METADATA](https://github.com/google/fonts/blob/main/ofl/notosanssymbols2/METADATA.pb).

### Inferences — custom icon language ("Asterismoi")
- Base grid 24px, live area 20px, **stroke 1.25px** at 24px (≈ Phosphor "light"); 1px at 16px; round caps for UI verbs, **butt caps + hairline 0.75px secondary strokes** for celestial glyphs to imitate engraving (two-weight line = the main tell of copperplate).
- Star marks as magnitude dots: filled circles of 3 / 2.25 / 1.5px diameter (Bayer-style magnitude coding) — a "star" inside an icon is never a 5-point star but a dot, or a 4-point ✦ for "highlight/golden thread".
- Constellation icons: 3–6 dots joined by 0.75px lines (asterism) — e.g. Kháos (graph view) = scattered dots with one line; Fio de Ariadne = a single continuous thread through 4 dots ending in a small loop; Argonautas (agents) = Argo Navis asterism simplified; Nómoi (rules) = dots on a ruled baseline; Antikythera = a 12-tooth gear arc with a graduated scale; Hēmérā/Nyx theme toggle = ☉ / ☽ drawn in the same stroke.
- Use Tabler `topology-star-*` as structural precedent for node-and-line icons.
- Unicode planetary symbols should be rendered via the type system (e.g. Noto Sans Symbols 2 in a `unicode-range` fallback) and sized to cap-height, so they behave as text glyphs in tags, filenames and CLI output — this is consistent across web, Tauri and terminal.
- game-icons drawings work best recoloured to a single ink colour at 64–160px in empty states, with an attribution line in About/credits.

### Gaps
- Did not verify which Unicode astronomical code points (esp. U+2BD8–2BE7 and U+1F774–1F77F) are actually covered by Noto Sans Symbols 2's current build; check with a glyph viewer before relying on it.
- No CC0 "engraved/astronomical" line-icon set was found; custom drawing is required for the distinctive layer.

---

## Q3. Ornament and texture: meanders, graticules, hatching, cartouches, compass roses, zodiac sectors — sparingly, with references

### Takeaway
Public-domain source material is abundant and cleanly licensed (Wikimedia Commons Urania's Mirror scans ~3,500px wide; Rijksmuseum and Met release public-domain images under CC0). The tasteful approach is to *redraw* ornaments as thin vector geometry in theme tokens (graticule ticks, meander lines, hatch fills) rather than paste raster engravings; few modern products do this well, and the clearest precedent is Nicholas Rougeux's c82.net reconstructions (Byrne's Euclid, Clavis Caelestis), which re-typeset historical plates as clean vectors.

### Cited Findings
- Urania's Mirror (Sidney Hall plates, published by Samuel Leigh, London, c.1824–25) — Wikimedia Commons holds restored full-res scans (e.g. Aries 3,588×2,509 px; Scorpio 2,494×3,573 px), sourced from the Library of Congress P&P (digital ID cph.3g10064), public domain in the US (published before 1930) — [Commons: Aries and Musca Borealis](https://en.wikipedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Aries_and_Musca_Borealis.jpg); [Commons: Draco and Ursa Minor](https://en.wikipedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Draco_and_Ursa_Minor.jpg); smaller copies in [PD Image Archive](https://pdimagearchive.org/images/c4165213-c4b9-4daf-9920-fc8b1c1f75ea)
- Rijksmuseum: images and data released without reuse restrictions; public-domain objects marked "Public domain" with the CC0 statement; where copyright applies, CC BY 4.0 — [Rijksmuseum data policy](https://www.rijksmuseum.nl/en/data/policy)
- The Met Open Access (since 7 Feb 2017): public-domain images under CC0 for unrestricted use — [Met image resources](https://www.metmuseum.org/en/policies/image-resources); [Open Access at The Met](https://www.metmuseum.org/en/perspectives/open-access-at-the-met)
- Reference catalogue of historical celestial atlases online (Bayer, Hevelius, Flamsteed, Bode, etc.) — [Rob van Gent, Utrecht: Historical Celestial Atlases on the Web](https://webspace.science.uu.nl/~gent0113/celestia/celestia_main.htm)
- Modern precedent: Nicholas Rougeux, "Making of Clavis Cælestis" (web reconstruction of an 1830s celestial work) — [c82.net blog](https://www.c82.net/blog/making-of-clavis-caelestis-a-synopsis-of-the-universe) (page blocked my fetcher with 403; content not verified beyond title/snippet)
- A "design system born from star charts, observatory instruments" (NGC-2026) pairs a monospace for instrument readouts with RA/Dec/Epoch coordinate-style labels — [NGC-2026 Design Catalog](https://ggprompts.github.io/htmlstyleguides/styles/astronomical.html) (hobby style guide, not a product; weak source)
- A search for commercial sites built specifically on historical engraving plates returned no clear examples; most "space" sites use only a generic dark star-field mood — [search over designmodo et al.](https://designmodo.com/space-websites)

### Inferences — ornament kit and rules
Rules (anti-kitsch):
1. One ornament per view, max. Ornament lives at edges (dividers, frames, empty states, splash, About), never behind text.
2. Ornament drawn in `--ink-ornament` = text colour at 18–28% opacity (or `faint` token); 0.75–1px strokes; never gradients or drop-shadows.
3. Redraw, don't paste: SVG geometry generated from tokens so it re-themes automatically; raster plates only in full-bleed splash/onboarding, duotoned to theme colours.
4. Motion, if any, belongs to the other researcher; ornaments here are static.

Kit (concrete):
- **Graticule divider**: 1px rule with tick marks every 8px, longer tick (6px) every 40px, numbered every 5th tick in 10px mono small caps (0° 15° 30°…) — echoes the graduated border of every atlas plate. Use for section dividers and the note editor's top margin.
- **Plate frame**: double rule (1px + 0.5px, 3px apart) around modals/cards in "focus" contexts, with corner tick crosses; title in small-caps centred in a cartouche gap of the top rule (rule breaks around the text, padding 8px).
- **Meander (Greek key)**: only as a 6–8px tall band, 1px stroke, used once: footer of About page or the top of the onboarding sheet. Build as an SVG `<pattern>` with 8-unit period.
- **Hatch texture**: 45° parallel lines, 0.5px stroke, 4px pitch at 6–10% opacity — engraving-style shading for empty-state illustrations and disabled/archived states (hatching = "inactive" is a meaningful, non-colour cue, also good for colour-blind users).
- **Compass rose / armillary**: 16-point rose as loading/empty-state centrepiece (≤160px), or the Antikythera gear ring around the app logo.
- **Zodiac sectors**: 12 × 30° ring segments as a radial category picker or as the background of the "graph" (Kháos) view at 4–6% opacity, with ♈–♓ glyphs at the rim.
- **Star-chart grid**: RA/Dec curved graticule (stereographic projection lines) as the planet/background layer in Aurora and Lapis, 4% opacity.
- **Greek numerals/Bayer letters** as ordinals (see Q1) are the cheapest "ornament" of all — typographic, accessible, zero kitsch.

### Gaps
- No verified, documented example of a mainstream software product (Linear/Vercel tier) using historical ornament; the precedent set is editorial/hobby. Structural references (Teenage Engineering, Nothing OS, Carbon) were not researched in this pass due to tool budget.
- Did not locate a CC0 vector meander or compass-rose library; drawing in-house is assumed.

---

## Q4. Themes: refined token sets for Aurora, Nyx, Hēmérā + new themes

### Takeaway
All 8 palettes below pass WCAG 2 AA (≥4.5:1) for every text token on both `bg` and `raised` after the adjustments noted; primary text also clears APCA Lc 90+, and muted text sits around Lc 54–80. Dark themes' "faint" tokens were initially failing (4.2–4.5:1) and were raised. New themes: **Lapis** (lapis-lazuli and gold-leaf, Renaissance celestial ceilings/maps), **Antikythera** (bronze + verdigris patina), **Marmor** (marble and ink, light), **Eclipse** (true black + corona), **Emissio** (emission-line accents).

### Cited Findings
- WCAG 2 thresholds used: 4.5:1 normal text, 3:1 large text and non-text UI boundaries (focus rings, input borders) — WCAG 2.x SC 1.4.3 / 1.4.11 (standard; computed values below are mine).
- APCA: Lc 90 preferred / Lc 75 minimum for body-text columns (≥18px/400); Lc 60 ≈ WCAG 4.5:1 and Lc 75 ≈ 7:1 on light backgrounds; WCAG 2 overstates contrast of dark colours and ignores polarity — [APCA author, WhyAPCA](https://www.github.com/Myndex/SAPC-APCA/blob/master/documentation/WhyAPCA.md); [W3C Silver wiki APCA model](https://www.w3.org/WAI/GL/task-forces/silver/wiki/Visual_Contrast_of_Text_Subgroup/APCA_model). Some secondary sites cite Lc 60 for body text — conflict noted; author's figure is Lc 75.
- Emission lines: Hα 656.28 nm (deep red); [O III] doublet 495.9/500.7 nm (blue-green; forum consensus has no standard sRGB colour; one approximation #00A6CB) — [AstroBin forum "What is the colour of OIII?"](https://app.astrobin.com/forum/topic/152299/what-is-the-colour-of-oiii); [Clarkvision true-colour M42](https://clarkvision.com/articles/astrophotography.m42-trapezium.true.color). The Hubble palette (SHO) maps [S II]→red, Hα→green, [O III]→blue — [Sky at Night](https://www.skyatnightmagazine.com/astrophotography/astrophoto-tips/create-hubble-palette-astro-images-astro-pixel-processor).

### Token sets (computed contrast vs `bg` / vs `raised`; APCA Lc on `bg`)

Token roles: `bg` app background · `surface` panels · `raised` popovers/cards · `border` (decorative hairlines, ≈1.4–1.8:1, not for meaning) · `text` · `muted` (secondary) · `faint` (tertiary/meta, still AA) · `accent` (interactive, focus ring) · `accent2` · `gold` (golden thread only) · `ok/warn/danger/info` · `on-accent` (text on filled accent buttons).

**1. Aurora (refined) — polar night; planet: dark limb with green auroral oval; background: faint RA/Dec graticule**
bg #070b14 · surface #0e1524 · raised #162034 · border #24324a (1.53:1, decorative)
text #e6edf7 (16.7 / 13.8; Lc −95.5) · muted #9aa8bd (8.2 / 6.8; Lc −54) · faint **#7a89a1** (5.6 / 4.6; was #6b7a91 = 3.7 on raised, failed)
accent #7cf2a0 (14.1) · accent2 #9ad7ff (12.7) · gold #ffd27a (13.8) · ok #7cf2a0 · warn #ffc266 (12.3) · danger #ff8a8a (8.7) · info #9ad7ff · on-accent #000000 (15.1:1)
Note: ok == accent — consider ok #5fd38a or a check-glyph so "success" isn't confused with "interactive".

**2. Nyx (refined) — bronze and lamp-black; planet: night side lit only by a gold rim; background: no grid, sparse magnitude dots**
bg #0c0a08 · surface #15120e · raised #1f1a14
text #efe6d6 (16.0 / 14.0; Lc −92) · muted #b3a58e (8.2 / 7.2) · faint **#94876f** (5.6 / 4.9; was #7f735f = 3.7 on raised)
accent #d4a35a bronze (8.7 / 7.6) · accent2 **#c29c62** (7.7 / 6.8; #b08d57 was only Lc −44) · gold #e8c27a (11.7) · ok #9cc98a (10.5) or verdigris #7fb8a0 (8.7) · warn #e8b45a (10.5) · danger #f08a76 (8.1) · info #8fb8d8 (9.4) · on-accent #000000 (9.2:1)

**3. Hēmérā (refined) — parchment and iron-gall ink; planet: engraved hatch-shaded sphere; background: plate frame + graduated border**
bg #f4ecdc · surface #fbf6ea · raised #ffffff · border #c9b99a (1.6:1)
text #2a2118 (13.5 / 15.8; Lc 91.8) · muted #5e5142 (6.6 / 7.7; Lc 75.8) · faint **#6e5f4c** (5.3 / 6.2; was #7a6b58 = 4.39, failed)
accent #8a3b12 sepia-red (6.6 / 7.7; Lc 75) · accent2/info #1f4e79 ink-blue (7.4 / 8.7) · gold **#7d5a0c** (5.4 / 6.3; #8a6410 was borderline 4.57) · ok #2f6b2a (5.5) · warn #8a5a00 (5.1) · danger #a12a1c (6.2) · on-accent #ffffff (7.7:1)

**4. NEW Lapis — "Renaissance ceiling": ultramarine ground with gold-leaf stars (cf. painted star vaults and gilded celestial globes); planet: gold-outlined sphere; background: gold graticule at 6%**
bg #0b1638 · surface #122150 · raised #1a2c63
text #f1ead6 (14.7 / 11.0; Lc −93) · muted #b8b9cc (9.2 / 6.9) · faint **#959cbb** (6.5 / 4.9; #8890b0 failed on raised at 4.2)
accent/gold #e2b84f gold-leaf (9.5 / 7.1) · accent2/info #8fb3ff (8.5 / 6.4) · ok #8fd6a0 (10.4) · warn #f0c060 (10.5) · danger #ff9b8a (8.7) · on-accent #000000 (11.2:1)
Mood: ceremonial, scholarly. Risk: gold as both accent and golden-thread → reserve a brighter #ffd27a for the thread, or make accent ink-blue #8fb3ff and keep gold exclusive.

**5. NEW Antikythera — corroded bronze and verdigris (the mechanism as recovered from the sea); planet: green-patinated disc with bronze gear-ring; background: graduated dial arcs**
bg #0f1714 · surface #16221e · raised #1e2d28
text #e4ece4 (15.1 / 11.9; Lc −93) · muted #a3b5ab (8.5 / 6.7) · faint **#8a9d92** (6.4 / 5.0; #74877d failed on raised)
accent #6fc2a6 verdigris (8.6 / 6.8) · accent2 bronze **#c9935a** (6.8 / 5.3) · gold #d9a75c (8.4 / 6.6) · ok #6fc2a6 · warn #e2b65e (9.6) · danger #ef8f7c (7.7) · info #8ec5d6 (9.6) · on-accent #000000 (9.9:1)
Symbol tie-in: 🜨 U+1F728 ALCHEMICAL SYMBOL FOR VERDIGRIS as the theme glyph.

**6. NEW Marmor — Pentelic marble and lamp-black ink, light; planet: unlit white plaster globe with ink graticule; background: none (pure surface), meander band only in About**
bg #f2f1ee · surface #fafaf8 · raised #ffffff
text #16181d (15.7 / 17.8; Lc 96) · muted #4a4f5a (7.3 / 8.2; Lc 80) · faint **#62666f** (5.1 / 5.8; #6b707b failed at 4.40)
accent/info #26355f ink-navy (10.6 / 12.0) · accent2 #7a2e2a cinnabar-oxblood (8.3) · gold **#7d5e14** (5.3 / 6.0; #8c6a1c failed at 4.43) · ok #26683a (6.0) · warn #8a5600 (5.5) · danger #a3231b (6.6) · on-accent #ffffff (12.0:1)
Mood: museum, quiet, highest-legibility theme — a good default "light".

**7. NEW Eclipse — total solar eclipse: true black, corona white, Baily's-beads amber, chromosphere violet; planet: black disc with thin corona ring; background: none (OLED-friendly)**
bg #000000 · surface #0b0b0d · raised #151518
text #f5f3ee (18.9 / 16.4; Lc −100) · muted #a8a6a0 (8.6 / 7.5) · faint **#85837c** (5.5 / 4.8)
accent #ffb347 amber (11.8) · accent2/info #c9c2ff (12.6) · gold #ffcf70 (14.4) · ok #8fe3a4 (13.7) · warn #ffb347 · danger #ff8577 (8.9) · on-accent #000000 (11.8:1)
Note: pure #000 + #f5f3ee can cause halation for astigmatic readers; offer text #e8e6e0 as a "soft" variant (inference).

**8. NEW Emissio — nebula emission lines: [O III] teal + Hα red on near-black; planet: none — a nebula wash; background: very faint narrowband haze**
bg #06070d · surface #0d0f1a · raised #151829
text #ebeaf2 (16.8 / 14.7) · muted #a3a3b8 (8.1 / 7.1) · faint **#7f8099** (5.2 / 4.6; #6f7088 failed)
accent #3fd3d9 [O III] teal (11.1 / 9.7) · accent2 Hα **#ff7a86** (8.0 / 7.0) · gold #ffd27a (14.1) · ok #7de3a0 (12.8) · warn #ffc861 (13.1) · danger #ff6b7a (7.3) — distinct from Hα accent2 only by role, so use accent2 sparingly · info #7aa7ff (8.4) · on-accent #000000 (11.5:1)
Pure spectral colours (Bruton approximation: Hα #ff0000, [O III] #00ff8a, Hβ #00eeff, He I/Na D ≈ #ffe600) are out-of-gamut-ish and too saturated for UI; the values above are desaturated, lightness-matched derivatives (inference).

### Inferences
- Gold is already the "golden thread" semantic; every theme should keep a single, exclusive `--thread` token (and use `warn` that is clearly more orange/less luminous than the thread, or pair warn with a ⚠ glyph) to avoid semantic collision. Lapis and Eclipse are at highest risk.
- `border` tokens at ~1.5:1 are decorative only; any boundary that carries meaning (input outline, focus ring, selected row) must meet 3:1 — use `muted` or `accent` for those.
- Light themes (Hēmérā, Marmor) clear APCA Lc 75 for muted text; dark themes' muted text sits at Lc ~54–64, which APCA rates fine for secondary/UI labels at ≥14px/500 but not for body paragraphs — keep notes body in `text`.

### Gaps
- Did not source museum-documented pigment values (lapis ultramarine, verdigris, Antikythera bronze); hex values are designed approximations, not measured colours.
- Not measured in Display-P3; OKLCH P3 variants could make Aurora/Emissio accents more vivid on Mac displays.

---

## Q5. Colour science: OKLCH, APCA vs WCAG 2, and safe user-made themes

### Takeaway
Author tokens in OKLCH (perceptually uniform lightness → predictable ramps and easy theme derivation), but *gate* every pair with a measured contrast check: WCAG 2.x as the compliance floor plus APCA as a design-quality target, especially for dark themes. OKLCH lightness alone does not guarantee contrast — Evil Martians corrected their own article on this.

### Cited Findings
- Evil Martians' OKLCH ecosystem: Harmony (open-source palette using OKLCH + APCA, equal contrast within lightness groups, P3 colours), apcach (JS library generating colours that hit a target APCA contrast), Polychrom (Figma APCA plugin) — [Exploring the OKLCH ecosystem](https://evilmartians.com/chronicles/exploring-the-oklch-ecosystem-and-its-tools); [Harmony on GitHub](https://github.com/evilmartians/harmony); [OKLCH in CSS](https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl)
- Critique: the OKLCH article initially claimed predictable lightness → better accessibility, then corrected itself ("Just OKLCH is not enough"), advising APCA measurement — [uxdesign.cc, "Stop using OKLCH lightness for your color scale"](https://uxdesign.cc/stop-using-oklch-lightness-for-your-color-scale-02025deca49d) (member-only; claim from search snippet)
- Runtime dynamic themes need CSS variables rather than static utility classes — [Evil Martians, dynamic themes in Tailwind with OKLCH](https://evilmartians.com/chronicles/better-dynamic-themes-in-tailwind-with-oklch-color-magic)
- APCA is proposed for WCAG 3 but not an official standard; WCAG 2.x remains the compliance baseline; pin the APCA library version because constants have changed (body-text target moved from Lc 80 to 75) — [Myndex SAPC-APCA discussions](https://www.github.com/Myndex/SAPC-APCA/discussions/30); [accessibilitychecker.org APCA overview](https://www.accessibilitychecker.org/blog/apca-advanced-perceptual-contrast-algorithm/)

### Inferences — safe user-made themes
1. Let users pick only **3–4 seeds** (hue of bg, accent hue, accent chroma, light/dark), not 20 hex values. Derive all tokens in OKLCH: e.g. dark bg L 0.12–0.16 C ≤0.03; surface +0.03 L; raised +0.06 L; text L ≥0.92; muted L ≈0.72; faint L ≈0.60; accents L 0.75–0.85 on dark / 0.40–0.50 on light.
2. Then **solve, don't trust**: for each text-role token, binary-search L (keeping H, C) until WCAG ≥4.5:1 against both `bg` and `raised` *and* APCA |Lc| ≥ target (text 90, muted 60, faint 45). Clamp chroma to sRGB gamut (CSS `color-mix`/`oklch()` gamut-maps, but a JS check like culori's `clampChroma` makes output deterministic across WebView2/WKWebView).
3. Reserve non-negotiable tokens: `--thread` (golden thread), `danger`, focus ring — user themes may shift their hue ±15° but not their lightness role.
4. Show a live "contrast receipt" in the theme editor (ratio + Lc per pair) and refuse to save failing combinations (or auto-fix with a diff).
5. Test with colour-vision-deficiency simulation (Aurora's green/blue and Emissio's teal/red pairs are deutan-sensitive); never let state be colour-only — pair with glyphs (✦ thread, ⚠ warn, ✕ danger) or hatching (Q3).
6. Respect `prefers-contrast: more` with a high-contrast variant (faint → muted, muted → text) and `forced-colors: active` (system colours; ornaments hidden).

### Gaps
- Did not benchmark specific JS libraries (culori, apca-w3, colorjs.io) for bundle size or WebView compatibility.
- APCA formula version used for the numbers here (0.0.98G-4g constants) should be re-checked against the current apca-w3 release.
