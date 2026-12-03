# Effects and animation libraries for COSMOS (beyond the current shortlist)

Research date: 2026-12-03. Method: the licence for every package was read from the LICENSE file in its GitHub repo or published npm tarball (raw.githubusercontent.com or unpkg.com). Version, last-publish date and the npm `license` field come from the npm registry API (registry.npmjs.org/<pkg>), queried on 2026-12-03. Sizes are from the bundlephobia API (`/api/size`, minified and minified+gzip, whole package entry; tree-shaking usually lowers the real cost). Feature support comes from the caniuse dataset (data file updated 2026-11-28) and from WebKit/WebKitGTK release notes.

Scope note: the brief already selected three.js, Motion, anime.js, Proton, Konva, two.js, lottie-web, shifty, ola, gifenc, Motion Canvas, Manim, Blender, Godot, Babylon.js, lume, TweenJS and Remotion. Those are only mentioned below where a new candidate overlaps with them.

---

## 1. Which additional web effect/animation libraries are usable (licence, size, maintenance, WebView notes, COSMOS effect served)?

### Takeaway
Most candidates are permissive (MIT, ISC, Zlib, Apache-2.0, BSD-3, Unlicense) and actively maintained. Six need flagging:
- **GSAP**: free for commercial use, but under a proprietary Webflow licence that is not OSI and adds a non-compete restriction.
- **Theatre.js studio**: AGPL-3.0.
- **hydra-synth**: AGPL.
- **Typed.js 3.x and TypeIt**: GPL-3.0. Typed.js moved from MIT to GPL in v3.
- **p5.js**: LGPL-2.1.
- **LYGIA**: Prosperity licence, which is non-commercial with a 30-day commercial trial.

The Spline runtime ships with no licence file. Rive's runtime is MIT, but exports from the free editor plan carry a splash screen.

### Cited Findings

**Licence-flagged candidates (read these first)**
- **GSAP 3.15.1** (published 2026-11-04). The npm `license` field says "Standard 'no charge' license: https://gsap.com/standard-license", and the README says it is "100% FREE including ALL of the bonus plugins like SplitText, MorphSVG… even for commercial use". Size: 70.6 kB min / 27.4 kB gz (core). — [npm registry](https://registry.npmjs.org/gsap); [GSAP README on unpkg](https://unpkg.com/gsap/README.md); [bundlephobia](https://bundlephobia.com/package/gsap)
- GSAP Standard License terms:
  - Commercial use is permitted.
  - The grant is "non-exclusive, worldwide license to use, reproduce, display, and implement GSAP Products solely for Permitted Uses".
  - **Prohibited Uses**: tools that let users build visual animations without code, where the use "materially assists in creating a solution that competes with Webflow's visual animation building capabilities". "Competitive Products" means "any software, tool, or service that enables users to create, edit, or manage animations through a visual interface".
  - You may not reverse engineer GSAP to build Competitive Products, and you may not remove proprietary notices.
  - IP remains "the exclusive property of Webflow". Webflow may terminate the licence, and may amend it by posting revised terms.
  - Effective 2025-04-30, last modified 2025-05-30.
  - The page does not call GSAP open source and does not mention OSI.

  — [GSAP Standard License](https://gsap.com/standard-license)
- **Theatre.js 0.7.2** (last publish 2024-05-19, so about 2.5 years without a release). `@theatre/core` is Apache-2.0 (repo LICENSE confirmed). `@theatre/studio`, the visual editor, is **AGPL-3.0-only** according to its npm metadata. Core size: 100 kB min / 31.4 kB gz. — [npm @theatre/core](https://registry.npmjs.org/@theatre/core); [npm @theatre/studio](https://registry.npmjs.org/@theatre/studio); [LICENSE](https://raw.githubusercontent.com/theatre-js/theatre/main/LICENSE)
- **Typed.js 3.0.0** (2026-01-24) is **GPL-3.0**. LICENSE.txt reads "Copyright (C) 2026 Matt Boldt… under the terms of the GNU General Public License… version 3". Typed.js 2.1.0 was MIT. — [npm 3.0.0](https://registry.npmjs.org/typed.js/3.0.0); [npm 2.1.0](https://registry.npmjs.org/typed.js/2.1.0); [LICENSE.txt](https://unpkg.com/typed.js@3.0.0/LICENSE.txt)
- **TypeIt 8.8.7** (2024-10-25) is **GPL-3.0** (repo LICENSE). Versions 5 to 7 were GPL-2.0. The author sells commercial licences separately; this was not re-verified in this session. — [LICENSE](https://raw.githubusercontent.com/alexmacarthur/typeit/master/LICENSE); [npm](https://registry.npmjs.org/typeit)
- **p5.js 2.4.0** (2026-11-11) is **LGPL-2.1** (LICENSE.txt in the tarball). Size: 1.16 MB min / 334 kB gz. — [unpkg LICENSE.txt](https://unpkg.com/p5/LICENSE.txt); [bundlephobia](https://bundlephobia.com/package/p5)
- **LYGIA 1.4.1** (2026-02-07) uses the **Prosperity Public License 3.0.0**: "allows you to use and share this software for noncommercial purposes for free and to try this software for commercial purposes for thirty days". npm lists "Prosperity License & Patron License". — [LICENSE.md](https://raw.githubusercontent.com/patriciogonzalezvivo/lygia/main/LICENSE.md); [npm](https://registry.npmjs.org/lygia)
- **hydra-synth 1.4.0** (2025-09-14) is **GNU AGPL v3** (repo LICENSE). — [LICENSE](https://raw.githubusercontent.com/hydra-synth/hydra-synth/main/LICENSE); [npm](https://registry.npmjs.org/hydra-synth)
- **Rive**:
  - `@rive-app/canvas` 2.57.1 (2026-12-02) and `@rive-app/react-canvas` 4.42.0 (2026-12-03) are MIT. The rive-wasm LICENSE reads "MIT License, Copyright (c) 2020-2021 Rive".
  - Pricing page: "The Rive [runtimes] are open source under the MIT license… You pay no royalties, revenue share, or runtime fees."
  - Free editor plan: "Export .riv files with a splash screen… Free exports play a Rive splash screen. Upgrade to remove it."
  - Size: `@rive-app/canvas` 366 kB min / 90 kB gz; `canvas-lite` 220 kB / 61 kB gz.

  — [rive-wasm LICENSE](https://raw.githubusercontent.com/rive-app/rive-wasm/master/LICENSE); [Rive pricing](https://rive.app/pricing); [npm](https://registry.npmjs.org/@rive-app/canvas); [bundlephobia](https://bundlephobia.com/package/@rive-app/canvas)
- **Spline**:
  - `@splinetool/runtime` 2.0.229 (2026-12-03) has **no `license` field** on npm, and its package file listing (build/*.js.br, *.wasm.br) contains no LICENSE file.
  - `@splinetool/react-spline` (the React wrapper) is MIT, "Copyright (c) 2022 Spline, Inc.".
  - Runtime size: 1.0 MB min / 282 kB gz before its lazy-loaded WASM chunks.

  — [npm runtime](https://registry.npmjs.org/@splinetool/runtime); [unpkg file listing](https://unpkg.com/@splinetool/runtime@2.0.229/?meta); [react-spline LICENSE](https://raw.githubusercontent.com/splinetool/react-spline/main/LICENSE); [Spline terms](https://spline.design/terms)

**Permissive candidates: rendering engines and WebGL/WebGPU**

| Package | Licence (verified) | Latest / date | min / gzip | COSMOS effect served | Source |
|---|---|---|---|---|---|
| OGL | Unlicense (npm field); README/LICENSE not readable in session | 1.0.11 / 2025-01-27 | 131 kB / 34 kB | Lightweight alternative to three.js for full-screen nebula/starfield shaders and glass planets | [npm](https://registry.npmjs.org/ogl), [bundlephobia](https://bundlephobia.com/package/ogl) |
| regl | MIT (LICENSE, (c) 2016 Mikola Lysenko) | 2.1.1 / 2024-11-12 | 117 kB / 38 kB | Functional WebGL1 for particle GPGPU (Big Bang, black hole) | [LICENSE](https://raw.githubusercontent.com/regl-project/regl/main/LICENSE) |
| PixiJS | MIT (LICENSE) | 8.23.0 / 2026-11-11 | 995 kB / 282 kB (whole package; v8 is modular) | 2D GPU sprites: dense starfields, meteors, particle bursts, filters (glow, displacement for the lens cursor); WebGL2 with WebGPU option | [LICENSE](https://raw.githubusercontent.com/pixijs/pixijs/main/LICENSE), [npm](https://registry.npmjs.org/pixi.js) |
| gpu-curtains | MIT (LICENSE.txt, (c) 2024 Martin Laxenaire) | 0.17.5 / 2026-11-24 | 508 kB / 120 kB | WebGPU DOM-synced planes: image/section warps; **requires WebGPU** | [LICENSE](https://raw.githubusercontent.com/martinlaxenaire/gpu-curtains/main/LICENSE.txt) |
| curtains.js | MIT | 8.1.6 / 2024-05-02 (WebGL predecessor; effectively superseded by gpu-curtains) | n/a | DOM-to-WebGL page warps | [npm](https://registry.npmjs.org/curtainsjs) |
| pmndrs postprocessing | **Zlib** (LICENSE.md, (c) 2015 Raoul van Rüschen) | 6.39.6 / 2026-11-01 | 327 kB / 113 kB (tree-shakable) | Bloom (stars, golden thread), chromatic aberration (warp), god rays, vignette, lens distortion | [LICENSE](https://raw.githubusercontent.com/pmndrs/postprocessing/main/LICENSE.md) |
| @react-three/fiber | MIT | 9.8.2 / 2026-10-14 | 183 kB / 58 kB | React 19 renderer for three.js scenes (orbits, constellations) | [LICENSE](https://raw.githubusercontent.com/pmndrs/react-three-fiber/master/LICENSE) |
| @react-three/drei | MIT | 10.7.9 / 2026-09-25 | 1.68 MB / 521 kB (whole barrel; import per-helper) | `<Stars>`, `<Sparkles>`, `<Line>`, `MeshTransmissionMaterial` (glass planets), `<Float>`, `<Text>` | [LICENSE](https://raw.githubusercontent.com/pmndrs/drei/master/LICENSE) |
| @react-three/postprocessing | MIT | 3.2.2 / 2026-10-21 | n/a | React wrapper over postprocessing | [npm](https://registry.npmjs.org/@react-three/postprocessing) |
| troika-three-text | MIT | 0.54.0 / 2026-11-25 | 129 kB / 47 kB | SDF text in 3D: Greek star/constellation labels on the celestial sphere | [LICENSE](https://raw.githubusercontent.com/protectwise/troika/main/LICENSE) |
| maath | MIT | 0.10.8 / 2024-07-07 | 31 kB / 10 kB | Random points in a sphere (starfields), damping (spring-like camera), easing | [LICENSE](https://raw.githubusercontent.com/pmndrs/maath/main/LICENSE) |
| Vanta.js | MIT | 0.5.24 / **2022-09-16 (stale)** | 8 kB / 3 kB plus three.js or p5 | Ready-made animated backgrounds ("NET", "FOG") for prototyping only | [LICENSE](https://raw.githubusercontent.com/tengbao/vanta/master/LICENSE.md) |
| WebGL-Fluid-Simulation (PavelDoGreat) | MIT (LICENSE, (c) 2017 Pavel Dobryakov) | not on npm; copy the source | n/a | Nebula smoke / cursor-driven gas | [LICENSE](https://raw.githubusercontent.com/PavelDoGreat/WebGL-Fluid-Simulation/master/LICENSE) |
| glslify | MIT | 7.1.1 / **2020-09-02 (stale)** | build-time | GLSL module bundling (noise etc.) | [LICENSE](https://raw.githubusercontent.com/stackgl/glslify/master/LICENSE.md) |
| glsl-film-grain (stackgl family) | MIT | n/a | n/a | Example of MIT stackgl shader modules usable instead of LYGIA | [LICENSE](https://raw.githubusercontent.com/mattdesl/glsl-film-grain/master/LICENSE.md) |
| simplex-noise | MIT | 4.0.3 / 2024-07-26 | 4 kB / 1.8 kB | CPU noise for nebula/procedural planet textures | [LICENSE](https://raw.githubusercontent.com/jwagner/simplex-noise.js/main/LICENSE) |
| tsParticles | MIT | 4.6.0 / 2026-11-13 | full 127/35 kB; slim 89/25 kB; engine 45/15 kB | Config-driven particles: twinkling stars, meteors, confetti-style supernova; overlaps Proton | [LICENSE](https://raw.githubusercontent.com/tsparticles/tsparticles/main/LICENSE) |
| @mojs/core (Mo.js) | MIT (LICENSE.md, (c) 2026) | 1.7.1 / 2023-10-06 | 115 kB / 30 kB | Burst/shape "pop" effects (clicks, small supernovas) | [LICENSE](https://raw.githubusercontent.com/mojs/mojs/main/LICENSE.md) |

**Permissive candidates: 2D vector, drawing and maps**

| Package | Licence (verified) | Latest / date | min / gzip | COSMOS effect served | Source |
|---|---|---|---|---|---|
| Paper.js | MIT (LICENSE.txt) | 0.17.0 / 2026-11-03 | 345 kB / 122 kB | Vector path ops, path offsets/length for the golden thread | [LICENSE](https://raw.githubusercontent.com/paperjs/paper.js/main/LICENSE.txt) |
| Rough.js | MIT | 4.6.6 / 2023-11-20 | 27 kB / 9 kB | Hand-drawn "ancient chart" strokes for constellation lines and borders | [LICENSE](https://raw.githubusercontent.com/rough-stuff/rough/master/LICENSE) |
| Zdog | MIT (npm field) | 1.1.3 / **2022-01-22 (stale)** | 27 kB / 7 kB | Flat pseudo-3D gears for the Antikythera dial, small orbiting icons | [npm](https://registry.npmjs.org/zdog) |
| Pts.js | Apache-2.0 | 1.0.3 / 2026-10-16 | 203 kB / 66 kB | Generative geometry (Voronoi, orbits) on canvas | [LICENSE](https://raw.githubusercontent.com/williamngan/pts/master/LICENSE) |
| d3 | ISC (LICENSE, (c) 2010-2026 Mike Bostock) | 7.9.2 / 2026-11-03 | 281 kB / 93 kB (modular: d3-geo, d3-shape, d3-timer individually) | Celestial projections (stereographic/orthographic) via d3-geo, constellation paths | [LICENSE](https://raw.githubusercontent.com/d3/d3/main/LICENSE) |
| d3-celestial | BSD-3-Clause (LICENSE, (c) 2015 Olaf Frohn) | 0.7.35 / **2020-11-05 (stale)**; bundles its own star/constellation data | n/a | Real sky charts (stars, constellation lines, Milky Way) in historic projections; good as a data source too | [LICENSE](https://raw.githubusercontent.com/ofrohn/d3-celestial/master/LICENSE) |

**Permissive candidates: UI motion, scroll and transitions**

| Package | Licence (verified) | Latest / date | min / gzip | COSMOS effect served | Source |
|---|---|---|---|---|---|
| Lenis | MIT | 1.3.30 / 2026-12-01 | 22 kB / 6 kB | Smooth inertial scroll for long "voyage" pages | [LICENSE](https://raw.githubusercontent.com/darkroomengineering/lenis/main/LICENSE) |
| Splitting.js | MIT | 1.1.0 / 2024-05-31 | 4 kB / 1.8 kB | Split text into chars/words with CSS variables (Greek-to-Latin reveal) | [LICENSE](https://raw.githubusercontent.com/shshaw/splitting/master/LICENSE.md) |
| SplitType | ISC (npm field) | 0.3.4 / **2023-10-22** | 11 kB / 4 kB | Same; line splitting | [npm](https://registry.npmjs.org/split-type) |
| baffle | MIT | 0.3.6 / **2016-08-25 (stale, tiny)** | 5 kB / 1.7 kB | Scramble/decode text reveal; can take a custom character set (Greek) | [LICENSE](https://raw.githubusercontent.com/camwiegert/baffle/master/LICENSE) |
| ascii-morph | MIT | not on npm | n/a | ASCII-art morph (reference for decoder effect) | [LICENSE](https://raw.githubusercontent.com/tholman/ascii-morph/master/license.md) |
| @react-spring/web | MIT | 10.1.2 / 2026-06-24 | 51 kB / 20 kB | Physics springs for magnetic buttons/dials; overlaps Motion | [LICENSE](https://raw.githubusercontent.com/pmndrs/react-spring/main/LICENSE) |
| Popmotion | MIT ((c) 2019 Framer BV) | 11.0.5 / **2022-08-15 (stale; absorbed into Motion)** | 15 kB / 7 kB | Not recommended (superseded by Motion) | [unpkg LICENSE](https://unpkg.com/popmotion/LICENSE.md) |
| @formkit/auto-animate | MIT | 0.11.0 / 2026-11-23 | 11 kB / 4 kB | Zero-config list add/remove/reorder animation (task lists, search results) | [LICENSE](https://raw.githubusercontent.com/formkit/auto-animate/master/LICENSE) |
| swup | MIT | 4.10.0 / 2026-09-03 | 27 kB / 9 kB | Page transitions for multi-page sites (not useful inside a React SPA) | [LICENSE](https://raw.githubusercontent.com/swup/swup/main/LICENSE) |
| Barba.js (@barba/core) | MIT | 2.10.3 / 2024-08-12 | 31 kB / 10 kB | Same as swup | [LICENSE](https://raw.githubusercontent.com/barbajs/barba/main/LICENSE.md) |
| @use-gesture/react | MIT (npm field) | 10.3.1 / 2024-03-21 | n/a | Drag/rotate input for the Antikythera dial, magnetic cursor | [npm](https://registry.npmjs.org/@use-gesture/react) |
| culori | MIT (npm field) | 4.0.2 / 2025-06-27 | 62 kB / 22 kB | OKLCH interpolation for Aurora palette gradients | [npm](https://registry.npmjs.org/culori) |
| @lottiefiles/dotlottie-web | MIT (npm field) | 0.83.2 / 2026-11-12 | n/a | WASM (ThorVG) Lottie player, alternative to lottie-web | [npm](https://registry.npmjs.org/@lottiefiles/dotlottie-web) |

**Already-selected libraries, current status (for context)**
- three 0.187.0 (2026-10-30), 742 kB / 186 kB gz. motion 14.14.0 (2026-11-13), 188 kB / 64 kB gz (whole package). animejs **5.0.0** (2026-12-01, a new major), 130 kB / 46 kB gz. @tweenjs/tween.js 25.0.0 (2024-07-26). All MIT per their LICENSE files. — [npm registry](https://registry.npmjs.org/animejs); [bundlephobia](https://bundlephobia.com/package/motion)

### Inferences
- **GSAP is legally usable** in COSMOS (an MIT app that is not a visual animation builder), but:
  - It is not OSI and cannot be relicensed.
  - Contributors who fork COSMOS into a visual animation editor would run into the "Competitive Products" clause.
  - Webflow can change the terms unilaterally.
  - Motion and anime.js 5 already cover the same ground under MIT, and SplitText's job can be done with Splitting.js. Recommendation: **avoid GSAP** to keep the dependency tree purely OSI.
- **Typed.js has to be pinned to 2.1.0 (MIT) or replaced.** Typing and decoding effects are about 30 lines with Motion or anime.js plus Splitting.js, so neither Typed.js nor TypeIt is needed.
- **LYGIA cannot ship in COSMOS.** Prosperity is a non-commercial licence, and an MIT project's downstream users could be commercial. Use MIT stackgl modules (glsl-noise etc.) or hand-written noise instead.
- **Theatre.js**: only `@theatre/core` (Apache-2.0) is safe to ship. Keep the AGPL studio as a dev-only tool, if it is used at all. The project has not released since May 2024.
- **p5.js and hydra-synth** are unsuitable as dependencies: p5 is LGPL and 334 kB gz, hydra is AGPL.
- **Spline runtime**: with no licence it is "all rights reserved" by default, so **do not bundle it** in an MIT repo.
- **Rive** is fine to bundle (MIT runtime). Assets made on the free plan will show a splash screen, so either budget a paid seat or skip Rive.
- **Unmaintained but small and permissive** (vendoring is acceptable): Vanta, baffle, Zdog, d3-celestial, glslify. Prefer copying the needed code (for example d3-celestial's data files) over depending on the package.
- **pmndrs postprocessing is Zlib**, which is OSI-approved and compatible with MIT.

### Gaps
- OGL's LICENSE file could not be read in this session: raw GitHub paths returned nothing and the GitHub API was blocked. The licence above relies on the npm field "Unlicense". Zdog (MIT), SplitType (ISC) and Blotter.js likewise rely on npm metadata or were not reachable. Blotter.js (bradley/Blotter) was not verified; the npm package named `blotter` is an unrelated 2016 React wrapper with no licence.
- The TypeIt commercial-licence pricing and terms were not fetched.
- Spline's own terms page was not read in full, so I don't know whether Spline grants runtime rights elsewhere (for example through a separate EULA).
- Bundlephobia sizes are whole-package figures. Real tree-shaken costs (for example Motion's `animate` mini at a few kB, or drei per-component imports) were not measured. Rive and Spline sizes exclude the separately fetched .wasm files.

---

## 2. Terminal (Bun/Node CLI) animation and graphics libraries: licences and status

### Takeaway
The terminal stack is entirely MIT/ISC except cfonts (GPL-3.0). Ink 8 is current. OpenTUI is a very active MIT alternative with a React reconciler. blessed is abandoned (last release 2015). Braille drawing is available from drawille (MIT, last release 2022) or is trivial to implement.

### Cited Findings

| Package | Licence (verified) | Latest / date | Use in COSMOS CLI | Source |
|---|---|---|---|---|
| ink | MIT (repo `license`) | **8.0.0 / 2026-10-03** | Interactive React TUI (already chosen) | [LICENSE](https://raw.githubusercontent.com/vadimdemedes/ink/master/license), [npm](https://registry.npmjs.org/ink) |
| ink-gradient | MIT | 4.0.1 / 2026-05-29 | Aurora gradient titles | [LICENSE](https://raw.githubusercontent.com/sindresorhus/ink-gradient/main/license) |
| ink-spinner | MIT (npm) | 5.0.0 / 2023-03-01 | Spinner component | [npm](https://registry.npmjs.org/ink-spinner) |
| ink-big-text | MIT (npm) | 2.0.0 / 2023-03-24 | Large banner text (**depends on cfonts, which is GPL-3.0**; check before use) | [npm](https://registry.npmjs.org/ink-big-text) |
| ink-picture | MIT (npm) | 2.1.0 / 2026-07-07 | Image display in Ink (sixel/kitty/half-block fallbacks) | [npm](https://registry.npmjs.org/ink-picture) |
| chalk | MIT (npm) | 6.0.1 / 2026-09-27 | Colour | [npm](https://registry.npmjs.org/chalk) |
| picocolors | ISC (npm) | 1.1.1 / 2024-10-16 | Lighter colour alternative | [npm](https://registry.npmjs.org/picocolors) |
| gradient-string | MIT | 3.0.0 / 2024-09-27 | Gradient strings outside Ink | [LICENSE](https://raw.githubusercontent.com/bokub/gradient-string/master/LICENSE) |
| cli-spinners | MIT (npm) | 3.4.0 / 2026-01-13 | Spinner frame sets (includes braille "dots" spinners) | [npm](https://registry.npmjs.org/cli-spinners) |
| ora | MIT (npm) | 10.0.0 / 2026-10-31 | Non-interactive spinners | [npm](https://registry.npmjs.org/ora) |
| nanospinner | MIT (npm) | 1.2.2 / 2024-12-09 | Tiny spinner | [npm](https://registry.npmjs.org/nanospinner) |
| log-update | MIT (npm) | 8.0.0 / 2026-04-05 | Frame-by-frame redraw for non-Ink animations | [npm](https://registry.npmjs.org/log-update) |
| drawille | MIT (LICENSE, (c) 2014 Bence Dányi) | 2.0.2 / 2022-10-16 | Braille pixel canvas (2x4 dots per cell): starfields, orbits, constellations | [LICENSE](https://raw.githubusercontent.com/madbence/node-drawille/master/LICENSE) |
| drawille-canvas | MIT (npm) | 1.2.1 / 2020-12-24 | Canvas-like API over drawille | [npm](https://registry.npmjs.org/drawille-canvas) |
| figlet | MIT (npm) | 1.13.0 / 2026-11-21 | ASCII-art banners (safe alternative to cfonts) | [npm](https://registry.npmjs.org/figlet) |
| cfonts | **GPL-3.0-or-later** (repo LICENSE) | 3.3.1 / 2025-09-05 | Avoid | [LICENSE](https://raw.githubusercontent.com/dominikwilkowski/cfonts/master/LICENSE) |
| terminal-kit | MIT (LICENSE) | 3.1.4 / 2026-07-19 | Full terminal lib (screen buffers, 24-bit colour) | [LICENSE](https://raw.githubusercontent.com/cronvel/terminal-kit/master/LICENSE) |
| blessed | MIT | **0.1.81 / 2015-09-03 (abandoned)** | Avoid | [LICENSE](https://raw.githubusercontent.com/chjj/blessed/master/LICENSE) |
| neo-blessed | MIT (npm) | 0.2.0 / 2018-06-13 (stale) | Avoid | [npm](https://registry.npmjs.org/neo-blessed) |
| @opentui/core, @opentui/react | MIT (LICENSE, (c) 2025 opentui; repo now anomalyco/opentui, mirror sst/opentui) | **0.9.13 / 2026-12-03** (pre-1.0, very active) | Alternative TUI with React reconciler; Bun-oriented | [LICENSE](https://raw.githubusercontent.com/anomalyco/opentui/main/LICENSE), [npm](https://registry.npmjs.org/@opentui/core) |
| sixel (node-sixel) | MIT (LICENSE, (c) 2019 Joerg Breitbart) | 0.16.0 / 2022-05-02 | Sixel encode/decode (planet images in sixel-capable terminals) | [LICENSE](https://raw.githubusercontent.com/jerch/node-sixel/master/LICENSE) |
| terminal-image | MIT | 5.0.1 / 2026-07-09 | Images via iTerm/kitty protocols with ANSI block fallback | [LICENSE](https://raw.githubusercontent.com/sindresorhus/terminal-image/main/license) |
| term-img | MIT (npm) | 7.1.0 / 2025-10-07 | iTerm inline images | [npm](https://registry.npmjs.org/term-img) |
| @xterm/addon-image | MIT (npm) | 0.9.0 / 2025-12-22 | Sixel/iTerm images *inside* an xterm.js panel (if the desktop app embeds a terminal) | [npm](https://registry.npmjs.org/@xterm/addon-image) |

### Inferences
- A minimal CLI animation stack: **Ink 8 + ink-gradient + cli-spinners + chalk or picocolors**, plus a small in-house braille canvas. Braille is Unicode U+2800 plus a bitmask of 8 dots, so drawille is easy to vendor or rewrite, and that avoids a 2022-era dependency. Use **terminal-image or ink-picture** for optional planet thumbnails, with automatic fallback.
- Avoid **ink-big-text**, which pulls in GPL-3.0 cfonts. Use figlet (MIT) for banners.
- OpenTUI is attractive for Bun but is pre-1.0. Re-evaluate only if Ink's rendering performance becomes a bottleneck.
- Respect `NO_COLOR`, non-TTY output and CI environments by disabling animation there. This is standard practice in sindresorhus packages, not verified per package here.

### Gaps
- No maintained, dedicated kitty-graphics-protocol npm library was found: `kitty-graphics` does not exist on npm, and `term-kitty-img` (2022) has no licence. Terminal support matrices for sixel/kitty (Windows Terminal, iTerm2, WezTerm, Ghostty) were not researched in this session.

---

## 3. Which native browser features can replace libraries, and what is their support in WebView2, WKWebView and WebKitGTK (2026)?

### Takeaway
On WebView2 (evergreen Chromium) all of these features are available: View Transitions (same- and cross-document), scroll-driven animations, `@property`, Houdini Paint and WebGPU. On WKWebView (macOS 15+/Safari 18+) you get same-document View Transitions, cross-document View Transitions (18.2+), WebGPU (Safari 26), scroll-driven animations with `view()` (Safari 26), `prefers-reduced-motion` and CSS motion paths; there is **no Houdini Paint API**. On WebKitGTK the feature set depends on the user's distro package. View Transitions are present in 2.48+ (cross-document added in 2.48), but **WebGPU is not confirmed enabled**, and old LTS distros may ship very old WebKitGTK (Tauri's own table lists 2.36 on Ubuntu 22.04). Design for the WebKitGTK lowest common denominator, with progressive enhancement.

### Cited Findings
- **View Transitions** (same-document): Chrome/Edge 111+, Safari 18.0+. Cross-document: Chrome/Edge 126+, Safari 18.2+ (Level 1 notes). — [caniuse view-transitions](https://caniuse.com/view-transitions); [caniuse cross-document-view-transitions](https://caniuse.com/cross-document-view-transitions)
- **WebKitGTK 2.48** (April 2025):
  - Cross-document view transitions are new, along with "many improvements overall to the View Transitions support".
  - Skia GPU rendering is the default, with tiles rendered in worker threads.
  - Rendering pauses when the window is suspended.
  - A new GPU process is experimental and handles only WebGL.

  — [WebKitGTK 2.48 highlights](https://webkitgtk.org/2025/04/08/webkitgtk-2.48.html)
- **WebKitGTK 2.52** (March 2026) highlights do **not** mention View Transitions, scroll-driven animations, WebGPU or WebGL. They do list:
  - Snappier frame scheduling: "run-loop observers now drive layer flushing and composition".
  - 2D canvas acceleration with batched replay.
  - Better asynchronous scrolling and text rendering performance.
  - CSS `random()`, field-sizing and grid-lanes.

  — [WebKitGTK 2.52 highlights](https://webkitgtk.org/2026/03/18/webkitgtk-2.52-highlights.html)
- **WebKitGTK release cadence**: 2.50.0 shipped 2025-09-17, 2.50.6 on 2026-03-12, and 2.52 in March 2026. — [2.50.0 released](https://webkitgtk.org/2025/09/17/webkitgtk2.50.0-released.html); [2.50.6 released](https://webkitgtk.org/2026/03/12/webkitgtk2.50.6-released.html)
- **WebGPU**: Chrome/Edge 113+. Safari 26.0 has partial support on caniuse ("a #2 #7"); WebKit says "WebKit for Safari 26.0 adds support for WebGPU… shipping in Safari 26.0 for macOS, iOS, iPadOS, and visionOS". For WebKitGTK, a 2024 WebKit bug says the build flag to enable WebGPU by default was non-functional, and a 2023 report says `navigator.gpu` was null in GTK MiniBrowser. No 2026 source confirms it is enabled by default. — [caniuse webgpu](https://caniuse.com/webgpu); [WebKit Safari 26.0 features](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/); [webkit-gtk list 2023](https://lists.webkit.org/pipermail/webkit-gtk/2023-October/003945.html); [WebKit bug 269428](https://bugs.webkit.org/show_bug.cgi?id=269428)
- **Scroll-driven animations**: Safari 26.0 supports `animation-timeline: view()` and `animation-range` (the WebKit post shows `view()` and does not mention `scroll()` explicitly). Chromium shipped them in Chrome 115 (prior knowledge, see the Chrome docs). — [WebKit Safari 26.0 features](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/); [Chrome docs: scroll-driven animations](https://developer.chrome.com/docs/css-ui/scroll-driven-animations)
- **CSS Paint API (Houdini paint worklets)**: Chrome 65+, Edge 79+; **Safari: not supported** ("can be enabled via Develop > Experimental Features"). — [caniuse css-paint-api](https://caniuse.com/css-paint-api)
- **prefers-reduced-motion**: Chrome 74+, Safari 10.1+. **OffscreenCanvas**: Chrome 69+, Safari 16.2+ but partial ("only supporting 2D contexts, not WebGL"). **WebGL2**: Chrome 56+, Safari 15+. **CSS motion path** (`offset-path`): Chrome 46+, Safari 16.0+. **Anchor positioning**: partial in Chrome 125+ and Safari 26.0+. — [caniuse prefers-reduced-motion](https://caniuse.com/prefers-reduced-motion); [caniuse offscreencanvas](https://caniuse.com/offscreencanvas); [caniuse webgl2](https://caniuse.com/webgl2); [caniuse css-motion-paths](https://caniuse.com/css-motion-paths)
- **Tauri WebView versions**:
  - WebView2 is evergreen and "can update itself".
  - WKWebView updates with macOS, and unsupported macOS versions stop getting WebKit updates.
  - On Linux the WebKit version "comes from the system's webkitgtk package", so it varies by distro. Tauri's (dated) table lists WebKitGTK 2.36 (≈Safari 16.0) for Ubuntu 22.04 and Debian 11 (updated).
  - Tauri advises mapping to Safari versions and checking caniuse.

  — [Tauri: Webview versions](https://v2.tauri.app/reference/webview-versions/)

### Inferences
- **Replace swup/Barba with the native View Transitions API.**
  - COSMOS is a React SPA, so same-document `document.startViewTransition()` (for example through React Router's `viewTransition` option or React's `<ViewTransition>`) covers page warps.
  - Gate it with feature detection: `if (!document.startViewTransition) update()`.
  - Implement the "warp/zoom" as `::view-transition-*` CSS animations, with WebGL star-streaks running underneath if desired.
- **CSS `@property`** (typed custom properties, so gradients and angles can animate) can replace JS for:
  - Aurora gradient shifts.
  - Conic-gradient dial rotation (Antikythera).
  - Glowing borders.
  
  It is widely available (Chrome 85+, Safari 16.4+, prior knowledge, not re-verified in this session), so it is safe on WebKitGTK ≥ 2.40-ish.
- **Scroll-driven animations** can replace scroll libraries for reveal-on-scroll and constellation drawing tied to scroll position (`stroke-dashoffset` with `animation-timeline: view()`). Keep a JS fallback (Motion's `scroll()`), because older WebKitGTK lacks them. Lenis is only needed if smooth inertial scroll is desired.
- **Do not depend on Houdini paint worklets**, because WebKit lacks them. Use a canvas or WebGL background instead.
- **Treat WebGPU as optional.**
  - three.js `WebGPURenderer` falls back to WebGL2, and PixiJS v8 can choose either backend.
  - Do not adopt WebGPU-only libraries (gpu-curtains) for core features, because WebKitGTK support is unconfirmed.
- **CSS `offset-path` (motion path)** can animate orbiting planets and the Ariadne thread's leading "spark" along an SVG path with no library. SVG `stroke-dasharray`/`stroke-dashoffset` draws the thread itself.
- **Linux minimum**: COSMOS should document one, for example "WebKitGTK ≥ 2.44/2.46". Distros like Ubuntu 24.04 ship 2.4x via security updates; this is not verified here.

### Gaps
- Exact WebKitGTK support for scroll-driven animations and `@property` could not be confirmed from GTK release notes. WebKitGTK shares WebCore with Safari, but feature flags can differ per port.
- caniuse in this dataset had no keys for scroll-driven animations, `@property`, `linear()` easing or `@starting-style`. Their Chromium/Safari version numbers above are from prior knowledge or the WebKit blog, not caniuse.
- Tauri's distro table is outdated (no Ubuntu 24.04 or Debian 12/13 rows). Current distro WebKitGTK versions were not looked up.

---

## 4. Performance (60 fps on integrated GPUs, prefers-reduced-motion, bundle budgets) and recommended minimal stack

### Takeaway
Keep one WebGL context per view, rendered by three.js (already chosen), with postprocessing (Zlib) for bloom. Build everything DOM-level from Motion, Splitting.js and native CSS (View Transitions, `@property`, `offset-path`, scroll-driven animations). Add PixiJS or tsParticles only if a 2D-only screen truly needs them. Gate all motion behind `prefers-reduced-motion`, and keep the initial gzip JS for effects under about 150 kB, lazy-loading three.js scenes.

### Cited Findings
- `prefers-reduced-motion` is supported in all three engines (Chrome 74+, Safari 10.1+). — [caniuse](https://caniuse.com/prefers-reduced-motion)
- WebKitGTK pauses rendering when the window is suspended (2.48), and 2.52 improves frame scheduling and async scrolling. Both help idle and battery behaviour of continuous starfield animations on Linux. — [WebKitGTK 2.48](https://webkitgtk.org/2025/04/08/webkitgtk-2.48.html); [WebKitGTK 2.52](https://webkitgtk.org/2026/03/18/webkitgtk-2.52-highlights.html)
- OffscreenCanvas in Safari is partial (2D only, no WebGL). Moving WebGL rendering to a worker is therefore not portable to WKWebView or WebKitGTK. — [caniuse offscreencanvas](https://caniuse.com/offscreencanvas)
- Measured sizes (gzip, whole package):

  | Package | gzip |
  |---|---|
  | three | 186 kB |
  | postprocessing | 113 kB |
  | @react-three/fiber | 58 kB |
  | motion | 64 kB |
  | troika-three-text | 47 kB |
  | tsparticles slim | 25 kB |
  | lenis | 6 kB |
  | splitting | 1.8 kB |
  | auto-animate | 4 kB |
  | roughjs | 9 kB |
  | pixi.js | 282 kB (whole) |
  | p5 | 334 kB |
  | Spline runtime | 282 kB |

  — [bundlephobia](https://bundlephobia.com/)

### Inferences
**Performance rules for integrated GPUs.** These are engineering judgement, not benchmarked in this session.
- Cap the device pixel ratio for WebGL canvases at 1.5–2.
- Render the starfield as one `THREE.Points` draw call (thousands of points), with twinkle done in the vertex shader rather than per-particle JS.
- Use GPU (shader) particles for Big Bang and supernova bursts, not DOM or Canvas2D, above roughly 2–5k particles.
- Run bloom at half resolution (postprocessing's mipmap blur).
- Pause the render loop when the window or view is hidden (`visibilitychange`, plus Tauri window focus events).
- Prefer animating `transform` and `opacity` in DOM motion. Avoid animating `filter: blur()` and large `box-shadow` in WebKitGTK.
- Use one shared `requestAnimationFrame` loop. Motion, anime.js and three.js each run their own, which is acceptable but adds overhead.

**prefers-reduced-motion policy**
- Replace warps, bursts and the lens cursor with cross-fades.
- Keep constellation lines drawn statically.
- Stop the starfield drift, leaving static twinkle at low amplitude, or nothing.
- Use `useReducedMotion()` (Motion) or `matchMedia`, and also offer an in-app toggle, because desktop users may not set the OS flag.

**Bundle budget suggestion**
- App shell effects: ≤ 80 kB gz (Motion subset, Splitting, auto-animate, CSS).
- Lazy-loaded "cosmos scene" chunk: ≤ 350 kB gz (three, R3F, a few drei helpers, postprocessing, troika).
- Tauri loads from local disk, so parse/compile time on low-end CPUs matters more than network.

### Recommended minimal stack (effect → library or native feature)

| COSMOS effect | Primary choice | Licence | Fallback / notes |
|---|---|---|---|
| Starfields, nebulae | three.js (selected) via **@react-three/fiber** + **drei `<Stars>`/`<Sparkles>`** + custom noise shader (stackgl/simplex-noise, **not LYGIA**) | MIT | Static PNG/CSS gradient under reduced motion; PixiJS only for 2D-only screens |
| Bloom/glow on stars and the golden thread | **pmndrs postprocessing** (+ @react-three/postprocessing) | Zlib / MIT | CSS `filter: drop-shadow` for DOM/SVG |
| Constellation line drawing | SVG `stroke-dashoffset` animated with **Motion** (selected); scroll-linked via native **scroll-driven animations** | MIT / native | Motion `scroll()` where `animation-timeline` is missing; **Rough.js** for hand-drawn ancient-chart strokes |
| Star/constellation data and projections | **d3-geo** (from d3) + data vendored from **d3-celestial** | ISC / BSD-3 | — |
| Labels on the celestial sphere | **troika-three-text** (via drei `<Text>`) | MIT | — |
| "Fio de Ariadne" golden thread along paths | SVG path + `stroke-dashoffset` + native CSS **`offset-path`** for the leading spark; **Paper.js** only if path boolean/offset ops are needed | native / MIT | Motion path animation |
| Orbiting glass planets | R3F + drei **`MeshTransmissionMaterial`** (or three `MeshPhysicalMaterial` transmission) + **maath** easing | MIT | Pre-rendered sprites on WebKitGTK if transmission is too heavy |
| Particle bursts (Big Bang, supernova, meteors, black hole) | GPU points in three.js (custom shader); **tsParticles slim** for simple 2D overlays | MIT | Proton (selected) already overlaps tsParticles, so pick one |
| Warp/zoom page transitions | Native **View Transitions API** (same-document) + three.js star-streak shader | native | Motion `AnimatePresence` when `startViewTransition` is absent |
| Text reveal (Greek letters decoding into Latin) | **Splitting.js** + Motion/anime.js stagger with a custom Greek glyph scramble (or vendored **baffle**) | MIT | Do not use Typed.js 3 or TypeIt (GPL) |
| Smooth page/section transitions, list changes | Motion `layout` / `AnimatePresence`; **@formkit/auto-animate** for lists | MIT | — |
| Smooth scroll (optional) | **Lenis** | MIT | Native scroll + scroll-driven animations |
| Magnetic/spring controls | Motion springs (`useSpring`) + **@use-gesture/react** | MIT | @react-spring/web if a separate spring engine is wanted |
| Gravitational-lens cursor | postprocessing custom Effect (screen-space distortion) in the WebGL layer; or PixiJS `DisplacementFilter` on 2D screens | Zlib / MIT | Disable under reduced motion and on low-power devices |
| Gears/dials (Antikythera) | SVG + Motion rotate driven by gear ratios; CSS `@property` angle for conic-gradient dials; **Zdog** (vendored) for pseudo-3D gears | native / MIT | — |
| Aurora palette transitions | CSS `@property` + OKLCH colours; **culori** for JS interpolation | native / MIT | — |
| Vector/character animations from designers | Existing lottie-web, or **dotLottie-web**; Rive only if a paid seat is acceptable (free exports show a splash screen) | MIT | Avoid Spline runtime (no licence) |
| Terminal animations | **Ink 8 + ink-gradient + cli-spinners + chalk/picocolors**; braille canvas (vendored **drawille** or in-house); **figlet** banners; **terminal-image / ink-picture** for planet images | MIT / ISC | Avoid cfonts / ink-big-text (GPL), blessed (abandoned); OpenTUI as a future option |

**Explicitly rejected for licence reasons**

| Package | Reason |
|---|---|
| GSAP | Proprietary "no charge" licence, non-OSI, non-compete clause |
| Theatre.js studio | AGPL |
| hydra-synth | AGPL |
| Typed.js ≥ 3 | GPL-3.0 |
| TypeIt | GPL-3.0 |
| cfonts | GPL-3.0 |
| p5.js | LGPL; also too heavy |
| LYGIA | Non-commercial Prosperity licence |
| Spline runtime | No licence |

### Gaps
- No frame-rate benchmarks on integrated GPUs (Intel UHD/Iris Xe, Apple M-series base, AMD APU) in each Tauri WebView were found or run. The 60 fps guidance above is engineering judgement, not measured data.
- Tree-shaken sizes for the recommended imports (for example Motion's `animate`/`m` components, individual drei helpers) were not measured. Run `vite build --mode analyze` or size-limit in the repo to set real budgets.
