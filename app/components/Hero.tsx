"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Terminal } from "@phosphor-icons/react";
import { BOOT_LINES } from "~/lib/ascii-art";
import { AsciiButton } from "~/components/ascii/AsciiButton";
import { AsciiLogo } from "~/components/ascii/AsciiLogo";
import { SimulatedTerminal } from "~/components/SimulatedTerminal";

function BootSequence({ onComplete }: { onComplete: () => void }) {
  const [visibleLines, setVisibleLines] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < BOOT_LINES.length) {
      const timeout = setTimeout(() => {
        setVisibleLines((prev) => [...prev, BOOT_LINES[currentIndex]]);
        setCurrentIndex((prev) => prev + 1);
      }, 150);

      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(onComplete, 400);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, onComplete]);

  return (
    <div className="font-mono text-xs sm:text-sm space-y-0.5">
      {visibleLines.map((line, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2 }}
          className={line.startsWith("[  OK  ]") ? "text-matrix-green" : "text-terminal-gray"}
        >
          {line}
          {i === visibleLines.length - 1 && currentIndex < BOOT_LINES.length && (
            <span className="animate-blink text-matrix-green">▌</span>
          )}
        </motion.div>
      ))}
    </div>
  );
}

// El arranque se muestra una vez por carga de página, no en cada visita a la pestaña.
let hasBooted = false;

/**
 * boot:   solo las líneas de carga
 * reveal: texto, KI3MI ensamblándose y pantalla apagada
 * live:   la pantalla se enciende y empieza su secuencia
 */
type Phase = "boot" | "reveal" | "live";

const SCREEN_ON_MS = 1800; // deja terminar el ensamblado del logo

const openTab = (key: string) => window.dispatchEvent(new KeyboardEvent("keydown", { key }));

export function Hero() {
  const [skipIntro] = useState(hasBooted);
  const [phase, setPhase] = useState<Phase>(hasBooted ? "live" : "boot");
  const reduce = useReducedMotion();
  const booting = phase === "boot";

  const finishBoot = useCallback(() => {
    hasBooted = true;
    setPhase("reveal");
  }, []);

  useEffect(() => {
    if (reduce) {
      hasBooted = true;
      setPhase("live");
    } else if (phase === "reveal") {
      const timeout = setTimeout(() => setPhase("live"), SCREEN_ON_MS);
      return () => clearTimeout(timeout);
    }
  }, [phase, reduce]);

  return (
    <div className="relative flow-root">
      {booting && (
        <div className="absolute inset-x-0 top-0">
          <BootSequence onComplete={finishBoot} />
        </div>
      )}

      {/* Ocupa su sitio desde el principio para que nada salte al aparecer. */}
      <motion.div
        initial={skipIntro ? false : { opacity: 0 }}
        animate={{ opacity: booting ? 0 : 1 }}
        transition={{ duration: 0.5 }}
        className={`space-y-4 ${booting ? "invisible" : ""}`}
      >
        <div className="h-[100px] sm:h-[180px] lg:h-[205px] lg:-mt-6">
          {!booting && <AsciiLogo intro={!skipIntro} className="h-full" />}
        </div>

        <div className="lg:grid lg:grid-cols-5 lg:gap-10 space-y-10 lg:space-y-0 items-start">
          <div className="lg:col-span-3 space-y-5">
            <p className="flex items-center gap-2 text-xs sm:text-sm text-terminal-gray">
              <Terminal size={16} weight="fill" className="text-matrix-green" />
              <span>
                <span className="text-dim-gray">$ </span>
                <span className="text-yellow-accent">cat</span> /proc/developer
              </span>
            </p>

            <div className="space-y-2">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-terminal-gray">
                <span className="glitch inline-block" data-text="Jose Ccente Mejia">Jose Ccente Mejia</span>
              </h1>
              <p className="text-sm sm:text-lg">
                <span className="text-matrix-green">role:</span>{" "}
                <span className="text-terminal-gray">Full-Stack Web Developer</span>
              </p>
              <p className="text-sm sm:text-base">
                <span className="text-matrix-green">status:</span>{" "}
                <span className="text-yellow-accent">Listo para construir</span>
              </p>
            </div>

            <p className="text-xs sm:text-sm text-dim-gray max-w-2xl leading-relaxed">
              Estudiante de Ingeniería de Sistemas y desarrollador Full Stack
              en formación. Apasionado por construir aplicaciones web con
              React, TypeScript, Node.js, Express y MySQL.
            </p>

            <div className="flex flex-wrap gap-4 pt-1">
              <AsciiButton onClick={() => openTab("4")}>$ ./view_projects</AsciiButton>
              <AsciiButton variant="outline" onClick={() => openTab("5")}>$ ./contact_dev</AsciiButton>
            </div>
          </div>

          <div className="lg:col-span-2">
            <SimulatedTerminal started={phase === "live"} />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
