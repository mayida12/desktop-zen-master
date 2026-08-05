import { cn } from "@/lib/utils";
import { useWindowManager } from "./window-manager";
import { useEffect, useRef } from "react";
import Typed from "typed.js";

/**
 * Desktop Hero
 */
export function DesktopHero() {
  const { order } = useWindowManager();
  const dimmed = order.length > 0;

  const typedRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const typed = new Typed(typedRef.current!, {
      strings: ["Mayida"],
      typeSpeed: 90,
      startDelay: 500,
      showCursor: true,
      cursorChar: "|",
      loop: false,
    });

    return () => typed.destroy();
  }, []);

  return (
    <div
      className={cn(
        "max-w-xl select-none transition-all duration-500",
        dimmed ? "pointer-events-none blur-[6px] opacity-70" : "blur-0 opacity-100",
      )}
    >
      <h1 className="mt-6 font-display text-[72px] font-semibold leading-none tracking-[-0.05em] text-[#1D1D1F]">
        Hi! I am <span ref={typedRef} className="text-[#FF5A8A]" />
      </h1>

      <div className="mt-8 max-w-3xl">
        <h2 className="font-display text-[42px] font-semibold leading-[1.1] tracking-[-0.04em] text-[#1D1D1F] sm:text-[36px]">
          A software engineer.
        </h2>

        <p className="mt-6 max-w-xl text-[20px] leading-[1.6] font-semibold tracking-[-0.01em] text-[#6E6E73]">
          I enjoy turning ideas into real products through clean code, thoughtful design and
          practical solutions. I build software that is simple, reliable and enjoyable to use.
        </p>
      </div>
    </div>
  );
}
