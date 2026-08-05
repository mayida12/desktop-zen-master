import { cn } from "@/lib/utils";
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

type ButtonLinkProps = {
  children: ReactNode;
  className?: string;
  variant?: "solid" | "ghost";
  as?: ElementType;
} & ComponentPropsWithoutRef<"a">;

/**
 * Anchor-shaped CTA. Kept separate from the shadcn Button because every CTA on
 * this site is a link, and the variants here are portfolio-specific.
 */
export function ButtonLink({
  children,
  className,
  variant = "solid",
  as: Tag = "a",
  ...props
}: ButtonLinkProps) {
  return (
    <Tag
      className={cn(
        "group inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono text-xs tracking-wide uppercase transition-colors",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden",
        variant === "solid" && "bg-primary text-primary-foreground hover:bg-primary/90",
        variant === "ghost" &&
          "border border-border-strong text-foreground hover:border-primary hover:text-primary",
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
