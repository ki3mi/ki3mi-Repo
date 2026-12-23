"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { clearGrid, createGrid, type Grid } from "~/lib/ascii3d";

/** Mismo orden que TONE en ascii3d.ts */
const PALETTE = ["#14602c", "#00b830", "#00ff41", "#fceb06", "#4b5563"];
const GLYPHS = 95; // ASCII imprimible
const CELL_RATIO = 1.7; // alto / ancho
const FRAME_MS = 1000 / 30;

export interface Frame {
  grid: Grid;
  /** segundos de animación acumulados */
  time: number;
  /** segundos desde el frame anterior */
  dt: number;
  /** cursor suavizado respecto al centro de la pieza, de -1 a 1 */
  pointer: { x: number; y: number };
  /** movimiento reducido: se dibuja un único frame */
  still: boolean;
}

interface AsciiCanvasProps {
  draw: (frame: Frame) => void;
  /** se muestra hasta el primer frame (y si no hay JS) */
  fallback?: ReactNode;
  className?: string;
  /** ancho de celda en px CSS */
  cell?: number;
  /** al cambiar, vuelve a dibujar aunque la pieza esté estática */
  redrawKey?: unknown;
}

function buildAtlas(cw: number, ch: number) {
  const atlas = document.createElement("canvas");
  atlas.width = cw * GLYPHS;
  atlas.height = ch * PALETTE.length;
  const ctx = atlas.getContext("2d")!;
  ctx.font = `700 ${cw / 0.6}px "JetBrains Mono", ui-monospace, monospace`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  PALETTE.forEach((color, row) => {
    ctx.fillStyle = color;
    for (let g = 1; g < GLYPHS; g++) {
      ctx.fillText(String.fromCharCode(g + 32), (g + 0.5) * cw, (row + 0.5) * ch);
    }
  });
  return atlas;
}

const clamp = (v: number) => Math.max(-1, Math.min(1, v));

export function AsciiCanvas({ draw, fallback, className = "", cell = 5, redrawKey }: AsciiCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawRef = useRef(draw);
  const redrawRef = useRef<() => void>(() => {});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    drawRef.current = draw;
  }, [draw]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: 0, y: 0 };
    let client: { x: number; y: number } | null = null;
    let grid: Grid | null = null;
    let atlas: HTMLCanvasElement | null = null;
    let cw = 0;
    let ch = 0;
    let raf = 0;
    let last = 0;
    let time = 0;
    let inView = true;
    let disposed = false;

    const resize = () => {
      const width = canvas.clientWidth;
      if (!width || !canvas.clientHeight) return;
      // El contenedor usa `zoom`: el rect da el tamaño real en pantalla.
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      const cellCss = width < 420 ? Math.min(cell, 4) : cell;
      const nextCw = Math.max(3, Math.round((cellCss * canvas.width) / width));
      if (nextCw !== cw || !atlas) {
        cw = nextCw;
        ch = Math.round(cw * CELL_RATIO);
        atlas = buildAtlas(cw, ch);
      }
      grid = createGrid(
        Math.max(1, Math.floor(canvas.width / cw)),
        Math.max(1, Math.floor(canvas.height / ch)),
        cw / ch
      );
    };

    const paint = (dt: number) => {
      if (!grid || !atlas) return;
      const still = motionQuery.matches;
      if (client && !still) {
        const rect = canvas.getBoundingClientRect();
        const tx = clamp((client.x - rect.left - rect.width / 2) / (rect.width / 2));
        const ty = clamp((client.y - rect.top - rect.height / 2) / rect.height);
        const ease = 1 - Math.exp(-dt * 7);
        pointer.x += (tx - pointer.x) * ease;
        pointer.y += (ty - pointer.y) * ease;
      }
      clearGrid(grid);
      drawRef.current({ grid, time, dt, pointer, still });

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const ox = (canvas.width - grid.cols * cw) >> 1;
      const oy = (canvas.height - grid.rows * ch) >> 1;
      for (let row = 0, i = 0; row < grid.rows; row++) {
        for (let col = 0; col < grid.cols; col++, i++) {
          const g = grid.glyph[i];
          if (g) {
            ctx.drawImage(atlas, g * cw, grid.tone[i] * ch, cw, ch, ox + col * cw, oy + row * ch, cw, ch);
          }
        }
      }
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const elapsed = now - last;
      if (elapsed < FRAME_MS - 2) return;
      last = now;
      const dt = Math.min(elapsed / 1000, 0.1);
      time += dt;
      paint(dt);
    };

    const sync = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      if (disposed || !atlas) return;
      if (motionQuery.matches) paint(0);
      else if (inView && !document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };

    const onPointer = (e: PointerEvent) => {
      client = { x: e.clientX, y: e.clientY };
    };
    const resizeObserver = new ResizeObserver(() => {
      if (!atlas) return;
      resize();
      paint(0);
    });
    const viewObserver = new IntersectionObserver((entries) => {
      // con la CPU cargada llegan varias entradas juntas: vale la última
      inView = entries[entries.length - 1].isIntersecting;
      sync();
    });

    redrawRef.current = () => {
      if (motionQuery.matches) paint(0);
    };

    const start = () => {
      if (disposed) return;
      resize();
      paint(0);
      setReady(true);
      resizeObserver.observe(canvas);
      viewObserver.observe(canvas);
      sync();
    };
    // Si la fuente no carga se usa la monoespaciada del sistema.
    document.fonts.load('700 16px "JetBrains Mono"').then(start, start);

    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", sync);
    motionQuery.addEventListener("change", sync);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      viewObserver.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", sync);
      motionQuery.removeEventListener("change", sync);
    };
  }, [cell]);

  useEffect(() => {
    redrawRef.current();
  }, [redrawKey]);

  return (
    <div className={`relative overflow-hidden ${className}`} aria-hidden>
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      {!ready && fallback && (
        <div className="absolute inset-0 grid place-items-center overflow-hidden">{fallback}</div>
      )}
    </div>
  );
}
