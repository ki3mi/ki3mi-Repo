"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

interface SectionHeaderProps {
  command: string;
  args: string;
  title: string;
  children?: ReactNode;
}

export function SectionHeader({ command, args, title, children }: SectionHeaderProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-4"
    >
      <div className="flex items-center gap-2 text-xs text-dim-gray">
        <span className="text-matrix-green">$</span>
        <span className="text-yellow-accent">{command}</span>
        <span>{args}</span>
      </div>

      <h2 className="extrude-title font-pixel text-yellow-accent text-lg sm:text-2xl uppercase tracking-wider">
        {title}
      </h2>

      {children && (
        <p className="text-xs sm:text-sm text-dim-gray max-w-xl leading-relaxed">
          <span className="text-matrix-green">//</span> {children}
        </p>
      )}
    </motion.div>
  );
}
