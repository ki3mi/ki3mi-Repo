"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowSquareOut, DownloadSimple, ShieldCheck } from "@phosphor-icons/react";

const HIGHLIGHTS = [
  { label: "100% local", detail: "Sin nube" },
  { label: "Windows x64", detail: "Escritorio" },
  { label: "Servidor MCP", detail: "Clientes de IA" },
];

export function SendaHero() {
  const reduce = useReducedMotion();

  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-8 sm:pt-24">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-7">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-senda-cyan/25 bg-senda-cyan/10 px-3.5 py-1.5 text-xs font-medium text-senda-cyan"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-senda-cyan" />
            Open source · MIT
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="space-y-4"
          >
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-senda-blue">
              Senda-AI
            </p>
            <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.4rem]">
              Tus cursos, tu material y tu avance.
              <span className="mt-2 block bg-gradient-to-r from-senda-cyan via-senda-blue to-senda-violet bg-clip-text text-transparent">
                Con tu agente de IA dentro.
              </span>
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-senda-muted sm:text-lg">
              <strong className="font-medium text-senda-text">Espacio de estudio</strong> es una
              aplicación de escritorio local para Windows donde organizas cursos, materiales,
              repaso y avance en un solo lugar. Todo vive en tu equipo, y un servidor MCP deja que
              tu cliente de IA estudie contigo.
            </p>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="flex flex-wrap items-center gap-3"
          >
            <a
              href="https://github.com/ki3mi/Senda-AI"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-senda-cyan to-senda-blue px-5 py-3 text-sm font-semibold text-senda-bg transition-all hover:brightness-110 active:scale-[0.98]"
            >
              <DownloadSimple size={16} weight="bold" />
              Ver en GitHub
            </a>
            <a
              href="#caracteristicas"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium transition-colors hover:border-white/25 hover:bg-white/10"
            >
              Explorar características
              <ArrowSquareOut size={15} />
            </a>
          </motion.div>

          <motion.dl
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="flex flex-wrap gap-x-8 gap-y-4 border-t border-white/5 pt-6"
          >
            {HIGHLIGHTS.map((h) => (
              <div key={h.label}>
                <dt className="text-sm font-medium text-senda-text">{h.label}</dt>
                <dd className="text-xs text-senda-muted">{h.detail}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Imagen principal */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div
            aria-hidden
            className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-senda-blue/25 via-senda-violet/15 to-senda-cyan/25 blur-2xl"
          />
          <div className="relative overflow-hidden rounded-xl border border-white/10 bg-senda-panel shadow-2xl shadow-black/50">
            <div className="flex items-center gap-2 border-b border-white/5 bg-white/[0.03] px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="ml-2 truncate font-mono text-[11px] text-senda-muted">
                senda-ai://agente-en-clase
              </span>
            </div>
            <img
              src="/resources/SendaAI/img-agent-with-mcp-in-class.png"
              alt="Agente de IA conectado por MCP a una clase dentro de Espacio de estudio"
              className="block w-full"
              loading="eager"
            />
          </div>

          <div className="mt-4 flex items-center gap-2 text-xs text-senda-muted">
            <ShieldCheck size={14} className="text-senda-cyan" weight="duotone" />
            El material nunca sale de tu equipo: el servidor MCP es local.
          </div>
        </motion.div>
      </div>
    </section>
  );
}
