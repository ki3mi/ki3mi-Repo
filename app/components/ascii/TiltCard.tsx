"use client";

import type { PointerEvent, ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

const SPRING = { stiffness: 220, damping: 22 };

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  /** inclinación máxima en grados */
  max?: number;
}

/** Bloque que se inclina hacia el cursor. Los hijos pueden usar translateZ. */
export function TiltCard({ children, className = "", max = 8 }: TiltCardProps) {
  const reduce = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), SPRING);
  const rotateY = useSpring(useMotionValue(0), SPRING);

  // Se mide el contenedor, que no rota, para que la inclinación no tiemble.
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    rotateY.set(((e.clientX - rect.left) / rect.width - 0.5) * 2 * max);
    rotateX.set(-((e.clientY - rect.top) / rect.height - 0.5) * 2 * max);
  };
  const onPointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={`group relative [perspective:1000px] ${className}`}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}
