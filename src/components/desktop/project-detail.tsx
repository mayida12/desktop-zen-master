import { Calendar, Clock, CircleDot } from "lucide-react";
import type { Project } from "@/data/projects";

const statusStyles: Record<Project["status"], string> = {
  Active: "border-primary/40 bg-primary/10 text-primary",
  Completed: "border-chart-3/40 bg-chart-3/10 text-chart-3",
  Archived: "border-border-strong bg-secondary/60 text-muted-foreground",
};

/** Detail view for a single project, rendered inside the Finder window body. */
export function ProjectDetail({ project }: { project: Project }) {
  return (
    <article className="p-5 sm:p-6">
      <header className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-medium tracking-tight text-foreground">{project.name}</h2>
            <span
              className={`rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide ${statusStyles[project.status]}`}
            >
              {project.status}
            </span>
          </div>
          <p className="mt-2 max-w-prose text-sm text-muted-foreground">{project.tagline}</p>
        </div>
        <p className="label-mono shrink-0 text-[11px] text-muted-foreground">{project.kind}</p>
      </header>

      <section className="border-b border-border py-6">
        <h3 className="label-mono text-[11px] text-muted-foreground">Project timeline</h3>
        <dl className="mt-3 grid gap-3 sm:grid-cols-3">
          {(
            [
              [Calendar, "Started", project.started],
              [Clock, "Duration", project.duration],
              [CircleDot, "Status", project.status],
            ] as const
          ).map(([Icon, label, value]) => (
            <div key={label} className="rounded-lg border border-border bg-background/40 p-3">
              <dt className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                <Icon className="size-3.5" aria-hidden />
                {label}
              </dt>
              <dd className="mt-1 text-sm text-foreground">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-b border-border py-6">
        <h3 className="label-mono text-[11px] text-muted-foreground">Key features</h3>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {project.features.map((f) => (
            <li key={f.title} className="rounded-lg border border-border bg-background/40 p-3">
              <p className="flex items-center gap-2 text-sm text-foreground">
                <span aria-hidden>{f.icon}</span>
                {f.title}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                {f.description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="py-6">
        <h3 className="label-mono text-[11px] text-muted-foreground">Tech stack</h3>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {project.tech.map((t) => (
            <li
              key={t.name}
              className="flex items-center gap-3 rounded-lg border border-border bg-background/40 p-3"
            >
              <span
                className="grid size-8 shrink-0 place-items-center rounded-md bg-primary/10 font-mono text-xs text-primary"
                aria-hidden
              >
                {t.name.slice(0, 2)}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm text-foreground">{t.name}</span>
                <span className="block truncate font-mono text-[11px] text-muted-foreground">
                  {t.role}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
