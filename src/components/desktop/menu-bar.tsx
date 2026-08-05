import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, Search } from "lucide-react";
import { useWindowManager } from "./window-manager";

const appLabels = {
  finder: "Finder",
  terminal: "Terminal",
  resume: "Resume",
} as const;

const links = [
  { label: "Email", href: "mailto:hello@mayida.dev", icon: Mail },
  { label: "GitHub", href: "https://github.com", icon: Github },
  { label: "LinkedIn", href: "https://linkedin.com", icon: Linkedin },
];

function useClock() {
  const [now, setNow] = useState<Date | null>(null);

  // Rendered only after mount so SSR and the client never disagree on time.
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);

  return now;
}

export function MenuBar() {
  const now = useClock();
  const { focused } = useWindowManager();
  const activeApp = focused ? appLabels[focused] : null;

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-9 border-b border-border/70 bg-surface/60 backdrop-blur-xl">
      <div className="flex h-full items-center justify-between px-3 text-xs">
        <div className="flex items-center gap-3">
          <span className="size-3.5 rounded-[4px] bg-primary" aria-hidden />
          <span className="font-medium tracking-tight">{activeApp ?? "Finder"}</span>
          <span className="hidden text-muted-foreground sm:inline">
            {activeApp ?? "Mayida"}
          </span>
        </div>


        <p className="font-mono text-muted-foreground" suppressHydrationWarning>
          {now
            ? now.toLocaleString("en-GB", {
                weekday: "short",
                day: "2-digit",
                month: "short",
                hour: "2-digit",
                minute: "2-digit",
              })
            : ""}
        </p>

        <nav className="flex items-center gap-1">
          <span className="grid size-7 place-items-center text-muted-foreground">
            <Search className="size-4" aria-hidden />
          </span>
          {links.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="grid size-7 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <Icon className="size-4" aria-hidden />
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
