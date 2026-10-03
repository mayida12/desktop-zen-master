import { useEffect, useState } from "react";
import { BatteryFull, Search, Wifi } from "lucide-react";
import { Icon } from "@iconify/react";
import { Spotlight } from "./spotlight";

const links = [
  { label: "Phone", href: "tel:+91-7006093452" },
  { label: "Email", href: "mailto:mayida1329@gmail.com" },
  { label: "GitHub", href: "https://github.com/mayida12/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mayida/" },
];

function useClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(id);
  }, []);

  return now;
}

function formatDateTime(now: Date | null) {
  if (!now) return "";
  const weekday = now.toLocaleDateString("en-GB", { weekday: "short" });
  const day = now.toLocaleDateString("en-GB", { day: "2-digit" });
  const month = now.toLocaleDateString("en-GB", { month: "short" });
  const time = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  return `${weekday} ${day} ${month} ${time}`;
}

export function MenuBar() {
  const now = useClock();
  const [spotlightOpen, setSpotlightOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.code === "Space") {
        event.preventDefault();
        setSpotlightOpen(true);
      }
      if (event.key === "Escape") setSpotlightOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 h-11 border-b border-black/5 bg-white/90 shadow-[0_8px_30px_rgba(170,180,220,0.08)] backdrop-blur-3xl">
        <div className="flex h-full items-center justify-between gap-2 px-3 sm:px-5">
          <nav className="flex h-full min-w-0 items-center text-[#1d1d1f]">
            <div className="flex h-full shrink-0 items-center gap-2 px-1.5 sm:gap-3">
              <Icon icon="mdi:apple" className="size-5" />
              <span className="text-sm font-semibold">Mayida</span>
            </div>

            <div className="hidden h-full items-center md:flex">
              {links.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="flex h-full items-center rounded px-2 text-[13px] font-normal text-[#1d1d1f] transition-colors hover:bg-black/5"
                >
                  {label}
                </a>
              ))}
            </div>
          </nav>

          <div className="flex shrink-0 items-center gap-1 text-[#1d1d1f] sm:gap-2.5">
            <button
              type="button"
              onClick={() => setSpotlightOpen(true)}
              aria-label="Open Spotlight Search"
              title="Spotlight Search"
              className="grid size-8 place-items-center rounded transition-colors hover:bg-black/5"
            >
              <Search className="size-[17px]" aria-hidden />
            </button>
            <Wifi className="hidden size-[18px] sm:block" aria-label="Wi-Fi" />
            <span className="hidden items-center gap-1 text-xs font-medium sm:flex">
              <span>100%</span>
              <BatteryFull className="size-5" aria-hidden />
            </span>
            <time
              suppressHydrationWarning
              dateTime={now?.toISOString()}
              className="whitespace-nowrap text-[12px] font-medium text-[#3a3a3c] sm:text-[13px]"
            >
              {formatDateTime(now)}
            </time>
          </div>
        </div>
      </header>

      <Spotlight open={spotlightOpen} onClose={() => setSpotlightOpen(false)} />
    </>
  );
}
