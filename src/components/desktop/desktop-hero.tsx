import { cn } from "@/lib/utils";
import { useWindowManager } from "./window-manager";

/**
 * The hero sits *behind* the desktop windows. It only soft-focuses while a
 * window is actually open, so an empty desktop reads as real content.
 */
export function DesktopHero() {
  const { order } = useWindowManager();
  const dimmed = order.length > 0;

  return (
    <div
      className={cn(
        "select-none transition-all duration-500",
        dimmed ? "pointer-events-none blur-[6px] opacity-70" : "blur-0 opacity-100",
      )}
    >
      <p className="label-mono">Portfolio</p>
      <h1 className="mt-4 font-display text-5xl font-semibold leading-[1.05] tracking-tight lg:text-6xl">
        Hi, I&apos;m <span className="text-primary">Mayida</span>
        <br />a frontend engineer.
      </h1>
      <p className="mt-5 max-w-md text-base text-muted-foreground">
        I build fast, accessible interfaces — and I care about the details
        between the pixels.
      </p>
    </div>
  );
}
