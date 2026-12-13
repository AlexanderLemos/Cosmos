# AGENTS.md

Guia curto para agentes de código neste repositório. Contexto completo em
[`docs/plano.md`](docs/plano.md) e nas ADRs em [`docs/adr/`](docs/adr/).

## Comandos

```bash
pnpm install --frozen-lockfile
pnpm check && pnpm typecheck && pnpm test && pnpm build
```

## Regras

- `packages/core` não usa DOM nem Node: só regras puras, testadas com Vitest.
- O CLI (`apps/cli`) é Node 22+ empacotado com esbuild. Hooks e MCP nunca animam e precisam
  ficar abaixo de 100 ms.
- Sem daemon e sem banco no MVP (ADR 0002). Mudança de stack ou de arquitetura vira ADR.
- Segredos nunca chegam ao Markdown, aos logs nem ao índice.
- `reports/` e `research_notes/` são pesquisa de design (marco M4): não editar.
- Commits em Conventional Commits, em inglês (ver `CONTRIBUTING.md`).
