# CLI (`cosmos`)

Tudo o que foi definido para o CLI: comandos, telas, animações, linguagem visual e regras.
Os mockups interativos ficam no canvas "COSMOS · Mockups", seção **CLI completo**.

## 1. Fundamentos

- **Um executável**, `cosmos`: CLI, hooks, servidor MCP e servidor do painel local. Node 22+
  empacotado com esbuild num arquivo só; binário autônomo avaliado no M5 (ADR 0001). Sem
  Docker nem conta.
- Memória em Markdown no vault (`Documentos/COSMOS`). Sem banco no MVP (ADR 0002); um índice
  pode voltar no M3.
- **Interface universal:** qualquer agente que execute shell lê e grava a memória, mesmo sem
  MCP.
- **Hooks rápidos:** meta de < 100 ms por chamada.

## 2. Comandos

| Comando                                                       | Função                                                                                                                             |
| ------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `cosmos`                                                      | Tela inicial interativa (abertura + Sistemas Estelares)                                                                            |
| `cosmos ui`                                                   | Painel em `http://127.0.0.1:47110`, só este computador, token de sessão no link                                                    |
| `cosmos install <harness>`                                    | Instala hooks, skill, instruções globais e MCP num harness                                                                         |
| `cosmos install --all`                                        | Instala em todos os harnesses encontrados                                                                                          |
| `cosmos uninstall <harness>`                                  | Desfaz a instalação e restaura o backup                                                                                            |
| `cosmos where [pasta]`                                        | Como a pasta é identificada (pasta vinculada, commit raiz, remote, confiança)                                                      |
| `cosmos context`                                              | Imprime o Fio de Ariadne do projeto da pasta atual                                                                                 |
| `cosmos record decision "<título>" --why "<motivo>"`          | Registra uma decisão (Nómoi)                                                                                                       |
| `cosmos record task "<título>" --status done\|doing\|blocked` | Estado de uma tarefa                                                                                                               |
| `cosmos record requirement "<texto>"`                         | Requisito                                                                                                                          |
| `cosmos record checkpoint "<o que mudou, o que vem>"`         | Checkpoint curto                                                                                                                   |
| `cosmos close`                                                | Encerra a sessão com resumo: feito, pendente, próximo passo, cuidados                                                              |
| `cosmos search "<tema>"`                                      | Busca na memória (Telescópio)                                                                                                      |
| `cosmos read <doc>#<seção>`                                   | Lê uma seção, ex.: `decisions#N-007`                                                                                               |
| `cosmos doctor`                                               | Confere vault, integrações e tempo dos hooks; sugere a correção                                                                    |
| `cosmos doctor --reindex`                                     | Reconstrói o índice a partir do Markdown (M3)                                                                                      |
| `cosmos hook <harness> <evento>`                              | Chamado pelos hooks dos agentes                                                                                                    |
| `cosmos mcp`                                                  | Servidor MCP: `cosmos_open_project`, `cosmos_get_context`, `cosmos_search`, `cosmos_read`, `cosmos_record`, `cosmos_close_session` |
| `cosmos spike capture-hook --harness <h> --event <e>`         | Grava payloads reais dos hooks (spike S2), sem imprimir nada                                                                       |
| `cosmos paths`                                                | Onde ficam vault e dados                                                                                                           |
| `cosmos open <projeto>`                                       | Abre a pasta do projeto no vault                                                                                                   |
| `cosmos export <projeto>`                                     | Pacote `.cosmos.zip` da memória de um projeto, sem segredos                                                                        |
| `cosmos --intro`                                              | Toca a abertura completa                                                                                                           |
| `cosmos --version`, `cosmos help`                             | Versão e ajuda                                                                                                                     |

## 3. Telas e animações

### Abertura (ao iniciar `cosmos`)

1. **Estrelas nascendo:** quase cem estrelas surgem uma a uma, cintilando.
2. **Constelações se formando:** grupos de estrelas se ligam em constelações soltas.
3. **As estrelas migram:** as linhas somem e as estrelas viajam até os pontos das letras.
4. **COSMOS:** as linhas das letras se desenham, o nome aparece espaçado e a frase _"Toda
   ideia nasce no Caos. O Cosmos é a ordem que você dá a ela."_ é digitada.

Linha de status por fase. Completa uma vez por dia; nas outras, só a revelação do nome.
Qualquer tecla pula. Alternativa: **Big Bang** (um ponto explode num campo de estrelas
girando, depois o logo e a frase).

### Telas por comando

| Tela                                 | O que acontece                                                                                                                                                                                              |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Início (`cosmos`)                    | Logo de constelações; Sistemas Estelares com o Argonauta e a última sessão; o agente ativo pulsa ("codex ✶ gravando"); "✦ Próximo passo"; atalhos `↑↓ enter c u / q`                                        |
| `context`                            | O Fio de Ariadne desenhado como um fio que liga as seções; a mais nova pulsa; cores por tipo (verificado, em andamento, próximo passo, cuidado); tokens no cabeçalho (orçamento 800–1.500, corte por seção) |
| `where`                              | Cada sinal vira uma estrela e traça uma linha até o projeto, que pulsa com um anel quando todos concordam                                                                                                   |
| Ambiguidade                          | Duas constelações disputam a pasta; pergunta qual projeto usar; nada é gravado até a resposta                                                                                                               |
| `search`                             | Telescópio: os resultados entram em foco, do borrado ao nítido                                                                                                                                              |
| `read`                               | A seção pedida, formatada, com o cabeçalho da estrela                                                                                                                                                       |
| `record`                             | Uma estrela nova nasce com um anel de luz e se liga à constelação de decisões; as substituídas ficam apagadas; "✦ N-007 acesa"                                                                              |
| `close`                              | O resumo da sessão aparece e a sessão vira uma estrela na constelação de sessões                                                                                                                            |
| Pasta sem projeto                    | Kháos: uma nebulosa se agita, com as opções de criar ou vincular                                                                                                                                            |
| `install`                            | Diff de cada arquivo, confirmação, backup, desfazer; órbita: um planeta circula uma estrela enquanto cada etapa trabalha                                                                                    |
| `install --all`                      | "Convocando os Argonautas": barras em cometa, "a bordo" ou "não avistado"                                                                                                                                   |
| `uninstall`                          | O Argonauta desembarca: a estrela dele apaga e os blocos são removidos                                                                                                                                      |
| `doctor`                             | Progresso em cometa, "observando...", resumo "6 estrelas acesas · 1 cometa"                                                                                                                                 |
| `doctor --reindex`                   | Partículas das notas fluem para o índice enquanto o cometa avança                                                                                                                                           |
| `ui`                                 | Céu ao vivo: eventos em tempo real, pulsar `◉ ◎`, falha com ✺; um cometa cruza na troca de agente                                                                                                           |
| `export`                             | As estrelas do projeto se reúnem numa cápsula; segredos filtrados contados                                                                                                                                  |
| `paths`, `open`, `help`, `--version` | Listas e ajuda com o logo pequeno                                                                                                                                                                           |

### Logotipo

1. **Constelação COSMOS** (escolhida): cada letra é uma constelação.
2. **Kháos → Kósmos:** partículas soltas formam as letras.
3. **κόσμος ↔ COSMOS:** letras gregas viram latinas; o significado é "decifrado".
4. **Constelação do projeto:** assinatura única gerada do nome, usada no CLI, nas sessões e
   na aba.
5. **Mundos nos O:** os O viram planetas com luas.

- **Reage ao estado:** agente gravando (estrela pulsa), conflito (vermelho Hα), troca de
  agente (cometa), Ataraxia (parado).
- **Céu de hoje:** fase real da Lua e constelação da estação.
- **Por tema:** Nyx em estrelas, Hēmérā como gravura em tinta, Aurora com ondas de cor.

### Outras animações

- **Eclipse** ao sair: as estrelas apagam da borda para o centro.
- **Supernova** quando algo dá certo de forma marcante.
- **Chuva de meteoros** em tarefas longas.
- **Cometa na troca de agente** no céu ao vivo.
- **Céu da hora:** mais claro de dia, mais escuro de noite.

## 4. Linguagem visual

| Situação            | Símbolo              |
| ------------------- | -------------------- |
| Feito               | `✦`                  |
| Atenção             | `☄`                  |
| Falhou              | `✺` (vermelho)       |
| Trabalhando         | `✶ ✷ ✸ ✹ ✺` pulsando |
| Na fila             | `⋆`                  |
| Prompt, selecionado | `✦`                  |
| Progresso           | cometa `━━━━✦· · ·`  |
| Decisão             | `★`                  |
| Ao vivo             | `◉ ◎`                |
| Fio de Ariadne      | `✦──` ligado por `│` |

Cores: degradê do tema (Aurora: verde → azul), amarelo para atenção, vermelho para falha.
Temas: Aurora (preferido), Nyx, Hēmérā e temas do usuário; tudo segue o tema ativo.

## 5. Vocabulário

Sistemas Estelares (projetos) · Argonautas (agentes) · a bordo / não avistado ·
Convocando os Argonautas (instalação) · Fio de Ariadne (resumo do projeto) · Nómoi
(decisões) · acender / apagar uma estrela · Telescópio (busca) · observando (verificando) ·
céu ao vivo (eventos) · Kháos (o que ainda não tem ordem).

## 6. Técnica

- Caracteres **Braille** (2×4 pontos por caractere) para formas suaves.
- **Truecolor** para os degradês.
- **Saída sincronizada** e redesenho só do que mudou: 30–60 quadros por segundo sem piscar.
- **Imagens reais** (protocolo do Kitty, sixel) onde houver suporte, com Braille como
  alternativa.
- Motor de desenho próprio; telas interativas com **Ink** (React no terminal), carregadas só
  por import dinâmico. `cosmos hook` e `cosmos mcp` não carregam a interface.

## 7. Regras

- **Hooks e MCP nunca animam.**
- **`cosmos hook` nunca derruba o agente:** sempre sai com código 0, tem tempo limite interno
  e registra erros num log que o `cosmos doctor` mostra.
- **Texto puro e sem cor** quando a saída não vai para um terminal, no CI, com `NO_COLOR` ou
  `--quiet`.
- **Ataraxia compartilhada com o app.**
- **A animação nunca atrasa o comando.**
- **Qualquer tecla pula** a abertura.
- **Nada é gravado dentro dos repositórios** sem opt-in; segredos nunca aparecem na saída
  nem na memória.

## 8. Meta de fluidez

**Todas as animações deste documento funcionam de forma fluida no produto final.** Simplificar
ou desligar uma animação é o último recurso, só para um terminal que não tenha o recurso
necessário, e nunca é a solução para código lento.

### Critérios (medidos, não estimados)

| Critério                      | Meta                                                          |
| ----------------------------- | ------------------------------------------------------------- |
| Quadros por segundo           | 60 onde o terminal acompanhar; nunca abaixo de 30 sustentados |
| Tempo de cálculo de um quadro | < 4 ms (sobra tempo para o terminal desenhar)                 |
| Primeiro quadro após `cosmos` | < 50 ms                                                       |
| Piscadas ou rasgos na tela    | nenhum                                                        |
| CPU durante animação          | < 10% de um núcleo                                            |
| Interação durante a animação  | teclas respondem em < 50 ms; qualquer tecla pula a abertura   |
| Hooks e MCP                   | sem animação; < 100 ms por chamada                            |

### Como chegar lá

- **Saída sincronizada** (modo 2026) para o terminal desenhar cada quadro inteiro de uma vez.
- **Só o que mudou é reenviado**: comparação célula a célula com o quadro anterior.
- **Uma escrita por quadro**, com as sequências de cor agrupadas.
- **Grade Braille em arrays tipados**, sem criar objetos por quadro.
- **Tela alternativa e cursor oculto** nas telas interativas; restaurados ao sair, inclusive
  com Ctrl+C ou erro.
- **Ritmo adaptativo**: se o terminal não der conta (escrita acumulando), reduz a taxa de
  quadros antes de pular quadros visíveis.
- **Redimensionamento** redesenha na hora, sem quebrar o layout.
- **Sem truecolor**: cores aproximadas para 256 cores, mantendo o degradê. **Sem fonte com
  Braille**: blocos `▀▄█` como alternativa.

### Verificação

- **Benchmark no CI**: cada animação renderiza um número fixo de quadros fora da tela e
  falha se passar do tempo por quadro ou se alocar memória a cada quadro.
- **Testes de snapshot** dos quadros-chave de cada animação, para detectar mudança acidental.
- **Matriz de terminais testados à mão** a cada versão: Windows Terminal, terminal do VS
  Code, iTerm2, Terminal do macOS, Ghostty, Kitty, WezTerm, Alacritty, GNOME Terminal e
  Konsole.
