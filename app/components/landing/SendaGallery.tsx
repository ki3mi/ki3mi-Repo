"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X, ArrowsOut } from "@phosphor-icons/react";

const SHOTS = [
  {
    src: "/resources/SendaAI/img-dashboard-dark.png",
    caption: "Dashboard · tema oscuro",
  },
  {
    src: "/resources/SendaAI/img-dashboard-white.png",
    caption: "Dashboard · tema claro",
  },
  {
    src: "/resources/SendaAI/img-study-space-dark.png",
    caption: "Espacio de trabajo por clase",
  },
  {
    src: "/resources/SendaAI/img-study-space-white.png",
    caption: "Apuntes y materiales",
  },
  {
    src: "/resources/SendaAI/img-class-progress.png",
    caption: "Avance por clase",
  },
  {
    src: "/resources/SendaAI/img-mcp-config.png",
    caption: "Conexión de clientes MCP",
  },
];

export function SendaGallery() {
  const [active, setActive] = useState<number | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <section id="galeria" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8">
      <div className="max-w-2xl space-y-4">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-senda-blue">
          $ ls ./capturas
        </p>
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Un vistazo a la interfaz
        </h2>
        <p className="text-base leading-relaxed text-senda-muted">
          Temas inspirados en VS Code, modos claro y oscuro, y paneles que tú combinas. Haz clic en
          cualquier captura para verla en grande.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SHOTS.map((shot, i) => (
          <motion.button
            key={shot.src}
            type="button"
            onClick={() => setActive(i)}
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
            className="group relative overflow-hidden rounded-xl border border-senda-line bg-senda-panel text-left transition-all duration-300 hover:-translate-y-1 hover:border-senda-cyan/40"
          >
            <img
              src={shot.src}
              alt={shot.caption}
              loading="lazy"
              className="block aspect-[16/10] w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <span className="truncate text-xs font-medium text-white">{shot.caption}</span>
              <ArrowsOut size={14} className="shrink-0 text-senda-cyan" weight="bold" />
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-50 grid place-items-center bg-black/85 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
          >
            <motion.figure
              initial={reduce ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] w-full max-w-5xl overflow-hidden rounded-xl border border-white/10 bg-senda-panel shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/5 px-4 py-2.5">
                <figcaption className="truncate text-sm text-senda-muted">
                  {SHOTS[active].caption}
                </figcaption>
                <button
                  onClick={() => setActive(null)}
                  aria-label="Cerrar"
                  className="grid h-7 w-7 place-items-center rounded-md text-senda-muted transition-colors hover:bg-white/10 hover:text-senda-text"
                >
                  <X size={16} />
                </button>
              </div>
              <img
                src={SHOTS[active].src}
                alt={SHOTS[active].caption}
                className="block max-h-[75vh] w-full object-contain"
              />
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
