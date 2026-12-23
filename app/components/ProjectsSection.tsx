"use client";

import { motion, useReducedMotion } from "motion/react";
import { SectionHeader } from "~/components/SectionHeader";
import { TiltCard } from "~/components/ascii/TiltCard";
import { FolderOpen, ArrowSquareOut, GitBranch, type Icon } from "@phosphor-icons/react";
import { NODO_REPO_URL, NODO_URL, SENDA_REPO_URL, SENDA_URL } from "~/lib/links";
import { ASCII_FRAME_TOP, ASCII_FRAME_BOT } from "~/lib/ascii-art";

interface Project {
  title: string;
  description: string;
  tech: string[];
  year: string;
  repo: string;
  link: string;
  image?: string;
}

const projects: Project[] = [
  {
    title: "Senda-AI",
    description:
      "Open source desktop app (Electron + React) to organize courses, materials and study progress locally, with a built-in MCP server that lets AI agents query content and register progress. (Espacio de estudio)",
    tech: ["Electron", "React", "SQLite", "MCP"],
    year: "2026",
    repo: SENDA_REPO_URL,
    link: SENDA_URL,
    image: "/projects/senda-ai.webp",
  },
  {
    title: "MxFood-System",
    description: "A web application developed with Spring Boot 3 and Java 17 for managing a Mexican restaurant. It provides a comprehensive POS (Point of Sale) system featuring menu management, sales, delivery orders, user management, and metrics.",
    tech: ["Java", "Spring Boot", "MySql"],
    year: "2025",
    repo: "https://github.com/ki3mi/MxFood-SpringBoot",
    link: "",
  },
  {
    title: "Tecnology-Store",
    description: "Landing page and product catalog for Tecnology store with Next Js and Tailwind Css.",
    tech: ["Javascript", "Next Js", "Tailwind Css"],
    year: "2024",
    repo: "https://github.com/ki3mi/Tecnology-store",
    link: "https://conti-project.vercel.app/",
  },
  {
    title: "Nodo-RAG",
    description:
      "Online store with a RAG assistant that answers from its own catalog, reading prices and stock live from PostgreSQL. Hybrid retrieval with pgvector and local models through Ollama, plus an admin panel.",
    tech: ["React", "FastAPI", "pgvector", "Ollama"],
    year: "2026",
    repo: NODO_REPO_URL,
    link: NODO_URL,
    image: "/projects/nodo-rag.webp",
  },
  {
    title: "TheMazeWarrior",
    description: "A platformer game featuring jumping, dashing, double-jumping, lives, and coin collection mechanics. Developed using C# and Unity.",
    tech: ["C#", "Unity 2D"],
    year: "2024",
    repo: "https://github.com/ki3mi/TheMazeWarrior",
    link: "https://the-maze-warrior.vercel.app/",
  },
  {
    title: "LAKSHMI",
    description: "A landing page for a music producer built with Next.js and Supabase. The page leverages a Retro Synthwave aesthetic and Parallax animations. (Under construction)",
    tech: ["Next Js", "Javascript", "TailwindCss"],
    year: "2026",
    repo: "https://github.com/ki3mi/LAKSHMI-landing-page",
    link: "https://lakshmi-landing-page.vercel.app/",
  },
];

function ProjectLink({ href, icon: Icon, label, title }: { href: string; icon: Icon; label: string; title: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label}: ${title}`}
      className="flex items-center gap-1.5 border border-matrix-green/60 px-2.5 py-1.5 text-matrix-green
        transition-colors duration-100
        hover:border-yellow-accent hover:bg-yellow-accent hover:text-dark-navy
        active:bg-matrix-green
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-accent"
    >
      <Icon size={12} />$ {label}
    </a>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reduce = useReducedMotion();
  const featured = Boolean(project.image);

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      // En móvil las destacadas van primero; en rejilla, el orden evita huecos.
      className={featured ? "max-md:-order-1 md:col-span-2" : undefined}
    >
      <TiltCard
        max={featured ? 4 : 8}
        className="h-full"
      >
        <div
          className="border border-matrix-green/25 bg-dark-bg flex flex-col h-full [transform-style:preserve-3d]
            group-hover:border-matrix-green transition-colors duration-200"
        >
          <div className="flex items-center justify-between gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-surface border-b border-matrix-green/25 text-[10px] sm:text-xs text-dim-gray">
            <span className="truncate">
              <span className="text-matrix-green">▣</span>{" "}
              {project.title.toLowerCase().replace(/\s+/g, "-")} — bash
            </span>
            <span className="shrink-0">{project.year}</span>
          </div>

          <div className={`flex flex-1 flex-col [transform-style:preserve-3d] ${featured ? "sm:flex-row" : ""}`}>
            {project.image && (
              <div className="p-4 pb-0 sm:p-5 sm:pr-0 sm:w-1/2 shrink-0 [transform:translateZ(30px)]">
                <img
                  src={project.image}
                  alt={`Vista previa de ${project.title}`}
                  loading="lazy"
                  className="w-full h-36 sm:h-full sm:max-h-60 object-cover object-top border border-matrix-green/40"
                />
              </div>
            )}

            <div className="p-4 sm:p-5 space-y-3 sm:space-y-4 flex flex-col flex-1 min-w-0 [transform-style:preserve-3d]">
              <div className="flex items-center gap-2 [transform:translateZ(36px)]">
                <FolderOpen size={18} className="text-matrix-green shrink-0" weight="duotone" />
                <h3 className="text-sm sm:text-base font-bold text-terminal-gray group-hover:text-matrix-green transition-colors duration-200">
                  {project.title}
                </h3>
              </div>

              <p className="text-[11px] sm:text-xs text-dim-gray leading-relaxed flex-1">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5 sm:gap-2 [transform:translateZ(14px)]">
                {project.tech.map((t) => (
                  <span key={t} className="text-[10px] px-1.5 sm:px-2 py-0.5 border border-surface text-terminal-gray">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 text-[11px] sm:text-xs [transform:translateZ(24px)]">
                <ProjectLink href={project.repo} icon={GitBranch} label="repo" title={project.title} />
                {project.link && project.link !== project.repo && (
                  <ProjectLink href={project.link} icon={ArrowSquareOut} label="link" title={project.title} />
                )}
              </div>
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

export function ProjectsSection() {
  const reduce = useReducedMotion();

  return (
    <div className="space-y-8">
      <SectionHeader command="ls" args="-la ~/projects/" title="Projects">
        A selection of projects I&apos;ve built. Each one taught me something new.
      </SectionHeader>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}

        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="grid place-items-center md:col-span-2 lg:col-span-1"
        >
          <pre className="text-dim-gray text-[0.4rem] sm:text-[0.45rem] leading-tight select-none">
            <code>{ASCII_FRAME_TOP}</code>
            <br />
            <code>{"│  "}  More projects available on request  {"  │"}</code>
            <br />
            <code>{ASCII_FRAME_BOT}</code>
          </pre>
        </motion.div>
      </div>
    </div>
  );
}
