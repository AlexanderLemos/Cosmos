# ADR 0001 · Stack: TypeScript em tudo, Tauri 2 como casca do Desktop

- **Status:** aceita
- **Data:** 2026-12-02

## Contexto

O COSMOS precisa de Web e Desktop, com alto nível de personalização e animações complexas.
O Desktop não pode usar Electron (pesado: Chromium e Node embutidos em cada app). O COSMOS v0
tinha regras em Rust e interface em TypeScript, o que obrigava a duplicar o parser de
Markdown e a manter um daemon só para o Desktop e o CLI.

## Decisão

- **Interface:** React 19 + TypeScript + Vite, um único app (`apps/web`) servido na Web e
  embutido no Desktop.
- **Desktop:** **Tauri 2**. Usa o WebView do sistema (WebView2, WKWebView, WebKitGTK); o
  instalador fica com poucos MB. O Rust fica restrito à casca: janela, acesso a arquivos,
  atualização.
- **Regras:** `@cosmos/core` em TypeScript, sem dependência de DOM nem de Node, para rodar
  igual no navegador, no WebView e no CLI.
- **CLI dos agentes:** Node 22+, empacotado com esbuild num arquivo só. Binário autônomo
  (Bun `--compile` ou Node SEA) avaliado no M5.
- **Animação:** CSS e View Transitions, Motion (MIT), Canvas 2D e three.js para o Firmamento.
- **Qualidade:** Vitest, Biome (lint e formatação), Turbo.

## Consequências

- Uma linguagem para todas as regras: o que a Web faz, o Desktop e o CLI fazem igual.
- Personalização e animação usam a plataforma Web inteira, sem limites de UI nativa.
- Diferenças entre WebViews precisam de testes por SO, principalmente WebKitGTK no Linux.
- O CLI depende de Node instalado até existir o binário autônomo.

## Alternativas consideradas

- **Electron:** descartado por peso.
- **Manter Rust no núcleo (v0):** duplica regras entre Rust e TS e atrasa a Web.
- **UI nativa (Flutter, Qt):** perde a Web e o ecossistema de animação do navegador.
- **Wails/Neutralino:** menos maduros que o Tauri 2 em updater, assinatura e plugins.
