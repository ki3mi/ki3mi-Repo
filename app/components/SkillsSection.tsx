"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { SectionHeader } from "~/components/SectionHeader";
import { SkillSphere } from "~/components/ascii/SkillSphere";
import { CONCEPTS, STACK, type Tech } from "~/lib/skills";
import { useI18n } from "~/lib/i18n";
import { openTab } from "~/lib/tabs";

const sphereItems = STACK.flatMap(({ items }) => items);

function ConceptItem({ concept, index }: { concept: (typeof CONCEPTS)[number]; index: number }) {
  const reduce = useReducedMotion();
  const { skills } = useI18n().t;
  const { name, detail } = skills.concepts[concept.id];

  return (
    <motion.li
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="flex flex-col gap-2 border border-matrix-green/25 bg-dark-bg p-4 sm:p-5"
    >
      <h3 className="text-sm sm:text-base font-bold text-matrix-green">{name}</h3>
      <p className="flex-1 text-xs sm:text-sm text-terminal-gray leading-relaxed">{detail}</p>
      <button
        type="button"
        onClick={() => openTab("4")}
        aria-label={skills.usedIn(concept.project)}
        className="self-start py-1 text-xs text-yellow-accent underline-offset-4 hover:underline cursor-pointer
          focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-accent"
      >
        → {concept.project}
      </button>
    </motion.li>
  );
}

function TechItem({ tech, onActive }: { tech: Tech; onActive: (name: string | null) => void }) {
  const mask = `url(${tech.image}) no-repeat center / contain`;

  return (
    <li
      onPointerEnter={() => onActive(tech.name)}
      onPointerLeave={() => onActive(null)}
      className="group flex items-center gap-3 border border-surface bg-dark-bg px-3 py-2 text-terminal-gray
        transition-colors duration-200 hover:border-yellow-accent/60 hover:text-yellow-accent"
    >
      <span
        aria-hidden
        className="h-6 w-6 shrink-0 bg-current"
        style={{ mask, WebkitMask: mask }}
      />
      <span className="min-w-0">
        <span className="block text-xs sm:text-sm">{tech.name}</span>
        {tech.projects.length > 0 && (
          <span className="block text-[10px] text-dim-gray">{tech.projects.join(", ")}</span>
        )}
      </span>
    </li>
  );
}

export function SkillsSection() {
  const [active, setActive] = useState<string | null>(null);
  const { skills } = useI18n().t;

  return (
    <div className="space-y-14">
      <div className="space-y-8">
        <SectionHeader command="cat" args="~/knowledge.md" title={skills.knowledgeTitle}>
          {skills.knowledgeIntro}
        </SectionHeader>

        <ul className="grid gap-3 sm:gap-4 md:grid-cols-2">
          {CONCEPTS.map((concept, i) => (
            <ConceptItem key={concept.id} concept={concept} index={i} />
          ))}
        </ul>
      </div>

      <div className="space-y-8">
        <SectionHeader command="cat" args="~/tech_stack.json" title={skills.stackTitle}>
          {skills.stackIntro}
        </SectionHeader>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <SkillSphere items={sphereItems} active={active} className="h-[300px] sm:h-[400px]" />
          <div className="space-y-5">
            {STACK.map(({ group, items }) => (
              <div key={group}>
                <h3 className="mb-2 text-xs text-dim-gray">
                  <span className="text-matrix-green">#</span> {skills.groups[group]}
                </h3>
                <ul className="grid grid-cols-2 gap-2">
                  {items.map((tech) => (
                    <TechItem key={tech.name} tech={tech} onActive={setActive} />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
