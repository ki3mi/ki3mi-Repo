"use client";

import { useState } from "react";
import { ArrowLeft, GithubLogo, List, X } from "@phosphor-icons/react";
import { SendaHero } from "./SendaHero";
import { SendaFeatures } from "./SendaFeatures";
import { SendaMcp } from "./SendaMcp";
import { SendaGallery } from "./SendaGallery";
import { SendaCta } from "./SendaCta";

const NAV_LINKS = [
  { href: "#caracteristicas", label: "Características" },
  { href: "#mcp", label: "MCP" },
  { href: "#galeria", label: "Galería" },
];

export function SendaLanding() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-senda-bg text-senda-text font-display antialiased selection:bg-senda-cyan/30">
      {/* Fondos decorativos */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(60%_40%_at_50%_-10%,rgba(79,140,255,0.18),transparent_70%),radial-gradient(40%_30%_at_90%_10%,rgba(168,85,247,0.12),transparent_70%),radial-gradient(40%_30%_at_5%_20%,rgba(34,211,238,0.10),transparent_70%)]"
      />

      <header className="sticky top-0 z-40 border-b border-white/5 bg-senda-bg/70 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <a
              href="/"
              className="flex items-center gap-1.5 text-sm text-senda-muted transition-colors hover:text-senda-text"
            >
              <ArrowLeft size={15} weight="bold" />
              <span className="hidden sm:inline">Portafolio</span>
            </a>
            <span className="h-4 w-px bg-white/10" />
            <a href="#" className="flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-md bg-gradient-to-br from-senda-cyan to-senda-blue text-[11px] font-bold text-senda-bg">
                SA
              </span>
              <span className="text-sm font-semibold tracking-tight">
                Senda<span className="text-senda-cyan">-AI</span>
              </span>
            </a>
          </div>

          <div className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-senda-muted transition-colors hover:text-senda-text"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/ki3mi/Senda-AI"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-sm transition-colors hover:border-senda-cyan/40 hover:bg-white/10 sm:flex"
            >
              <GithubLogo size={16} weight="fill" />
              GitHub
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Abrir menú"
              className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-senda-muted transition-colors hover:text-senda-text md:hidden"
            >
              {open ? <X size={17} /> : <List size={17} />}
            </button>
          </div>
        </nav>

        {open && (
          <div className="border-t border-white/5 bg-senda-bg/95 px-5 py-3 md:hidden">
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-2 text-sm text-senda-muted transition-colors hover:bg-white/5 hover:text-senda-text"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="https://github.com/ki3mi/Senda-AI"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-senda-muted transition-colors hover:bg-white/5 hover:text-senda-text"
              >
                <GithubLogo size={16} weight="fill" />
                Ver en GitHub
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="relative z-10">
        <SendaHero />
        <SendaFeatures />
        <SendaMcp />
        <SendaGallery />
        <SendaCta />
      </main>

      <footer className="relative z-10 border-t border-white/5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-senda-muted sm:flex-row sm:px-8">
          <p>
            © 2026 Jose Ccente Mejia ·{" "}
            <span className="text-senda-cyan">Senda-AI</span> es open source bajo licencia MIT.
          </p>
          <a
            href="/"
            className="flex items-center gap-1.5 transition-colors hover:text-senda-text"
          >
            <ArrowLeft size={14} weight="bold" />
            Volver al portafolio
          </a>
        </div>
      </footer>
    </div>
  );
}
