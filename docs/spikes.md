# Spikes

Experimentos que validam suposições antes de escrever código definitivo.

| Spike  | O que valida                                                                                                   | Onde roda        | Estado                                |
| ------ | -------------------------------------------------------------------------------------------------------------- | ---------------- | ------------------------------------- |
| **S2** | Payloads reais dos hooks de Claude Code, Codex, Antigravity e OpenCode (depois Hermes Agent, Kilo Code, Cline) | Sua máquina      | **Pronto para rodar** (bloqueia o M1) |
| S3     | File System Access API e OPFS em Chromium, Firefox e WebKit                                                    | CI               | M3                                    |
| S4     | Escrita atômica com arquivo bloqueado no Windows                                                               | Sua máquina      | M1                                    |
| S6     | Custo de iniciar o `cosmos` a cada hook (meta: < 100 ms)                                                       | Sua máquina e CI | M1                                    |

## S2 · Capturar os payloads dos hooks

`cosmos spike capture-hook` lê o JSON que o agente manda no stdin e salva um arquivo por
evento. Ele **não imprime nada no stdout**, então não injeta nada no agente.

> Os payloads podem conter seus prompts. Eles ficam só na pasta que você escolher. Revise
> antes de compartilhar.

### Preparar

```bash
pnpm install
pnpm --filter @cosmos/cli build
```

O executável fica em `apps/cli/dist/cosmos.mjs`. Nos exemplos abaixo, troque
`<COSMOS>` pelo caminho absoluto do repositório.

### Claude Code

1. Crie uma pasta de teste (não use um projeto real), por exemplo `C:\cosmos-spike`.
2. Crie `C:\cosmos-spike\.claude\settings.local.json`:

```json
{
  "env": { "COSMOS_SPIKE_DIR": "C:\\cosmos-spike-output" },
  "hooks": {
    "SessionStart": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "node <COSMOS>/apps/cli/dist/cosmos.mjs spike capture-hook --harness claude-code --event SessionStart"
          }
        ]
      }
    ],
    "UserPromptSubmit": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "node <COSMOS>/apps/cli/dist/cosmos.mjs spike capture-hook --harness claude-code --event UserPromptSubmit"
          }
        ]
      }
    ],
    "PostToolUse": [
      {
        "matcher": "*",
        "hooks": [
          {
            "type": "command",
            "command": "node <COSMOS>/apps/cli/dist/cosmos.mjs spike capture-hook --harness claude-code --event PostToolUse"
          }
        ]
      }
    ],
    "PreCompact": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "node <COSMOS>/apps/cli/dist/cosmos.mjs spike capture-hook --harness claude-code --event PreCompact"
          }
        ]
      }
    ],
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "node <COSMOS>/apps/cli/dist/cosmos.mjs spike capture-hook --harness claude-code --event Stop"
          }
        ]
      }
    ],
    "SessionEnd": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "node <COSMOS>/apps/cli/dist/cosmos.mjs spike capture-hook --harness claude-code --event SessionEnd"
          }
        ]
      }
    ]
  }
}
```

3. Abra o Claude Code nessa pasta e faça uma sessão curta: mande um pedido, peça para criar e
   editar um arquivo e rodar um comando, rode `/compact`, deixe ele responder e saia com
   `/exit`.
4. Em `C:\cosmos-spike-output\claude-code\` haverá um `.json` por evento.

### Codex, Antigravity, OpenCode e outros

Mesmo comando, trocando `--harness` (`codex`, `antigravity`, `opencode`, `hermes-agent`) e `--event`. Configure os hooks
pela documentação da versão instalada e anote a versão (`codex --version`,
`hermes --version`).

- **Codex:** `SessionStart`, `UserPromptSubmit`, `PostToolUse`, `PreCompact`, `Stop`, `SessionEnd`.
- **Antigravity:** todos os eventos que o `hooks.json` da versão instalada oferecer.
- **OpenCode:** eventos de sessão, mensagem e ferramenta do sistema de plugins.
- **Hermes:** `on_session_start`, `pre_llm_call`, `post_tool_call`, `post_llm_call`,
  `on_session_end`, `on_session_finalize`.

### O que devolver

Depois de revisar e remover conteúdo pessoal, faça commit em
`tests/agents/payloads/<harness>/<versão>/` ou me envie a pasta compactada.
