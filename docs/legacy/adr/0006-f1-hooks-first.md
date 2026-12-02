# ADR 0006 · F1 em duas fatias: hooks primeiro, MCP depois

- **Status:** aceita
- **Data:** 2026-12-01
- **Seções do plano afetadas:** §25, §16.7, §17.4, §28

## Contexto

O critério de pronto da F1 (ADR 0001) é: *"abro o Claude Code num repositório, trabalho e
fecho; no dia seguinte ele já sabe onde parou"*. Para isso bastam três coisas: resolver o
projeto pelo `cwd`, registrar o que aconteceu na sessão e injetar o Fio de Ariadne no
`SessionStart`. Tudo isso passa por **hooks**.

O MCP (`cosmos mcp`, seis ferramentas, `cosmos_close_session`) melhora a qualidade do resumo,
mas depende do spike S5 (`rmcp`), custa tokens fixos por sessão (ADR 0003) e não é necessário
para o critério de pronto.

Os adaptadores de hooks dependem dos payloads reais do spike S2, que roda na máquina do
usuário. Esse é o caminho crítico do projeto.

## Decisão

A F1 é dividida em duas fatias, entregues em sequência:

| Fatia | Entrega | Critério de pronto |
|---|---|---|
| **F1a · Loop por hooks** | Blocos gerenciados · resolvedor de projeto · layout do projeto no vault · log de eventos com idempotência · projetor Markdown determinístico (sessão, arquivos, testes, commits) · Fio de Ariadne · `cosmos hook` com início sob demanda do `cosmosd` e spool · integração Claude Code (`SessionStart`, `UserPromptSubmit`, `PostToolUse`, `PreCompact`, `Stop`, `SessionEnd`) · `cosmos doctor` básico | O critério da F1 (ADR 0001), **sem** resumo do agente: o Fio vem só de regras e evidências |
| **F1b · MCP** | Spike S5 · `cosmos mcp` com as 6 ferramentas (ADR 0003) · `cosmos_close_session` e pipeline de validação (§16.7.3) · Skill `cosmos-memory` para Claude Code | O resumo do agente melhora o Fio sem quebrar o caminho determinístico; benchmark §26.9 inclui o custo das definições MCP |

Regras da F1a que não dependem dos payloads (blocos, resolvedor, projetor, Fio) são escritas
e testadas **antes** do S2, para que a integração seja só o adaptador.

## Consequências

- O primeiro uso real chega mais cedo e já exercita a degradação honesta (R13): a sessão sem
  resumo do agente é o caso base, não a exceção.
- O S2 vira prioridade do usuário: sem payloads reais, a F1a para no adaptador.
- A F1b não muda contratos; `SessionSummary` já está em `contracts/v1/`.

## Alternativas consideradas

- **MCP e hooks juntos:** atrasa o primeiro uso e mistura dois spikes no mesmo marco.
- **MCP primeiro:** depende do agente lembrar de chamar ferramentas; os hooks capturam o que
  aconteceu mesmo quando o agente esquece.
