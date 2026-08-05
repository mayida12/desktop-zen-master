export type Project = {
  id: string;
  name: string;
  kind: string;
  stack: string[];
  size: string;
  modified: string;
  url?: string;
};

/**
 * Single source of truth for the Finder window. Keeping this in `src/data`
 * means the grid, list and footer count all read the same array.
 */
export const projects: Project[] = [
  {
    id: "aurora-ui",
    name: "Aurora UI",
    kind: "Design system",
    stack: ["React", "Tailwind", "Radix"],
    size: "2.4 MB",
    modified: "Jul 28, 2026",
  },
  {
    id: "ledgerly",
    name: "Ledgerly",
    kind: "Web app",
    stack: ["React", "TypeScript", "Postgres"],
    size: "8.1 MB",
    modified: "Jul 12, 2026",
  },
  {
    id: "motion-lab",
    name: "Motion Lab",
    kind: "Playground",
    stack: ["Framer Motion", "Vite"],
    size: "1.2 MB",
    modified: "Jun 30, 2026",
  },
  {
    id: "quietfeed",
    name: "Quietfeed",
    kind: "Reader",
    stack: ["React", "RSS", "IndexedDB"],
    size: "940 KB",
    modified: "Jun 04, 2026",
  },
  {
    id: "typeset",
    name: "Typeset",
    kind: "CLI",
    stack: ["Node", "TypeScript"],
    size: "310 KB",
    modified: "May 22, 2026",
  },
  {
    id: "shiptrack",
    name: "Shiptrack",
    kind: "Dashboard",
    stack: ["React", "Charts", "Realtime"],
    size: "5.6 MB",
    modified: "Apr 18, 2026",
  },
  {
    id: "notekit",
    name: "Notekit",
    kind: "Editor",
    stack: ["React", "Tiptap"],
    size: "3.0 MB",
    modified: "Mar 09, 2026",
  },
  {
    id: "palette",
    name: "Palette",
    kind: "Tool",
    stack: ["OKLCH", "Canvas"],
    size: "620 KB",
    modified: "Feb 14, 2026",
  },
];
