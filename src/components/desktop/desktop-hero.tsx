import { useEffect, useRef } from "react";
import Typed from "typed.js";

/**
 * Desktop Hero
 */
export function DesktopHero() {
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
    <div className="max-w-xl select-none py-3 text-left sm:py-6">
      <h1 className="whitespace-nowrap font-display text-[34px] font-semibold leading-[0.98] text-[#1D1D1F] sm:text-[48px] lg:text-[52px] xl:text-[64px] 2xl:text-[72px]">
        Hi! I am <span ref={typedRef} className="text-[#FF5A8A]" />
      </h1>

      <div className="mt-4 max-w-3xl sm:mt-8">
        <h2 className="font-display text-[30px] font-semibold leading-[1.1] text-[#1D1D1F] sm:text-[36px] lg:text-[42px]">
          A software engineer.
        </h2>

        <p className="mt-4 max-w-xl text-base leading-7 font-semibold text-[#6E6E73] sm:mt-6 sm:text-lg lg:text-[20px]">
          I enjoy turning ideas into real products through clean code, thoughtful design and
          practical solutions. I build software that is simple, reliable and enjoyable to use.
        </p>
      </div>
    </div>
  );
}
