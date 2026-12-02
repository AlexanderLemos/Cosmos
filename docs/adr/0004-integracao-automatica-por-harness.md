# ADR 0004 · Integração automática por harness, com gravação a cada turno

- **Status:** aceita
- **Data:** 2026-12-02

## Contexto

O uso principal é trocar de agente no meio de um projeto, muitas vezes porque a cota de um
acabou: Claude Code → Codex → Antigravity → OpenCode com GLM ou DeepSeek. O usuário quer só
dizer _"continua o projeto"_, sem invocar skill com `/` e sem colar contexto.

Fim de cota corta a sessão sem aviso: o agente não chega a resumir. Modelos como DeepSeek e
GLM não têm harness próprio; rodam dentro de Claude Code, OpenCode, Kilo Code, Cline etc.

## Decisão

- O COSMOS integra **harnesses**, não modelos.
- Cada harness recebe, no nível do usuário, todas as camadas que suportar: **hooks**,
  **bloco gerenciado nas instruções globais**, **skill `cosmos-memory`**, **MCP** e, onde
  houver, **plugin** que empacota tudo. Detalhes em [integrações](../integracoes.md).
- O **CLI é a interface universal**: toda camada chama `cosmos`; um agente que só executa
  comandos de shell já consegue ler e gravar a memória.
- A memória é **gravada a cada turno** a partir de fontes verificáveis (prompt, lista de
  tarefas do agente, arquivos alterados, testes, commits). O resumo do agente melhora a
  memória, mas nunca é a única fonte.
- `cosmos install <harness>` mostra diff, faz backup, grava só em blocos marcados e pode ser
  desfeito.

## Consequências

- Trocar de agente não exige nenhuma ação além de abrir o novo agente na mesma pasta.
- Cada harness precisa de um adaptador de hooks testado com payloads reais (spike S2).
- O hook `Stop` passa a atualizar o `context.md` a cada turno; precisa ser rápido
  (meta: < 100 ms, spike S6).

## Alternativas consideradas

- **Só MCP:** depende do agente lembrar de chamar ferramentas e não sobrevive ao fim da cota.
- **Só skill invocada com `/`:** exige ação manual em toda sessão.
- **Arquivo de instruções dentro do repositório:** viola R8; fica como opção por projeto.
