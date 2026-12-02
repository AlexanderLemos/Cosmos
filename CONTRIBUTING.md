# Contribuindo

## Commits

[Conventional Commits](https://www.conventionalcommits.org/) em inglês, com o pacote como
escopo quando fizer sentido:

```text
feat(core): resolve project by git root commit
fix(web): keep star field still in Ataraxia mode
```

## Antes de abrir um pull request

```bash
pnpm check && pnpm typecheck && pnpm test && pnpm build
```

## Decisões

Decisões relevantes viram ADR em [`docs/adr/`](docs/adr/) usando o
[modelo](docs/adr/0000-template.md).

## Regras que nunca relaxam

- Sem telemetria.
- Nada é criado dentro do repositório do usuário sem opt-in.
- Nunca sobrescrever em silêncio um arquivo editado fora do COSMOS.
- Segredos nunca chegam ao Markdown, aos logs nem ao índice.
