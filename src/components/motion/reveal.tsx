import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Stagger helper: seconds to wait before the reveal starts. */
  delay?: number;
  /** Travel distance in px. Lower it for small inline elements. */
  y?: number;
};

/**
 * The project's only scroll animation. Every section composes this instead of
 * writing bespoke motion, which keeps timing consistent and makes the whole
 * site's motion tunable from one file. Honors prefers-reduced-motion.
 */
export function Reveal({ children, className, delay = 0, y = 16 }: RevealProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
