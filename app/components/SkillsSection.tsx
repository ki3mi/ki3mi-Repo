"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { SectionHeader } from "~/components/SectionHeader";
import { SkillSphere } from "~/components/ascii/SkillSphere";

const skills = [
  { name: "React", level: 5, category: "frontend" },
  { name: "Spring Boot", level: 4, category: "backend" },
  { name: "JavaScript", level: 5, category: "language" },
  { name: "Java", level: 4, category: "language" },
  { name: "Python", level: 4, category: "language" },
  { name: "CSS", level: 5, category: "frontend" },
  { name: "TailwindCSS", level: 5, category: "frontend" },
  { name: "Git", level: 4, category: "tools" },
  { name: "MySQL", level: 4, category: "backend" },
];

const skillImages: Record<string, string> = {
  React: "/react.png",
  "Spring Boot": "/springboot.png",
  JavaScript: "/javascript.png",
  Java: "/java.png",
  Python: "/python.png",
  CSS: "/css.png",
  TailwindCSS: "/tailwindcss.png",
  Git: "/git.png",
  MySQL: "/mysql.png",
};

const sphereItems = skills.map(({ name }) => ({ name, image: skillImages[name] }));

function SkillIcon({ name }: { name: string }) {
  return (
    <span
      className="inline-block shrink-0 w-6 h-6 sm:w-7 sm:h-7"
      style={{
        mask: `url(${skillImages[name]}) no-repeat center / contain`,
        WebkitMask: `url(${skillImages[name]}) no-repeat center / contain`,
        backgroundColor: "currentColor",
      }}
    />
  );
}

function SkillBadge({
  name,
  level,
  index,
  onActive,
}: {
  name: string;
  level: number;
  index: number;
  onActive: (name: string | null) => void;
}) {
  const reduce = useReducedMotion();
  const img = skillImages[name];

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      onPointerEnter={() => onActive(name)}
      onPointerLeave={() => onActive(null)}
      className="group relative"
    >
      <div
        className="border border-surface bg-dark-bg p-3 sm:p-4 flex flex-col items-center gap-2
          hover:border-yellow-accent/60 hover:-translate-y-1 hover:shadow-[4px_4px_0_#4a4502] transition-all duration-200 cursor-default
          text-terminal-gray group-hover:text-yellow-accent"
      >
        {img && <SkillIcon name={name} />}
        <span className="text-[10px] sm:text-xs font-mono text-dim-gray group-hover:text-terminal-gray transition-colors duration-300 text-center">
          {name}
        </span>
        <div className="w-full flex gap-[2px]" role="img" aria-label={`Nivel ${level} de 5`}>
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className={`h-1 flex-1 transition-all duration-500 ${
                i < level
                  ? "bg-matrix-green group-hover:bg-yellow-accent"
                  : "bg-surface"
              }`}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function SkillsSection() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="space-y-8">
      <SectionHeader command="cat" args="~/tech_stack.json" title="Tech_Stack">
        Tools and technologies I use daily to bring ideas to life.
      </SectionHeader>

      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <SkillSphere items={sphereItems} active={active} className="h-[300px] sm:h-[400px]" />
        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          {skills.map((skill, i) => (
            <SkillBadge
              key={skill.name}
              name={skill.name}
              level={skill.level}
              index={i}
              onActive={setActive}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
