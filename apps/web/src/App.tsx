import { estimateTokens, parseNote } from "@cosmos/core";
import { BUILT_IN_THEMES } from "@cosmos/ui";
import { motion as m } from "motion/react";
import { useMemo, useState } from "react";
import { platform } from "./platform";
import { Starfield } from "./Starfield";
import { useAppearance } from "./useAppearance";

const SAMPLE = `---
tags: [ideia]
---
# Kháos

Uma ideia solta sobre [[Órion]] e [[Memória de projeto|memória]].
Ligar com #astronomia e #agentes.
`;

export function App() {
  const { appearance, theme, motion, reducedMotion, update } = useAppearance();
  const [text, setText] = useState(SAMPLE);
  const note = useMemo(() => parseNote(text), [text]);

  const reveal = (i: number) =>
    motion === 0
      ? {}
      : {
          initial: { opacity: 0, y: "0.4em", filter: "blur(8px)" },
          animate: { opacity: 1, y: 0, filter: "blur(0px)" },
          transition: {
            duration: 1.1 * motion,
            delay: (0.2 + i * 0.07) * motion,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <>
      <Starfield motion={motion} themeId={theme.id} />
      <main className="shell">
        <header className="hero">
          <p className="eyebrow">κόσμος · {platform === "desktop" ? "Desktop" : "Web"}</p>
          <h1 aria-label="COSMOS">
            {[..."COSMOS"].map((ch, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: static word, letters repeat
              <m.span key={i} aria-hidden="true" {...reveal(i)}>
                {ch}
              </m.span>
            ))}
          </h1>
          <m.p className="tagline" {...reveal(7)}>
            Toda ideia nasce no Caos. O Cosmos é a ordem que você dá a ela.
          </m.p>
        </header>

        <section className="panels">
          <article className="panel" aria-labelledby="khaos-title">
            <h2 id="khaos-title">Kháos</h2>
            <p className="hint">Escreva em Markdown. O núcleo compartilhado lê links e tags.</p>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              spellCheck={false}
              aria-label="Nota em Markdown"
            />
            <dl className="facts">
              <dt>Links</dt>
              <dd>{note.links.map((l) => l.alias ?? l.target).join(" · ") || "—"}</dd>
              <dt>Tags</dt>
              <dd>{note.tags.map((t) => `#${t}`).join(" ") || "—"}</dd>
              <dt>Tokens</dt>
              <dd>≈ {estimateTokens(text)}</dd>
            </dl>
          </article>

          <article className="panel" aria-labelledby="look-title">
            <h2 id="look-title">Aparência</h2>
            <fieldset className="themes">
              <legend className="label">Tema</legend>
              {BUILT_IN_THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={t.id === theme.id}
                  onClick={() => update({ themeId: t.id })}
                  style={{
                    background: t.tokens.bg,
                    color: t.tokens.text,
                    borderColor: t.tokens.accent,
                  }}
                >
                  {t.name}
                </button>
              ))}
            </fieldset>
            <label className="slider">
              <span className="label">
                Movimento{" "}
                <output>
                  {appearance.motion === 0 ? "Ataraxia" : `${Math.round(appearance.motion * 100)}%`}
                </output>
              </span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={appearance.motion}
                onChange={(e) => update({ motion: Number(e.target.value) })}
              />
            </label>
            {reducedMotion && (
              <p className="hint">
                Seu sistema pede menos movimento; as animações ficam desligadas.
              </p>
            )}
            <label className="slider">
              <span className="label">
                Tamanho do texto <output>{Math.round(appearance.fontScale * 100)}%</output>
              </span>
              <input
                type="range"
                min={0.8}
                max={1.4}
                step={0.05}
                value={appearance.fontScale}
                onChange={(e) => update({ fontScale: Number(e.target.value) })}
              />
            </label>
          </article>
        </section>
      </main>
    </>
  );
}
