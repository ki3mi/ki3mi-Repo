/**
 * Motor 3D mínimo que dibuja con caracteres.
 * Funciones puras: sin React y sin DOM.
 *
 * Ejes: x hacia la derecha, y hacia abajo, z hacia el espectador.
 */

export const RAMP = " .:-=+*#%@";

/** Índices de color; el canvas los traduce a la paleta del sitio. */
export const TONE = {
  deep: 0,
  mid: 1,
  bright: 2,
  hot: 3,
  gray: 4,
} as const;

const toGlyph = (char: string) => char.charCodeAt(0) - 32;
const RAMP_GLYPHS = Uint8Array.from(RAMP, toGlyph);

export interface Grid {
  cols: number;
  rows: number;
  /** ancho / alto de una celda */
  aspect: number;
  /** código ASCII - 32; 0 = vacío */
  glyph: Uint8Array;
  tone: Uint8Array;
  depth: Float32Array;
}

export interface PointCloud {
  count: number;
  pos: Float32Array;
  nrm: Float32Array;
  /** desplazamiento aleatorio por punto, para dispersar y ensamblar */
  rand: Float32Array;
}

export interface View {
  rx: number;
  ry: number;
  /** columnas por unidad de mundo */
  scale: number;
  /** distancia de la cámara al origen */
  dist: number;
  light: readonly [number, number, number];
  /** 0 = ensamblado */
  scatter?: number;
  /** brillo de las caras laterales respecto a la frontal */
  sideDim?: number;
  /** pinta la superficie en amarillo */
  hot?: boolean;
}

export function createGrid(cols: number, rows: number, aspect: number): Grid {
  const size = cols * rows;
  return {
    cols,
    rows,
    aspect,
    glyph: new Uint8Array(size),
    tone: new Uint8Array(size),
    depth: new Float32Array(size),
  };
}

export function clearGrid(grid: Grid) {
  grid.glyph.fill(0);
  grid.depth.fill(-Infinity);
}

export function createCloud(pos: number[], nrm: number[]): PointCloud {
  const rand = new Float32Array(pos.length);
  for (let i = 0; i < rand.length; i++) rand[i] = Math.random() * 2 - 1;
  return {
    count: pos.length / 3,
    pos: Float32Array.from(pos),
    nrm: Float32Array.from(nrm),
    rand,
  };
}

/** Da volumen a un mapa de píxeles ('#' = lleno). Solo genera caras expuestas. */
export function extrudeBitmap(rows: readonly string[], depth: number, density: number): PointCloud {
  const height = rows.length;
  const width = Math.max(...rows.map((r) => r.length));
  const filled = (x: number, y: number) => rows[y]?.[x] === "#";
  const pos: number[] = [];
  const nrm: number[] = [];
  const steps = Math.ceil(density);
  const depthSteps = Math.ceil(depth * density);
  const half = depth / 2;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (!filled(x, y)) continue;
      const left = x - width / 2;
      const top = y - height / 2;

      for (let i = 0; i < steps; i++) {
        const u = (i + 0.5) / steps;
        for (let j = 0; j < steps; j++) {
          const v = (j + 0.5) / steps;
          pos.push(left + u, top + v, half, left + u, top + v, -half);
          nrm.push(0, 0, 1, 0, 0, -1);
        }
        for (let k = 0; k < depthSteps; k++) {
          const z = -half + ((k + 0.5) / depthSteps) * depth;
          if (!filled(x - 1, y)) pos.push(left, top + u, z), nrm.push(-1, 0, 0);
          if (!filled(x + 1, y)) pos.push(left + 1, top + u, z), nrm.push(1, 0, 0);
          if (!filled(x, y - 1)) pos.push(left + u, top, z), nrm.push(0, -1, 0);
          if (!filled(x, y + 1)) pos.push(left + u, top + 1, z), nrm.push(0, 1, 0);
        }
      }
    }
  }
  return createCloud(pos, nrm);
}

/** Puntos uniformes sobre una esfera de radio 1 (espiral de Fibonacci). */
export function spherePoints(n: number): [number, number, number][] {
  const golden = Math.PI * (3 - Math.sqrt(5));
  return Array.from({ length: n }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / n;
    const r = Math.sqrt(1 - y * y);
    return [Math.cos(golden * i) * r, y, Math.sin(golden * i) * r];
  });
}

/** Proyecta un punto suelto a celdas (sin redondear). `z` es la profundidad ya rotada. */
export function project(
  [x, y, z]: readonly [number, number, number],
  grid: Grid,
  view: Pick<View, "rx" | "ry" | "scale" | "dist">
) {
  const x1 = x * Math.cos(view.ry) + z * Math.sin(view.ry);
  const z1 = -x * Math.sin(view.ry) + z * Math.cos(view.ry);
  const y1 = y * Math.cos(view.rx) - z1 * Math.sin(view.rx);
  const z2 = y * Math.sin(view.rx) + z1 * Math.cos(view.rx);
  const k = (view.dist / (view.dist - z2)) * view.scale;
  return {
    col: grid.cols / 2 + x1 * k,
    row: grid.rows / 2 + y1 * k * grid.aspect,
    z: z2,
  };
}

export function renderPoints(grid: Grid, cloud: PointCloud, view: View) {
  const { cols, rows, aspect, glyph, tone, depth } = grid;
  const { pos, nrm, rand, count } = cloud;
  const { scale, dist, light, scatter = 0, sideDim = 0.5, hot = false } = view;
  const sx = Math.sin(view.rx);
  const cx = Math.cos(view.rx);
  const sy = Math.sin(view.ry);
  const cy = Math.cos(view.ry);
  const levels = RAMP_GLYPHS.length - 1;

  for (let p = 0, i = 0; p < count; p++, i += 3) {
    const px = pos[i] + rand[i] * scatter;
    const py = pos[i + 1] + rand[i + 1] * scatter;
    const pz = pos[i + 2] + rand[i + 2] * scatter;
    const x = px * cy + pz * sy;
    const z1 = -px * sy + pz * cy;
    const y = py * cx - z1 * sx;
    const z = py * sx + z1 * cx;
    if (z >= dist * 0.9) continue;

    const nx = nrm[i] * cy + nrm[i + 2] * sy;
    const n1 = -nrm[i] * sy + nrm[i + 2] * cy;
    const ny = nrm[i + 1] * cx - n1 * sx;
    const nz = nrm[i + 1] * sx + n1 * cx;
    // cara de espaldas a la cámara
    if (-nx * x - ny * y + nz * (dist - z) <= 0) continue;

    const k = (dist / (dist - z)) * scale;
    const col = Math.floor(cols / 2 + x * k);
    const row = Math.floor(rows / 2 + y * k * aspect);
    if (col < 0 || col >= cols || row < 0 || row >= rows) continue;
    const cell = row * cols + col;
    if (z <= depth[cell]) continue;

    const lx = light[0] - x;
    const ly = light[1] - y;
    const lz = light[2] - z;
    const diffuse = Math.max(0, (nx * lx + ny * ly + nz * lz) / Math.sqrt(lx * lx + ly * ly + lz * lz));

    let shade: number;
    let color: number;
    if (Math.abs(nrm[i + 2]) < 0.5) {
      shade = (0.3 + 0.7 * diffuse) * sideDim;
      color = shade > 0.36 ? TONE.mid : TONE.deep;
    } else {
      shade = 0.45 + 0.55 * diffuse;
      color = diffuse > 0.94 ? TONE.hot : diffuse > 0.55 ? TONE.bright : TONE.mid;
    }
    if (hot && color >= TONE.mid) color = TONE.hot;

    depth[cell] = z;
    glyph[cell] = RAMP_GLYPHS[Math.max(1, Math.min(levels, Math.round(shade * levels)))];
    tone[cell] = color;
  }
}
