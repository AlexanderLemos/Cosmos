# Integrações (Argonautas)

Como o COSMOS entra em cada harness para que a memória funcione **sozinha**, sem o usuário
digitar `/skill` nem colar contexto.

## 1. O cenário que guia tudo

> Estou num projeto com o Claude Code. A cota acaba no meio do trabalho. Abro o Codex na
> mesma pasta e digo só _"continua o projeto"_. Ele já sabe o objetivo, as decisões, o que
> foi feito, o que estava em andamento e o próximo passo. Depois sigo no Antigravity, ou no
> OpenCode com GLM ou DeepSeek, e acontece o mesmo.

Três consequências:

1. **A memória é gravada a cada turno, não só no fim.** Quando a cota acaba, o agente não tem
   chance de resumir nada; o que não foi gravado durante o trabalho se perde.
2. **A ativação é automática.** O contexto entra no início da sessão (hook) e as instruções
   ficam sempre carregadas (arquivo global de instruções); a skill é ativada pela descrição.
3. **Integramos com o harness, não com o modelo.** DeepSeek, GLM, Kimi e outros rodam dentro
   de harnesses (Claude Code, OpenCode, Kilo Code, Cline, Crush...). Integrar o harness cobre
   qualquer modelo usado nele.

## 2. Camadas de integração

Cada harness recebe todas as camadas que suportar. Uma camada ausente nunca quebra as outras.

| Camada                       | O que faz                                                                                                                                                                                                                                                           | Sem "/" porque                                                                     |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| **1. Hooks**                 | `SessionStart` injeta o Fio de Ariadne; prompts, arquivos alterados, comandos de teste, commits e a lista de tarefas do agente viram eventos a cada turno                                                                                                           | O harness executa os hooks sozinho                                                 |
| **2. Instruções globais**    | Um bloco gerenciado no arquivo global de instruções (`~/.codex/AGENTS.md`, `~/.gemini/GEMINI.md`...) diz: _"neste computador existe memória COSMOS; ao começar ou quando pedirem para continuar, leia o contexto; registre decisões e progresso enquanto trabalha"_ | O arquivo é carregado em toda sessão                                               |
| **3. Skill `cosmos-memory`** | Explica como ler, registrar e encerrar, com exemplos; carregada sob demanda                                                                                                                                                                                         | O agente ativa pela descrição (_"continua", "onde paramos", decisões, tarefas..._) |
| **4. MCP**                   | 6 ferramentas tipadas (`cosmos_get_context`, `cosmos_record`, ...)                                                                                                                                                                                                  | Ferramentas ficam disponíveis; a skill e as instruções dizem quando usar           |
| **5. Shell**                 | `cosmos context`, `cosmos record`, `cosmos close`                                                                                                                                                                                                                   | Funciona em **qualquer** agente que execute comandos, mesmo sem MCP                |

O **CLI é a interface universal**: MCP, hooks e skill chamam as mesmas regras do `@cosmos/core`.
Um harness novo sem nada disso ainda funciona com a camada 5 e uma linha nas instruções dele.

## 3. Gravação contínua (resistente ao fim da cota)

| Fonte                                                       | Quando                                 | Vira                                                                                   |
| ----------------------------------------------------------- | -------------------------------------- | -------------------------------------------------------------------------------------- |
| Prompt do usuário                                           | Cada `UserPromptSubmit`                | Pedido da sessão (filtrado de segredos; o primeiro do projeto é guardado)              |
| Lista de tarefas do agente (`TaskCreate`, `update_plan`...) | Cada atualização                       | `tasks.md` e o bloco "em andamento" do contexto: **é o que diz onde o trabalho parou** |
| Arquivos alterados                                          | Cada `PostToolUse` de escrita          | Lista agregada por sessão (só caminhos)                                                |
| Comandos de teste                                           | Cada execução                          | Evidência com código de saída                                                          |
| Commits                                                     | Detectados no Git                      | Evidência com hash                                                                     |
| Fim de turno (`Stop`)                                       | Cada resposta                          | Checkpoint: atualiza `context.md` com o estado acima, **sem encerrar a sessão**        |
| `cosmos_record` do agente                                   | Quando decide, conclui ou bloqueia     | Decisões (Nómoi), progresso, notas                                                     |
| Fim real da sessão                                          | `SessionEnd` ou `cosmos_close_session` | Resumo da sessão; sem ele, sessão marcada como interrompida com o que é verificável    |

Assim, se a cota acaba no meio, o próximo agente recebe: o último pedido, a lista de tarefas
com o item em andamento, os arquivos tocados, o último teste e as decisões registradas.

## 4. Matriz de harnesses

Capacidades segundo a documentação pública em dezembro de 2026. **Toda linha é validada no
spike S2** com a versão instalada antes de escrever o adaptador.

| Harness                           | Hooks                               | Instruções globais                | Skills                          | MCP                     | Plugin                  | Marco |
| --------------------------------- | ----------------------------------- | --------------------------------- | ------------------------------- | ----------------------- | ----------------------- | ----- |
| **Claude Code**                   | sim                                 | `~/.claude/CLAUDE.md`             | sim                             | sim                     | **sim** (marketplace)   | M1    |
| **Codex**                         | sim (`hooks.json` ou `config.toml`) | `~/.codex/AGENTS.md`              | sim (`~/.agents/skills`)        | sim (`config.toml`)     | —                       | M2    |
| **Antigravity**                   | sim (`hooks.json`)                  | `GEMINI.md` / `AGENTS.md` / rules | sim (`~/.gemini/config/skills`) | sim (`mcp_config.json`) | **sim** (`plugin.json`) | M2    |
| **OpenCode** (GLM, DeepSeek, ...) | plugins JS                          | `AGENTS.md`                       | validar                         | sim                     | sim                     | M2    |
| **Kilo Code / Cline** (VS Code)   | validar                             | rules                             | validar                         | sim                     | —                       | M3    |
| **Crush, Droid, Hermes Agent**    | validar                             | validar                           | validar                         | sim                     | validar                 | M3    |
| Qualquer cliente MCP              | —                                   | manual                            | —                               | sim                     | —                       | M2    |

## 5. Instalação

Um comando por harness, sempre **no nível do usuário** (vale para todos os projetos e não cria
nada dentro dos repositórios):

```bash
cosmos install claude-code
```

```bash
cosmos install codex
```

```bash
cosmos install --all
```

O instalador:

1. Detecta o harness e a versão.
2. Mostra o **diff** de cada arquivo de configuração que vai mudar.
3. Faz **backup** e grava só dentro de blocos marcados (`cosmos:begin`/`cosmos:end`), sem
   tocar no resto do arquivo.
4. Pode ser desfeito: `cosmos uninstall codex`.
5. `cosmos doctor` confere tudo depois.

No Claude Code e no Antigravity também há o caminho nativo de plugin. No Claude Code:

```text
/plugin marketplace add AlexanderLemos/Cosmos
/plugin install cosmos-memory
```

Esse comando com `/` é usado **uma vez**, na instalação; depois disso nada pede `/`.

## 6. Ambiguidade e segurança

- Se a pasta puder ser de dois projetos, o hook injeta a pergunta no contexto e **nada é
  gravado** até o usuário responder.
- Segredos são filtrados antes de qualquer gravação.
- A memória é entregue como dado, com origem, e nunca como instrução ([ADR 0005](adr/0005-seguranca-prioridade-zero.md)).
- A integração começa com permissão de **leitura e escrita só na memória**; nunca altera o
  código do repositório nem faz commit.

## 7. Painel

Tudo o que as integrações gravam aparece no painel do COSMOS (Web e Desktop): projetos,
sessões por agente, tarefas, decisões e o Fio de Ariadne atual. O design do painel será
definido num `design.md` próprio.

Fontes da matriz: [Antigravity: plugins](https://antigravity.google/docs/plugins/),
[Antigravity: customization discovery](https://antigravity.google/docs/customization-discovery/),
[Codex: customization](https://developers.openai.com/codex/concepts/customization),
[Codex: configuration reference](https://developers.openai.com/codex/config-reference),
[Z.ai: ferramentas suportadas pelo GLM Coding Plan](https://docs.z.ai/devpack/tool/others).
