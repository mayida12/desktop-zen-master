import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

type WindowFrameProps = {
  /** Path shown in the title bar, e.g. ["Projects"] renders "/ Projects". */
  title: ReactNode;
  /** Optional controls rendered on the right of the title bar. */
  toolbar?: ReactNode;
  /** Optional status bar text. */
  status?: ReactNode;
  children: ReactNode;
};

/**
 * Shared macOS-style window chrome. Every dock app renders inside this so the
 * traffic lights, sizing, blur and status bar stay identical across windows.
 */
export function WindowFrame({ title, toolbar, status, children }: WindowFrameProps) {
  const reduce = useReducedMotion();

  return (
    <motion.section
      initial={reduce ? false : { opacity: 0, y: 12, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="flex h-[min(70vh,640px)] w-full flex-col overflow-hidden rounded-xl border border-border-strong bg-surface/80 shadow-[var(--shadow-lift)] backdrop-blur-xl"
    >
      <div className="flex items-center gap-3 border-b border-border px-3 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden>
          <span className="size-3 rounded-full bg-destructive/80" />
          <span className="size-3 rounded-full bg-primary/80" />
          <span className="size-3 rounded-full bg-chart-3/80" />
        </div>

        <div className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
          {title}
        </div>

        {toolbar && <div className="ml-auto flex items-center gap-2">{toolbar}</div>}
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>

      {status && (
        <div className="border-t border-border px-3 py-2 text-right font-mono text-[11px] text-muted-foreground">
          {status}
        </div>
      )}
    </motion.section>
  );
}
