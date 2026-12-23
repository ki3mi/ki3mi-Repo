"use client";

import { useCallback, useRef } from "react";
import { extrudeBitmap, renderPoints, type PointCloud } from "~/lib/ascii3d";
import { AsciiCanvas, type Frame } from "./AsciiCanvas";

const AT = [
  "...#######...",
  "..#.......#..",
  ".#..###.#..#.",
  "#..#...##...#",
  "#..#....#...#",
  "#..#....#...#",
  "#..#...##..#.",
  "#...###..##..",
  ".#...........",
  "..#......#...",
  "...######....",
];
const SIZE = 13;

let cachedCloud: PointCloud | null = null;

/** Arroba extruida. Con `celebrate` da un giro rápido y se vuelve amarilla. */
export function AsciiAt({ celebrate, className }: { celebrate: boolean; className?: string }) {
  const extra = useRef(0);

  const draw = useCallback(
    ({ grid, time, dt, pointer, still }: Frame) => {
      cachedCloud ??= extrudeBitmap(AT, 1.3, 8);
      // al terminar la celebración completa la vuelta en curso
      const target = celebrate ? Math.PI * 6 : 0;
      if (!celebrate) extra.current %= Math.PI * 2;
      extra.current += (target - extra.current) * (1 - Math.exp(-dt * 2.5));

      renderPoints(grid, cachedCloud, {
        rx: -0.15 - pointer.y * 0.3,
        ry: (still ? -0.4 : Math.sin(time * 0.8) * 0.38) + pointer.x * 0.25 + (still ? 0 : extra.current),
        scale: Math.min(grid.cols / (SIZE * 1.3), grid.rows / grid.aspect / (SIZE * 0.98)),
        dist: 34,
        light: [pointer.x * 8 - 4, -5, 13],
        hot: celebrate,
      });
    },
    [celebrate]
  );

  return <AsciiCanvas draw={draw} redrawKey={celebrate} cell={5} className={className} />;
}
