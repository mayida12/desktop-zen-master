import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";

const AVAILABILITY = "Available for freelance — 2026";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-24 sm:pt-48 sm:pb-32">
      {/* Soft accent bloom behind the headline. Decorative only. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[28rem] w-[48rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]"
      />

      <Container className="relative">
        <Reveal>
          <p className="label-mono flex items-center gap-3">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
            </span>
            {AVAILABILITY}
          </p>
        </Reveal>

        <Reveal delay={0.06}>
          <h1 className="mt-8 max-w-3xl font-display text-[2.75rem] leading-[1.02] font-semibold tracking-tight text-balance sm:text-7xl">
            I&apos;m Mayida — I build interfaces that feel{" "}
            <span className="text-primary">effortless</span>.
          </h1>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Frontend developer working in React and TypeScript. I care about
            typography, motion that earns its place, and pages that load before
            you notice them.
          </p>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <ButtonLink href="#work">
              See selected work
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </ButtonLink>
            <ButtonLink href="#contact" variant="ghost">
              Get in touch
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
