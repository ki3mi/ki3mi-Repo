"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  Books,
  CalendarCheck,
  Palette,
  SquaresFour,
  TerminalWindow,
} from "@phosphor-icons/react";

const FEATURES = [
  {
    icon: Books,
    title: "Biblioteca de cursos",
    description:
      "Cursos con clases y subtemas, con importación y exportación de cursos completos cuando los necesites.",
  },
  {
    icon: SquaresFour,
    title: "Espacio de trabajo por clase",
    description:
      "Paneles combinables con apuntes, archivos adjuntos, materiales Markdown y tarjetas de repaso.",
  },
  {
    icon: CalendarCheck,
    title: "Retoma donde estabas",
    description:
      "Un inicio que te lleva directo a la clase en curso con su avance por delante, más un calendario de actividad.",
  },
  {
    icon: Palette,
    title: "Temas de VS Code",
    description:
      "One Dark Pro, Dracula, Tokyo Night, GitHub y Catppuccin, con modos claro, oscuro y automático.",
  },
];

const STACK = [
  "Electron",
  "React",
  "Vite",
  "SQLite",
  "Node.js",
  "MCP",
  "Windows x64",
];

export function SendaFeatures() {
  const reduce = useReducedMotion();

  return (
    <section id="caracteristicas" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8">
      <div className="max-w-2xl space-y-4">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-senda-blue">
          $ ls ./caracteristicas
        </p>
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Todo lo que necesitas para estudiar, en una sola app
        </h2>
        <p className="text-base leading-relaxed text-senda-muted">
          Sin cuentas, sin sincronizaciones y sin dependencia de la nube: tu biblioteca vive en tu
          disco y tú decides qué se comparte.
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((f, i) => {
          const Icon = f.icon;
          return (
            <motion.div
              key={f.title}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="group rounded-xl border border-senda-line bg-senda-panel/70 p-5 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-senda-cyan/40"
            >
              <div className="mb-4 grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-senda-cyan/20 to-senda-violet/20 text-senda-cyan transition-colors group-hover:text-senda-text">
                <Icon size={20} weight="duotone" />
              </div>
              <h3 className="mb-2 text-sm font-semibold text-senda-text">{f.title}</h3>
              <p className="text-sm leading-relaxed text-senda-muted">{f.description}</p>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-12 flex flex-col gap-5 rounded-xl border border-senda-line bg-senda-panel/50 p-6 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <TerminalWindow size={20} className="mt-0.5 text-senda-violet" weight="duotone" />
          <div>
            <h3 className="text-sm font-semibold">Hecho con</h3>
            <p className="text-sm text-senda-muted">
              Escritorio local, base de datos en SQLite y pruebas con <code className="font-mono text-xs text-senda-cyan">node:test</code>.
            </p>
          </div>
        </div>
        <ul className="flex flex-wrap gap-2">
          {STACK.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-senda-muted transition-colors hover:border-senda-blue/40 hover:text-senda-text"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
