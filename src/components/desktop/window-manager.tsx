import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { DockApp } from "./dock";

export type WindowState = {
  id: DockApp;
  open: boolean;
  minimized: boolean;
  maximized: boolean;
  z: number;
  /** Offset from the window's default layout position, in px. */
  x: number;
  y: number;
};

type WindowManager = {
  windows: Record<DockApp, WindowState>;
  order: DockApp[];
  focused: DockApp | null;
  open: (id: DockApp) => void;
  close: (id: DockApp) => void;
  minimize: (id: DockApp) => void;
  toggleMaximize: (id: DockApp) => void;
  focus: (id: DockApp) => void;
  /** Dock behaviour: open, restore, or minimize depending on current state. */
  toggleFromDock: (id: DockApp) => void;
  move: (id: DockApp, x: number, y: number) => void;
};

const ids: DockApp[] = ["terminal", "resume", "finder"];

const offsets: Record<DockApp, { x: number; y: number }> = {
  finder: { x: 0, y: 0 },
  terminal: { x: -28, y: 26 },
  resume: { x: 28, y: -18 },
};

function initialWindows(): Record<DockApp, WindowState> {
  return ids.reduce(
    (acc, id, i) => {
      acc[id] = {
        id,
        open: id === "finder",
        minimized: false,
        maximized: false,
        z: i + 1,
        x: offsets[id].x,
        y: offsets[id].y,
      };
      return acc;
    },
    {} as Record<DockApp, WindowState>,
  );
}

const ManagerContext = createContext<WindowManager | null>(null);
const WindowIdContext = createContext<DockApp | null>(null);

export function WindowManagerProvider({ children }: { children: ReactNode }) {
  const [windows, setWindows] = useState<Record<DockApp, WindowState>>(initialWindows);
  const [topZ, setTopZ] = useState(ids.length);

  const focus = useCallback((id: DockApp) => {
    setTopZ((z) => {
      const next = z + 1;
      setWindows((prev) =>
        prev[id].z === z && !prev[id].minimized
          ? prev
          : { ...prev, [id]: { ...prev[id], z: next, minimized: false } },
      );
      return next;
    });
  }, []);

  const open = useCallback(
    (id: DockApp) => {
      setWindows((prev) => ({ ...prev, [id]: { ...prev[id], open: true, minimized: false } }));
      focus(id);
    },
    [focus],
  );

  const close = useCallback((id: DockApp) => {
    setWindows((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        open: false,
        minimized: false,
        maximized: false,
        x: offsets[id].x,
        y: offsets[id].y,
      },
    }));
  }, []);

  const minimize = useCallback((id: DockApp) => {
    setWindows((prev) => ({ ...prev, [id]: { ...prev[id], minimized: true } }));
  }, []);

  const toggleMaximize = useCallback(
    (id: DockApp) => {
      setWindows((prev) => ({
        ...prev,
        [id]: { ...prev[id], maximized: !prev[id].maximized, minimized: false },
      }));
      focus(id);
    },
    [focus],
  );

  const move = useCallback((id: DockApp, x: number, y: number) => {
    setWindows((prev) => ({ ...prev, [id]: { ...prev[id], x, y } }));
  }, []);

  const toggleFromDock = useCallback(
    (id: DockApp) => {
      const w = windows[id];
      if (!w.open || w.minimized) return open(id);
      const isTop = ids.every((other) => windows[other].z <= w.z);
      if (isTop) return minimize(id);
      return focus(id);
    },
    [windows, open, minimize, focus],
  );

  const value = useMemo<WindowManager>(() => {
    const visible = ids.filter((id) => windows[id].open && !windows[id].minimized);
    const order = [...visible].sort((a, b) => windows[a].z - windows[b].z);
    return {
      windows,
      order,
      focused: order.length > 0 ? (order[order.length - 1] as DockApp) : null,
      open,
      close,
      minimize,
      toggleMaximize,
      focus,
      toggleFromDock,
      move,
    };
  }, [windows, open, close, minimize, toggleMaximize, focus, toggleFromDock, move]);

  return <ManagerContext.Provider value={value}>{children}</ManagerContext.Provider>;
}

export function useWindowManager() {
  const ctx = useContext(ManagerContext);
  if (!ctx) throw new Error("useWindowManager must be used inside <WindowManagerProvider>");
  return ctx;
}

/** Tells the nested <WindowFrame /> which app it belongs to. */
export function WindowHost({ id, children }: { id: DockApp; children: ReactNode }) {
  return <WindowIdContext.Provider value={id}>{children}</WindowIdContext.Provider>;
}

/** Everything a <WindowFrame /> needs to wire up its own chrome. */
export function useWindowControls() {
  const manager = useContext(ManagerContext);
  const id = useContext(WindowIdContext);
  if (!manager || !id) return null;

  const state = manager.windows[id];
  return {
    id,
    state,
    focused: manager.focused === id,
    close: () => manager.close(id),
    minimize: () => manager.minimize(id),
    toggleMaximize: () => manager.toggleMaximize(id),
    focus: () => manager.focus(id),
    move: (x: number, y: number) => manager.move(id, x, y),
  };
}
