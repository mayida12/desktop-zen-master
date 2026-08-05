import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { Container } from "./container";

type SectionProps = {
  children: ReactNode;
  /** Anchor id, also used for in-page links. */
  id?: string;
  /** Small mono eyebrow rendered above the content, e.g. "01 / work". */
  label?: string;
  className?: string;
  /** Drop the container when a section needs full-bleed content. */
  bleed?: boolean;
};

/**
 * Owns vertical rhythm and the optional eyebrow so sections stay consistent
 * and section components only worry about their own content.
 */
export function Section({ children, id, label, className, bleed = false }: SectionProps) {
  const body = (
    <>
      {label ? (
        <p className="label-mono mb-8 flex items-center gap-3">
          <span className="h-px w-8 bg-border-strong" aria-hidden="true" />
          {label}
        </p>
      ) : null}
      {children}
    </>
  );

  return (
    <section id={id} className={cn("py-20 sm:py-28", className)}>
      {bleed ? body : <Container>{body}</Container>}
    </section>
  );
}
