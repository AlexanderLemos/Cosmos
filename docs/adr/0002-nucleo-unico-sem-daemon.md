# ADR 0002 · Sem daemon no MVP: arquivos, trava por projeto e revisão esperada

- **Status:** aceita
- **Data:** 2026-12-02

## Contexto

O COSMOS v0 tinha um daemon (`cosmosd`) como escritor único, com IPC, autostart por SO e
compatibilidade de versões entre Desktop, daemon e CLI. É muita infraestrutura antes do
primeiro uso real, e o volume de escrita da memória é pequeno: alguns eventos por minuto.

## Decisão

- Não há processo residente no MVP. Cada chamada do `cosmos` lê, decide, grava e termina.
- Escritas num projeto passam por uma **trava de arquivo por projeto** no diretório de dados
  internos e por **revisão esperada** (hash): se o documento mudou desde a leitura, a escrita
  é recusada e o conflito é registrado, nunca sobrescrito.
- O log de eventos é `events.jsonl` (só acrescenta) por projeto, dividido por mês
  (`events/AAAA-MM.jsonl`), com chave de idempotência.
  O índice de busca é derivado e descartável.
- O Desktop e a Web gravam pelas mesmas funções do `core`, com a mesma trava e a mesma regra
  de revisão.

## Consequências

- Menos peças: nada de IPC, autostart nem handshake de versões no MVP.
- O hook paga o custo de iniciar o Node a cada chamada (~50 ms). Medir no M1.
- Se a contenção ou a latência virarem problema, um daemon pode voltar como otimização, com
  as mesmas regras do `core`. Isso exige nova ADR.

## Alternativas consideradas

- **Daemon desde o início (v0):** custo alto antes de provar o valor.
- **SQLite como log:** exige binário nativo no CLI e não roda igual na Web; pode voltar como
  índice no M3.
