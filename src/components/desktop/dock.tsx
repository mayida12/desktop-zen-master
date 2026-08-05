import { Folder, FileText, TerminalSquare } from "lucide-react";
import { cn } from "@/lib/utils";
import { useWindowManager } from "./window-manager";

export type DockApp = "terminal" | "resume" | "finder";

const apps: { id: DockApp; label: string; icon: typeof Folder }[] = [
  { id: "terminal", label: "Terminal", icon: TerminalSquare },
  { id: "resume", label: "Resume", icon: FileText },
  { id: "finder", label: "Finder", icon: Folder },
];

/**
 * Vertical dock, pinned to the right like the reference. Clicking an icon
 * opens, focuses, restores or minimizes that window (macOS dock behaviour).
 */
export function Dock() {
  const { windows, focused, toggleFromDock } = useWindowManager();

  return (
    <nav
      aria-label="Applications"
      className="fixed right-3 top-1/2 z-40 -translate-y-1/2 rounded-2xl border border-border bg-surface/70 p-2 backdrop-blur-xl"
    >
      <ul className="flex flex-col gap-2">
        {apps.map(({ id, label, icon: Icon }) => {
          const state = windows[id];
          const isActive = focused === id;
          const title = !state.open
            ? `Open ${label}`
            : state.minimized
              ? `Restore ${label}`
              : isActive
                ? `Minimize ${label}`
                : `Focus ${label}`;

          return (
            <li key={id} className="relative">
              <button
                type="button"
                onClick={() => toggleFromDock(id)}
                aria-label={title}
                title={title}
                aria-pressed={state.open}
                className={cn(
                  "grid size-11 place-items-center rounded-xl border border-border/60 bg-secondary/60 text-muted-foreground transition-all",
                  "hover:-translate-x-0.5 hover:text-foreground",
                  state.open && !state.minimized && "text-foreground",
                  isActive && "border-primary/40 bg-primary/15 text-primary",
                  state.minimized && "opacity-60",
                )}
              >
                <Icon className="size-5" aria-hidden />
              </button>
              {state.open && (
                <span
                  className={cn(
                    "absolute -right-1 top-1/2 size-1.5 -translate-y-1/2 rounded-full",
                    state.minimized ? "bg-muted-foreground" : "bg-primary",
                  )}
                  aria-hidden
                />
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
