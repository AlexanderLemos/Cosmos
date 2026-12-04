# Efeitos espaciais, temas e tipografia para o COSMOS

Escopo: bibliotecas, shaders e técnicas novas (fora das já aprovadas: pmndrs postprocessing, R3F/drei, troika-three-text, d3-geo, auto-animate, @use-gesture, culori, Lenis; e fora das rejeitadas: GSAP, Typed.js 3, TypeIt, LYGIA, p5.js, Spline runtime), paletas espaciais com contraste WCAG medido, e fontes OFL com grego verificado glifo a glifo.

Método. Licenças e versões vieram do registro npm (`registry.npmjs.org/<pkg>/latest`) e de arquivos LICENSE brutos no GitHub. A cobertura de grego vem de duas fontes: (a) os `subsets` em `google/fonts/.../METADATA.pb` e (b) a verificação do cmap do TTF real com fontTools para as strings exatas "Χάος", "Κόσμος" e "Ἀριάδνη". Os contrastes foram calculados com a fórmula de luminância relativa WCAG 2.x. Data da coleta: 2026-12-04.

---

## 1. Quais bibliotecas, shaders e demos open-source podem ser reutilizados legalmente (por efeito, com licença, tamanho, API, React e tela do COSMOS)?

### Takeaway
Existe material MIT/Zlib/BSD/Unlicense suficiente para cobrir todos os efeitos pedidos sem depender de Shadertoy. O núcleo recomendado é three.js/R3F (já aprovado) mais três-nebula, maath, three-custom-shader-material, webgl-noise (MIT), three-good-godrays (Zlib), use-scramble (MIT), liquid-glass-react (MIT) e o raytracer de buraco negro de oseiskar (MIT, exceto a imagem da Via Láctea). Shadertoy é CC BY-NC-SA 3.0 por padrão e incompatível com MIT, salvo licença explícita no cabeçalho do shader. Codrops é MIT por padrão, mas com ressalvas. A aula Galaxy Generator do Three.js Journey é paga e não tem licença pública de código. Para usar a técnica, reimplemente-a.

### Cited Findings

**Licenças e versões confirmadas (npm, em 2026-12-04)**
- `three-nebula` 13.3.0: MIT, 1.744 KB unpacked. É um motor de partículas para three.js. O LICENSE é "Copyright (c) 2018 a-jie & rohan-deshpande", texto MIT. Fontes: [npm](https://www.npmjs.com/package/three-nebula), [LICENSE](https://raw.githubusercontent.com/creativelifeform/three-nebula/master/LICENSE.md)
- `postprocessing` 6.39.6: Zlib, 2.709 KB unpacked. `@react-three/postprocessing` 3.2.2: MIT, 492 KB. Ambos já aprovados; incluídos para referência de versão. Fontes: [npm postprocessing](https://www.npmjs.com/package/postprocessing), [npm @react-three/postprocessing](https://www.npmjs.com/package/@react-three/postprocessing)
- `three-custom-shader-material` 6.4.0: MIT, 142 KB. Estende materiais PBR do three com GLSL próprio. Serve para planetas de vidro e o disco de acreção. Fonte: [npm](https://www.npmjs.com/package/three-custom-shader-material)
- `maath` 0.10.8: MIT, 298 KB. Utilitários pmndrs (random in sphere/disc, easing/damp). Útil para distribuir estrelas e braços de galáxia. Fonte: [npm](https://www.npmjs.com/package/maath)
- `@react-three/drei` 10.7.9: MIT. `@react-three/fiber` 9.8.2: MIT. Fontes: [npm drei](https://www.npmjs.com/package/@react-three/drei), [npm fiber](https://www.npmjs.com/package/@react-three/fiber)
- `lamina` 1.2.2: MIT, 323 KB. Materiais em camadas da pmndrs. Fonte: [npm](https://www.npmjs.com/package/lamina)
- `realism-effects` 1.1.2: MIT, 527 KB (SSGI/TRAA/motion blur). O repositório não está declarado no npm. Fonte: [npm](https://www.npmjs.com/package/realism-effects)
- `three-good-godrays` 0.12.2: o campo de licença no npm está vazio. O LICENSE do repo tem cláusulas no estilo zlib ("This software is provided 'as-is', without any express or implied warranty…") e é "Adapted from original code (N8python/goodGodRays)". Fontes: [npm](https://www.npmjs.com/package/three-good-godrays), [LICENSE](https://raw.githubusercontent.com/ameobea/three-good-godrays/main/LICENSE)
- `ogl` 1.0.11: Unlicense, 413 KB. Mini-WebGL alternativo ao three, para widgets 2D/3D leves fora do Firmamento. Fonte: [npm](https://www.npmjs.com/package/ogl)
- `regl` 2.1.1 (MIT) e `twgl.js` 7.0.5 (MIT) são wrappers WebGL de baixo nível para shaders fullscreen isolados (fundo de nebulosa, aurora). Fontes: [npm regl](https://www.npmjs.com/package/regl), [npm twgl.js](https://www.npmjs.com/package/twgl.js)
- `curtainsjs` 8.1.6 (MIT) e `gpu-curtains` 0.17.5 (MIT, WebGPU) sincronizam planos WebGL com elementos DOM. Servem para "vidro" e distorção sobre painéis HTML. Fontes: [npm curtainsjs](https://www.npmjs.com/package/curtainsjs), [npm gpu-curtains](https://www.npmjs.com/package/gpu-curtains)
- `pixi.js` 8.23.0 (MIT, 78.525 KB unpacked, pesado) e `pixi-filters` 6.1.5 (MIT, inclui filtros glow/godray/shockwave/bloom). São uma alternativa 2D para o Kháos se não quiserem three.js lá. Fontes: [npm pixi.js](https://www.npmjs.com/package/pixi.js), [npm pixi-filters](https://www.npmjs.com/package/pixi-filters)
- `@tsparticles/slim` 4.6.0 + `@tsparticles/react` 4.6.0: MIT. São partículas Canvas2D com presets de "links" (linhas de constelação) e "stars". Fontes: [npm @tsparticles/slim](https://www.npmjs.com/package/@tsparticles/slim), [npm @tsparticles/react](https://www.npmjs.com/package/@tsparticles/react)
- `proton-engine` 7.1.5 (sugerido pelo usuário): MIT, 2.582 KB unpacked. Fontes: [npm](https://www.npmjs.com/package/proton-engine), [LICENSE](https://raw.githubusercontent.com/drawcall/Proton/master/LICENSE)
- `simplex-noise` 4.0.3: MIT, 106 KB. Ruído em JS para gerar dados (CPU) e texturas pré-calculadas. Fonte: [npm](https://www.npmjs.com/package/simplex-noise)
- webgl-noise (Ashima Arts / Stefan Gustavson): o LICENSE é MIT ("Permission is hereby granted, free of charge…"). É o ruído GLSL simplex/classic/cellular usado em quase todo shader de nebulosa e aurora. Também está no npm como `glsl-noise` (MIT, hughsk). Fontes: [LICENSE stegu/webgl-noise](https://raw.githubusercontent.com/stegu/webgl-noise/master/LICENSE), [npm glsl-noise](https://www.npmjs.com/package/glsl-noise)
- `use-scramble` 2.2.15: MIT, 85 KB. Hook React para texto decode/scramble. Fontes: [npm](https://www.npmjs.com/package/use-scramble), [LICENSE](https://raw.githubusercontent.com/tol-is/use-scramble/main/LICENSE)
- `baffle` 0.3.6: MIT, um "obfuscate/reveal" mínimo em JS puro. Fonte: [npm](https://www.npmjs.com/package/baffle)
- `liquid-glass-react` 1.1.1: MIT (Copyright 2025 Max Rovensky). Fontes: [npm](https://www.npmjs.com/package/liquid-glass-react), [LICENSE](https://raw.githubusercontent.com/rdev/liquid-glass-react/main/LICENSE)
- `shuding/liquid-glass`: MIT (Copyright 2025 Shu Ding). É um demo de referência de refração com SVG/JS. Fonte: [LICENSE](https://raw.githubusercontent.com/shuding/liquid-glass/main/LICENSE)
- `@specy/liquid-glass-react` 1.0.2: MIT, mas pesa 6.671 KB unpacked. Fonte: [npm](https://www.npmjs.com/package/@specy/liquid-glass-react)
- `fake-glow-material-threejs` (Anderson Mancini/ektogamat): MIT. É um "glow" sem pós-processamento, barato para estrelas e o núcleo de galáxias. Fonte: [LICENSE](https://raw.githubusercontent.com/ektogamat/fake-glow-material-threejs/main/LICENSE)
- Raytracer de buraco negro `oseiskar/black-hole` (lente gravitacional relativística em WebGL): o código é MIT (© Otto Seiskari 2015). dat.GUI é Apache-2.0. A imagem `milkyway.jpg` é CC-BY-NC 2.0 e precisa ser substituída por um fundo procedural. Fonte: [COPYRIGHT.md](https://github.com/oseiskar/black-hole/blob/master/COPYRIGHT.md)
- WebGPU Samples (webgpu/webgpu-samples): BSD-3-Clause ("Copyright 2019 WebGPU Samples Contributors. Redistribution and use… permitted"), com exemplos de partículas em compute shader. Fonte: [LICENSE.txt](https://raw.githubusercontent.com/webgpu/webgpu-samples/main/LICENSE.txt)
- Animação/arte: `lottie-web` 5.13.0 é MIT, mas pesa 24.820 KB unpacked. `@lottiefiles/dotlottie-web` 0.83.2 é MIT (WASM). `@rive-app/react-canvas` 4.42.0 é MIT (o runtime; o editor Rive é SaaS). Fontes: [npm lottie-web](https://www.npmjs.com/package/lottie-web), [npm dotlottie-web](https://www.npmjs.com/package/@lottiefiles/dotlottie-web), [npm rive react](https://www.npmjs.com/package/@rive-app/react-canvas)
- Ferramentas de dev: `r3f-perf` 7.2.3 (MIT), `stats-gl` 4.2.3 (MIT), `leva` 0.10.1 (MIT), `comlink` 4.4.2 (Apache-2.0, para workers). Fontes: [npm r3f-perf](https://www.npmjs.com/package/r3f-perf), [npm stats-gl](https://www.npmjs.com/package/stats-gl), [npm leva](https://www.npmjs.com/package/leva), [npm comlink](https://www.npmjs.com/package/comlink)

**Sinalizados (licença problemática)**
- `@theatre/core` 0.7.2 é Apache-2.0, mas `@theatre/studio` 0.7.2 é **AGPL-3.0-only**. Pode ser usado só em dev, nunca empacotado. O pacote `theatre` 0.2.3 diz "SEE LICENSE IN LICENSE.md". Fontes: [npm @theatre/core](https://www.npmjs.com/package/@theatre/core), [npm @theatre/studio](https://www.npmjs.com/package/@theatre/studio)
- Shadertoy: o padrão é **CC BY-NC-SA 3.0 Unported**, salvo licença explícita do autor no cabeçalho. NC (não comercial) e SA (share-alike) são incompatíveis com distribuir sob MIT. Alguns autores (ex.: Inigo Quilez em certos shaders) usam MIT explicitamente, e isso precisa ser verificado shader a shader. A página oficial de termos (shadertoy.com/terms) devolveu 403 na coleta; a evidência vem de fontes secundárias consistentes. Fontes: [Godot Shaders, Protean Clouds](https://godotshaders.com/shader/protean-clouds/), [Godot Shaders, Seascape](https://godotshaders.com/shader/seascape-shader/), [gist kchapelier](https://gist.github.com/kchapelier/4e029767096696b00069), [Wikipedia Shadertoy](https://www.wikipedia.com/wiki/Shadertoy)
- Codrops: os demos para download são "MIT, if not specifically mentioned otherwise". Os termos do site, porém, proíbem republicar ou redistribuir porções substanciais do conteúdo, e há assets (ícones, fontes) com licenças próprias por demo. A página oficial de licenciamento devolveu 403. Fontes: [Codrops Terms](https://tympanus.net/codrops/terms-conditions/), [Codrops credits](https://tympanus.net/codrops/credits/), [Codrops demos](https://tympanus.net/codrops/demos)
- Three.js Journey "Galaxy Generator" (Bruno Simon): é uma aula paga (curso completo a US$ 95). Não foi encontrada licença pública para o código da aula. Repositórios de alunos com MIT licenciam o código deles, não o de Simon. Fontes: [threejs-journey lesson](https://threejs-journey.com/lessons/galaxy-generator), [awesome.ecosyste.ms alvarosabu](https://awesome.ecosyste.ms/projects/github.com%2Falvarosabu%2Fthreejs-galaxy-generator)

**Liquid glass: compatibilidade (crítico para o Tauri)**
- A técnica "liquid glass" com `backdrop-filter: url(#svgFilter)` + `feDisplacementMap` só funciona em Chromium. Safari/WebKit não suporta filtros SVG em `backdrop-filter` (há bug aberto no WebKit). Firefox suporta `blur()`, mas não `url()`. Fontes: [Liqvued browser compat](https://ivoyt.github.io/liqvued/guide/browser-compatibility), [Mozilla Connect](https://connect.mozilla.org/t5/ideas/support-svg-filters-in-backdrop-filter-for-advanced-glass/idc-p/98505), [WebKit bug 313914](https://bugs.webkit.org/show_bug.cgi?id=313914), [Mozilla bug 1808785](https://bugzilla.mozilla.org/show_bug.cgi?id=1808785)
- Os artigos recomendam uma "escada" de fallback: lente/refração em Chromium, `blur()` simples ou painel sólido nos demais. A Aave afirma ter uma técnica cross-browser baseada em `feDisplacementMap` por outra rota (não verificado). Fontes: [dev.to "Liquid glass needs a ladder"](https://dev.to/dimonb19a/liquid-glass-needs-a-ladder-394j), [Aave, Building Glass for the Web](https://aave.com/design/building-glass-for-the-web), [LogRocket](https://blog.logrocket.com/how-create-liquid-glass-effects-css-and-svg/)
- Tauri usa WebView2 (Chromium) no Windows, WKWebView no macOS e WebKitGTK no Linux. O liquid glass SVG funcionaria só no Windows. Fonte: [Tauri Webview Versions](https://v2.tauri.app/reference/webview-versions/)

**WebGPU no Tauri**
- WebGPU está habilitado em Chrome/Edge 144 e Safari 26 (web.dev, nov/2025). No Linux o suporte "is in progress". Uma issue antiga do Tauri (#6381, 2023) dizia que no WebView2 ficava atrás de flag. Para WKWebView, a Apple diz que funciona "when it's enabled by default". Não há status confirmado para WebKitGTK. Fontes: [web.dev WebGPU major browsers](https://web.dev/blog/webgpu-supported-major-browsers?authuser=53), [Tauri issue 6381](https://github.com/tauri-apps/tauri/issues/6381), [Apple Developer Forums](https://developer.apple.com/forums/thread/770862)

### Inferences
Mapa efeito → recurso → API → tela do COSMOS (sugestão de síntese; tamanhos gzip não medidos):

| Efeito | Recurso recomendado (licença) | API | React | Tela COSMOS | Fallback reduced-motion |
|---|---|---|---|---|---|
| Galáxia espiral de partículas | Implementação própria em `THREE.Points` + `maath/random` (MIT). Braços: ângulo = raio × spin + branch × 2π/n, com dispersão por potência (técnica pública amplamente descrita; não copiar o código da aula paga) | WebGL (WebGPU via `three/webgpu` opcional) | R3F | Firmamento (cada grupo = galáxia) | Imagem estática pré-renderizada (frame cache) da mesma seed |
| Nebulosa | Fullscreen quad com fBm de `webgl-noise` (MIT) + domain warping; volumétrica raymarch só no zoom | WebGL | R3F `<mesh>` ou `regl` | Kháos (fundo) | Gradiente radial CSS + textura de ruído estática |
| Nebulosa de partículas / ideias soltas | `three-nebula` (MIT) ou `@tsparticles` (Canvas2D, MIT) | WebGL / Canvas2D | wrapper manual / `@tsparticles/react` | Kháos | Pontos estáticos |
| Cortinas de aurora | Shader próprio: faixas verticais com ruído 1D/2D animado no tempo e additive blending | WebGL | R3F | Header/landing, tela vazia, "sync ok" | Gradiente CSS estático verde→azul |
| Starfield com parallax e twinkle | drei `<Stars>`/`<Sparkles>` (MIT; já aprovado) ou `Points` com `aSize`/`aPhase` e twinkle no vertex shader | WebGL | R3F | Fundo global | Estrelas estáticas sem twinkle |
| Warp/hyperspace | Shader de streaks radiais (linhas esticadas na direção do centro proporcional à velocidade) + `ChromaticAberration`/`RadialBlur` do postprocessing (Zlib) | WebGL | R3F | Transição Firmamento → sistema estelar; ida do Argonauta | Crossfade de 150 ms |
| Buraco negro / lente | `oseiskar/black-hole` (MIT, trocar a imagem CC-BY-NC) como referência de raytracing; versão barata = distorção UV radial (screen-space) | WebGL | R3F (porta do shader) | Arquivados / lixeira / "projetos dormentes" | Ícone estático com anel |
| Glass/refração | 3D: drei `MeshTransmissionMaterial` (MIT). DOM: `liquid-glass-react` (MIT) só no WebView2; `backdrop-filter: blur()` nos demais | WebGL / CSS+SVG | sim | Painéis, cards de projeto, command palette | `background: rgba()` sólido opaco |
| Glow/bloom | `postprocessing` `SelectiveBloom` (Zlib) ou `fake-glow-material-threejs` (MIT, sem pós) | WebGL | R3F | Estrelas, Fio de Ariadne, núcleo da galáxia | `box-shadow`/`text-shadow` estático |
| God rays | `three-good-godrays` (Zlib-like) | WebGL | wrapper | Coroa de estrela do sistema | omitir |
| Rastro de cometa | drei `<Trail>` (MIT) ou `MeshLine` | WebGL | R3F | Argonautas em movimento; notificações | Ponto estático |
| Linhas de constelação | drei `<Line>`/`Line2` (MIT) com dash animado (`dashOffset`) ou `@tsparticles` links | WebGL / Canvas2D | sim | Grafo de links do PKM; Fio de Ariadne (ouro) | Linhas estáticas desenhadas de uma vez |
| Texto decode/scramble | `use-scramble` (MIT) | DOM | hook | Títulos Κόσμος/Χάος, IDs de agente, handoff | Texto final direto (`aria-label` sempre com o texto final) |
| Texto com glow em 3D | troika-three-text (já aprovado) + bloom | WebGL | R3F | Labels de galáxias no Firmamento | Label DOM |
| Partículas GPU massivas | Compute shaders das WebGPU Samples (BSD-3) | WebGPU | manual | Só em modo "showcase"; não confiável no Linux | Versão WebGL |

- **Política para Shadertoy:** usar como inspiração, mas reimplementar a partir de papers ou técnicas (fBm, domain warping de Inigo Quilez descrito em artigos, ruído de Gustavson MIT). Copiar só shaders com licença MIT/CC0 explícita no cabeçalho e guardar o link e o texto em `THIRD_PARTY_NOTICES`.
- **Para o glass:** o COSMOS precisa de detecção de recursos (`CSS.supports('backdrop-filter','url(#x)')` não é confiável; detectar pelo engine/UA do WebView). macOS e Linux, os públicos prováveis de dev tools, cairiam no blur simples. Por isso o "glass" principal deveria viver no canvas WebGL (MeshTransmissionMaterial / shader de refração sobre a textura do fundo), onde funciona igual nos três webviews.
- **Preferir WebGL2 como baseline**, com WebGPU como upgrade opcional (o three.js tem `WebGPURenderer` com fallback WebGL2). O Linux/WebKitGTK é o elo fraco.

### Gaps
- Os tamanhos minificados+gzip (bundlephobia) não foram medidos; só os "unpacked" do npm, que superestimam muito o custo real.
- Não confirmei os textos de licença de Maxime Heckel (blog-content) nem dos repositórios de Codrops individuais (ex.: hyperspace). As páginas oficiais devolveram 404/403. É preciso checar repo a repo antes de copiar.
- O texto oficial de shadertoy.com/terms não foi acessado (403).
- Não testei se `liquid-glass-react` cai graciosamente em WebKit.
- O suporte a WebGPU em WebKitGTK (Tauri Linux) não foi encontrado em fonte primária.

---

## 2. Orçamento de performance para um app desktop aberto o dia todo e técnicas para manter a fluidez

### Takeaway
A regra principal é não renderizar quando nada muda. Use `frameloop="demand"` + `invalidate()` no R3F, pause em `visibilitychange`/blur da janela, limite o DPR a ≤1.5 (adaptativo de 0.5 a 2 via `PerformanceMonitor`), use instancing e LOD, e desligue o pós-processamento caro quando o desempenho cair. Animações contínuas (twinkle, aurora) devem rodar só na tela em foco, em FPS reduzido, ou virar frames cacheados.

### Cited Findings
- `<Canvas frameloop="demand">` renderiza só quando props mudam, em vez de 60×/s. Mudanças externas ao React exigem `invalidate()`. Chamar `invalidate` várias vezes não gera vários renders. Fonte: [R3F Scaling Performance](https://r3f.docs.pmnd.rs/advanced/scaling-performance)
- O limite de draw calls é "no more than 1000 as the very maximum, and optimally a few hundred or less". Para muitos objetos, use `instancedMesh`. Fonte: [R3F Scaling Performance](https://r3f.docs.pmnd.rs/advanced/scaling-performance)
- LOD com drei `<Detailed distances={[0,10,20]}>`. Fonte: [R3F Scaling Performance](https://r3f.docs.pmnd.rs/advanced/scaling-performance)
- `<PerformanceMonitor>` dispara `onIncline`/`onDecline`. No exemplo, o dpr começa em 1.5, sobe para 2 e cai para 1. A fórmula `round(0.5 + 1.5 * factor, 1)` dá DPR de 0.5 a 2. `flipflops={3}` + `onFallback` estabiliza. Fonte: [R3F Scaling Performance](https://r3f.docs.pmnd.rs/advanced/scaling-performance)
- `performance={{ min: 0.5 }}` + `regress()` durante interação permite baixar o DPR ou desligar luzes/pós-processamento enquanto `current < 1`. Fonte: [R3F Scaling Performance](https://r3f.docs.pmnd.rs/advanced/scaling-performance)
- `startTransition` mantém o React perto de 60 fps no benchmark do guia, mas three.js caiu para cerca de 20 fps com trabalho distribuído (e cerca de 5 fps de uma vez). Trabalho pesado de geração deve sair da thread principal. Fonte: [R3F Scaling Performance](https://r3f.docs.pmnd.rs/advanced/scaling-performance)
- `comlink` (Apache-2.0) simplifica Web Workers (gerar posições de galáxia/ruído fora da main thread). Fonte: [npm comlink](https://www.npmjs.com/package/comlink)
- `stats-gl` e `r3f-perf` (MIT) medem GPU/CPU por frame em dev. Fontes: [npm stats-gl](https://www.npmjs.com/package/stats-gl), [npm r3f-perf](https://www.npmjs.com/package/r3f-perf)

### Inferences
Orçamento proposto (síntese minha, não um padrão publicado):
- **Ocioso (app aberto, sem interação):** 0 fps de WebGL. O fundo vira um frame congelado (renderizar uma vez, `frameloop="demand"`). No máximo "respiração" CSS (opacity/transform, compositada) ou twinkle a ≤15–20 fps via throttle do `useFrame`. Meta: GPU perto de 0%, sem acordar a dGPU (no Tauri, preferir `powerPreference: "low-power"` no contexto WebGL fora do Firmamento).
- **Interação/zoom no Firmamento:** 60 fps alvo, frame budget de cerca de 16 ms com ≤8 ms de GPU. DPR entre 1 e 1.5 por padrão, 2 só com `onIncline`. Bloom em meia resolução (o postprocessing permite `resolutionScale`).
- **Transições (warp):** curtas (≤600 ms), podem usar o pós-processamento caro porque são pontuais.
- **Pausar sempre** em `document.visibilitychange` (hidden), em blur da janela Tauri, quando o canvas sai da viewport (`IntersectionObserver`) e com `prefers-reduced-motion: reduce`.
- **Cache:** galáxias e nebulosas de seed fixa podem ser renderizadas uma vez para `RenderTarget`/ImageBitmap e reusadas como sprite (impostor) quando distantes. Isso é LOD de "billboard".
- **OffscreenCanvas + worker:** move o render inteiro para fora da main thread, mantendo a leitura e o scroll do Markdown fluidos. É viável em Chromium/WebView2. Em WebKit (Safari 17+) o OffscreenCanvas com WebGL existe, mas convém testar no WKWebView/WebKitGTK.
- **Uma única `<Canvas>` global** atrás da UI, com `View`/scissor do drei para as várias telas, evita múltiplos contextos WebGL. Os navegadores limitam o número de contextos ativos.
- **Leitura nunca bloqueada:** os efeitos ficam em camada `pointer-events: none`, atrás do texto, com o contraste do texto medido sobre o pior caso (estrela brilhante), ou com scrim (`surface` semitransparente) atrás de blocos de texto.

### Gaps
- Não encontrei medições publicadas de consumo de GPU/bateria em idle de apps Tauri com WebGL. A recomendação acima é inferência.
- Não verifiquei em fonte primária o suporte a OffscreenCanvas+WebGL no WKWebView/WebKitGTK nem o comportamento do Tauri ao minimizar (se o webview já suspende o rAF sozinho).
- Faltou citar a documentação MDN da Page Visibility API e de `prefers-reduced-motion` (APIs padrão, não pesquisadas nesta rodada).

---

## 3. Paletas temáticas espaciais (6–10) com hex, ouro reservado ao Fio, aprovadas em WCAG

### Takeaway
Nove paletas calculadas, todas com texto ≥15.7:1 e texto "muted" ≥6.7:1 sobre `bg` e `surface` (AA e AAA para corpo). Todos os acentos ficam ≥5.1:1 (AA para texto normal). Nenhum acento cai na faixa de matiz 25°–60° do ouro, e o Fio `#ffd27a` mantém ≥13.8:1 em todos os fundos escuros. O tema claro usa o ouro escurecido `#8a5a00` (5.6:1).

### Cited Findings
- Os contrastes abaixo foram calculados localmente com a fórmula WCAG 2.x de luminância relativa ((L1+0.05)/(L2+0.05)). Os limites são AA ≥4.5:1 para texto normal e AAA ≥7:1. Fonte do critério: [WCAG 2.2, 1.4.3 Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- Mapeamento de banda estreita: a "Hubble palette" SHO mapeia SII→vermelho, Hα→verde, OIII→azul. HOO é bicolor Hα (vermelho) + OIII (ciano). Essa é a base conceitual das paletas 2 e 4. Nenhuma fonte foi buscada nesta rodada; ver Gaps.

| # | Tema (inspiração) | bg | surface | text (contraste/bg) | muted | acento 1 | acento 2 | acento 3 | Fio (ouro) |
|---|---|---|---|---|---|---|---|---|---|
| 1 | **Aurora** (base atual) | `#070b14` | `#0e1626` | `#e8f1ff` 17.3 | `#93a4bf` 7.8 | `#7cf2a0` 14.1 | `#9ad7ff` 12.7 | `#c9a7ff` 9.8 | `#ffd27a` 13.8 |
| 2 | **Hubble SHO** (Pilares da Criação) | `#06080f` | `#101521` | `#f2efe6` 17.4 | `#a3a7b3` 8.3 | `#5fd3c6` 11.1 | `#f08a6c` 8.2 | `#4f8cff` 6.2 | `#ffd27a` 14.1 |
| 3 | **JWST NIRCam** (Cosmic Cliffs) | `#0b0a12` | `#17141f` | `#f6ede4` 17.0 | `#b3a6a0` 8.3 | `#ff8a6b` 8.5 | `#7fb8ff` 9.6 | `#d9b8ff` 11.5 | `#ffd27a` 13.8 |
| 4 | **HOO bicolor** (Hα/OIII) | `#080710` | `#141120` | `#f3eef6` 17.5 | `#a99fb3` 7.9 | `#ff6b7d` 7.3 | `#4fe0e6` 12.5 | `#a0f0ff` 15.6 | `#ffd27a` 14.1 |
| 5 | **Coroa** (eclipse total) | `#000000` | `#0c0c0f` | `#f4f6fb` 19.4 | `#9aa0ad` 8.0 | `#e6ecff` 17.8 | `#a8b8ff` 11.0 | `#ff7a6b` 8.2 (proeminência) | `#ffd27a` 14.8 |
| 6 | **Hubble Deep Field** | `#03040a` | `#0b0d18` | `#eef0ff` 18.1 | `#9599b8` 7.3 | `#8aa2ff` 8.5 | `#ff8fb3` 9.6 | `#9df0d0` 15.4 | `#ffd27a` 14.4 |
| 7 | **Nebulosa planetária** (Hélice / Olho de Gato) | `#050a0c` | `#0d171b` | `#e9f6f4` 18.0 | `#93aaa8` 8.1 | `#3fe0c5` 12.0 | `#ff8466` 8.3 | `#b5a0ff` 8.9 | `#ffd27a` 14.0 |
| 8 | **Pulsar / Caranguejo** | `#05060c` | `#0e1020` | `#eceffd` 17.7 | `#959bbd` 7.4 | `#b18cff` 7.8 | `#5cc8ff` 10.8 | `#7cf2a0` 14.5 | `#ffd27a` 14.2 |
| 9 | **Aurora clara** (modo claro) | `#f5f8fc` | `#ffffff` | `#0b1424` 17.3 | `#4a5870` 6.7 | `#0e7a43` 5.1 | `#0b5fa0` 6.2 | `#6a3fc0` 6.4 | `#8a5a00` 5.6 |

Contraste de text/muted sobre `surface`: Aurora 15.9/7.1; SHO 15.9/7.6; JWST 15.7/7.7; HOO 16.2/7.3; Coroa 18.1/7.4; Deep Field 17.1/6.9; Planetária 16.4/7.4; Pulsar 16.5/6.9; Clara 18.4/7.2 (cálculo local, mesmo método).

### Inferences
- Nas paletas SHO e JWST, os tons "dourados" naturais da imagem (Hα mapeado para âmbar) foram deslocados para salmão/cobre (`#f08a6c`, `#ff8a6b`) para não competir com o Fio. A versão inicial `#e9a15a`/`#ff9a5c` foi descartada por cair na faixa de matiz do ouro. Regra sugerida para o sistema: nenhum token fora de `--fio` com matiz HSL entre 25° e 60° e saturação acima de 50%.
- Acentos com contraste entre 6 e 7 (SHO `#4f8cff`, Deep Field muted) servem para texto, mas convém usá-los preferencialmente em ícones, linhas e estados, não em parágrafos.
- Para efeitos com blending aditivo (bloom), as cores emissivas podem ser versões mais saturadas desses tokens (ex.: em OKLCH via culori, já aprovado), mantendo os tokens de texto como estão.

### Gaps
- Não busquei fontes primárias (NASA/ESA/STScI) sobre o mapeamento SHO/HOO nem as cores dominantes das imagens citadas. As paletas são interpretações artísticas, não amostragem de pixels das imagens.
- Não calculei APCA (WCAG 3 draft) nem testei daltonismo (deuteranopia: verde `#7cf2a0` vs ouro `#ffd27a` podem se aproximar; vale simular).

---

## 4. Fontes gratuitas (OFL) com personalidade sci-fi/espacial e grego verificado

### Takeaway
Ponto crítico: **"Ἀριάδνη" exige o bloco Greek Extended (polytonic, U+1F08 Ἀ)**, e a maioria das fontes "sci-fi" não o tem. Das sugeridas pelo usuário, Space Grotesk, Orbitron, Unbounded, Chakra Petch, Michroma e Big Shoulders **não têm grego nenhum**. Syne, Commissioner, Manrope, Tektur, Geologica e IBM Plex Sans têm grego monotônico, mas não o Ἀ. As candidatas que renderizam as três palavras completas são **Jura** (a mais "sci-fi"), Fira Sans/Fira Code, Noto Sans Display/Noto Sans Mono, Inter/Inter Tight, Source Sans 3, Alegreya Sans, Didact Gothic, Ubuntu (licença UFL), EB Garamond, Literata, GFS Didot e GFS Neohellenic.

### Cited Findings
Verificação com cmap real (fontTools) do TTF publicado em google/fonts para as strings "Χάος", "Κόσμος" e "Ἀριάδνη". Os subsets vêm do `METADATA.pb` de cada família (URL padrão `https://github.com/google/fonts/tree/main/ofl/<família>`):

**Cobrem as três palavras (incluindo Ἀ polytonic):**
- **Jura**: OFL; subsets greek + greek-ext. Geométrica técnica, a mais "console de nave" entre as que passaram. Fonte: [google/fonts ofl/jura](https://github.com/google/fonts/tree/main/ofl/jura)
- **Fira Sans**: OFL; greek + greek-ext. Fonte: [ofl/firasans](https://github.com/google/fonts/tree/main/ofl/firasans)
- **Fira Code**: OFL; greek + greek-ext (mono para IDs de agente e código). Fonte: [ofl/firacode](https://github.com/google/fonts/tree/main/ofl/firacode)
- **Noto Sans Display**: OFL; greek + greek-ext (variável wdth/wght). Fonte: [ofl/notosansdisplay](https://github.com/google/fonts/tree/main/ofl/notosansdisplay)
- **Noto Sans Mono**: OFL; greek + greek-ext. Fonte: [ofl/notosansmono](https://github.com/google/fonts/tree/main/ofl/notosansmono)
- **Inter** e **Inter Tight**: OFL; greek + greek-ext. Fontes: [ofl/inter](https://github.com/google/fonts/tree/main/ofl/inter), [ofl/intertight](https://github.com/google/fonts/tree/main/ofl/intertight)
- **Source Sans 3**: OFL; greek + greek-ext. Fonte: [ofl/sourcesans3](https://github.com/google/fonts/tree/main/ofl/sourcesans3)
- **Alegreya Sans**: OFL; greek + greek-ext. Fonte: [ofl/alegreyasans](https://github.com/google/fonts/tree/main/ofl/alegreyasans)
- **Didact Gothic**: OFL; greek + greek-ext (geométrica). Fonte: [ofl/didactgothic](https://github.com/google/fonts/tree/main/ofl/didactgothic)
- **Ubuntu**: **Ubuntu Font Licence (UFL)**, não OFL. Tem greek + greek-ext. Fonte: [google/fonts ufl/ubuntu](https://github.com/google/fonts/tree/main/ufl/ubuntu)
- **EB Garamond**, **Literata**: OFL; greek + greek-ext (serifadas, para corpo de notas PKM ou para o "mitológico"). Fontes: [ofl/ebgaramond](https://github.com/google/fonts/tree/main/ofl/ebgaramond), [ofl/literata](https://github.com/google/fonts/tree/main/ofl/literata)
- **GFS Didot**, **GFS Neohellenic**: OFL; greek + greek-ext (tipografia grega tradicional da Greek Font Society, boa para "Κόσμος" em display editorial). Fontes: [ofl/gfsdidot](https://github.com/google/fonts/tree/main/ofl/gfsdidot), [ofl/gfsneohellenic](https://github.com/google/fonts/tree/main/ofl/gfsneohellenic)

**Grego monotônico (Χάος e Κόσμος ok), mas sem Ἀ:**
- Syne, Commissioner, Manrope, Tektur, Geologica, IBM Plex Sans, JetBrains Mono, Roboto, Roboto Mono, Roboto Flex, Play, Advent Pro, Comfortaa, Sofia Sans, Sofia Sans Condensed, Ysabeau, Ysabeau Infant. Todas são OFL com subset "greek", mas sem "greek-ext" no METADATA, exceto Roboto, que lista greek-ext e mesmo assim não tem U+1F08 no TTF variável verificado. Fontes: [ofl/syne](https://github.com/google/fonts/tree/main/ofl/syne), [ofl/tektur](https://github.com/google/fonts/tree/main/ofl/tektur), [ofl/geologica](https://github.com/google/fonts/tree/main/ofl/geologica), [ofl/commissioner](https://github.com/google/fonts/tree/main/ofl/commissioner), [ofl/manrope](https://github.com/google/fonts/tree/main/ofl/manrope), [ofl/ibmplexsans](https://github.com/google/fonts/tree/main/ofl/ibmplexsans), [ofl/jetbrainsmono](https://github.com/google/fonts/tree/main/ofl/jetbrainsmono), [ofl/roboto](https://github.com/google/fonts/tree/main/ofl/roboto), [ofl/play](https://github.com/google/fonts/tree/main/ofl/play)

**Sem grego algum (descartar para as palavras gregas):**
- Space Grotesk, Orbitron, Unbounded, Chakra Petch, Michroma, Big Shoulders, Exo 2, Oxanium, Audiowide, IBM Plex Mono, Space Mono, Sora, Lexend, Red Hat Display/Mono, Martian Mono, Geist, Geist Mono, Cormorant (verificado no cmap; os subsets no METADATA não listam greek). Fontes: [ofl/spacegrotesk](https://github.com/google/fonts/tree/main/ofl/spacegrotesk), [ofl/orbitron](https://github.com/google/fonts/tree/main/ofl/orbitron), [ofl/unbounded](https://github.com/google/fonts/tree/main/ofl/unbounded), [ofl/chakrapetch](https://github.com/google/fonts/tree/main/ofl/chakrapetch), [ofl/michroma](https://github.com/google/fonts/tree/main/ofl/michroma), [ofl/bigshoulders](https://github.com/google/fonts/tree/main/ofl/bigshoulders), [ofl/exo2](https://github.com/google/fonts/tree/main/ofl/exo2), [ofl/geist](https://github.com/google/fonts/tree/main/ofl/geist)

### Inferences
- **Pares sugeridos:**
  1. *Sci-fi técnico:* **Jura** (display e UI curta: Κόσμος, Χάος, Ἀριάδνη) + **Inter** ou **Fira Sans** (UI e corpo) + **Fira Code** (mono, IDs de Argonautas).
  2. *Sci-fi com personalidade forte só no latim:* **Tektur** ou **Syne** para títulos latinos, com fallback de família para os nomes gregos em **Jura** ou **Noto Sans Display**, via `unicode-range` em `@font-face` (U+1F00–1FFF → fonte polytonic). Assim os títulos ganham personalidade sem quebrar o Ἀ.
  3. *Mitológico/editorial:* **GFS Neohellenic** ou **GFS Didot** para as palavras gregas como "logotipos", + **Inter Tight** na UI.
- **Alternativa barata:** grego moderno é monotônico, e "Αριάδνη" sem o espírito brando (ψιλή) é a grafia moderna correta. Se a marca aceitar a forma monotônica, Syne, Tektur, Geologica, Manrope e Commissioner passam a servir. A decisão é de identidade (arcaico vs moderno), não técnica.
- Evitar a composição Α + U+0313 (combining comma above) como contorno; o posicionamento em fontes sem marcas gregas tende a sair errado (não testado).
- Auto-hospedar (npm `@fontsource/*` ou arquivos OFL) em vez do Google Fonts CDN, por ser local-first e offline. A OFL permite embutir no app.

### Gaps
- Não verifiquei fontes fora do Google Fonts (ex.: Commit Mono, Monaspace, Atkinson Hyperlegible Next, fontes da Velvetyne/Collletttivo como Space-age display), que podem ter grego polytonic e personalidade sci-fi mais forte.
- Não verifiquei o kerning/qualidade visual do grego em cada fonte, só a presença dos glifos.
- A licença do `@fontsource` (empacotamento) não foi verificada nesta rodada, embora os arquivos de fonte mantenham OFL.
