"use client";

import { motion, useReducedMotion } from "motion/react";
import { Check, PlugsConnected, ShieldCheck } from "@phosphor-icons/react";

const CLIENTS = ["Codex", "OpenCode", "Claude Code", "Claude Desktop", "Gemini CLI"];

const POINTS = [
  "Se activa desde Ajustes → MCP, con configuración por cliente.",
  "Habilitas cursos concretos y concedes el permiso adicional solo si quieres.",
  "Funciona con Streamable HTTP y un puente local en tu equipo.",
];

export function SendaMcp() {
  const reduce = useReducedMotion();

  return (
    <section id="mcp" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8">
      <div className="relative overflow-hidden rounded-2xl border border-senda-line bg-gradient-to-br from-senda-panel via-senda-panel to-senda-blue/10 p-6 sm:p-10">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-senda-violet/20 blur-3xl"
        />

        <div className="grid items-center gap-10 lg:grid-cols-2">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-senda-violet/30 bg-senda-violet/10 px-3.5 py-1.5 text-xs font-medium text-senda-violet">
              <PlugsConnected size={14} weight="duotone" />
              Servidor MCP local
            </div>

            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Tu agente de IA lee tu material
              <span className="bg-gradient-to-r from-senda-violet to-senda-cyan bg-clip-text text-transparent">
                {" "}
                y registra tu avance
              </span>
            </h2>

            <p className="text-base leading-relaxed text-senda-muted">
              Espacio de estudio incluye un servidor MCP que permite a tu cliente de IA consultar
              los cursos y materiales habilitados, repasar y guardar el progreso. Nada viaja a la
              nube: el servidor corre en tu máquina.
            </p>

            <ul className="space-y-3">
              {POINTS.map((p) => (
                <li key={p} className="flex items-start gap-3 text-sm text-senda-muted">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-senda-cyan/15 text-senda-cyan">
                    <Check size={12} weight="bold" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>

            <div className="space-y-2 pt-1">
              <p className="flex items-center gap-2 text-xs uppercase tracking-widest text-senda-muted">
                <ShieldCheck size={14} className="text-senda-cyan" weight="duotone" />
                Compatible con
              </p>
              <ul className="flex flex-wrap gap-2">
                {CLIENTS.map((c) => (
                  <li
                    key={c}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-senda-text transition-colors hover:border-senda-cyan/40"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div
              aria-hidden
              className="absolute -inset-4 rounded-2xl bg-gradient-to-tr from-senda-violet/25 to-senda-cyan/20 blur-xl"
            />
            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-black/40 shadow-2xl shadow-black/50">
              <div className="flex items-center gap-2 border-b border-white/5 bg-white/[0.03] px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="ml-2 truncate font-mono text-[11px] text-senda-muted">
                  ajustes → mcp
                </span>
              </div>
              <img
                src="/resources/SendaAI/img-mcp-config.png"
                alt="Pantalla de configuración MCP de Espacio de estudio con los clientes de IA conectados"
                className="block w-full"
                loading="lazy"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
