import { createFileRoute } from "@tanstack/react-router";
import { MenuBar } from "@/components/desktop/menu-bar";
import { Dock } from "@/components/desktop/dock";
import { DesktopHero } from "@/components/desktop/desktop-hero";
import { ProjectsWindow } from "@/components/desktop/finder-window";
import { MacFinderWindow } from "@/components/desktop/mac-finder-window";
import { TerminalWindow } from "@/components/desktop/terminal-window";
import { ResumeWindow } from "@/components/desktop/resume-window";
import {
  WindowHost,
  WindowManagerProvider,
  useWindowManager,
} from "@/components/desktop/window-manager";
import { useDeviceMode, type DeviceMode } from "@/hooks/use-mobile";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { DockApp } from "@/components/desktop/dock";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mayida — Software Engineer" },
      {
        name: "description",
        content:
          "A desktop-style portfolio: browse Mayida's projects in a Finder window built with React, Tailwind and Motion.",
      },
      { property: "og:title", content: "Mayida — Software Engineer" },
      {
        property: "og:description",
        content:
          "A desktop-style portfolio: browse Mayida's projects in a Finder window built with React, Tailwind and Motion.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

const windowContent = {
  finder: MacFinderWindow,
  projects: ProjectsWindow,
  terminal: TerminalWindow,
  resume: ResumeWindow,
} as const;

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), Math.max(min, max));
}

function DesktopWindow({ id, presentation }: { id: DockApp; presentation: DeviceMode }) {
  const { windows, move, focus } = useWindowManager();
  const state = windows[id];
  const Content = windowContent[id];
  const isDesktop = presentation === "desktop";
  const windowRef = useRef<HTMLDivElement>(null);
  const dragSession = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    rect: DOMRect;
    x: number;
    y: number;
  } | null>(null);
  const stopDragRef = useRef<(() => void) | null>(null);
  const [dragging, setDragging] = useState(false);

  useEffect(() => () => stopDragRef.current?.(), []);

  const startDrag = (event: PointerEvent) => {
    const target = event.target;
    if (
      event.button !== 0 ||
      state.maximized ||
      !isDesktop ||
      (target instanceof Element && target.closest("button, a, input"))
    ) {
      return;
    }

    const frame = windowRef.current;
    if (!frame) return;
    event.preventDefault();
    const session = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      rect: frame.getBoundingClientRect(),
      x: state.x,
      y: state.y,
    };
    dragSession.current = session;
    setDragging(true);

    const onMove = (moveEvent: PointerEvent) => {
      if (moveEvent.pointerId !== session.pointerId) return;
      const left = clamp(
        session.rect.left + moveEvent.clientX - session.startX,
        16,
        window.innerWidth - session.rect.width - 16,
      );
      const top = clamp(
        session.rect.top + moveEvent.clientY - session.startY,
        52,
        window.innerHeight - session.rect.height - 16,
      );
      move(id, session.x + left - session.rect.left, session.y + top - session.rect.top);
    };

    const stopDrag = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", stopDrag);
      window.removeEventListener("pointercancel", stopDrag);
      dragSession.current = null;
      stopDragRef.current = null;
      setDragging(false);
    };

    stopDragRef.current = stopDrag;
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", stopDrag);
    window.addEventListener("pointercancel", stopDrag);
  };

  return (
    <motion.div
      ref={windowRef}
      onPointerDown={() => focus(id)}
      className={
        presentation === "phone"
          ? "fixed inset-0 z-[60]"
          : presentation === "tablet"
            ? "fixed inset-x-6 bottom-28 top-16 z-30 mx-auto max-w-4xl"
            : state.maximized
              ? "fixed bottom-10 left-3 right-28 top-12 z-30"
              : "absolute inset-0"
      }
      style={{
        zIndex:
          presentation === "phone"
            ? 60
            : presentation === "tablet" || state.maximized
              ? 30 + state.z
              : state.z,
        width: isDesktop ? state.width : undefined,
        height: isDesktop ? state.height : undefined,
      }}
      animate={{
        x: !isDesktop || state.maximized ? 0 : state.x,
        y: !isDesktop || state.maximized ? 0 : state.y,
      }}
      transition={
        state.resizing || dragging ? { duration: 0 } : { duration: 0.25, ease: [0.16, 1, 0.3, 1] }
      }
    >
      <WindowHost id={id} presentation={presentation} startDrag={startDrag}>
        <Content />
      </WindowHost>
    </motion.div>
  );
}

/** Renders open windows in z-order; each wrapper owns its position and drag. */
function WindowStage() {
  const { order, focused } = useWindowManager();
  const presentation = useDeviceMode();
  const visible = presentation === "desktop" ? order : focused ? [focused] : [];

  return (
    <div
      className={`relative min-h-0 ${presentation === "desktop" && order.length > 0 ? "min-h-[min(70vh,640px)]" : ""}`}
    >
      <AnimatePresence initial={false}>
        {visible.map((id) => (
          <DesktopWindow key={id} id={id} presentation={presentation} />
        ))}
      </AnimatePresence>
    </div>
  );
}

function Desktop() {
  const { order } = useWindowManager();
  const presentation = useDeviceMode();
  const phoneAppOpen = presentation === "phone" && order.length > 0;

  return (
    <div className="relative min-h-screen overflow-x-hidden text-foreground">
      <div
        className="absolute inset-0 -z-20"
        style={{
          background: `
      radial-gradient(
        ellipse 140% 80% at 50% -15%,
        rgba(180, 220, 255, 0.22) 0%,
        rgba(240, 247, 255, 0.14) 35%,
        rgba(255, 255, 255, 0) 70%
      ),
      #FFFFFF
    `,
        }}
      />

      {/* Extra blur */}
      <div className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-pink-300/30 blur-[160px]" />

      <div className="pointer-events-none absolute right-0 top-0 h-[450px] w-[450px] rounded-full bg-sky-300/30 blur-[160px]" />

      <div className="pointer-events-none absolute bottom-0 right-1/3 h-[450px] w-[450px] rounded-full bg-violet-300/25 blur-[170px]" />

      <div inert={phoneAppOpen ? true : undefined}>
        <MenuBar />
      </div>

      <main className="relative mx-auto flex min-h-svh max-w-[110rem] flex-col justify-center gap-5 px-4 pb-28 pt-16 sm:gap-8 sm:px-6 sm:pt-20 lg:grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-12 lg:px-10 lg:pb-20 lg:pr-24">
        <div inert={phoneAppOpen ? true : undefined} className="contents">
          <DesktopHero />
        </div>
        <WindowStage />
      </main>

      {(presentation !== "phone" || order.length === 0) && <Dock />}

      <footer className="fixed inset-x-0 bottom-0 hidden px-4 py-3 font-display text-[11px] text-black lg:block lg:px-10">
        <a href="tel:+91-7006093452" className="hover:text-pink-400">
          Phone
        </a>
        <span aria-hidden> · </span>
        <a href="mailto:mayida1329@gmail.com" className="hover:text-pink-400">
          Email
        </a>
        <span aria-hidden> · </span>
        <a href="https://github.com/mayida12/" className="hover:text-pink-400">
          GitHub
        </a>
        <span aria-hidden> · </span>
        <a href="https://www.linkedin.com/in/mayida/" className="hover:text-pink-400">
          LinkedIn
        </a>
      </footer>
    </div>
  );
}

function Index() {
  return (
    <WindowManagerProvider>
      <Desktop />
    </WindowManagerProvider>
  );
}
