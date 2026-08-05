import { FileText } from "lucide-react";
import { WindowFrame } from "./window-frame";

const experience = [
  {
    role: "Senior Frontend Engineer",
    company: "Northlight",
    period: "2024 — present",
    detail: "Design system, performance budget, and the customer dashboard rewrite.",
  },
  {
    role: "Frontend Engineer",
    company: "Fieldnote",
    period: "2022 — 2024",
    detail: "Built the editor, offline sync, and an accessible component library.",
  },
  {
    role: "Web Developer",
    company: "Freelance",
    period: "2020 — 2022",
    detail: "Marketing sites and small products for early-stage teams.",
  },
];

const skills = [
  "React · TypeScript",
  "Tailwind CSS · Motion",
  "TanStack Router / Query",
  "Accessibility (WCAG 2.2)",
  "Design systems",
  "Testing · Vitest / Playwright",
];

export function ResumeWindow() {
  return (
    <WindowFrame
      title={
        <>
          <FileText className="size-3.5" aria-hidden />
          <span>/</span>
          <span className="text-foreground">resume.pdf</span>
        </>
      }
      toolbar={
        <a
          href="mailto:hello@mayida.dev"
          className="rounded-md border border-border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          Get in touch
        </a>
      }
      status="Updated Aug 2026"
    >
      <div className="space-y-8 p-6">
        <section>
          <h2 className="label-mono">Experience</h2>
          <ul className="mt-4 space-y-5">
            {experience.map((job) => (
              <li key={job.company} className="border-l border-border pl-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm font-medium">
                    {job.role} · <span className="text-primary">{job.company}</span>
                  </p>
                  <p className="font-mono text-[11px] text-muted-foreground">{job.period}</p>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{job.detail}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="label-mono">Skills</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {skills.map((skill) => (
              <li
                key={skill}
                className="rounded-md border border-border bg-secondary/40 px-3 py-2 text-xs text-muted-foreground"
              >
                {skill}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </WindowFrame>
  );
}
