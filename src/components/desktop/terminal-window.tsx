import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Terminal } from "lucide-react";
import { WindowFrame } from "./window-frame";

type Line = { command: string; output: string[] };

const session: Line[] = [
  {
    command: "whoami",
    output: ["mayida - software developer", "building modern web applications"],
  },
  {
    command: "cat skills.txt",
    output: [
      "Languages: Python, JavaScript, SQL",
      "CS: Data Structures & Algorithms, OOPs, Operating Systems",
      "DBMS, Computer Networks",
      "Frontend: React.js, HTML5, CSS3",
      "Tailwind CSS, Bootstrap, Redux.js",
      "Redux Toolkit, React Router, Leaflet, Three.js",
      "Backend: Flask, SQLAlchemy, REST APIs, Webhooks",
      "Databases: MySQL, MongoDB, Supabase, PostreSQL, BigData",
      "Tools: Git, GitHub, Bitbucket, Linux",
      "Jenkins, Postman, Jira",
      "Software Engineering: REST APIs, Agile (Scrum)",
      "SDLC, CI/CD, Test Automation",
      "Debugging, Technical Documentation",
      "AI-assisted Development",
    ],
  },
  {
    command: "ls projects/",
    output: ["ship-routing-optimizer/", "mind-nurture/", "custom-linux-shell/"],
  },
  {
    command: "echo $CONTACT",
    output: ["Email: mayida1329@gmail.com", "Number: +91-7006093452"],
  },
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
