import * as React from "react";

const MOBILE_BREAKPOINT = 768;

export type DeviceMode = "phone" | "tablet" | "desktop";

const PHONE_BREAKPOINT = 640;
const DESKTOP_BREAKPOINT = 1024;

export function useDeviceMode(): DeviceMode {
  const [mode, setMode] = React.useState<DeviceMode>("desktop");

  React.useEffect(() => {
    const update = () => {
      if (window.innerWidth < PHONE_BREAKPOINT) setMode("phone");
      else if (window.innerWidth < DESKTOP_BREAKPOINT) setMode("tablet");
      else setMode("desktop");
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return mode;
}

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined);

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };
    mql.addEventListener("change", onChange);
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return !!isMobile;
}
