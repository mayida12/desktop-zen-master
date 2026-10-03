import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, Home, LayoutGrid, List, Search } from "lucide-react";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";
import { WindowFrame } from "./window-frame";
import { ProjectDetail } from "./project-detail";
import { useWindowControls, useWindowManager } from "./window-manager";

type ViewMode = "grid" | "list";

export function ProjectsWindow() {
  const controls = useWindowControls();
  const { recordRecent, requestedProject } = useWindowManager();
  const [query, setQuery] = useState("");
  const [view, setView] = useState<ViewMode>("grid");
  const [selected, setSelected] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.kind.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q)),
    );
  }, [query]);

  const openProject = useMemo(() => projects.find((p) => p.id === openId) ?? null, [openId]);

  useEffect(() => {
    if (!requestedProject) return;
    setSelected(requestedProject.id);
    setOpenId(requestedProject.id);
  }, [requestedProject]);

  const open = (id: string) => {
    setSelected(id);
    setOpenId(id);
    recordRecent({ kind: "project", id });
  };

  return (
    <WindowFrame
      title={
        <>
          <Home className="size-3.5" aria-hidden />
          <span>/</span>
          <button
            type="button"
            onClick={() => setOpenId(null)}
            className={cn(
              "transition-colors",
              openProject ? "hover:text-foreground" : "text-foreground",
            )}
          >
            Projects
          </button>
          {openProject && (
            <>
              <span>/</span>
              <span className="text-foreground">{openProject.name}</span>
            </>
          )}
        </>
      }
      status={
        openProject
          ? openProject.stack.join(" · ")
          : `${visible.length} ${visible.length === 1 ? "project" : "projects"}`
      }
      toolbar={
        openProject ? (
          <button
            type="button"
            onClick={() => setOpenId(null)}
            className="flex h-8 items-center gap-1 rounded-md border border-border px-2 font-mono text-[11px] text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <ChevronLeft className="size-3.5" aria-hidden />
            Back
          </button>
        ) : (
          <>
            <label className="relative hidden sm:block">
              <span className="sr-only">Search projects</span>
              <Search
                className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground"
                aria-hidden
              />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects…"
                className="h-8 w-52 rounded-md border border-input bg-background/60 pl-8 pr-3 text-xs outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring"
              />
            </label>

            <div className="flex items-center rounded-md border border-border p-0.5">
              {(
                [
                  ["grid", LayoutGrid],
                  ["list", List],
                ] as const
              ).map(([mode, Icon]) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setView(mode)}
                  aria-label={`${mode} view`}
                  aria-pressed={view === mode}
                  className={cn(
                    "grid size-7 place-items-center rounded text-muted-foreground transition-colors",
                    view === mode && "bg-secondary text-foreground",
                  )}
                >
                  <Icon className="size-3.5" aria-hidden />
                </button>
              ))}
            </div>
          </>
        )
      }
    >
      {openProject ? (
        <ProjectDetail project={openProject} />
      ) : (
        <div className="p-4">
          {visible.length === 0 ? (
            <p className="pt-10 text-center text-sm text-muted-foreground">
              No projects match “{query}”.
            </p>
          ) : view === "grid" ? (
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(96px,1fr))] gap-2">
              {visible.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() =>
                      controls?.presentation === "desktop" ? setSelected(p.id) : open(p.id)
                    }
                    onDoubleClick={() => open(p.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") open(p.id);
                    }}
                    title={`Open ${p.name}`}
                    className={cn(
                      "flex w-full flex-col items-center gap-2 rounded-lg px-2 py-3 text-center transition-colors",
                      selected === p.id ? "bg-primary/15" : "hover:bg-secondary/70",
                    )}
                  >
                    <img
                      src="/icons/folder.png"
                      alt=""
                      aria-hidden
                      className={cn(
                        "h-10 w-10 object-contain transition-transform",
                        selected === p.id && "scale-105",
                      )}
                    />
                    <span className="line-clamp-2 text-xs text-foreground">{p.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <table className="w-full text-left text-xs">
              <thead className="label-mono">
                <tr className="border-b border-border">
                  <th className="py-2 font-normal">Name</th>
                  <th className="hidden py-2 font-normal sm:table-cell">Kind</th>
                  <th className="hidden py-2 font-normal md:table-cell">Modified</th>
                  <th className="py-2 text-right font-normal">Size</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((p) => (
                  <tr
                    key={p.id}
                    onClick={() =>
                      controls?.presentation === "desktop" ? setSelected(p.id) : open(p.id)
                    }
                    onDoubleClick={() => open(p.id)}
                    className={cn(
                      "cursor-default border-b border-border/60 transition-colors",
                      selected === p.id ? "bg-primary/10" : "hover:bg-secondary/60",
                    )}
                  >
                    <td className="flex items-center gap-2 py-2">
                      <img
                        src="/icons/folder.png"
                        alt=""
                        aria-hidden
                        className="h-5 w-5 object-contain"
                      />
                      {p.name}
                    </td>
                    <td className="hidden py-2 text-muted-foreground sm:table-cell">{p.kind}</td>
                    <td className="hidden py-2 text-muted-foreground md:table-cell">
                      {p.modified}
                    </td>
                    <td className="py-2 text-right text-muted-foreground">{p.size}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </WindowFrame>
  );
}
