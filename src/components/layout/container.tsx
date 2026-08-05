import { cn } from "@/lib/utils";
import type { ElementType, ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
  /** Renders as a different element (e.g. "header", "nav") without extra wrappers. */
  as?: ElementType;
};

/**
 * Single source of truth for horizontal rhythm.
 * Every section reuses this instead of re-declaring max-widths and gutters.
 */
export function Container({ children, className, as: Tag = "div" }: ContainerProps) {
  return (
    <Tag className={cn("mx-auto w-full max-w-5xl px-6 sm:px-8", className)}>{children}</Tag>
  );
}
