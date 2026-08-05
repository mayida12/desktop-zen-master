import { createFileRoute } from "@tanstack/react-router";
import { MenuBar } from "@/components/desktop/menu-bar";
import { Dock } from "@/components/desktop/dock";
import { DesktopHero } from "@/components/desktop/desktop-hero";
import { FinderWindow } from "@/components/desktop/finder-window";
import { TerminalWindow } from "@/components/desktop/terminal-window";
import { ResumeWindow } from "@/components/desktop/resume-window";
import {
  WindowHost,
  WindowManagerProvider,
  useWindowManager,
} from "@/components/desktop/window-manager";
import { AnimatePresence, motion } from "motion/react";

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
  finder: FinderWindow,
  terminal: TerminalWindow,
  resume: ResumeWindow,
} as const;

/**
 * Renders every open window, stacked by z-order, each draggable within the
 * stage. A maximized window pins to the stage bounds and ignores its offset.
 */
function WindowStage() {
  const { order, windows } = useWindowManager();

  return (
    <div className="relative min-h-[min(70vh,640px)]">
      <AnimatePresence initial={false}>
        {order.map((id) => {
          const state = windows[id];
          const Content = windowContent[id];

          return (
            <motion.div
              key={id}
              className={
                state.maximized ? "fixed bottom-10 left-3 right-20 top-12 z-30" : "absolute inset-0"
              }
              style={{ zIndex: state.maximized ? 30 + state.z : state.z }}
              animate={{
                x: state.maximized ? 0 : state.x,
                y: state.maximized ? 0 : state.y,
              }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              <WindowHost id={id}>
                <Content />
              </WindowHost>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

function Desktop() {
  return (
    <div className="relative min-h-screen overflow-hidden text-foreground">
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

      <MenuBar />

      <main className="relative mx-auto grid max-w-[110rem] gap-8 px-4 pb-20 pt-20 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-12 lg:px-10 lg:pr-24">
        <DesktopHero />
        <WindowStage />
      </main>

      <Dock />

      <footer className="fixed inset-x-0 bottom-0 px-4 py-3 font-display text-[11px] text-black lg:px-10">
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
