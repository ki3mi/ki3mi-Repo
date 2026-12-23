import type { ButtonHTMLAttributes } from "react";
import { AsciiEdge } from "./AsciiEdge";

interface AsciiButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "solid" | "outline";
}

const FACE = {
  solid: "bg-matrix-green text-dark-navy border-matrix-green group-hover:bg-yellow-accent group-hover:border-yellow-accent",
  outline:
    "bg-dark-bg text-matrix-green border-matrix-green group-hover:text-yellow-accent group-hover:border-yellow-accent",
};

/** Tecla con volumen: se eleva con el cursor y se hunde en su canto al pulsar. */
export function AsciiButton({ variant = "solid", className = "", children, ...props }: AsciiButtonProps) {
  return (
    <button
      type="button"
      {...props}
      className={`group relative inline-block mr-2 mb-2 font-mono font-bold text-xs sm:text-sm cursor-pointer
        focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-accent
        disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    >
      <AsciiEdge
        size={8}
        className="text-matrix-green/50 group-hover:text-yellow-accent/60 group-active:opacity-0 group-disabled:opacity-0"
      />
      <span
        className={`relative flex items-center justify-center gap-2 border-2 px-4 py-2.5
          transition-[transform,background-color,color,border-color] duration-100 ease-out
          group-hover:-translate-x-0.5 group-hover:-translate-y-0.5
          group-active:translate-x-2 group-active:translate-y-2
          group-disabled:translate-x-2 group-disabled:translate-y-2 ${FACE[variant]}`}
      >
        <span aria-hidden className="transition-transform duration-150 group-hover:-translate-x-1">[</span>
        {children}
        <span aria-hidden className="transition-transform duration-150 group-hover:translate-x-1">]</span>
      </span>
    </button>
  );
}
