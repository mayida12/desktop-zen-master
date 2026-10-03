import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { DockApp } from "./dock";
import type { DeviceMode } from "@/hooks/use-mobile";

export type WindowState = {
  id: DockApp;
  open: boolean;
  minimized: boolean;
  maximized: boolean;
  z: number;
  /** Offset from the window's default layout position, in px. */
  x: number;
  y: number;
  width?: number;
  height?: number;
  restoreGeometry: WindowGeometry | null;
  resizing: boolean;
};

type WindowGeometry = { x: number; y: number; width?: number; height?: number };

export type RecentItem = {
  kind: "app" | "folder" | "project";
  id: string;
  openedAt: number;
};

type WindowManager = {
  windows: Record<DockApp, WindowState>;
  order: DockApp[];
  focused: DockApp | null;
  recentItems: RecentItem[];
  requestedProject: { id: string; requestId: number } | null;
  open: (id: DockApp) => void;
  openProject: (id: string) => void;
  close: (id: DockApp) => void;
  minimize: (id: DockApp) => void;
  toggleMaximize: (id: DockApp, restoreGeometry?: WindowGeometry) => void;
  focus: (id: DockApp) => void;
  /** Dock behaviour: open, restore, or minimize depending on current state. */
  toggleFromDock: (id: DockApp) => void;
  move: (id: DockApp, x: number, y: number) => void;
  setGeometry: (id: DockApp, geometry: WindowGeometry, resizing: boolean) => void;
  recordRecent: (item: Omit<RecentItem, "openedAt">) => void;
};

const ids: DockApp[] = ["terminal", "resume", "projects", "finder"];
const RECENTS_KEY = "mayida-portfolio-recents";

const offsets: Record<DockApp, { x: number; y: number }> = {
  finder: { x: 0, y: 0 },
  projects: { x: 16, y: 12 },
  terminal: { x: -28, y: 26 },
  resume: { x: 28, y: -18 },
};

function initialWindows(): Record<DockApp, WindowState> {
  return ids.reduce(
    (acc, id, i) => {
      acc[id] = {
        id,
        open: false,
        minimized: false,
        maximized: false,
        z: i + 1,
        x: offsets[id].x,
        y: offsets[id].y,
        restoreGeometry: null,
        resizing: false,
      };
      return acc;
    },
    {} as Record<DockApp, WindowState>,
  );
}

const ManagerContext = createContext<WindowManager | null>(null);
const WindowIdContext = createContext<{
  id: DockApp;
  presentation: DeviceMode;
  startDrag?: (event: PointerEvent) => void;
} | null>(null);

export function WindowManagerProvider({ children }: { children: ReactNode }) {
  const [windows, setWindows] = useState<Record<DockApp, WindowState>>(initialWindows);
  const [topZ, setTopZ] = useState(ids.length);
  const [recentItems, setRecentItems] = useState<RecentItem[]>([]);
  const [requestedProject, setRequestedProject] = useState<{
    id: string;
    requestId: number;
  } | null>(null);
  const [recentsReady, setRecentsReady] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(RECENTS_KEY);
      const parsed: unknown = stored ? JSON.parse(stored) : [];
      if (Array.isArray(parsed)) {
        setRecentItems(
          parsed.filter(
            (item): item is RecentItem =>
              typeof item === "object" &&
              item !== null &&
              "kind" in item &&
              (item.kind === "app" || item.kind === "folder" || item.kind === "project") &&
              "id" in item &&
              typeof item.id === "string" &&
              "openedAt" in item &&
              typeof item.openedAt === "number",
          ),
        );
      }
    } catch {
      // Ignore invalid or unavailable browser storage.
    }
    setRecentsReady(true);
  }, []);

  useEffect(() => {
    if (!recentsReady) return;
    try {
      window.localStorage.setItem(RECENTS_KEY, JSON.stringify(recentItems));
    } catch {
      // Recents still work for this page load when persistence is unavailable.
    }
  }, [recentItems, recentsReady]);

  const recordRecent = useCallback((item: Omit<RecentItem, "openedAt">) => {
    setRecentItems((previous) =>
      [
        { ...item, openedAt: Date.now() },
        ...previous.filter((recent) => !(recent.kind === item.kind && recent.id === item.id)),
      ].slice(0, 12),
    );
  }, []);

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
      if (id === "terminal" || id === "resume") recordRecent({ kind: "app", id });
      if (id === "projects") recordRecent({ kind: "folder", id: "projects" });
      focus(id);
    },
    [focus, recordRecent],
  );

  const openProject = useCallback(
    (id: string) => {
      recordRecent({ kind: "project", id });
      setRequestedProject((previous) => ({ id, requestId: (previous?.requestId ?? 0) + 1 }));
      open("projects");
    },
    [open, recordRecent],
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
        width: undefined,
        height: undefined,
        restoreGeometry: null,
        resizing: false,
      },
    }));
  }, []);

  const minimize = useCallback((id: DockApp) => {
    setWindows((prev) => ({ ...prev, [id]: { ...prev[id], minimized: true } }));
  }, []);

  const toggleMaximize = useCallback(
    (id: DockApp, restoreGeometry?: WindowGeometry) => {
      setWindows((prev) => {
        const state = prev[id];
        if (state.maximized) {
          return {
            ...prev,
            [id]: {
              ...state,
              ...(restoreGeometry ?? state.restoreGeometry ?? { x: state.x, y: state.y }),
              maximized: false,
              minimized: false,
              restoreGeometry: null,
            },
          };
        }

        return {
          ...prev,
          [id]: {
            ...state,
            maximized: true,
            minimized: false,
            restoreGeometry: { x: state.x, y: state.y, width: state.width, height: state.height },
            width: undefined,
            height: undefined,
            resizing: false,
          },
        };
      });
      focus(id);
    },
    [focus],
  );

  const move = useCallback((id: DockApp, x: number, y: number) => {
    setWindows((prev) => ({ ...prev, [id]: { ...prev[id], x, y } }));
  }, []);

  const setGeometry = useCallback((id: DockApp, geometry: WindowGeometry, resizing: boolean) => {
    setWindows((prev) => ({ ...prev, [id]: { ...prev[id], ...geometry, resizing } }));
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
      recentItems,
      requestedProject,
      open,
      openProject,
      close,
      minimize,
      toggleMaximize,
      focus,
      toggleFromDock,
      move,
      setGeometry,
      recordRecent,
    };
  }, [
    windows,
    recentItems,
    requestedProject,
    open,
    openProject,
    close,
    minimize,
    toggleMaximize,
    focus,
    toggleFromDock,
    move,
    setGeometry,
    recordRecent,
  ]);

  return <ManagerContext.Provider value={value}>{children}</ManagerContext.Provider>;
}

export function useWindowManager() {
  const ctx = useContext(ManagerContext);
  if (!ctx) throw new Error("useWindowManager must be used inside <WindowManagerProvider>");
  return ctx;
}

/** Tells the nested <WindowFrame /> which app it belongs to. */
export function WindowHost({
  id,
  presentation,
  startDrag,
  children,
}: {
  id: DockApp;
  presentation: DeviceMode;
  startDrag?: (event: PointerEvent) => void;
  children: ReactNode;
}) {
  return (
    <WindowIdContext.Provider value={{ id, presentation, startDrag }}>
      {children}
    </WindowIdContext.Provider>
  );
}

/** Everything a <WindowFrame /> needs to wire up its own chrome. */
export function useWindowControls() {
  const manager = useContext(ManagerContext);
  const host = useContext(WindowIdContext);
  if (!manager || !host) return null;

  const { id } = host;
  const state = manager.windows[id];
  return {
    id,
    presentation: host.presentation,
    state,
    focused: manager.focused === id,
    close: () => manager.close(id),
    minimize: () => manager.minimize(id),
    toggleMaximize: (restoreGeometry?: WindowGeometry) =>
      manager.toggleMaximize(id, restoreGeometry),
    focus: () => manager.focus(id),
    move: (x: number, y: number) => manager.move(id, x, y),
    startDrag: (event: PointerEvent) => host.startDrag?.(event),
    setGeometry: (geometry: WindowGeometry, resizing: boolean) =>
      manager.setGeometry(id, geometry, resizing),
  };
}
