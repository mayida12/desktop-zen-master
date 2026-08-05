import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";

/**
 * Quiet, developer-native project list: one row per project, rule-separated,
 * mono metadata on the right. No cards, no shadows — borders do the work.
 */
export function Projects() {
  return (
    <Section id="projects" label="01 / projects" className="border-t border-border">
      <Reveal>
        <h2 className="max-w-2xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Things I&apos;ve built
        </h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
          A selection of products, tools and experiments. Same folders you&apos;ll
          find in the Finder window above — with a little more context.
        </p>
      </Reveal>

      <ul className="mt-14 border-t border-border">
        {projects.map((p, i) => {
          const Row = p.url ? "a" : "div";
          return (
            <li key={p.id} className="border-b border-border">
              <Reveal delay={Math.min(i * 0.04, 0.24)}>
                <Row
                  {...(p.url
                    ? { href: p.url, target: "_blank", rel: "noreferrer" }
                    : {})}
                  className="group flex flex-col gap-3 py-6 transition-colors hover:bg-secondary/30 sm:flex-row sm:items-baseline sm:gap-8 sm:px-2"
                >
                  <span className="label-mono w-10 shrink-0 pt-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 font-display text-xl font-medium tracking-tight">
                      {p.name}
                      {p.url ? (
                        <ArrowUpRight
                          className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                          aria-hidden
                        />
                      ) : null}
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">
                      {p.description ?? p.kind}
                    </span>
                  </span>

                  <span className="flex flex-wrap items-center gap-x-2 gap-y-1 sm:w-72 sm:justify-end">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground"
                      >
                        {s}
                      </span>
                    ))}
                  </span>

                  <span className="shrink-0 font-mono text-[11px] text-muted-foreground sm:w-24 sm:text-right">
                    {p.modified.split(", ").at(-1)}
                  </span>
                </Row>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
