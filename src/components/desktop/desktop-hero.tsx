/**
 * The hero sits *behind* the desktop windows and is intentionally soft-focused,
 * exactly like the reference: it reads as wallpaper, not as content competing
 * with the Finder window.
 */
export function DesktopHero() {
  return (
    <div className="pointer-events-none select-none blur-[6px] opacity-70">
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
