"use client";

import { type PointerEvent, useCallback, useMemo, useRef } from "react";
import { project, spherePoints, TONE } from "~/lib/ascii3d";
import { AsciiCanvas, type Frame } from "./AsciiCanvas";

const DOTS = spherePoints(420);
const DOT = ".".charCodeAt(0) - 32;
const COLON = ":".charCodeAt(0) - 32;
const DIST = 4;

interface SkillSphereProps {
  /** nombre y logo de cada tecnología */
  items: { name: string; image: string }[];
  active: string | null;
  className?: string;
}

export function SkillSphere({ items, active, className = "" }: SkillSphereProps) {
  const spin = useRef({ rx: -0.3, ry: 0.4, vx: 0, vy: 0, dragging: false });
  const iconRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const spots = useMemo(() => spherePoints(items.length), [items.length]);

  const draw = useCallback(
    ({ grid, dt, still }: Frame) => {
      const s = spin.current;
      if (!still && !s.dragging) {
        // la inercia del arrastre decae hasta el giro base
        const decay = Math.exp(-dt * 2);
        s.vy = 0.35 + (s.vy - 0.35) * decay;
        s.vx *= decay;
        s.ry += s.vy * dt;
        s.rx += s.vx * dt;
        s.rx += (-0.3 - s.rx) * (1 - Math.exp(-dt * 0.6));
      }

      const scale = Math.min(grid.cols / 2.9, grid.rows / grid.aspect / 2.25);
      const view = { rx: s.rx, ry: s.ry, scale, dist: DIST };

      for (const dot of DOTS) {
        const point = project(dot, grid, view);
        const col = Math.floor(point.col);
        const row = Math.floor(point.row);
        const { z } = point;
        if (col < 0 || col >= grid.cols || row < 0 || row >= grid.rows) continue;
        const cell = row * grid.cols + col;
        if (z <= grid.depth[cell]) continue;
        grid.depth[cell] = z;
        grid.glyph[cell] = z > 0.35 ? COLON : DOT;
        grid.tone[cell] = z > 0.35 ? TONE.mid : z > -0.2 ? TONE.deep : TONE.gray;
      }

      // Los logos son elementos del DOM: se mueven aquí, sin renderizar React.
      items.forEach(({ name }, i) => {
        const icon = iconRefs.current[i];
        if (!icon) return;
        const { col, row, z } = project(spots[i], grid, view);
        const near = (z + 1) / 2; // 0 = detrás, 1 = delante
        const isActive = name === active;
        icon.style.left = `${(col / grid.cols) * 100}%`;
        icon.style.top = `${(row / grid.rows) * 100}%`;
        icon.style.transform = `translate(-50%, -50%) scale(${isActive ? 1.35 : 0.5 + near * 0.6})`;
        icon.style.opacity = String(isActive ? 1 : 0.2 + near * 0.8);
        icon.style.zIndex = String(isActive ? 200 : Math.round(near * 100));
      });
    },
    [items, spots, active]
  );

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    Object.assign(spin.current, { dragging: true, vx: 0, vy: 0 });
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const s = spin.current;
    if (!s.dragging) return;
    const dy = e.movementX * 0.008;
    const dx = -e.movementY * 0.008;
    s.ry += dy;
    s.rx = Math.max(-1.2, Math.min(1.2, s.rx + dx));
    s.vy = dy * 30;
    s.vx = dx * 30;
  };
  const stop = () => {
    spin.current.dragging = false;
  };

  return (
    <div
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={stop}
      onPointerCancel={stop}
      className={`relative isolate cursor-grab active:cursor-grabbing select-none touch-pan-y ${className}`}
    >
      <AsciiCanvas draw={draw} redrawKey={active} cell={6} className="h-full" />
      {items.map(({ name, image }, i) => (
        <span
          key={name}
          ref={(el) => {
            iconRefs.current[i] = el;
          }}
          aria-hidden
          className={`pointer-events-none absolute h-10 w-10 opacity-0 transition-colors duration-200 sm:h-12 sm:w-12 ${
            name === active ? "bg-yellow-accent" : "bg-matrix-green"
          }`}
          style={{
            mask: `url(${image}) no-repeat center / contain`,
            WebkitMask: `url(${image}) no-repeat center / contain`,
          }}
        />
      ))}
    </div>
  );
}
