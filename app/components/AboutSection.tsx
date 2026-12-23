"use client";

import { motion, useReducedMotion } from "motion/react";
import { SectionHeader } from "~/components/SectionHeader";
import { User, Code, TerminalWindow, MapPin } from "@phosphor-icons/react";
import { useI18n } from "~/lib/i18n";

const STATS = [
  { id: "specialty", icon: Code },
  { id: "stack", icon: TerminalWindow },
  { id: "location", icon: MapPin },
  { id: "level", icon: User },
] as const;

export function AboutSection() {
  const reduce = useReducedMotion();
  const { about } = useI18n().t;

  return (
    <div className="space-y-8">
      <SectionHeader command="cat" args="~/about.md" title={about.title} />

        <div className="grid md:grid-cols-5 gap-8 items-center">
          <div className="md:col-span-3 space-y-4">
            <p className="text-sm sm:text-base text-terminal-gray leading-relaxed">
              <span className="text-matrix-green">{about.hello}</span> {about.bio}
            </p>
            <p className="text-xs sm:text-sm text-dim-gray leading-relaxed">
              {about.goal}
            </p>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-2 flex justify-center"
          >
            <div className="relative">
              <img
                src="/foto-480.jpg"
                alt={about.photo}
                className="w-40 h-40 sm:w-52 sm:h-52 rounded-full object-cover border-2 border-matrix-green/60"
              />
              <div className="absolute bottom-1 right-0 bg-dark-navy border border-matrix-green/40 px-2 py-0.5 text-[10px] text-matrix-green font-mono">
                $ whoami
              </div>
            </div>
          </motion.div>
        </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.id}
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="border border-surface bg-dark-bg p-4 flex flex-col items-center text-center gap-2
              hover:border-matrix-green hover:-translate-y-1 hover:shadow-[4px_4px_0_#14602c] transition-all duration-200 group"
          >
            <stat.icon
              size={20}
              className="text-dim-gray group-hover:text-matrix-green transition-colors duration-200"
              weight="duotone"
            />
            <div>
              <p className="text-matrix-green text-base sm:text-lg font-bold font-mono">{about.stats[stat.id].value}</p>
              <p className="text-dim-gray text-[10px] uppercase tracking-wider mt-0.5">{about.stats[stat.id].label}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
