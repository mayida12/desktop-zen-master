import { useEffect, useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";
import { useWindowManager } from "./window-manager";

type SpotlightProps = {
  open: boolean;
  onClose: () => void;
};

type SearchResult = {
  id: string;
  title: string;
  subtitle: string;
  keywords: string;
  icon: string;
  action: () => void;
};

export function Spotlight({ open, onClose }: SpotlightProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const { open: openWindow, openProject } = useWindowManager();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const results = useMemo<SearchResult[]>(() => {
    const apps: SearchResult[] = [
      {
        id: "terminal",
        title: "Terminal",
        subtitle: "Application",
        keywords: "terminal command line shell skills contact",
        icon: "/icons/terminal.png",
        action: () => openWindow("terminal"),
      },
      {
        id: "resume",
        title: "Resume",
        subtitle: "Document",
        keywords: "resume cv experience education skills document",
        icon: "/icons/document.png",
        action: () => openWindow("resume"),
      },
      {
        id: "projects",
        title: "Projects",
        subtitle: "Folder",
        keywords: "projects portfolio work folder applications",
        icon: "/icons/folder.png",
        action: () => openWindow("projects"),
      },
      {
        id: "finder",
        title: "Finder",
        subtitle: "Application",
        keywords: "finder files applications documents recents",
        icon: "/icons/finder.png",
        action: () => openWindow("finder"),
      },
    ];

    const projectResults: SearchResult[] = projects.map((project) => ({
      id: `project-${project.id}`,
      title: project.name,
      subtitle: project.kind,
      keywords: [
        "project",
        project.name,
        project.kind,
        project.tagline,
        project.stack.join(" "),
        project.features.map((feature) => `${feature.title} ${feature.description}`).join(" "),
      ].join(" "),
      icon: "/icons/folder.png",
      action: () => openProject(project.id),
    }));

    const normalizedQuery = query.trim().toLowerCase();
    const allResults = [...apps, ...projectResults];
    if (!normalizedQuery) return allResults.slice(0, 6);

    return allResults.filter((result) =>
      `${result.title} ${result.subtitle} ${result.keywords}`
        .toLowerCase()
        .includes(normalizedQuery),
    );
  }, [openProject, openWindow, query]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setSelectedIndex(0);
    requestAnimationFrame(() => inputRef.current?.focus());
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  if (!open) return null;

  const activate = (result: SearchResult | undefined) => {
    if (!result) return;
    result.action();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[90] bg-black/10 px-3 pt-[14vh] backdrop-blur-[2px]"
      onPointerDown={onClose}
      role="presentation"
    >
      <section
        className="mx-auto w-full max-w-[680px] overflow-hidden rounded-2xl border border-white/25 bg-[#28282b]/90 text-white shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-3xl"
        onPointerDown={(event) => event.stopPropagation()}
        aria-label="Spotlight Search"
      >
        <div className="flex h-16 items-center gap-3 px-5">
          <Search className="size-7 shrink-0 text-white/70" aria-hidden />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") onClose();
              if (event.key === "ArrowDown") {
                event.preventDefault();
                if (results.length > 0) {
                  setSelectedIndex((index) => Math.min(index + 1, results.length - 1));
                }
              }
              if (event.key === "ArrowUp") {
                event.preventDefault();
                setSelectedIndex((index) => Math.max(index - 1, 0));
              }
              if (event.key === "Enter") activate(results[selectedIndex]);
            }}
            placeholder="Spotlight Search"
            aria-label="Spotlight Search"
            className="min-w-0 flex-1 bg-transparent text-xl font-light tracking-normal text-white outline-none placeholder:text-white/55 sm:text-2xl"
          />
        </div>

        <div className="border-t border-white/10">
          {results.length > 0 ? (
            <ul className="max-h-[360px] overflow-y-auto p-2">
              {results.map((result, index) => (
                <li key={result.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setSelectedIndex(index)}
                    onClick={() => activate(result)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors",
                      selectedIndex === index ? "bg-[#0a84ff]" : "hover:bg-white/10",
                    )}
                  >
                    <img src={result.icon} alt="" aria-hidden className="size-9 object-contain" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">{result.title}</span>
                      <span
                        className={cn(
                          "block truncate text-xs",
                          selectedIndex === index ? "text-white/75" : "text-white/50",
                        )}
                      >
                        {result.subtitle}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-5 py-8 text-center text-sm text-white/55">
              No portfolio results for “{query}”.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
