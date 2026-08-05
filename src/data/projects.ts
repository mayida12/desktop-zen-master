export type ProjectFeature = {
  icon: string;
  title: string;
  description: string;
};

export type ProjectTech = {
  name: string;
  role: string;
};

export type Project = {
  id: string;
  name: string;
  kind: string;
  stack: string[];
  size: string;
  modified: string;
  url?: string;
  /** Detail view content. */
  tagline: string;
  status: "Active" | "Completed" | "Archived";
  started: string;
  duration: string;
  features: ProjectFeature[];
  tech: ProjectTech[];
};

/**
 * Single source of truth for the Finder window: the folder grid/list and the
 * project detail view all read from this array.
 */
export const projects: Project[] = [
  {
    id: "aurora-ui",
    name: "Aurora UI",
    kind: "Design system",
    stack: ["React", "Tailwind", "Radix"],
    size: "2.4 MB",
    modified: "Jul 28, 2026",
    tagline: "A themeable component library built on tokens, not hardcoded colors",
    status: "Active",
    started: "Jan 2026",
    duration: "7 months",
    features: [
      {
        icon: "🎨",
        title: "Token-first theming",
        description:
          "Every color, radius and shadow is an oklch token, so dark and light modes come free.",
      },
      {
        icon: "♿",
        title: "Accessible primitives",
        description:
          "Built on Radix, keyboard-navigable by default, with focus states audited per component.",
      },
      {
        icon: "📦",
        title: "Tree-shakeable",
        description: "Each component ships as its own entry point, keeping bundles small.",
      },
      {
        icon: "📚",
        title: "Living docs",
        description: "Usage examples and prop tables generated straight from the source.",
      },
    ],
    tech: [
      { name: "React", role: "UI Library" },
      { name: "TypeScript", role: "Language" },
      { name: "Tailwind", role: "Styling" },
      { name: "Radix", role: "Primitives" },
    ],
  },
  {
    id: "ledgerly",
    name: "Ledgerly",
    kind: "Web app",
    stack: ["React", "TypeScript", "Postgres"],
    size: "8.1 MB",
    modified: "Jul 12, 2026",
    tagline: "Double-entry bookkeeping for freelancers, without the spreadsheet",
    status: "Active",
    started: "Sep 2025",
    duration: "11 months",
    features: [
      {
        icon: "🧾",
        title: "Double-entry core",
        description: "Every transaction balances, with an immutable audit trail per entry.",
      },
      {
        icon: "🔁",
        title: "Bank sync",
        description: "Imports and reconciles statements, flagging duplicates automatically.",
      },
      {
        icon: "📈",
        title: "Live reports",
        description: "P&L and cash-flow views recompute as entries land.",
      },
      {
        icon: "🔐",
        title: "Row-level security",
        description: "Data isolation enforced in the database, not just the UI.",
      },
    ],
    tech: [
      { name: "React", role: "UI Library" },
      { name: "TypeScript", role: "Language" },
      { name: "PostgreSQL", role: "Relational Database" },
      { name: "Docker", role: "Containerization" },
    ],
  },
  {
    id: "motion-lab",
    name: "Motion Lab",
    kind: "Playground",
    stack: ["Framer Motion", "Vite"],
    size: "1.2 MB",
    modified: "Jun 30, 2026",
    tagline: "A sandbox of interaction studies and reusable motion primitives",
    status: "Active",
    started: "Mar 2026",
    duration: "5 months",
    features: [
      {
        icon: "🎬",
        title: "Spring presets",
        description: "A tuned set of springs so timing stays consistent across projects.",
      },
      {
        icon: "🪄",
        title: "Shared layout studies",
        description: "Experiments in layout animation between routes and modals.",
      },
      {
        icon: "🧘",
        title: "Reduced-motion aware",
        description: "Every demo degrades gracefully when the OS asks for less motion.",
      },
      {
        icon: "⚡",
        title: "Instant HMR",
        description: "Vite keeps the edit-to-feedback loop under a second.",
      },
    ],
    tech: [
      { name: "Motion", role: "Animation" },
      { name: "React", role: "UI Library" },
      { name: "Vite", role: "Build Tool" },
    ],
  },
  {
    id: "quietfeed",
    name: "Quietfeed",
    kind: "Reader",
    stack: ["React", "RSS", "IndexedDB"],
    size: "940 KB",
    modified: "Jun 04, 2026",
    tagline: "An offline-first RSS reader with no algorithm and no accounts",
    status: "Completed",
    started: "Feb 2026",
    duration: "4 months",
    features: [
      {
        icon: "📴",
        title: "Offline first",
        description: "Articles cached in IndexedDB stay readable with no connection.",
      },
      {
        icon: "🧹",
        title: "Reader mode",
        description: "Strips trackers and clutter down to text and images.",
      },
      {
        icon: "🗂️",
        title: "Chronological only",
        description: "Feeds render in time order — no ranking, no infinite scroll.",
      },
      {
        icon: "⌨️",
        title: "Keyboard driven",
        description: "Navigate, read and archive without touching the mouse.",
      },
    ],
    tech: [
      { name: "React", role: "UI Library" },
      { name: "IndexedDB", role: "Local Storage" },
      { name: "TypeScript", role: "Language" },
    ],
  },
  {
    id: "typeset",
    name: "Typeset",
    kind: "CLI",
    stack: ["Node", "TypeScript"],
    size: "310 KB",
    modified: "May 22, 2026",
    tagline: "A command-line typographic scale and font pairing generator",
    status: "Completed",
    started: "Apr 2026",
    duration: "2 months",
    features: [
      {
        icon: "📐",
        title: "Modular scales",
        description: "Generates fluid type scales as ready-to-paste CSS custom properties.",
      },
      {
        icon: "🔤",
        title: "Pairing suggestions",
        description: "Suggests display/body pairs with matching x-heights.",
      },
      {
        icon: "🧩",
        title: "Framework output",
        description: "Emits Tailwind theme blocks or plain CSS on request.",
      },
      {
        icon: "🚀",
        title: "Zero config",
        description: "One command, sensible defaults, no config file needed.",
      },
    ],
    tech: [
      { name: "Node.js", role: "Runtime" },
      { name: "TypeScript", role: "Language" },
    ],
  },
  {
    id: "shiptrack",
    name: "Shiptrack",
    kind: "Dashboard",
    stack: ["React", "Charts", "Realtime"],
    size: "5.6 MB",
    modified: "Apr 18, 2026",
    tagline: "Realtime deployment and delivery dashboard for small teams",
    status: "Completed",
    started: "Oct 2025",
    duration: "6 months",
    features: [
      {
        icon: "📡",
        title: "Realtime streams",
        description: "Websocket updates push build and deploy state as it changes.",
      },
      {
        icon: "📊",
        title: "Lead-time charts",
        description: "Visualises cycle time and failure rate over rolling windows.",
      },
      {
        icon: "🔔",
        title: "Smart alerts",
        description: "Notifies only on state transitions that need a human.",
      },
      {
        icon: "🧵",
        title: "Log tailing",
        description: "Streams job logs inline without leaving the dashboard.",
      },
    ],
    tech: [
      { name: "React", role: "UI Library" },
      { name: "WebSockets", role: "Realtime Transport" },
      { name: "PostgreSQL", role: "Relational Database" },
    ],
  },
  {
    id: "notekit",
    name: "Notekit",
    kind: "Editor",
    stack: ["React", "Tiptap"],
    size: "3.0 MB",
    modified: "Mar 09, 2026",
    tagline: "A markdown-native note editor with local-first sync",
    status: "Archived",
    started: "Jun 2025",
    duration: "9 months",
    features: [
      {
        icon: "✍️",
        title: "Markdown native",
        description: "Files stay plain markdown on disk — no proprietary format.",
      },
      {
        icon: "🔗",
        title: "Backlinks",
        description: "Wiki-style links build a graph of notes as you write.",
      },
      {
        icon: "🧠",
        title: "Command palette",
        description: "Every action reachable from one fuzzy-search palette.",
      },
      {
        icon: "☁️",
        title: "Local-first sync",
        description: "Edits merge conflict-free across devices via CRDTs.",
      },
    ],
    tech: [
      { name: "React", role: "UI Library" },
      { name: "Tiptap", role: "Editor Framework" },
      { name: "TypeScript", role: "Language" },
    ],
  },
  {
    id: "palette",
    name: "Palette",
    kind: "Tool",
    stack: ["OKLCH", "Canvas"],
    size: "620 KB",
    modified: "Feb 14, 2026",
    tagline: "Perceptually even color ramps generated in OKLCH",
    status: "Completed",
    started: "Dec 2025",
    duration: "3 months",
    features: [
      {
        icon: "🌈",
        title: "OKLCH ramps",
        description: "Builds ramps with even perceived lightness steps, not naive HSL math.",
      },
      {
        icon: "🔍",
        title: "Contrast checks",
        description: "Flags pairs that fail WCAG as you tune the ramp.",
      },
      {
        icon: "🖼️",
        title: "Extract from image",
        description: "Samples a palette from any dropped image on canvas.",
      },
      {
        icon: "📤",
        title: "Token export",
        description: "Exports directly as CSS variables or Tailwind theme tokens.",
      },
    ],
    tech: [
      { name: "Canvas API", role: "Rendering" },
      { name: "OKLCH", role: "Color Space" },
      { name: "TypeScript", role: "Language" },
    ],
  },
];

export function getProject(id: string) {
  return projects.find((p) => p.id === id);
}
