"use client";

import { useCallback, useRef } from "react";
import { ASCII_LOGO } from "~/lib/ascii-art";
import { extrudeBitmap, renderPoints, type PointCloud } from "~/lib/ascii3d";
import { AsciiCanvas, type Frame } from "./AsciiCanvas";

// K I 3 M I
const LOGO = [
  "##..##...##...#####....##...##...##",
  "##.##....##.......##...###.###...##",
  "####.....##.......##...#######...##",
  "###......##....####....##.#.##...##",
  "####.....##.......##...##...##...##",
  "##.##....##.......##...##...##...##",
  "##..##...##...#####....##...##...##",
];
const WIDTH = LOGO[0].length;
const HEIGHT = LOGO.length;
const DEPTH = 2.4;
const INTRO_S = 1.4;

let cachedCloud: PointCloud | null = null;

export function AsciiLogo({ intro, className }: { intro: boolean; className?: string }) {
  const withIntro = useRef(intro);

  const draw = useCallback(({ grid, time, pointer, still }: Frame) => {
    cachedCloud ??= extrudeBitmap(LOGO, DEPTH, 8);
    const scale = Math.min(
      grid.cols / (WIDTH * 1.12),
      grid.rows / (grid.aspect * (HEIGHT + DEPTH) * 1.12)
    );
    const progress = still || !withIntro.current ? 1 : Math.min(1, time / INTRO_S);
    const pending = (1 - progress) ** 3;
    const sway = still ? -0.32 : Math.sin(time * 0.7) * 0.28;

    renderPoints(grid, cachedCloud, {
      rx: -0.16 - pointer.y * 0.28,
      ry: sway + pointer.x * 0.3 + pending * 5,
      scale,
      dist: 58,
      light: [pointer.x * 17 + (still ? -6 : Math.sin(time * 0.9) * 7), -5 + pointer.y * 6, 15],
      scatter: pending * 14,
    });
  }, []);

  return (
    <AsciiCanvas
      draw={draw}
      className={className}
      cell={5}
      fallback={
        <pre className="text-matrix-green text-[0.4rem] sm:text-xs leading-tight font-bold">{ASCII_LOGO}</pre>
      }
    />
  );
}
