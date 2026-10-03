import { useRef, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { ChevronLeft } from "lucide-react";
import { useWindowControls } from "./window-manager";

type WindowFrameProps = {
  /** Path shown in the title bar, e.g. ["Projects"] renders "/ Projects". */
  title: ReactNode;
  /** Optional controls rendered on the right of the title bar. */
  toolbar?: ReactNode;
  /** Optional status bar text. */
  status?: ReactNode;
  contentClassName?: string;
  children: ReactNode;
};

type ResizeEdge = "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";
type ResizeSession = {
  edge: ResizeEdge;
  pointerId: number;
  startX: number;
  startY: number;
  rect: DOMRect;
  x: number;
  y: number;
};

const resizeHandles: { edge: ResizeEdge; className: string }[] = [
  { edge: "n", className: "inset-x-3 top-0 h-2 cursor-n-resize" },
  { edge: "s", className: "inset-x-3 bottom-0 h-2 cursor-s-resize" },
  { edge: "e", className: "inset-y-3 right-0 w-2 cursor-e-resize" },
  { edge: "w", className: "inset-y-3 left-0 w-2 cursor-w-resize" },
  { edge: "ne", className: "right-0 top-0 size-3 cursor-ne-resize" },
  { edge: "nw", className: "left-0 top-0 size-3 cursor-nw-resize" },
  { edge: "se", className: "bottom-0 right-0 size-3 cursor-se-resize" },
  { edge: "sw", className: "bottom-0 left-0 size-3 cursor-sw-resize" },
];

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), Math.max(min, max));
}

/**
 * Shared macOS-style window chrome. Traffic lights are wired to the window
 * manager (close / minimize / maximize) and the title bar drags the window.
 */
export function WindowFrame({
  title,
  toolbar,
  status,
  contentClassName,
  children,
}: WindowFrameProps) {
  const frameRef = useRef<HTMLElement>(null);
  const resizeSession = useRef<ResizeSession | null>(null);
  const reduce = useReducedMotion();
  const controls = useWindowControls();
  const maximized = controls?.state.maximized ?? false;
  const focused = controls?.focused ?? true;
  const windowState = controls?.state;
  const presentation = controls?.presentation ?? "desktop";
  const isDesktop = presentation === "desktop";
  const isPhone = presentation === "phone";

  const resizeToPointer = (session: ResizeSession, clientX: number, clientY: number) => {
    const dx = clientX - session.startX;
    const dy = clientY - session.startY;
    const minWidth = Math.min(320, window.innerWidth - 32);
    const minHeight = Math.min(220, window.innerHeight - 68);
    let left = session.rect.left;
    let right = session.rect.right;
    let top = session.rect.top;
    let bottom = session.rect.bottom;

    if (session.edge.includes("w")) left = clamp(left + dx, 16, right - minWidth);
    if (session.edge.includes("e"))
      right = clamp(right + dx, left + minWidth, window.innerWidth - 16);
    if (session.edge.includes("n")) top = clamp(top + dy, 52, bottom - minHeight);
    if (session.edge.includes("s"))
      bottom = clamp(bottom + dy, top + minHeight, window.innerHeight - 16);

    return {
      x: session.x + left - session.rect.left,
      y: session.y + top - session.rect.top,
      width: right - left,
      height: bottom - top,
    };
  };

  const beginResize = (edge: ResizeEdge, event: ReactPointerEvent<HTMLDivElement>) => {
    const frame = frameRef.current;
    if (!controls || !windowState || !frame || maximized) return;

    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    controls.focus();
    resizeSession.current = {
      edge,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      rect: frame.getBoundingClientRect(),
      x: windowState.x,
      y: windowState.y,
    };
    controls.setGeometry(
      {
        x: windowState.x,
        y: windowState.y,
        width: frame.getBoundingClientRect().width,
        height: frame.getBoundingClientRect().height,
      },
      true,
    );
  };

  const updateResize = (event: ReactPointerEvent<HTMLDivElement>, finished: boolean) => {
    const session = resizeSession.current;
    if (!controls || !session || event.pointerId !== session.pointerId) return;

    controls.setGeometry(resizeToPointer(session, event.clientX, event.clientY), !finished);
    if (finished) resizeSession.current = null;
  };

  const toggleMaximize = () => {
    if (!controls || !maximized || !isDesktop) {
      controls?.toggleMaximize();
      return;
    }

    const geometry = controls.state.restoreGeometry;
    const stage = frameRef.current?.parentElement?.parentElement;
    if (!geometry || !stage) {
      controls.toggleMaximize();
      return;
    }

    const stageRect = stage.getBoundingClientRect();
    const width = Math.min(geometry.width ?? stageRect.width, window.innerWidth - 32);
    const height = Math.min(
      geometry.height ?? Math.min(window.innerHeight * 0.7, 640),
      window.innerHeight - 68,
    );
    const left = clamp(stageRect.left + geometry.x, 16, window.innerWidth - width - 16);
    const top = clamp(stageRect.top + geometry.y, 52, window.innerHeight - height - 16);

    controls.toggleMaximize({
      x: left - stageRect.left,
      y: top - stageRect.top,
      width: geometry.width === undefined && width === stageRect.width ? undefined : width,
      height:
        geometry.height === undefined && height === Math.min(window.innerHeight * 0.7, 640)
          ? undefined
          : height,
    });
  };

  return (
    <motion.section
      ref={frameRef}
      initial={reduce ? false : { opacity: 0, y: 12, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "relative flex w-full flex-col overflow-hidden border border-border-strong bg-black/90 backdrop-blur-xl",
        isPhone
          ? "h-dvh rounded-none border-0"
          : isDesktop && !maximized
            ? "h-[min(70vh,640px)] rounded-xl"
            : "h-full rounded-xl",
        focused ? "shadow-[var(--shadow-lift)]" : "shadow-lg opacity-95",
      )}
      style={{
        width: maximized || !isDesktop ? undefined : windowState?.width,
        height: maximized || !isDesktop ? undefined : windowState?.height,
      }}
    >
      <motion.div
        onPointerDown={(event) => {
          if (controls && !maximized && isDesktop) {
            if ((event.target as HTMLElement).closest("button, a, input")) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            controls.startDrag(event.nativeEvent);
          }
        }}
        onDoubleClick={toggleMaximize}
        className={cn(
          "flex min-h-12 items-center gap-2 border-b border-border px-2.5 py-1.5 sm:gap-3 sm:px-3",
          controls && !maximized && isDesktop && "cursor-grab active:cursor-grabbing",
        )}
      >
        {isDesktop ? (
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
              onClick={toggleMaximize}
              disabled={!controls}
              className="grid size-3 place-items-center rounded-full bg-chart-3/80 transition-colors hover:bg-chart-3"
            />
          </div>
        ) : (
          <button
            type="button"
            aria-label="Close app"
            onClick={controls?.close}
            className="grid size-10 shrink-0 place-items-center rounded-full text-foreground transition-colors hover:bg-white/10 active:bg-white/15"
          >
            <ChevronLeft className="size-5" aria-hidden />
          </button>
        )}

        <div className="min-w-0 flex-1 overflow-hidden">
          <div className="flex min-w-0 items-center gap-1.5 truncate font-mono text-xs text-muted-foreground">
            {title}
          </div>
        </div>

        {toolbar && (
          <div className="flex max-w-[45%] shrink-0 items-center gap-2 overflow-hidden">
            {toolbar}
          </div>
        )}
      </motion.div>

      <div
        tabIndex={isPhone ? 0 : undefined}
        className={cn(
          "min-h-0 flex-1 touch-pan-y overflow-y-auto overscroll-y-contain",
          contentClassName,
        )}
        style={isPhone ? { WebkitOverflowScrolling: "touch" } : undefined}
      >
        {children}
      </div>

      {status && (
        <div className="truncate border-t border-border px-3 py-2 text-right font-mono text-[11px] text-muted-foreground">
          {status}
        </div>
      )}

      {controls &&
        !maximized &&
        isDesktop &&
        resizeHandles.map(({ edge, className }) => (
          <div
            key={edge}
            aria-hidden="true"
            className={`absolute z-20 touch-none ${className}`}
            onPointerDown={(event) => beginResize(edge, event)}
            onPointerMove={(event) => updateResize(event, false)}
            onPointerUp={(event) => updateResize(event, true)}
            onPointerCancel={(event) => updateResize(event, true)}
          />
        ))}
    </motion.section>
  );
}
