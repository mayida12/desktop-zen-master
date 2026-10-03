import { cn } from "@/lib/utils";
import { useWindowManager } from "./window-manager";

export type DockApp = "terminal" | "resume" | "projects" | "finder";

const apps = [
  {
    id: "terminal",
    label: "Terminal",
    image: "/icons/terminal.png",
  },
  {
    id: "resume",
    label: "Resume",
    image: "/icons/document.png",
  },
  {
    id: "projects",
    label: "Projects",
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
        bottom-4
        left-1/2
        z-40
        -translate-x-1/2

        rounded-2xl
        border
        border-white/40

        bg-white
        px-4
        py-3

        backdrop-blur-3xl
        shadow-[0_20px_60px_rgba(150,170,220,0.18)]

        lg:right-6
        lg:top-1/2
        lg:bottom-auto
        lg:left-auto
        lg:-translate-y-1/2
        lg:translate-x-0
        lg:rounded-[34px]
        lg:px-3
        lg:py-4
      "
    >
      <ul className="flex items-center gap-3.5 lg:flex-col lg:gap-4">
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
                  "relative grid size-14 shrink-0 place-items-center transition-all duration-300",
                  "hover:scale-110 active:scale-95",
                  state.minimized && "opacity-50",
                )}
              >
                <img
                  src={image}
                  alt={label}
                  draggable={false}
                  className={cn(
                    "size-full object-contain select-none transition-transform duration-300",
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
                  bottom-[calc(100%+12px)]
                  left-1/2
                  -translate-x-1/2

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

                  lg:right-[calc(100%+14px)]
                  lg:top-1/2
                  lg:bottom-auto
                  lg:left-auto
                  lg:-translate-y-1/2
                  lg:translate-x-2
                  lg:group-hover:translate-x-0
                "
              >
                {title}
              </span>

              {state.open && (
                <span
                  className={cn(
                    "absolute -right-1 -top-1 h-2 w-2 rounded-full lg:-right-2 lg:top-1/2 lg:-translate-y-1/2",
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
