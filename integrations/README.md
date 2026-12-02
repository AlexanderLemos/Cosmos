# Integrações

Arquivos que `cosmos install <harness>` instala no nível do usuário. Desenho completo em
[`docs/integracoes.md`](../docs/integracoes.md).

| Caminho                                | Conteúdo                                    | Instalado em                                                |
| -------------------------------------- | ------------------------------------------- | ----------------------------------------------------------- |
| `shared/skills/cosmos-memory/SKILL.md` | Skill universal (formato Agent Skills)      | Pasta de skills de cada harness                             |
| `shared/instructions.md`               | Bloco gerenciado das instruções globais     | `~/.claude/CLAUDE.md`, `~/.codex/AGENTS.md`, `GEMINI.md`... |
| `claude-code/`                         | Plugin do Claude Code (hooks + skill + MCP) | M1                                                          |
| `codex/`, `antigravity/`, `opencode/`  | Adaptadores de hooks e configuração         | M2                                                          |

Os comandos citados (`cosmos context`, `cosmos record`, `cosmos close`, ferramentas MCP)
chegam no M1 e no M2; até lá estes arquivos são o contrato que o CLI vai cumprir.
