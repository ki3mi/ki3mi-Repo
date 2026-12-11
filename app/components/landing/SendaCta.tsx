"use client";

import { motion, useReducedMotion } from "motion/react";
import { Copy, GithubLogo, TerminalWindow } from "@phosphor-icons/react";

const COMMANDS = [
  "git clone https://github.com/ki3mi/Senda-AI.git",
  "cd Senda-AI",
  "npm install",
  "npm start",
];

export function SendaCta() {
  const reduce = useReducedMotion();

  const copyAll = () => {
    navigator.clipboard?.writeText(COMMANDS.join("\n")).catch(() => {});
  };

  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 pt-4 sm:px-8">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-2xl border border-senda-line bg-senda-panel/70 p-6 backdrop-blur sm:p-10"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_50%_0%,rgba(34,211,238,0.12),transparent_70%)]"
        />

        <div className="relative grid items-center gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Clónalo y arranca en un minuto
            </h2>
            <p className="text-base leading-relaxed text-senda-muted">
              Requisitos: Windows x64 y Node.js con npm. El instalador NSIS se genera con{" "}
              <code className="font-mono text-xs text-senda-cyan">npm run dist:win</code>.
            </p>
            <a
              href="https://github.com/ki3mi/Senda-AI"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-senda-cyan to-senda-blue px-5 py-3 text-sm font-semibold text-senda-bg transition-all hover:brightness-110 active:scale-[0.98]"
            >
              <GithubLogo size={16} weight="fill" />
              Explorar el repositorio
            </a>
          </div>

          <div className="overflow-hidden rounded-xl border border-white/10 bg-black/50">
            <div className="flex items-center justify-between border-b border-white/5 px-4 py-2.5">
              <span className="flex items-center gap-2 font-mono text-[11px] text-senda-muted">
                <TerminalWindow size={13} weight="duotone" className="text-senda-cyan" />
                terminal
              </span>
              <button
                onClick={copyAll}
                className="flex items-center gap-1.5 rounded-md border border-white/10 px-2 py-1 font-mono text-[11px] text-senda-muted transition-colors hover:border-senda-cyan/40 hover:text-senda-text"
              >
                <Copy size={11} />
                copiar
              </button>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed">
              <code>
                {COMMANDS.map((cmd, i) => (
                  <div key={cmd}>
                    <span className="text-senda-violet">$ </span>
                    <span className={i === 0 ? "text-senda-cyan" : "text-senda-text"}>{cmd}</span>
                  </div>
                ))}
              </code>
            </pre>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
