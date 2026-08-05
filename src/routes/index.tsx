import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { MenuBar } from "@/components/desktop/menu-bar";
import { Dock, type DockApp } from "@/components/desktop/dock";
import { DesktopHero } from "@/components/desktop/desktop-hero";
import { FinderWindow } from "@/components/desktop/finder-window";
import { TerminalWindow } from "@/components/desktop/terminal-window";
import { ResumeWindow } from "@/components/desktop/resume-window";
import { AnimatePresence } from "motion/react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mayida — Frontend Engineer" },
      {
        name: "description",
        content:
          "A desktop-style portfolio: browse Mayida's projects in a Finder window built with React, Tailwind and Motion.",
      },
      { property: "og:title", content: "Mayida — Frontend Engineer" },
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

function Index() {
  const [app, setApp] = useState<DockApp>("finder");

  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      {/* wallpaper glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/4 size-[45rem] rounded-full bg-[var(--glow)] blur-[140px]"
      />

      <MenuBar />

      <main className="relative mx-auto grid max-w-[110rem] gap-8 px-4 pb-20 pt-20 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-12 lg:px-10 lg:pr-24">
        <DesktopHero />
        <AnimatePresence mode="wait" initial={false}>
          {app === "finder" && <FinderWindow key="finder" />}
          {app === "terminal" && <TerminalWindow key="terminal" />}
          {app === "resume" && <ResumeWindow key="resume" />}
        </AnimatePresence>
      </main>

      <Dock active={app} onSelect={setApp} />

      <footer className="fixed inset-x-0 bottom-0 px-4 py-3 font-mono text-[11px] text-muted-foreground lg:px-10">
        <a href="mailto:hello@mayida.dev" className="hover:text-foreground">
          Email
        </a>
        <span aria-hidden> · </span>
        <a href="https://github.com" className="hover:text-foreground">
          GitHub
        </a>
        <span aria-hidden> · </span>
        <a href="https://linkedin.com" className="hover:text-foreground">
          LinkedIn
        </a>
      </footer>
    </div>
  );
}
