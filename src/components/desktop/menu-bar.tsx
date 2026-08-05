import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { useWindowManager } from "./window-manager";
import { Icon } from "@iconify/react";

const appLabels = {
  finder: "Finder",
  terminal: "Terminal",
  resume: "Resume",
} as const;

const links = [
  {
    label: "Phone",
    href: "tel:+91-7006093452",
    icon: Phone,
  },
  {
    label: "Email",
    href: "mailto:mayida1329@gmail.com",
    icon: Mail,
  },
  {
    label: "GitHub",
    href: "https://github.com/mayida12/",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mayida/",
    icon: Linkedin,
  },
];

function useClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());

    const id = setInterval(() => {
      setNow(new Date());
    }, 30000);

    return () => clearInterval(id);
  }, []);

  return now;
}

export function MenuBar() {
  const now = useClock();
  const { focused } = useWindowManager();

  const activeApp = focused ? appLabels[focused] : "Mayida";

  return (
    <header
      className="
        fixed
        inset-x-0
        top-0
        z-50
        h-11

        border-b
        border-white/40

        bg-white/100
        backdrop-blur-3xl

        shadow-[0_8px_30px_rgba(170,180,220,0.08)]
      "
    >
      <div className="flex h-full items-center justify-between px-6">
        {/* Left */}
        <div className="flex items-center gap-3">
          <Icon icon="mdi:apple" className="h-5 w-5 text-[#1D1D1F]" />

          <span className="text-sm font-semibold tracking-tight text-[#1D1D1F]">{activeApp}</span>
        </div>

        {/* Center */}
        <div suppressHydrationWarning className="text-[13px] font-medium text-[#6E6E73]">
          {now
            ? now.toLocaleString("en-GB", {
                weekday: "short",
                day: "2-digit",
                month: "short",
                hour: "2-digit",
                minute: "2-digit",
              })
            : ""}
        </div>

        {/* Right */}
        <nav className="flex items-center gap-2">
          {/* Search */}
          <div className="group relative">
            <button
              className="
                grid
                h-8
                w-8
                place-items-center
                rounded-full
                transition-all
                duration-200
                hover:bg-white/60
              "
            ></button>

            <span
              className="
                pointer-events-none
                absolute
                left-1/2
                top-[calc(100%+10px)]
                -translate-x-1/2

                whitespace-nowrap
                rounded-lg
                bg-[#2C2C2E]
                px-2.5
                py-1

                text-[11px]
                font-medium
                text-white

                opacity-0
                transition-all
                duration-150

                translate-y-1
                group-hover:translate-y-0
                group-hover:opacity-100
              "
            >
              Search
            </span>
          </div>

          {links.map(({ label, href, icon: Icon }) => (
            <div key={label} className="group relative">
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                aria-label={label}
                className="
                  grid
                  h-8
                  w-8
                  place-items-center
                  rounded-full
                  transition-all
                  duration-200
                  hover:bg-white/60
                "
              >
                <Icon className="h-4 w-4 text-[#5F6368]" />
              </a>

              <span
                className="
                  pointer-events-none
                  absolute
                  left-1/2
                  top-[calc(100%+10px)]
                  -translate-x-1/2

                  whitespace-nowrap
                  rounded-lg
                  bg-[#2C2C2E]
                  px-2.5
                  py-1

                  text-[11px]
                  font-medium
                  text-white

                  opacity-0
                  transition-all
                  duration-150

                  translate-y-1
                  group-hover:translate-y-0
                  group-hover:opacity-100
                "
              >
                {label}
              </span>
            </div>
          ))}
        </nav>
      </div>
    </header>
  );
}
