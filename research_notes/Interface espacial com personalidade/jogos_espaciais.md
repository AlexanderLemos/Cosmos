# Padrões de interface de jogos espaciais/galácticos para o COSMOS

> Escopo: layout, navegação, menus, botões, painéis e organização de tela (não renderização de planetas).
> Nota de método: as fontes primárias de design (GDC, dev blogs) cobrem só parte dos jogos pedidos. Descrições visuais detalhadas que não puderam ser verificadas por fonte nesta sessão estão em **Inferências**, marcadas como "(conhecimento do pesquisador, não verificado)". Elas são úteis como direção, mas o redator deve tratá-las como hipótese, não como fato citado.

## 1. Como os jogos espaciais organizam navegação e menus (por jogo)

### Takeaway
Os jogos mais elogiados tratam o mapa (galáxia, sistema, constelação de pistas) como o **menu principal** e reduzem o resto a camadas finas sobre ele: um "outliner" lateral persistente, um painel de detalhes contextual e uma faixa de status no topo. Os mais criticados (Starfield, Mass Effect Andromeda, partes de Endless Space 2) empilham menus em profundidade, escondem ações atrás de "segurar botão" e enchem a tela de números e abreviações.

### Cited Findings

**Destiny / Destiny 2: o "Director" (mapa como hub de navegação)**
- O objetivo do Director, nas palavras do líder de UI David Candland (GDC 2016), era ser "an always available, always populated list of starting points for adventure". — [PCGamesN](https://www.pcgamesn.com/destiny-2/portal-problems-gdc-talk-director)
- Uma iteração trocou o Director por um menu categorizado "just right in orbit". Era mais eficiente, mas "totally sucked [out] all the fun and cool stuff". Jason Jones então exigiu "sense of place", "sense of wonder", visão do progresso passado e futuro e **dependências visíveis entre atividades**. — [PCGamesN](https://www.pcgamesn.com/destiny-2/portal-problems-gdc-talk-director)
- O Director final teve um "ancient cartography look and feel". O "Portal", que o substituiu em 2025, usa "rectangular menus" fáceis de escanear que "pull you out of the experience". A recepção do Edge of Fate foi "overwhelmingly negative". — [PCGamesN](https://www.pcgamesn.com/destiny-2/portal-problems-gdc-talk-director)
- No Destiny 2, o Director abre a qualquer momento e leva a qualquer destino em um passo. O Destiny 1 exigia ir à órbita e passar por duas telas de carregamento. Horários de eventos públicos passaram a aparecer no mapa. — [Game Developer](https://www.gamedeveloper.com/design/ux-enhancements-from-destiny-1-to-destiny-2)
- Bungie usou um **cursor livre** como forma principal de navegar menus no console, e isso foi elogiado. — [GamesRadar](https://gamesradar.com/destiny-2-menu); talk original: [GDC Vault "Tenacious Design and The Interface of Destiny"](https://gdcvault.com/play/1023107/Tenacious-Design-and-The-Interface)

**Mass Effect (1/2/Andromeda): mapa galáctico como menu**
- No ME1, o mapa era em grande parte um menu: o jogador move um cursor para escolher sistemas e planetas, com quatro níveis de detalhe (galáxia → cluster → sistema → planeta). — resumo de resultados de busca sobre [Codex Gamicus](https://gamicus.gamepedia.com/09:_The_Galaxy_Map) (fonte fan wiki, não oficial)
- No ME1, missões secundárias não apareciam no mapa: era preciso ler o destino em outro menu e depois procurá-lo no mapa. O ME2 passou a escrever no próprio mapa o título de **todas** as missões ativas ("information where and when you need it"). O custo foi um mapa às vezes lotado. — [That Game's UX](https://thatgamesux.com/mass-effect-2s-galaxy-map-offers-information-when-you-need-it)
- Andromeda usa um menu circular para escolher a seção e movimento horizontal entre seções. Críticos o chamaram de mal pensado e "overwhelming". — [Medium, Charlie Deets](https://medium.com/@charliedeets/thoughts-on-mass-effect-andromedas-user-experience-7e8d2a684928); [Twinfinite](https://twinfinite.net/features/mass-effect-andromedas-menus-look-rather-confusing/)

**Elite Dangerous: cockpit + painéis laterais + mapa galáctico**
- O cockpit, o radar e os painéis laterais ecoam o Elite de 1984. O Head of UI definiu o cockpit e os painéis laterais, e o resto da UI evoluiu a partir deles. — [UXmatters, entrevista com Louise McLennan](https://www.uxmatters.com/mt/archives/2015/09/an-interview-with-louise-mclennan-designer-of-elite-dangerous.php)
- O mapa galáctico (zoom e rotação) foi prototipado em Flash antes de ir para o jogo. Como não há bookmarks de planetas, jogadores usam os destaques do mapa como substituto. Ter de suportar teclado/mouse, controle, HOTAS e VR "kept controls from becoming overly complicated". — [UXmatters](https://www.uxmatters.com/mt/archives/2015/09/an-interview-with-louise-mclennan-designer-of-elite-dangerous.php)
- Críticas: depois de centenas de horas, jogadores ainda acham o mapa difícil de usar ("same type of camera model... since Super Mario 64"). A UI de mapas da expansão Odyssey gerou threads de reclamação. Um moderador sugeriu que o mapa destoa ("jarring") do resto do cockpit. — [Steam discussions](https://steamcommunity.com/app/359320/discussions/0/523083364935234323/?ctp=2); [Frontier forums](https://forums.frontier.co.uk/threads/interesting-and-maybe-promising-they-seem-to-realize-the-new-ui-is-bad.578267/)

**EVE Online: Photon UI, Overview**
- A Photon UI unificou botões, abas e cabeçalhos de janela "into a single, coherent style". Também trouxe fontes e regras de uso novas, uma biblioteca de cores "with a UX focus", transições de tela animadas e margem e altura de cabeçalho ajustáveis por janela. Janelas com "Light Background" ganharam controle de transparência próprio. — [EVE Online, Improving Photon UI](https://www.eveonline.com/news/view/improving-photon-ui)
- Itens de usabilidade: **Compact Mode** para janelas de combate, indicadores de redimensionamento que aparecem no hover da borda, scrollbar estática (sem expandir no hover), auto-escala com a resolução e **cores de segurança com mais contraste** para distinguir melhor. — [EVE Online](https://www.eveonline.com/news/view/improving-photon-ui)
- Overview (a lista tabular de tudo que está "no espaço"): várias Overviews abertas ao mesmo tempo, colunas (visibilidade, ordem, largura) salvas por aba e "Presets" renomeados para "Filters" para que o funcionamento fique mais claro. — [EVE Online](https://www.eveonline.com/news/view/improving-photon-ui)
- Rollout: opt-in (17%), depois opt-out, 91% de adoção e, por fim, a Photon como única UI (94%). Houve críticas ao tamanho grande da UI e à falta de tema escuro. Um jogador com necessidades de acessibilidade disse que ela "does not work for me at all". — [EVE forums](https://forums.eveonline.com/t/welcome-to-photon-ui-sisi/354885); [MMOBomb](https://mmobomb.com/news/eve-online-rolls-out-new-photon-ui)

**Stellaris / Endless Space 2: mapa galáctico + outliner**
- O Outliner (lista lateral direita de planetas, frotas e projetos) foi desenhado "almost a decade ago" para outra versão do jogo. A Console Edition o reorganizou em **abas reordenáveis** (Government, Ships, Politics, Structures), cada uma com notificações configuráveis. — [Paradox, Console Dev Diary #78](https://admin-forum.paradoxplaza.com/forum/developer-diary/stellaris-console-edition-development-diary-78-outliner-improvements.1803094)
- Dev diaries admitem que "the outliner needs some love" (#154, UX Design) e propõem torná-lo útil em fases diferentes do jogo (#314). — [Dev Diary #154](https://admin-forum.paradoxplaza.com/forum/developer-diary/stellaris-dev-diary-154-ux-design-in-stellaris.1244013/page-2); [#314](https://admin-forum.paradoxplaza.com/forum/developer-diary/stellaris-dev-diary-314-pi-in-the-sky-ideas.1599477/post-29150482)
- No mapa de Stellaris, recursos aparecem em branco quando não há estação e ficam verdes quando há. Esse estado codificado por cor diretamente no mapa é citado como bom feedback. — resumo de busca sobre [PC Gamer, "Why I love Stellaris' slick interface"](https://www.pcgamer.com/why-i-love-stellaris-slick-interface) (o corpo do artigo não carregou)
- Endless Space 2: UI "slick, good-looking, and... quick to use" para quem já conhece. — [PC Gamer](https://pcgamer.com/endless-space-2-review). Mas houve críticas de que a arte pesou mais que a usabilidade e de sistemas "three or four menus deep". — [PCWorld](https://www.pcworld.com/article/3199129/endless-space-2-review-mood-meets-4x-strategy.html). Um desenvolvedor disse que 4X "can easily become spreadsheets", então a UI precisa ser "really compelling". — [Destructoid](https://www.destructoid.com/reviews/review-endless-space-2/). Jogadores pediram que a lista de sistemas fosse um botão de primeiro nível. — [Amplitude forums](https://community.amplitude-studios.com/amplitude-studios/endless-space-2/forums/65-general/threads/21193-quality-of-life-interface-improvements?page=1)

**Homeworld: Sensors Manager e Tactical Overlay**
- O Sensors Manager é uma vista tática 3D em tela cheia aberta por hotkey (Espaço em Deserts of Kharak). Pode ser rotacionado e desenha **linhas de referência até um plano** para indicar altura e distância. O "movement disk" pode ser aberto de dentro dele. — [scifiinterfaces](https://scifiinterfaces.com/2016/10/04/dradis-console/); [Homeworld quick reference](https://homeworldremastered.neocities.org/download/pdf/referenc.pdf); [Gamepressure DoK](https://www.gamepressure.com/homeworlddesertsofkharak/the-interface/z48f3c)
- A tela principal do Homeworld 2 é modular: o jogador escolhe quais painéis aparecem. — [Manual HW2 (Scribd)](https://www.scribd.com/document/59400198/Manual)
- O Tactical Overlay é ligado e desligado com Caps Lock, e ações como alianças ficam em menus de clique direito sobre o nome do jogador. Um mod adicionou um modo ciclável (Tab) sem as esferas de área de efeito para reduzir a poluição visual. Uma discussão propôs ciclar entre "todas / só sensores / só armas / só status". — [Homeworld reference](https://homeworldremastered.neocities.org/download/pdf/referenc.pdf); [Tactical Overlay Upgrade mod](https://catalogue.smods.ru/archives/44418); [ModDB](https://www.moddb.com/games/shallow-space/images/tactical-overlay4)

**No Man's Sky: quick menu, mapa galáctico**
- Várias reformas de UI: NEXT 1.50 (HUD, quick menu e build menu melhorados, mapa com vários marcadores por sistema), Beyond 2.0 (mapa "more concise", com texto, ícones e navegação mais claros e mouse melhorado no PC), Origins 3.0 (UI revista) e Waypoint 4.0 (menu novo e redesenho do inventário). — [GameSpot Beyond](https://www.gamespot.com/articles/no-mans-sky-beyond-every-new-feature-and-change-in/1100-6469106/); [Waypoint update](https://www.nomanssky.com/waypoint-update/); [PCGamesN](https://www.pcgamesn.com/no-mans-sky/no-mans-sky-update-135)
- O quick menu ganhou ações contextuais, como trocar a nave principal quando atracado (3.3/4.6). — [resumo de patch notes via busca](https://www.nomanssky.com/expeditions-update/)
- Críticas à interface original estão em "No Man's Interface". — [The Escapist](https://www.escapistmagazine.com/no-mans-interface/)

**Starfield: star map e scanner (contraexemplo)**
- No starmap, apertar B dá zoom-out (planeta → sistema → galáxia), mas **sair** exige segurar B. O autor chama isso de "not very intuitive" e diz que acaba "rapidly zooming in and out". "Show me" não é explicado, e viajar exige hover, A e depois segurar X. O mapa é "hard-to-read" e é onde está a pior fricção. — [Kotaku](https://kotaku.com/starfield-release-menu-ui-starmap-inventory-xbox-review-1850797661)
- Menu principal com "so much visual noise that it immediately overwhelms". Pôr uma missão no mapa leva quatro passos. O HUD da nave tem "so many numbers and graphs" e abreviações. No inventário, itens equipados parecem iguais aos cabeçalhos de categoria. — [Kotaku](https://kotaku.com/starfield-release-menu-ui-starmap-inventory-xbox-review-1850797661)
- O mapa local foi chamado de "horrible blue mess". Jogadores reclamam de ficar presos ao scanner sem poder interagir em modo scan. Modders refizeram o mapa e a UI (StarUI). — [Yahoo/Kotaku](https://malaysia.news.yahoo.com/starfield-local-planet-map-horrible-200100700.html); [Steam](https://steamcommunity.com/app/1716740/discussions/0/3824174193413696350); [Kotaku](https://kotaku.com/help-i-m-trapped-in-starfield-s-menus-and-can-t-get-ou-1850797661)

**Outer Wilds: Ship Log (Map Mode / Rumor Mode)**
- O Ship Log guarda fragmentos de conhecimento como uma "ever-expanding web of 'rumours'". — [Edge via PressReader](https://www.pressreader.com/australia/edge/20190620/282278141843961)
- Em Rumor Mode, cada entrada é um **card** ligado a uma área ou conceito. "Curiosities" (grandes mistérios) podem aparecer maiores e com cor própria. A tecla secundária alterna entre Map Mode e Rumor Mode. — [Guia de modding New Horizons](https://nh.outerwildsmods.com/guides/ship-log); [Custom Ship Log Modes](https://outerwildsmods.com/mods/customshiplogmodes/)
- A lista do Ship Log é feita de "retângulos" (divisões), diferente da lista "flutuante" do Suit Log. — [Suit Log mod](https://outerwildsmods.com/mods/suitlog/)
- Intenção de design: nada de waypoint gigante, as pistas apontam o que investigar, e o time evita "explicit signs as much as possible". — [Mobius blog](https://www.mobiusdigitalgames.com/blog/the-intentionality-of-wandering)

**Kerbal Space Program: Map View + maneuver nodes**
- O Map View é um modo de tela secundário que projeta trajetórias de naves e corpos. Os controles da nave ficam travados ali, com exceção de algumas teclas, e uma setinha cinza embaixo abre o navball. — [KSP Wiki, Map View](https://wiki.kerbalspaceprogram.com/wiki/Map_View)
- O maneuver node é "a planned velocity change along an orbit", posto sobre a trajetória e arrastável. Arrastar com o foco no próprio node é difícil, e a wiki sugere um node temporário como âncora. — [KSP Wiki, Maneuver node](https://wiki.kerbalspaceprogram.com/wiki/Maneuver_node)
- O gizmo padrão é criticado por imprecisão, e mods como Precise Maneuver adicionam uma **janela numérica** paralela. No KSP2 ("maneuver plans"), jogadores reclamam de números ilegíveis. — [CurseForge Precise Maneuver](https://www.curseforge.com/kerbal/ksp-mods/precisemaneuver); [Gamepressure](https://www.gamepressure.com/newsroom/maneuver-node-in-ksp-2-explained/z851a1)

### Inferências
Descrições de layout abaixo são (conhecimento do pesquisador, não verificado nesta sessão):
- **Outer Wilds Map Mode**: mostra o sistema solar com os planetas em órbita. Navega-se planeta por planeta com as setas, e o painel de entradas do planeta selecionado abre ao lado. **Rumor Mode**: um quadro escuro de cards com fotos, ligados por setas que dizem "de onde veio a pista". Cards ainda não explorados aparecem com "?" e opacidade reduzida. Entradas novas recebem um marcador "!" até serem lidas. É o mapa de conhecimento mais diretamente transferível para "Notas + Kháos".
- **FTL**: o mapa de setor é um grafo de nós ligados por saltos, com uma frente de "rebeldes" avançando como uma mancha vermelha. A tela da nave é uma planta baixa com salas e painéis de sistemas em barras segmentadas na base. É uma UI densa, legível e quase sem decoração.
- **Dyson Sphere Program**: o "Starmap" de planetas e estrelas tem painel de detalhes lateral, e o "cosmic map" leva ao zoom contínuo do planeta à galáxia.
- **Everspace 2**: menus em abas com cantos chanfrados (corte diagonal) e cor de destaque única, estilo HUD de combate.
- **Hardspace: Shipbreaker**: o scanner destaca partes da nave por categoria de cor sobre o mundo. É um modo-lente que muda a camada de informação sem trocar de tela.
- **Observation**: a UI é a da IA SAM. O jogador "pula" entre câmeras e sistemas da estação por um mapa esquemático. Interface com scanlines e boot de terminal, tudo diegético.
- **Mass Effect**: o mapa galáctico é aberto num pedestal holográfico. Cada nível de zoom tem o mesmo gesto (selecionar → entrar) e "voltar" faz zoom-out até a galáxia.

## 2. Mapas como navegação principal: zoom semântico, seleção, painéis de info e "voltar"

### Takeaway
O padrão vencedor é uma **pilha de escalas com um gesto só**: selecionar/entrar faz zoom-in, voltar/Esc faz zoom-out um nível, e cada nível mostra só os rótulos daquela escala. Por cima ficam dois elementos fixos: uma lista lateral (outliner/overview) como alternativa textual e rápida ao mapa, e um painel de detalhes contextual do objeto selecionado. Separar "voltar um nível" de "sair do mapa" com o mesmo botão (Starfield) é um erro documentado.

### Cited Findings
- O Mass Effect 1 tem quatro níveis de detalhe no mapa, com cursor para selecionar. — [Codex Gamicus via busca](https://gamicus.gamepedia.com/09:_The_Galaxy_Map)
- No Starfield, B faz zoom-out por nível, mas sair exige segurar B. Isso leva a zoom-in e zoom-out acidental e é "not very intuitive". — [Kotaku](https://kotaku.com/starfield-release-menu-ui-starmap-inventory-xbox-review-1850797661)
- ME2: rotular as missões ativas diretamente no mapa evitou o vai e vem entre menu e mapa. O custo foi poluição visual. — [That Game's UX](https://thatgamesux.com/mass-effect-2s-galaxy-map-offers-information-when-you-need-it)
- O Director do Destiny precisou mostrar "past and future progress" e "dependencies between activities". O menu puro venceu em eficiência e perdeu em senso de lugar. — [PCGamesN](https://www.pcgamesn.com/destiny-2/portal-problems-gdc-talk-director)
- EVE mantém a Overview, uma lista tabular filtrável e com colunas por aba, como alternativa ao espaço 3D. Já permite várias Overviews simultâneas. — [EVE Online](https://www.eveonline.com/news/view/improving-photon-ui)
- O Sensors Manager do Homeworld usa linhas de projeção até um plano de referência para dar leitura de profundidade em tela 2D. — [scifiinterfaces](https://scifiinterfaces.com/2016/10/04/dradis-console/)
- Em Dead Space, o mapa holográfico 3D "failed to aid player navigation" e foi preciso criar um "locator" (uma linha guia no espaço). Ou seja, o mapa bonito não basta, é preciso um atalho direto para o destino. — [Slideshare, Immersion through UI](https://www.slideshare.net/slideshow/game-design-2-lecture-7-immersion-through-ui-slideshare/27866402)
- Elite: jogadores improvisam bookmarks com os destaques do mapa porque não há favoritos. — [UXmatters](https://www.uxmatters.com/mt/archives/2015/09/an-interview-with-louise-mclennan-designer-of-elite-dangerous.php)

### Inferências (mapeamento para o COSMOS)
- **Firmamento = pilha de escalas.** Níveis: Firmamento (todos os Universos como galáxias e constelações) → Universo (sistemas estelares do grupo) → Sistema Estelar (estrela + planetas-documentos) → Planeta (documento aberto). Enter ou duplo clique entra, Esc ou Backspace sobe **exatamente um nível**, e sair do mapa é outra tecla (ex.: `G` alterna Firmamento/Notas). Um breadcrumb de escala no topo (ex.: "Firmamento › Universo Trabalho › Sistema Cosmos › CLAUDE.md") permite pular níveis com um clique. Rótulos semânticos por nível: no Firmamento só nomes de Universos e contagens; nomes de sistemas aparecem ao entrar no Universo; nomes de documentos só no Sistema.
- **Outliner obrigatório ao lado do mapa** (Stellaris/EVE): lista dobrável à direita com abas reordenáveis (Sistemas, Argonautas ativos, Kháos, Fios recentes) e um contador de notificação por aba. Isso dá ao mapa uma alternativa acessível por teclado e leitor de tela. Cada item da lista e cada corpo no mapa fazem a mesma seleção, sincronizada (hover em um realça o outro).
- **Painel de detalhes contextual** que desliza da borda do lado oposto ao outliner. É a "ficha" do sistema ou planeta: metadados, últimos Argonautas que o tocaram, ações primárias. Assim o mapa nunca fica coberto por modal.
- **Marcadores no próprio mapa** (ME2/Destiny): o Fio de Ariadne dourado é desenhado como linha ligando o último ponto de trabalho ao Sistema atual, e os Argonautas ativos aparecem como pequenas naves orbitando o sistema onde estão escrevendo. Para evitar a poluição do ME2, os rótulos ficam limitados ao nível de zoom atual e há uma tecla para ciclar camadas (padrão Homeworld: "todas / só agentes / só Fio / só pendências").
- **"Locator" do Dead Space → "Rumo" do COSMOS**: busca (Ctrl+K) que, além de abrir o documento, anima a câmera até ele no mapa. O mapa ensina a geografia, e a busca garante a velocidade.
- **Favoritos fixáveis** (lacuna do Elite): estrelas "ancoradas" no Firmamento com hotkeys 1–9.

### Gaps
- Não encontrei documentação primária sobre zoom semântico no Stellaris (em que níveis os rótulos somem) nem sobre o Map Mode do Outer Wilds. O fórum da Paradox (#154) devolveu erro 500.
- Não verifiquei por fonte a navegação do Director (hover em planeta → painel de atividades) nem o mapa estelar do Dyson Sphere Program.

## 3. Formas de botões, abas, listas, tooltips, notificações e animação

### Takeaway
A personalidade vem de poucos elementos **consistentes**: um único estilo de botão, aba e cabeçalho (lição da Photon), uma cor de destaque com significado, formas angulares e cantos chanfrados ou colchetes em vez de pílulas, retículos de seleção em vez de "card ativo" e animação de transição ligada à escala (zoom/warp) em vez de decorativa. Toda ação "segurar para confirmar" ou escondida tem custo de descoberta.

### Cited Findings
- Photon UI: um só estilo para botões, abas e cabeçalhos. Transições animadas "to support the sci-fi feel". Densidade ajustável (margens e cabeçalho por janela, Compact Mode). Transparência controlável por janela. — [EVE Online](https://www.eveonline.com/news/view/improving-photon-ui)
- Destiny 2 divide barras de vida em terços para dar pontos de referência de leitura e remove números quando um ícone responde melhor à pergunta do jogador. — [Game Developer](https://www.gamedeveloper.com/design/ux-enhancements-from-destiny-1-to-destiny-2)
- Starfield: "segurar" para sair e "hard press" para abrir o menu completo foram considerados confusos. — [Kotaku](https://kotaku.com/starfield-release-menu-ui-starmap-inventory-xbox-review-1850797661)
- Dead Space mostra só 3 ou 4 informações por vez. O autor recomenda manter esse número baixo em UIs diegéticas. A Risk of Rain 2 mantém uma lista tradicional como reforço de acessibilidade para a informação diegética. Stray combina cor com rótulo e ícone (cor sozinha não basta). — [Indieklem, The Diegetic Dilemma](https://indieklem.substack.com/p/19-the-diegetic-dilemma-benefits)
- Pip-Boy (Fallout 3) pausa o jogo e o Model 2000 (Fallout 76) não, e isso muda o ritmo. Animações de UI diegética podem deixar o uso mais lento. — [Indieklem](https://indieklem.substack.com/p/19-the-diegetic-dilemma-benefits)
- Homeworld tem overlay ligado por tecla única (Caps Lock) e camadas cicláveis (Tab) para reduzir poluição. — [Homeworld reference](https://homeworldremastered.neocities.org/download/pdf/referenc.pdf); [mod](https://catalogue.smods.ru/archives/44418)

### Inferências (catálogo de formas para o COSMOS; descrições de jogos = conhecimento do pesquisador, não verificado)
- **Retículo de seleção (EVE, Elite, Homeworld)**: no lugar do fundo realçado, o item selecionado no mapa ou na lista ganha quatro cantoneiras em "L" (colchetes de mira) que se fecham sobre ele em cerca de 120 ms. Isso serve também como **anel de foco do teclado**, com contraste alto em verde #7cf2a0 e borda de 2 px. É a mesma forma para mouse e Tab, o que resolve foco visível com personalidade.
- **Botões chanfrados (Everspace, Elite)**: retângulos com um canto cortado a 45° (clip-path). A ação primária é preenchida em verde e a secundária só tem contorno. Ações perigosas usam um corte invertido mais vermelho. Isso substitui as pílulas. Ícones sempre têm rótulo de texto ao lado.
- **Abas como "frequências" (Stellaris, EVE)**: abas em linha com sublinhado que desliza e contador numérico. São reordenáveis e lembram o estado por tela.
- **Painel holográfico (Elite)**: painéis laterais com leve perspectiva e cabeçalho fino com código ("SIS-04 · COSMOS"). O vidro tem blur moderado e opacidade mínima de ~85% sob o texto para manter contraste AA. Usar perspectiva 3D só no estado de repouso, nunca no texto em edição.
- **Faixa de status tipo "top bar" (Stellaris)**: uma barra fina no topo com recursos-chave, como nº de docs, Argonautas ativos, itens no Kháos e estado do Fio. Cada um é clicável e leva ao lugar certo.
- **Notificações como "sinais" (Stellaris, NMS)**: ícones quadrados empilhados à direita do topo, cada um com borda de cor por tipo. Clicar leva ao objeto no mapa. Expiram ou podem ser dispensados com um atalho. Nada de toasts centrais que bloqueiam.
- **Hold-to-confirm** (NMS, Destiny): anel que se preenche só para ações destrutivas (apagar Sistema, limpar Kháos). Sempre com alternativa de teclado (Shift+Enter) e um texto que diz "segure" e quanto tempo falta. Nunca usar para sair ou navegar (lição do Starfield).
- **Menu radial (ME Andromeda, NMS quick menu)**: só como quick menu de ações do objeto sob o cursor (Espaço ou clique direito), com até 6 fatias, cada uma com rótulo e atalho numérico. Precisa de uma lista linear equivalente para teclado e leitor de tela. Evitar radial como navegação principal (Andromeda foi criticado).
- **Animações ligadas à semântica**: (a) **warp** no zoom entre escalas, com streaks radiais de 250–400 ms só nas mudanças de nível; (b) **boot sequence** do painel de Argonauta ao conectar um agente (linhas de log aparecendo); (c) **scanline/varredura** como estado de carregamento ou indexação, uma faixa que percorre o painel e substitui spinners. Com `prefers-reduced-motion`, todas viram crossfade de 100 ms ou corte seco.
- **Lente de varredura (Shipbreaker, Starfield scanner, NMS)**: uma tecla (ex.: `S`) muda a camada de informação **sobre a mesma tela**, colorindo planetas por estado (desatualizado, editado por agente, órfão, com links quebrados). A interação continua possível no modo lente, ao contrário do Starfield.

### Gaps
- Não obtive fonte primária sobre as formas exatas de botões em Everspace 2, Elite (holo-panels) ou NMS. O Game UI Database e o Interface In Game não foram consultados nesta sessão por limite de chamadas. Vale verificar lá antes de citar.

## 4. Padrões criticados por usabilidade e como evitá-los num app de produtividade

### Takeaway
As críticas se repetem: ruído visual e números demais (Starfield), profundidade de menus (Endless Space 2, Starfield), ações escondidas atrás de "segurar" ou gestos não ensinados (Starfield, KSP), arte acima da usabilidade (ES2), câmera 3D difícil (Elite) e uniformidade sem alma que tira o senso de lugar (Destiny Portal). Para o COSMOS, o equilíbrio é **o mapa como identidade + lista e teclado como caminho rápido**, nunca um só.

### Cited Findings
- Starfield: ruído visual, abreviações, itens equipados iguais a cabeçalhos, quatro passos para pôr missão no mapa, segurar para sair. — [Kotaku](https://kotaku.com/starfield-release-menu-ui-starmap-inventory-xbox-review-1850797661)
- Endless Space 2: arte acima da intuição e sistemas "three or four menus deep". — [PCWorld](https://www.pcworld.com/article/3199129/endless-space-2-review-mood-meets-4x-strategy.html)
- Elite: câmera 3D do mapa difícil mesmo para veteranos. — [Steam](https://steamcommunity.com/app/359320/discussions/0/523083364935234323/?ctp=2)
- KSP: o gizmo de arrasto é impreciso e os números são ilegíveis. Mods adicionam uma janela numérica. — [Gamepressure](https://www.gamepressure.com/newsroom/maneuver-node-in-ksp-2-explained/z851a1); [Precise Maneuver](https://www.curseforge.com/kerbal/ksp-mods/precisemaneuver)
- EVE Photon: UI grande demais, falta de tema escuro e um jogador com necessidades de acessibilidade excluído. Houve resposta com Compact Mode, escala automática e contraste de cores de segurança. — [EVE forums](https://forums.eveonline.com/t/welcome-to-photon-ui-sisi/354885); [EVE Online](https://www.eveonline.com/news/view/improving-photon-ui)
- Destiny Portal: menus retangulares eficientes, mas sem alma. Bungie já sabia disso em 2016. — [PCGamesN](https://www.pcgamesn.com/destiny-2/portal-problems-gdc-talk-director)
- Diegético em excesso gera carga cognitiva, lentidão por animação e custo de acessibilidade. — [Indieklem](https://indieklem.substack.com/p/19-the-diegetic-dilemma-benefits)

### Inferências (regras de projeto para o COSMOS)
1. **Dois caminhos para tudo**: cada destino do mapa existe também numa lista (outliner) e na paleta de comandos (Ctrl+K). O mapa é orientação, não obrigação.
2. **Câmera 2.5D, não 3D livre**: o Firmamento usa pan e zoom em 2D com profundidade sugerida (parallax de nebulosas). Sem rotação orbital livre, evitando o problema do Elite. Linhas de projeção (Homeworld) só se houver eixo Z de verdade.
3. **Voltar = um nível, sempre a mesma tecla**: Esc sobe uma escala, e o breadcrumb permite saltos. Nenhuma navegação usa "segurar".
4. **Profundidade máxima de 2**: tela → painel. Configurações (Aparência) ficam numa única tela com seções âncoradas, sem sub-sub-menus.
5. **Densidade ajustável** (Photon): "Confortável/Compacto" globais e escala de UI. Texto de leitura em Notas nunca fica sobre vidro translúcido: o editor tem fundo sólido navy.
6. **Cor nunca sozinha**: estados (verde = ativo, azul = info, dourado = só Fio) sempre com ícone ou rótulo. O dourado não aparece em nenhum outro lugar, para que o Fio "salte".
7. **3–4 informações por objeto no mapa** (Dead Space): nome, estado, nº de docs e último toque de agente. O resto fica no painel de detalhes.
8. **Decoração não funcional limitada**: cantoneiras, códigos de cabeçalho e scanlines só onde marcam estado (seleção, carregamento, foco). Fundo animado pausável.
9. **Ensinar gestos**: dicas de tecla visíveis no rodapé de cada tela (estilo "prompt bar" de console: `Enter entrar · Esc voltar · S varredura · Espaço ações`). É a solução para o "show me" sem explicação do Starfield.
10. **Preservar o senso de lugar** (Director): Início não deve ser um dashboard de cards. Deve ser uma "ponte" com o Fio de Ariadne no centro (onde parei), os Sistemas recentes como destinos clicáveis num mini-mapa e os Argonautas em voo.

### Gaps
- Não encontrei estudos quantitativos de usabilidade (testes com usuários) para nenhum desses jogos, só críticas de imprensa e fóruns.
- Não consultei o Game UI Database nem o Interface In Game diretamente, nem talks GDC específicas de EVE, Stellaris ou Elite (ex.: talks da CCP sobre a nova HUD/"HUD, Sweat & Tears" — [EVE](https://www.eveonline.com/de/news/view/hud-sweat-and-tears) — encontrada, não lida).

## Apêndice de mapeamento rápido (Inferências): tela do COSMOS → padrões

| Tela COSMOS | Padrão principal | Origem |
|---|---|---|
| **Início** | "Ponte": Fio de Ariadne em destaque, destinos recentes como mini-mapa, top bar de recursos, sinais à direita | Destiny Director, Stellaris top bar/notificações |
| **Firmamento** | Pilha de escalas com Enter/Esc, breadcrumb de escala, rótulos por nível, outliner com abas, warp entre níveis, camadas cicláveis | ME1/ME2, Stellaris, Homeworld, Starfield (contraexemplo) |
| **Sistema Estelar** | Mapa do sistema + painel de detalhes lateral, lente de varredura por estado, retículo de seleção, Argonautas orbitando | Outer Wilds Map Mode, Shipbreaker/NMS scanner, EVE |
| **Notas** | Modo alternativo "Rumor": grafo de cards ligados por setas de origem, "?" para notas-esboço, "!" para não lidas; editor com fundo sólido | Outer Wilds Rumor Mode |
| **Kháos** | Nebulosa como inbox: itens soltos flutuando (lista "flutuante" do Suit Log), triagem por teclado que "condensa" o item em um Sistema | Outer Wilds Suit Log vs Ship Log; FTL mapa de setor |
| **Argonautas** | Tabela tipo Overview (colunas e filtros salvos por aba, várias vistas), boot sequence ao conectar, status com cor + ícone | EVE Overview/Photon |
| **Aparência** | Densidade (Compacto), escala de UI, transparência de painéis, movimento reduzido, contraste | EVE Photon |
| **CLI** | Terminal com scanline sutil e prompt bar de atalhos; comandos espelham as ações do mapa | Observation (terminal diegético), Homeworld hotkeys |
