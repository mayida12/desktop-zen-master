import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { useWindowControls } from "./window-manager";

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
 * Shared macOS-style window chrome. Traffic lights are wired to the window
 * manager (close / minimize / maximize) and the title bar drags the window.
 */
export function WindowFrame({ title, toolbar, status, children }: WindowFrameProps) {
  const reduce = useReducedMotion();
  const controls = useWindowControls();
  const maximized = controls?.state.maximized ?? false;
  const focused = controls?.focused ?? true;

  return (
    <motion.section
      initial={reduce ? false : { opacity: 0, y: 12, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      onPointerDown={controls?.focus}
      className={cn(
        "flex w-full flex-col overflow-hidden rounded-xl border border-border-strong bg-surface/80 backdrop-blur-xl",
        maximized ? "h-full" : "h-[min(70vh,640px)]",
        focused ? "shadow-[var(--shadow-lift)]" : "shadow-lg opacity-95",
      )}
    >
      <motion.div
        drag={controls && !maximized ? true : false}
        dragMomentum={false}
        dragElastic={0}
        onDragEnd={(_, info) => {
          if (!controls) return;
          controls.move(controls.state.x + info.offset.x, controls.state.y + info.offset.y);
        }}
        onDoubleClick={controls?.toggleMaximize}
        style={{ x: 0, y: 0 }}
        className={cn(
          "flex items-center gap-3 border-b border-border px-3 py-2.5",
          controls && !maximized && "cursor-grab active:cursor-grabbing",
        )}
      >
        <div className="group flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Close window"
            onClick={controls?.close}
            disabled={!controls}
            className="grid size-3 place-items-center rounded-full bg-destructive/80 transition-colors hover:bg-destructive"
          />
          <button
            type="button"
            aria-label="Minimize window"
            onClick={controls?.minimize}
            disabled={!controls}
            className="grid size-3 place-items-center rounded-full bg-primary/80 transition-colors hover:bg-primary"
          />
          <button
            type="button"
            aria-label={maximized ? "Restore window" : "Maximize window"}
            onClick={controls?.toggleMaximize}
            disabled={!controls}
            className="grid size-3 place-items-center rounded-full bg-chart-3/80 transition-colors hover:bg-chart-3"
          />
        </div>

        <div className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
          {title}
        </div>

        {toolbar && <div className="ml-auto flex items-center gap-2">{toolbar}</div>}
      </motion.div>

      <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>

      {status && (
        <div className="border-t border-border px-3 py-2 text-right font-mono text-[11px] text-muted-foreground">
          {status}
        </div>
      )}
    </motion.section>
  );
}
