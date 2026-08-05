import { Folder, FileText, TerminalSquare } from "lucide-react";
import { cn } from "@/lib/utils";

export type DockApp = "terminal" | "resume" | "finder";

const apps: { id: DockApp; label: string; icon: typeof Folder }[] = [
  { id: "terminal", label: "Terminal", icon: TerminalSquare },
  { id: "resume", label: "Resume", icon: FileText },
  { id: "finder", label: "Finder", icon: Folder },
];

type DockProps = {
  active: DockApp;
  onSelect: (app: DockApp) => void;
};

/**
 * Vertical dock, pinned to the right like the reference. Purely presentational
 * state — the parent owns which app is "open".
 */
export function Dock({ active, onSelect }: DockProps) {
  return (
    <nav
      aria-label="Applications"
      className="fixed right-3 top-1/2 z-40 -translate-y-1/2 rounded-2xl border border-border bg-surface/70 p-2 backdrop-blur-xl"
    >
      <ul className="flex flex-col gap-2">
        {apps.map(({ id, label, icon: Icon }) => (
          <li key={id} className="relative">
            <button
              type="button"
              onClick={() => onSelect(id)}
              aria-label={label}
              aria-current={active === id}
              className={cn(
                "grid size-11 place-items-center rounded-xl border border-border/60 bg-secondary/60 text-muted-foreground transition-all",
                "hover:-translate-x-0.5 hover:text-foreground",
                active === id && "border-primary/40 bg-primary/15 text-primary",
              )}
            >
              <Icon className="size-5" aria-hidden />
            </button>
            {active === id && (
              <span
                className="absolute -right-1 top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-primary"
                aria-hidden
              />
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
