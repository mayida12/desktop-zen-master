import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Terminal } from "lucide-react";
import { WindowFrame } from "./window-frame";

type Line = { command: string; output: string[] };

const session: Line[] = [
  { command: "whoami", output: ["mayida — frontend engineer, Bengaluru"] },
  {
    command: "cat stack.txt",
    output: [
      "React 19 · TypeScript · Vite",
      "Tailwind CSS v4 · Motion · Radix",
      "TanStack Router / Query · Postgres",
    ],
  },
  {
    command: "ls principles/",
    output: [
      "accessible-by-default.md",
      "clean-over-clever.md",
      "measure-then-optimise.md",
    ],
  },
  { command: "echo $CONTACT", output: ["hello@mayida.dev"] },
];

/**
 * Types the session out line by line. `useReducedMotion` short-circuits the
 * animation so the full transcript is available immediately.
 */
function useTranscript(reduce: boolean) {
  const [visible, setVisible] = useState(reduce ? session.length : 0);

  useEffect(() => {
    if (reduce) {
      setVisible(session.length);
      return;
    }
    setVisible(0);
    const id = setInterval(() => {
      setVisible((n) => {
        if (n >= session.length) {
          clearInterval(id);
          return n;
        }
        return n + 1;
      });
    }, 550);
    return () => clearInterval(id);
  }, [reduce]);

  return visible;
}

export function TerminalWindow() {
  const reduce = useReducedMotion() ?? false;
  const visible = useTranscript(reduce);

  return (
    <WindowFrame
      title={
        <>
          <Terminal className="size-3.5" aria-hidden />
          <span className="text-foreground">zsh — mayida@portfolio</span>
        </>
      }
      status={`${visible}/${session.length} commands`}
    >
      <div className="space-y-4 p-4 font-mono text-xs leading-relaxed">
        {session.slice(0, visible).map((line) => (
          <div key={line.command}>
            <p className="text-foreground">
              <span className="text-primary">~ ❯</span> {line.command}
            </p>
            {line.output.map((out) => (
              <p key={out} className="text-muted-foreground">
                {out}
              </p>
            ))}
          </div>
        ))}
        <p className="text-primary" aria-hidden>
          ~ ❯ <span className="inline-block h-3.5 w-2 translate-y-0.5 animate-pulse bg-primary" />
        </p>
      </div>
    </WindowFrame>
  );
}
