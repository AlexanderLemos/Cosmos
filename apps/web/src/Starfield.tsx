import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  z: number;
  phase: number;
}

const COUNT = 420;

/**
 * Background star field on a 2D canvas: depth parallax that follows the pointer and a slow
 * twinkle. Every speed is multiplied by `motion`; at 0 (Ataraxia) it draws one still frame.
 */
export function Starfield({ motion, themeId }: { motion: number; themeId: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  // biome-ignore lint/correctness/useExhaustiveDependencies: themeId triggers a redraw with the new colors, also when motion is off
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const stars: Star[] = Array.from({ length: COUNT }, () => ({
      x: Math.random(),
      y: Math.random(),
      z: Math.random() ** 2,
      phase: Math.random() * Math.PI * 2,
    }));
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let width = 0;
    let height = 0;
    let frame = 0;

    const resize = () => {
      const dpr = Math.min(devicePixelRatio, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (motion === 0) {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(draw);
      }
    };

    const draw = (t: number) => {
      const styles = getComputedStyle(document.documentElement);
      const text = styles.getPropertyValue("--text").trim() || "#ede6d6";
      const glow = styles.getPropertyValue("--glow").trim() || "#3fc1b0";
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;
      ctx.clearRect(0, 0, width, height);

      for (const s of stars) {
        const drift = (t * 0.000004 * motion * (0.3 + s.z)) % 1;
        const x = (((s.x + drift) % 1) * width + pointer.x * 30 * s.z + width) % width;
        const y = s.y * height + pointer.y * 30 * s.z;
        const twinkle = motion ? 0.65 + 0.35 * Math.sin(t * 0.0015 * motion + s.phase) : 0.85;
        ctx.globalAlpha = (0.25 + 0.75 * s.z) * twinkle;
        ctx.fillStyle = s.z > 0.92 ? glow : text;
        ctx.beginPath();
        ctx.arc(x, y, 0.4 + s.z * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (motion > 0) frame = requestAnimationFrame(draw);
    };

    const onPointer = (e: PointerEvent) => {
      pointer.tx = e.clientX / width - 0.5;
      pointer.ty = e.clientY / height - 0.5;
    };

    resize();
    frame = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    if (motion > 0) window.addEventListener("pointermove", onPointer);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
    };
  }, [motion, themeId]);

  return (
    <div className="starfield" aria-hidden="true">
      <canvas ref={ref} />
    </div>
  );
}
