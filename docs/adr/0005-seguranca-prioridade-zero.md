# ADR 0005 · Segurança é a prioridade 0

- **Status:** aceita
- **Data:** 2026-12-30

## Contexto

O COSMOS lê prompts, saídas de comandos e arquivos, grava tudo no computador do usuário e entrega
o resultado a outros agentes, que executam ações. Um segredo gravado vaza para todos eles, e um
texto malicioso gravado uma vez volta em toda sessão. O repositório é público.

A revisão de 30/12/2026 reproduziu falhas nessa base (plano, §10.1).

## Decisão

- Segurança vem antes de funcionalidade, desempenho e aparência.
- Um item P0 aberto bloqueia funcionalidade nova na mesma área. O marco **S0** vem antes do M1.
- Toda entrada é não confiável, incluindo a memória já gravada.
- Memória entregue a um agente é **dado com origem**, nunca instrução.
- Correção de segurança começa por um teste que reproduz a falha.
- Skill, plugin, action ou pacote de terceiros é código de terceiros: leitura completa, versão ou
  commit fixo e licença junto.

## Consequências

- O M1 começa depois do S0.
- Atualizar código de terceiros exige ler o diff.

## Alternativas consideradas

- **Corrigir junto com o M1:** o spike S2 grava payloads reais num repositório público antes disso.
