import { cn } from "@/lib/utils";
import { useWindowManager } from "./window-manager";

export type DockApp = "terminal" | "resume" | "finder" | "experience";

const apps = [
  {
    id: "terminal",
    label: "Terminal",
    image: "/icons/terminal.png",
  },
  {
    id: "resume",
    label: "Resume",
    image: "/icons/folder.png",
  },
  {
    id: "finder",
    label: "Finder",
    image: "/icons/finder.png",
  },
] as const;

export function Dock() {
  const { windows, focused, toggleFromDock } = useWindowManager();

  return (
    <nav
      aria-label="Applications"
      className="
        fixed
        right-6
        top-1/2
        z-40
        -translate-y-1/2

        rounded-[34px]
        border
        border-white/40

        bg-white
        px-3
        py-4

        backdrop-blur-3xl
        shadow-[0_20px_60px_rgba(150,170,220,0.18)]
      "
    >
      <ul className="flex flex-col gap-4">
        {apps.map(({ id, label, image }) => {
          const state = windows[id];
          const isActive = focused === id;

          const title = !state.open
            ? `Open ${label}`
            : state.minimized
              ? `Restore ${label}`
              : isActive
                ? `Minimize ${label}`
                : `Focus ${label}`;

          return (
            <li key={id} className="group relative flex justify-center">
              <button
                type="button"
                onClick={() => toggleFromDock(id)}
                aria-label={title}
                aria-pressed={state.open}
                className={cn(
                  "relative transition-all duration-300",
                  "hover:scale-110 active:scale-95",
                  state.minimized && "opacity-50",
                )}
              >
                <img
                  src={image}
                  alt={label}
                  draggable={false}
                  className={cn(
                    "h-14 w-14 object-contain select-none transition-transform duration-300",
                    isActive && "scale-110",
                  )}
                />
              </button>

              {/* Tooltip */}
              <span
                role="tooltip"
                className="
                  pointer-events-none
                  absolute
                  right-[calc(100%+14px)]
                  top-1/2
                  -translate-y-1/2

                  whitespace-nowrap
                  rounded-xl

                  bg-white/80
                  px-3
                  py-1.5

                  text-xs
                  font-medium
                  text-[#444]

                  opacity-0
                  backdrop-blur-xl
                  shadow-lg

                  transition-all
                  duration-200

                  translate-x-2
                  group-hover:translate-x-0
                  group-hover:opacity-100
                "
              >
                {title}
              </span>

              {state.open && (
                <span
                  className={cn(
                    "absolute -right-2 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full",
                    state.minimized
                      ? "bg-gray-300"
                      : "bg-[#FF5A8A] shadow-[0_0_12px_rgba(255,90,138,.45)]",
                  )}
                />
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
