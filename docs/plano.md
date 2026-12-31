# COSMOS · Plano

> **κόσμος (kósmos):** ordem, mundo bem arranjado. O oposto é **Χάος (Kháos)**.
> _Toda ideia nasce no Caos. O Cosmos é a ordem que você dá a ela._

| Versão | Data       | Mudança                                                                                                                                                                              |
| ------ | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1.0    | 02/12/2026 | Projeto reiniciado. Mesma visão do COSMOS v0 ([arquivo](legacy/README.md)), com arquitetura nova: núcleo único em TypeScript, Web e Desktop com a mesma interface, sem daemon no MVP |
| 1.1    | 30/12/2026 | Segurança vira prioridade 0 ([ADR 0005](adr/0005-seguranca-prioridade-zero.md)) · marco S0 antes do M1 · revisão completa, decisões em aberto e ideias novas (§10)                   |

Este documento é curto de propósito. Decisões com contexto e alternativas ficam nas
[ADRs](adr/); aqui fica o que é, como funciona e em que ordem será feito.

---

## 1. Visão

O COSMOS tem dois pilares que usam **os mesmos arquivos Markdown**:

1. **Conhecimento (PKM):** notas em Markdown, compatíveis com cofres do Obsidian, com uma
   interface única, personalizável e animada em nível Awwwards.
2. **Memória de projeto:** Claude Code, Codex, Hermes Agent e qualquer cliente MCP leem e
   atualizam a memória de um projeto. A próxima sessão, de qualquer agente, começa sabendo
   onde a anterior parou, com contexto compacto (o **Fio de Ariadne**).

```mermaid
flowchart LR
    subgraph Agentes
      CC["Claude Code"] & CX["Codex"] & HA["Hermes Agent"]
    end
    Agentes -->|"hooks / MCP"| CLI["cosmos (CLI)"]
    CLI --> CORE["@cosmos/core"]
    APP["Interface (Web e Desktop)"] --> CORE
    CORE --> VAULT[("Vault em Markdown")]
```

## 2. Requisitos fixos

| #   | Requisito                                                                                                                                                        |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| R1  | Plataformas: **Web e Desktop**. Nada de mobile                                                                                                                   |
| R2  | Desktop **sem Electron**: Tauri 2 com o WebView do sistema (instalador de poucos MB)                                                                             |
| R3  | Web e Desktop usam **a mesma interface** e **o mesmo núcleo** de regras                                                                                          |
| R4  | **Markdown-first:** notas e memória legíveis sem o COSMOS instalado                                                                                              |
| R5  | **Local-first:** funciona offline e sem conta. **Sem telemetria**                                                                                                |
| R6  | Memória **independente de fornecedor de IA**                                                                                                                     |
| R7  | **Nunca sobrescreve em silêncio** um arquivo editado fora do COSMOS: compara revisão e preserva a versão do usuário                                              |
| R8  | **Nada é criado dentro de repositórios de código** sem opt-in por projeto                                                                                        |
| R9  | Segredos nunca chegam ao Markdown, aos logs nem ao índice                                                                                                        |
| R10 | Personalização profunda (temas, fontes, movimento, layout) sem comprometer acessibilidade: `prefers-reduced-motion` e o modo **Ataraxia** desligam toda animação |
| R11 | Código próprio sob **MIT**; dependências e assets mantêm suas licenças                                                                                           |
| R12 | **Segurança é a prioridade 0** ([ADR 0005](adr/0005-seguranca-prioridade-zero.md)): item P0 aberto bloqueia funcionalidade nova na mesma área                    |

## 3. Princípios

| Princípio                    | Na prática                                                                                           |
| ---------------------------- | ---------------------------------------------------------------------------------------------------- |
| **Segurança primeiro**       | Toda entrada é não confiável, inclusive a memória já gravada. Na dúvida, não grava e avisa           |
| Uma regra, um lugar          | Toda regra de negócio vive em `@cosmos/core`. Interface e CLI só chamam                              |
| O arquivo é a verdade        | O Markdown no vault é a fonte. Índices são descartáveis e reconstruíveis                             |
| Degradação honesta           | Sem hook, sem resumo do agente ou sem Git, a memória registra o que é verificável e não inventa nada |
| Evidência antes de afirmação | "Testado" só com comando de teste que passou; o que o agente só afirma aparece como não verificado   |
| Desempenho primeiro          | A edição nunca espera animação nem rede. Animação é camada, não bloqueio                             |
| Pequeno e auditável          | Poucas dependências, versões com pelo menos 14 dias (`minimumReleaseAge`)                            |

### 3.1 Segurança: prioridade 0

O COSMOS é a ponte entre vários agentes e os arquivos do usuário. O que um agente grava, todos os
outros leem. Cada ameaça tem um controle e um teste que tenta quebrá-lo.

| Ameaça                                                                                                                    | Exemplo                                                                           | Controle                                                                             | Marco  |
| ------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ------ |
| **Segredo gravado**                                                                                                       | Senha na saída de um comando vai para o log e para o próximo agente               | Filtro por campo e por valor antes de qualquer gravação; `<private>`; `cosmos audit` | S0, M1 |
| **Memória envenenada** ([OWASP ASI06](https://genai.owasp.org/agentic-applications-2026/asi06-memory-context-poisoning/)) | Um README malicioso faz o agente registrar "rode este script"; toda sessão recebe | Contexto entregue como dado, com origem; quarentena; aprovação do usuário            | S0, M1 |
| **Gravação fora do vault**                                                                                                | Link simbólico leva a escrita para outra pasta                                    | Destino resolvido e contido na raiz                                                  | S0     |
| **Leitura por outro usuário**                                                                                             | Eventos com prompts legíveis no computador compartilhado                          | Pastas `0700` e arquivos `0600`                                                      | S0     |
| **Execução de programa trocado**                                                                                          | `git.exe` dentro do repositório aberto                                            | `git` por caminho absoluto, tempo limite, sem shell                                  | S0     |
| **Perda ou troca de dados**                                                                                               | Queda no meio da escrita, trava roubada, relógio errado                           | Log que se recupera, trava com dono, revisão esperada                                | S0     |
| **Página web acessa o painel**                                                                                            | Um site chama `127.0.0.1:47110`                                                   | Checagem de `Host` e `Origin`, token de sessão, só leitura por padrão                | M3     |
| **Conteúdo ativo na interface**                                                                                           | HTML numa nota, `url()` num tema                                                  | Sem HTML bruto, CSP na Web, temas só com valores                                     | S0, M3 |
| **Cadeia de suprimentos**                                                                                                 | Pacote ou skill comprometido                                                      | Versões fixas com 14 dias, actions por hash, varredura no CI                         | S0     |
| **Instalador altera demais**                                                                                              | `cosmos install` estraga a configuração do agente                                 | Diff, confirmação, backup, desfazer                                                  | M1     |

**Portão de segurança**, para concluir qualquer marco: nenhum P0 aberto, um teste hostil por
ameaça da área, `pnpm audit` limpo e varredura de segredos limpa. As regras ficam na
[ADR 0005](adr/0005-seguranca-prioridade-zero.md).

## 4. Arquitetura

### 4.1 Módulos

| Caminho         | O que é                                                                                 | Roda em                  |
| --------------- | --------------------------------------------------------------------------------------- | ------------------------ |
| `packages/core` | Regras: notas, links, blocos gerenciados, resolução de projeto, eventos, Fio de Ariadne | Navegador, WebView, Node |
| `packages/ui`   | Design system Espectral, motor de temas, preferências de movimento                      | Navegador, WebView       |
| `apps/web`      | Interface React 19 + Vite. É publicada na Web **e** embutida no Desktop                 | Navegador, WebView       |
| `apps/desktop`  | Casca Tauri 2 (Rust mínimo): janela, acesso a arquivos, atualizações                    | Windows, macOS, Linux    |
| `apps/cli`      | `cosmos`: hooks e servidor MCP para os agentes; empacotado num arquivo só               | Node 22+                 |

Detalhes e alternativas: [ADR 0001](adr/0001-stack.md) e [ADR 0002](adr/0002-nucleo-unico-sem-daemon.md).

### 4.2 Onde ficam os dados

```text
VAULT (do usuário, pode ir para a nuvem)         padrão: Documentos/COSMOS/
├── Universos/<Universo>/...                      notas comuns
├── Projetos/<Projeto>/                           memória de projeto (§5)
└── .cosmos/
    ├── vault.json                                id e versão do vault
    ├── appearance.json                           preferências de aparência
    ├── themes/*.json                             temas do usuário
    └── snippets/*.css                            CSS do usuário (opt-in)

DADOS INTERNOS (não sincronizar)                  diretório de dados do app
├── projects/<id>/events/AAAA-MM.jsonl           log de eventos, só acrescenta, um arquivo por mês
├── projects/<id>/events/keys.json               chaves recentes (idempotência)
├── projects/<id>/checkpoints/<leitor>.json      até onde cada leitor já leu
├── bindings.json                                 vínculos pasta/Git → projeto (caminhos absolutos ficam aqui)
└── locks/                                        trava de escrita por projeto
```

- **Sem daemon no MVP.** Cada chamada do `cosmos` (um hook, por exemplo) lê, decide, grava e
  termina. Escritas concorrentes são serializadas por uma **trava por projeto** e protegidas
  por **revisão esperada** (hash do conteúdo): se o arquivo mudou desde a leitura, nada é
  sobrescrito (R7).
- **Escrita atômica:** arquivo temporário na mesma pasta, `fsync`, rename. Com nova tentativa
  quando o Windows segura o arquivo (antivírus, editor).
- **Web:** o vault é uma pasta escolhida pelo usuário (File System Access API) ou, sem ela,
  o armazenamento do navegador (OPFS), com exportação e importação.

### 4.3 Interface e personalização

- **Temas** são conjuntos de tokens CSS (`--bg`, `--accent`, `--font-body`...). Os embutidos
  são **Nyx** (escuro, cores de linhas de emissão reais) e **Hēmérā** (pergaminho e tinta).
  Temas do usuário são JSON validados: mudam cores e fontes, nunca injetam regras CSS.
- **Movimento** é um controle de 0 a 1 multiplicado em todas as durações. Em 0 é o modo
  **Ataraxia**; `prefers-reduced-motion` força 0.
- **Snippets CSS** do usuário, como no Obsidian, desligados por padrão.
- **Animações:** CSS + View Transitions para navegação; **Motion** (MIT) para interface;
  **Canvas 2D / WebGL (three.js)** para o Firmamento e fundos. GSAP só depois de revisar a
  licença (gratuita, mas não OSI).
- **Orçamento de desempenho:** interface interativa em < 1 s; 60 fps no Firmamento com
  5.000 nós num notebook com GPU integrada; animação nunca bloqueia digitação.

## 5. Memória de projeto

### 5.1 Documentos

Cada projeto é uma pasta no vault com Markdown legível:

| Arquivo                                     | Conteúdo                                                                                      |
| ------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `context.md`                                | **Fio de Ariadne:** estado atual consolidado, curto (orçamento de tokens)                     |
| `requirements.md`                           | Requisitos `R-001…` com critérios de aceitação                                                |
| `decisions.md`                              | **Nómoi:** decisões imutáveis `N-001…`; mudar de ideia cria uma nova que substitui a anterior |
| `progress.md`                               | Estado por item, com evidência (testes, commits)                                              |
| `tasks.md`                                  | Tarefas `T-001…` com estado e dependências                                                    |
| `sessions/AAAA-MM-DDTHHMM-<agente>-<id>.md` | O que cada sessão fez; sem transcrição integral                                               |

O COSMOS reescreve só os **blocos gerenciados** (`<!-- cosmos:begin section=… -->`). O texto
fora deles é do usuário e fica intacto byte a byte (já implementado em `core/blocks.ts`).

### 5.2 Fluxo de uma sessão

```mermaid
sequenceDiagram
    participant A as Agente (hook)
    participant C as cosmos
    participant V as Vault
    A->>C: SessionStart (cwd)
    C->>C: resolve projeto (pasta, Git, manifesto opcional)
    C-->>A: Fio de Ariadne (≈ 800–1.500 tokens)
    A->>C: prompts, arquivos alterados, testes, commits
    C->>C: grava eventos (idempotentes)
    A->>C: SessionEnd (ou resumo via MCP)
    C->>V: projeta sessão, progresso, tarefas e contexto
```

- **Turno ≠ sessão:** o fim de uma resposta (`Stop`) nunca encerra a sessão. Sessão sem
  encerramento confirmado vira **interrompida**, com o que for verificável.
- **Resolução de projeto** (implementada em `core/project/resolve.ts`): escolha explícita >
  manifesto opcional > pasta vinculada mais específica > commit raiz do Git > remote. Sinais
  fortes que discordam = **pergunta ao usuário**; nada é gravado até a resposta. Nunca cria
  projeto na home, em Downloads, em Documentos ou na raiz do disco.
- **Resumo:** o agente envia um resumo estruturado (MCP `cosmos_close_session`) quando pode;
  regras determinísticas sempre rodam; IA local é opcional e desligada.
- **Primeiro pedido** do projeto é guardado (com filtro de segredos); transcrição completa é
  opcional e desligada.

### 5.3 Integrações (Argonautas)

Objetivo: trocar de agente no meio do projeto (por exemplo, quando a cota do Claude acaba) e
só dizer _"continua o projeto"_ no Codex, no Antigravity ou no OpenCode com GLM/DeepSeek,
**sem `/` e sem colar contexto**. Desenho completo em [integrações](integracoes.md) e
[ADR 0004](adr/0004-integracao-automatica-por-harness.md).

- **Integramos harnesses, não modelos:** DeepSeek e GLM rodam dentro de Claude Code,
  OpenCode, Kilo Code, Cline etc.
- **Camadas, todas no nível do usuário:** hooks (contexto no início e eventos a cada turno),
  bloco nas instruções globais (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`), skill
  `cosmos-memory` ativada pela descrição, MCP com 6 ferramentas e plugin onde existir.
- **CLI como interface universal:** qualquer agente que execute shell consegue usar
  `cosmos context` e `cosmos record`.
- **Gravação a cada turno:** prompt, lista de tarefas do agente, arquivos, testes e commits
  atualizam o `context.md` sem esperar o fim da sessão, que pode não vir.
- **Instalação:** `cosmos install <harness>` com diff, backup e desfazer; no Claude Code e no
  Antigravity, também como plugin.
- Adaptadores escritos a partir de **payloads reais** (spike S2), nunca de suposições.

## 6. Conhecimento (PKM)

- Notas Markdown com frontmatter YAML, `[[wikilinks]]`, `![[embeds]]`, `#tags`
  (leitura já implementada em `core/notes/note.ts`).
- Abrir um cofre do Obsidian **sem reformatar nada**: round-trip byte a byte.
- Editor CodeMirror 6 com prévia ao vivo; busca local; backlinks.
- **Firmamento:** grafo das notas como céu (2D padrão, 3D opcional).
- Vocabulário do produto: **Kháos** (caixa de entrada), **Universos** (pastas de topo),
  **Astros** (notas), **Constelações** (coleções), **Telescópio** (busca), **Oráculo**
  (paleta de comandos), **Anámnēsis** (revisão espaçada), **Kátoptron** (espelho opcional
  dos projetos em outra pasta).

## 7. Roadmap

| Marco                              | Entrega                                                                                                                                                                                                                                                                                                                           | Critério de pronto                                                                                                                  | Estado                |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| **M0 · Fundação**                  | Monorepo pnpm/Turbo · CI 3 SOs · `core` (blocos, notas, resolução) · `ui` (temas, movimento) · Web e Desktop com a mesma interface · CLI com `where` e captura do S2                                                                                                                                                              | Build e testes verdes nos 3 SOs; Web abre; Desktop compila                                                                          | ✅                    |
| **S0 · Segurança e base**          | Itens P0 e P1 da §10.1 · envelope de contexto com origem · varredura de segredos no CI · `SECURITY.md` · S2 atualizado                                                                                                                                                                                                            | Um teste por falha, que falhava antes e passa agora; portão de segurança (§3.1) nos 3 SOs                                           | ⏳ **próximo**        |
| **M1 · Memória MVP (Claude Code)** | Vault e layout do projeto · vínculos · filtro de segredos · log de eventos · projetor Markdown · Fio de Ariadne atualizado a cada turno · `cosmos hook`, `context`, `record`, `close` · `cosmos install claude-code` · **plugin do Claude Code** (hooks + skill + instruções) · **privacidade e tentativas que falharam** (§10.3) | _"Abro o Claude Code num repositório, trabalho e fecho. No dia seguinte ele sabe onde parou, sem eu colar nada."_                   | depende do S0 e do S2 |
| **M2 · MCP e mais agentes**        | `cosmos mcp` (6 ferramentas) · resumo do agente · **Codex** · **Antigravity** (plugin) · **OpenCode** (GLM, DeepSeek...) · **histórico, validade e importação** (§10.3)                                                                                                                                                           | Cota do Claude acaba no meio → Codex com _"continua o projeto"_ → Antigravity → OpenCode → Claude, sem `/`, sem duplicar nem perder | —                     |
| **M3 · PKM v0**                    | Abrir vault (Desktop: pasta; Web: FS Access/OPFS) · editor · links e backlinks · busca · **painel de projetos** (design em `design.md`) · Kilo Code, Cline, Crush, Hermes Agent                                                                                                                                                   | Round-trip de cofre Obsidian sem perda, na Web e no Desktop                                                                         | —                     |
| **M4 · Identidade**                | Firmamento 2D/3D · transições · Big Bang · editor de temas · snippets CSS · fontes próprias (OFL) · **todas as animações do CLI fluidas** ([cli.md §8](cli.md))                                                                                                                                                                   | 60 fps com 5k nós; CLI a 60 fps (mínimo 30) sem piscar; Ataraxia desliga tudo; alternativa acessível em lista                       | —                     |
| **M5 · Distribuição**              | Instaladores (NSIS/MSI, DMG, deb/rpm/AppImage) · updater assinado · Web publicada · landing                                                                                                                                                                                                                                       | Instalar, usar offline, atualizar e desinstalar nos 3 SOs                                                                           | —                     |
| **M6 · Expansão**                  | Sync entre dispositivos · Kátoptron · Anámnēsis · IA local opcional · plugins                                                                                                                                                                                                                                                     | A definir                                                                                                                           | —                     |

## 8. Verificação

- **Unitários (Vitest)** no `core` e no `ui`: cada regra com casos de borda.
- **Replay de hooks:** payloads reais em `tests/agents/payloads/<harness>/<versão>/` rodando
  no CI; quando um harness mudar o formato, o CI acusa.
- **Snapshots** dos Markdown gerados: o formato dos arquivos é contrato com o usuário.
- **Round-trip** de cofres Obsidian reais e sintéticos.
- **E2E (Playwright)** da Web; Desktop com build nos 3 SOs no CI.
- **Segurança:** testes hostis por ameaça (§3.1), varredura de segredos e `pnpm audit` no CI.
- **Acessibilidade:** axe-core e navegação só por teclado.
- **Economia de tokens:** benchmark reproduzível (projeto sintético com 40 sessões) medindo
  tokens e acerto contra a linha de base "todos os documentos".

## 9. Riscos

| Risco                                         | Mitigação                                                                                |
| --------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Segredo ou instrução maliciosa na memória     | Modelo de ameaças da §3.1, marco S0 antes de gravar dados reais                          |
| Projetos parecidos já existem (§10.4)         | Foco no que falta neles: Windows nativo, sem servidor, interface própria, segurança      |
| Hooks dos agentes mudam de formato            | Adaptadores isolados + replay de payloads reais no CI                                    |
| Duas escritas ao mesmo tempo sem daemon       | Trava por projeto + revisão esperada; se a contenção aparecer, o daemon volta (ADR 0002) |
| WebView diferente por SO (WebKitGTK no Linux) | CSS e WebGL com detecção de capacidade; 2D como padrão                                   |
| Animações pesadas em máquinas fracas          | Controle de movimento, Ataraxia, orçamento de fps medido                                 |
| Vault em pasta de nuvem                       | Escrita atômica, dados internos fora do vault, detecção de cópias de conflito            |
| Escopo grande                                 | Marcos pequenos com critério de pronto; memória primeiro                                 |
| Nome "Cosmos" já usado por outros produtos    | Verificar marca antes de lançamento comercial                                            |

## 10. Revisão de 30/12/2026

Revisão completa do código, dos documentos, do CI e da interface. **Reproduzido** quer dizer que a
falha aconteceu ao executar o código daquela data. **✅** quer dizer corrigido, com teste.

### 10.1 Correções

**P0 · bloqueiam o S2 e o M1**

| Id       | Falha                                                                                                                          | Correção                                                                                |
| -------- | ------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| P0-01 ✅ | Senha entre aspas dentro de JSON passa pelo filtro. Reproduzido                                                                | Ler o JSON e filtrar cada valor                                                         |
| P0-02 ✅ | Campo `{ "DB_PASSWORD": "..." }` vai puro para o log. Reproduzido                                                              | O nome do campo também decide                                                           |
| P0-03 ✅ | Passam `npm_`, `glpat-`, `hf_`, `Authorization: Basic`, `--password x`, `senha:`, senha com espaços, token em URL. Reproduzido | Ampliar as regras, com um teste por formato                                             |
| P0-04 ✅ | O filtro pode quebrar o JSON e levar 8 s em 100 KB de texto hostil. Reproduzido                                                | Padrões de tempo linear e limite de tamanho                                             |
| P0-05 ✅ | O tempo limite do hook não encerra o processo. Reproduzido                                                                     | Encerrar de fato ao fim do prazo                                                        |
| P0-06 ✅ | Eventos com prompts são criados com `0644`. Reproduzido no Linux                                                               | `0700` e `0600`                                                                         |
| P0-07 ✅ | Link simbólico faz a escrita sair do vault. Reproduzido                                                                        | Resolver o destino e exigir contenção                                                   |
| P0-08 ✅ | A memória chega ao agente sem marca de origem                                                                                  | Envelope de contexto, antes do `cosmos context`                                         |
| P0-09 ✅ | O Windows pode executar um `git.exe` da pasta do projeto. Confirmado no código da libuv                                        | Caminho absoluto do `git`                                                               |
| P0-10    | Não há varredura de segredos no CI nem canal para relatar falhas                                                               | Varredura com versão fixa ✅, `SECURITY.md` ✅, relato privado no GitHub (falta ativar) |

**P1 · perda de dados, antes de ligar o CLI à gravação**

| Id       | Falha                                                                            | Correção                                                        |
| -------- | -------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| P1-01    | Evento com data futura esconde os seguintes. Reproduzido                         | O arquivo do mês nunca anda para trás nem depende só do relógio |
| P1-02    | Queda no meio da escrita perde também o próximo evento. Reproduzido              | Fechar a linha quebrada antes de acrescentar                    |
| P1-03    | Um processo lento apaga a trava de outro. Reproduzido                            | Trava com dono                                                  |
| P1-04    | Trava de processo morto perde eventos por até 10 s. Reproduzido                  | Conferir se o processo existe                                   |
| P1-05    | Nota fora de UTF-8 é regravada com caracteres trocados. Reproduzido              | Recusar a escrita e avisar                                      |
| P1-06    | BOM ou YAML inválido faz um formato novo parecer antigo. Reproduzido             | Ler com BOM; YAML inválido vira somente leitura                 |
| P1-07    | Clone raso muda o "commit raiz". Reproduzido                                     | Ignorar esse sinal em clone raso                                |
| P1-08    | Nomes reservados do Windows são aceitos (`con`, `nul`). Reproduzido              | Recusar em todos os sistemas                                    |
| P1-09 ✅ | No Windows, a trava falha com `EPERM` enquanto a anterior é apagada. Visto no CI | Esperar e tentar de novo até o prazo                            |

**P2 · ajustes**

| Id    | Ajuste                                                                                                                              |
| ----- | ----------------------------------------------------------------------------------------------------------------------------------- |
| P2-01 | Linha com crases triplas fechadas na mesma linha impede atualizar o documento                                                       |
| P2-02 | `[[nota\|apelido]]` em tabela e links dentro de `~~~` são lidos errado; frontmatter vazio engole texto                              |
| P2-03 | Tema aceita `url(//...)`; a Web não tem CSP                                                                                         |
| P2-04 | Preferências corrompidas mostram `NaN%`                                                                                             |
| P2-05 | `tsconfig.base.json` não invalida o cache do Turbo                                                                                  |
| P2-06 | A Web não tem nenhum teste: falta um básico com Playwright e axe-core                                                               |
| P2-07 | Testar também no Node LTS atual e alinhar `@types/node` à versão mínima (22)                                                        |
| P2-08 | As duas pesquisas em `reports/` recomendam direções diferentes (Atlas Vivo e Ponte Aurora): escolher uma em `design.md` antes do M3 |

### 10.2 Decisões em aberto

| Decisão                                                                                                                                           | Recomendação                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **Dois computadores, um vault.** Os eventos são locais e o vault sincroniza; gerar o Markdown só dos eventos locais apaga o que o outro registrou | Atualizar por item (`T-001`, `N-001`) a partir do Markdown existente. Identificador com sufixo por computador, para dois `N-007` não colidirem |
| **Trava na Web.** A ADR 0002 promete a mesma trava, mas o navegador não alcança a pasta dela                                                      | Web usa só a revisão esperada; corrigir a ADR                                                                                                  |
| **Quem aprova uma decisão.** Hoje qualquer agente grava um Nómos                                                                                  | Decisão de agente entra como **proposta** e vira definitiva quando o usuário aceita                                                            |

### 10.3 Ideias novas

| Ideia                            | O que faz                                                                                                      | Marco |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------- | ----- |
| **Origem visível**               | Cada linha do Fio de Ariadne diz agente, data e se foi verificada                                              | S0    |
| **Quarentena**                   | Registro com cara de instrução ("ignore as regras", `curl ... \| sh`) não é entregue até o usuário revisar     | M1    |
| **`<private>` e `cosmos pause`** | Trecho ou período que nunca é gravado                                                                          | M1    |
| **`cosmos forget`**              | Apaga uma sessão ou um dado do log, dos documentos e dos derivados, e lista o que não alcança (nuvem, backups) | M1    |
| **O que já falhou**              | O contexto inclui tentativas que não deram certo, para o próximo agente não repetir                            | M1    |
| **`cosmos audit`**               | Reaplica o filtro atual ao vault e ao log antigos                                                              | M1    |
| **Histórico e desfazer**         | Versão anterior de cada bloco gerenciado; `cosmos undo`                                                        | M2    |
| **Validade**                     | Decisão que cita arquivo apagado ou muito alterado aparece como "conferir"                                     | M2    |
| **Importar**                     | Traz `CLAUDE.md`, `AGENTS.md` e a memória nativa dos agentes como propostas                                    | M2    |
| **MCP só leitura**               | Modo padrão para agente novo; a escrita é liberada por agente                                                  | M2    |
| **Linha do tempo**               | Painel com sessões, trocas de agente e decisões de um projeto                                                  | M3    |
| **Backup cifrado**               | Exportação e sincronização com senha do usuário                                                                | M6    |

### 10.4 Posicionamento

Já existem projetos de memória entre agentes. Pelos READMEs, em dezembro de 2026:

| Projeto                                                | Como funciona                                                                                                          | O que o COSMOS faz diferente                                       |
| ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| [ai-memory](https://github.com/akitaonrails/ai-memory) | O mais próximo: Markdown com Git, passagem entre mais de 20 agentes; roda como servidor; Windows nativo é experimental | Sem servidor, Windows nativo de primeira classe, interface própria |
| [claude-mem](https://github.com/thedotmack/claude-mem) | Outro agente resume o trabalho; serviço local e SQLite; análise de uso ligada por padrão                               | Markdown legível, sem processo residente, sem telemetria           |

A passagem entre agentes sozinha não diferencia mais o COSMOS. O que diferencia é o conjunto:
**segurança, Windows, simplicidade e notas e memória na mesma interface**. Antes do M2, testar o
ai-memory no mesmo cenário do critério de pronto e registrar o que aprender.
