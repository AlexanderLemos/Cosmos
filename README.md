# COSMOS

> _Toda ideia nasce no Caos. O Cosmos é a ordem que você dá a ela._

COSMOS é um sistema de conhecimento **local-first** e **Markdown-first**, com dois pilares
sobre os mesmos arquivos:

1. **Conhecimento:** notas em Markdown compatíveis com o Obsidian, numa interface
   personalizável e animada.
2. **Memória de projeto:** Claude Code, Codex, Hermes Agent e qualquer cliente MCP
   compartilham a memória de um projeto; a próxima sessão começa sabendo onde a anterior
   parou.

Roda na **Web** e no **Desktop** (Tauri 2, sem Electron), com a mesma interface. Sem conta,
sem telemetria.

## Estado

**M0 · Fundação** concluído; próximo marco: S0 (segurança e base), depois M1 (memória). Ainda não há nada utilizável. Plano e roadmap: [`docs/plano.md`](docs/plano.md).

## Estrutura

| Caminho         | Conteúdo                                                                      |
| --------------- | ----------------------------------------------------------------------------- |
| `packages/core` | Regras compartilhadas: notas, links, blocos gerenciados, resolução de projeto |
| `packages/ui`   | Design system Espectral, temas e preferências de movimento                    |
| `apps/web`      | Interface React (Web e Desktop)                                               |
| `apps/desktop`  | Casca Tauri 2                                                                 |
| `apps/cli`      | `cosmos`, a ponte com os agentes                                              |
| `docs/`         | Plano, ADRs, spikes                                                           |

## Desenvolvimento

Requisitos: Node.js 22+, pnpm 10+. Para o Desktop: Rust estável e os
[pré-requisitos do Tauri](https://v2.tauri.app/start/prerequisites/).

```bash
pnpm install
```

```bash
pnpm dev
```

```bash
pnpm test
```

```bash
pnpm desktop
```

## Licença

[MIT](LICENSE). Dependências e assets de terceiros mantêm suas próprias licenças.
