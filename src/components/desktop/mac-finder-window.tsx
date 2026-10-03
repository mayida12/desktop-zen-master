import { useState } from "react";
import {
  AppWindow,
  ChevronLeft,
  ChevronRight,
  Clock3,
  FileText,
  FolderOpen,
  LayoutGrid,
  List,
} from "lucide-react";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";
import { ProjectDetail } from "./project-detail";
import { WindowFrame } from "./window-frame";
import { useWindowManager, type RecentItem } from "./window-manager";

type FinderLocation =
  | { kind: "recents" }
  | { kind: "applications" }
  | { kind: "documents" }
  | { kind: "projects" }
  | { kind: "project"; id: string };

type FinderItem = {
  key: string;
  label: string;
  detail: string;
  image: string;
  open: () => void;
};

type ViewMode = "grid" | "list";

const appDetails = {
  terminal: { label: "Terminal", image: "/icons/terminal.png" },
  resume: { label: "Resume", image: "/icons/document.png" },
} as const;

function locationTitle(location: FinderLocation) {
  if (location.kind === "project") {
    return projects.find((project) => project.id === location.id)?.name ?? "Project";
  }
  return location.kind[0].toUpperCase() + location.kind.slice(1);
}

export function MacFinderWindow() {
  const { open, recentItems, recordRecent } = useWindowManager();
  const [history, setHistory] = useState<FinderLocation[]>([{ kind: "recents" }]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [view, setView] = useState<ViewMode>("grid");
  const location = history[historyIndex];

  const navigate = (next: FinderLocation) => {
    setHistory((current) => [...current.slice(0, historyIndex + 1), next]);
    setHistoryIndex((index) => index + 1);
  };

  const openProject = (id: string) => {
    recordRecent({ kind: "project", id });
    navigate({ kind: "project", id });
  };

  const openProjectsFolder = () => {
    recordRecent({ kind: "folder", id: "projects" });
    navigate({ kind: "projects" });
  };

  const itemFromRecent = (recent: RecentItem): FinderItem | null => {
    if (recent.kind === "project") {
      const project = projects.find((candidate) => candidate.id === recent.id);
      if (!project) return null;
      return {
        key: `project-${project.id}`,
        label: project.name,
        detail: project.kind,
        image: "/icons/folder.png",
        open: () => openProject(project.id),
      };
    }

    if (recent.kind === "folder" && recent.id === "projects") {
      return {
        key: "folder-projects",
        label: "Projects",
        detail: `${projects.length} projects`,
        image: "/icons/folder.png",
        open: openProjectsFolder,
      };
    }

    if (recent.kind === "app" && (recent.id === "terminal" || recent.id === "resume")) {
      const app = appDetails[recent.id];
      return {
        key: `app-${recent.id}`,
        label: app.label,
        detail: "Application",
        image: app.image,
        open: () => open(recent.id),
      };
    }

    return null;
  };

  const items = (() => {
    if (location.kind === "recents") {
      return recentItems.map(itemFromRecent).filter((item): item is FinderItem => item !== null);
    }

    if (location.kind === "applications") {
      return (Object.keys(appDetails) as Array<keyof typeof appDetails>).map((id) => ({
        key: `app-${id}`,
        label: appDetails[id].label,
        detail: "Application",
        image: appDetails[id].image,
        open: () => open(id),
      }));
    }

    if (location.kind === "documents") {
      return [
        {
          key: "folder-projects",
          label: "Projects",
          detail: `${projects.length} projects`,
          image: "/icons/folder.png",
          open: openProjectsFolder,
        },
      ];
    }

    if (location.kind === "projects") {
      return projects.map((project) => ({
        key: `project-${project.id}`,
        label: project.name,
        detail: project.kind,
        image: "/icons/folder.png",
        open: () => openProject(project.id),
      }));
    }

    return [];
  })();

  const project =
    location.kind === "project"
      ? (projects.find((candidate) => candidate.id === location.id) ?? null)
      : null;

  const sidebarItems = [
    { kind: "recents" as const, label: "Recents", icon: Clock3 },
    { kind: "applications" as const, label: "Applications", icon: AppWindow },
    { kind: "documents" as const, label: "Documents", icon: FileText },
  ];

  const currentSection =
    location.kind === "projects" || location.kind === "project" ? "documents" : location.kind;

  return (
    <WindowFrame
      title={
        <>
          <div className="flex items-center gap-0.5">
            <button
              type="button"
              aria-label="Back"
              disabled={historyIndex === 0}
              onClick={() => setHistoryIndex((index) => Math.max(0, index - 1))}
              className="grid size-7 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground disabled:opacity-30"
            >
              <ChevronLeft className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              aria-label="Forward"
              disabled={historyIndex === history.length - 1}
              onClick={() => setHistoryIndex((index) => Math.min(history.length - 1, index + 1))}
              className="grid size-7 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground disabled:opacity-30"
            >
              <ChevronRight className="size-4" aria-hidden />
            </button>
          </div>
          <span className="truncate font-sans text-sm font-semibold text-foreground">
            {locationTitle(location)}
          </span>
        </>
      }
      toolbar={
        !project ? (
          <div className="flex items-center rounded-md border border-border p-0.5">
            <button
              type="button"
              aria-label="Grid view"
              aria-pressed={view === "grid"}
              onClick={() => setView("grid")}
              className={cn(
                "grid size-7 place-items-center rounded text-muted-foreground",
                view === "grid" && "bg-secondary text-foreground",
              )}
            >
              <LayoutGrid className="size-3.5" aria-hidden />
            </button>
            <button
              type="button"
              aria-label="List view"
              aria-pressed={view === "list"}
              onClick={() => setView("list")}
              className={cn(
                "grid size-7 place-items-center rounded text-muted-foreground",
                view === "list" && "bg-secondary text-foreground",
              )}
            >
              <List className="size-3.5" aria-hidden />
            </button>
          </div>
        ) : undefined
      }
      status={project ? project.stack.join(" · ") : `${items.length} items`}
      contentClassName="overflow-hidden"
    >
      <div className="flex h-full min-h-0 flex-col sm:flex-row">
        <aside className="shrink-0 border-b border-border bg-white/[0.035] p-2 sm:w-44 sm:border-b-0 sm:border-r sm:p-3">
          <nav aria-label="Finder locations" className="flex gap-1 overflow-x-auto sm:flex-col">
            {sidebarItems.map(({ kind, label, icon: Icon }) => (
              <button
                key={kind}
                type="button"
                onClick={() => navigate({ kind })}
                className={cn(
                  "flex min-h-10 shrink-0 items-center gap-2 rounded-md px-3 text-left text-sm transition-colors",
                  currentSection === kind
                    ? "bg-white/10 text-primary"
                    : "text-muted-foreground hover:bg-white/[0.06] hover:text-foreground",
                )}
              >
                <Icon className="size-4" aria-hidden />
                {label}
              </button>
            ))}
          </nav>
        </aside>

        <main className="min-h-0 flex-1 overflow-y-auto overscroll-y-contain">
          {project ? (
            <ProjectDetail project={project} />
          ) : items.length === 0 ? (
            <div className="grid min-h-full place-items-center p-8 text-center">
              <div>
                <FolderOpen className="mx-auto size-10 text-muted-foreground/50" aria-hidden />
                <p className="mt-3 text-sm text-muted-foreground">No recent items</p>
                <p className="mt-1 text-xs text-muted-foreground/70">
                  Apps and projects you open will appear here.
                </p>
              </div>
            </div>
          ) : view === "grid" ? (
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(112px,1fr))] gap-3 p-4 sm:p-5">
              {items.map((item) => (
                <li key={item.key}>
                  <button
                    type="button"
                    onClick={item.open}
                    className="flex min-h-28 w-full flex-col items-center justify-center gap-2 rounded-lg p-3 text-center transition-colors hover:bg-white/[0.06] focus-visible:bg-white/[0.08]"
                  >
                    <img
                      src={item.image}
                      alt=""
                      aria-hidden
                      draggable={false}
                      className="size-12 object-contain sm:size-14"
                    />
                    <span className="line-clamp-2 text-xs font-medium text-foreground">
                      {item.label}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="divide-y divide-border/70 p-3 sm:p-4">
              {items.map((item) => (
                <li key={item.key}>
                  <button
                    type="button"
                    onClick={item.open}
                    className="flex min-h-12 w-full items-center gap-3 rounded-md px-2 text-left transition-colors hover:bg-white/[0.06]"
                  >
                    <img
                      src={item.image}
                      alt=""
                      aria-hidden
                      draggable={false}
                      className="size-8 object-contain"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm text-foreground">{item.label}</span>
                      <span className="block truncate text-xs text-muted-foreground">
                        {item.detail}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </main>
      </div>
    </WindowFrame>
  );
}
