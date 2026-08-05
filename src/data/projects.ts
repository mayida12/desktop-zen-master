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
  tagline: string;
  status: "Active" | "Completed" | "Archived";
  features: ProjectFeature[];
  tech: ProjectTech[];
  github?: string;
  live?: string;
};

export const projects: Project[] = [
  {
    id: "ship-routing-optimizer",
    name: "Ship Routing Optimizer",
    kind: "Full Stack Web App",
    github: "https://github.com/mayida12/shiproutingapplication",
    live: "https://github.com/mayida12/shiproutingapplication",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Flask",
      "Python",
      "Leaflet",
    ],
    size: "5.8 MB",
    modified: "Aug 05, 2026",
    tagline:
      "An intelligent maritime routing platform that computes optimal sea routes using Dijkstra's algorithm and real-world environmental datasets.",
    status: "Completed",
    features: [
      {
        icon: "🌊",
        title: "Smart Route Optimization",
        description:
          "Computed optimal maritime routes using Dijkstra's algorithm on navigable ocean grids.",
      },
      {
        icon: "🗺️",
        title: "Interactive Map Visualization",
        description:
          "Built dynamic port selection, animated route playback, weather overlays, and interactive map controls using Leaflet.",
      },
      {
        icon: "🌦️",
        title: "Environmental Data Processing",
        description:
          "Processed NetCDF datasets including wave height, wind speed, sea temperature, salinity, and ocean currents.",
      },
      {
        icon: "⚙️",
        title: "Flask Routing Engine",
        description:
          "Designed a weighted graph backend that efficiently performs shortest-path computation for maritime navigation.",
      },
    ],
    tech: [
      { name: "Next.js", role: "Frontend Framework" },
      { name: "React", role: "UI Library" },
      { name: "TypeScript", role: "Language" },
      { name: "Flask", role: "Backend API" },
      { name: "Python", role: "Routing Engine" },
      { name: "Leaflet", role: "Interactive Maps" },
    ],
  },

  {
    id: "mind-nurture",
    name: "Mind Nurture",
    github: "https://github.com/mayida12/mind-nurture",
    live: "https://github.com/mayida12/mind-nurture",
    kind: "Full Stack Web App",
    stack: [
      "React",
      "JavaScript",
      "MongoDB",
      "HTML",
      "CSS",
      "Bootstrap",
    ],
    size: "6.3 MB",
    modified: "Aug 05, 2026",
    tagline:
      "A mental wellness platform featuring AI-powered conversations, journaling, habit tracking, and personalized wellness tools.",
    status: "Completed",
    features: [
      {
        icon: "🧠",
        title: "Mental Wellness Platform",
        description:
          "Developed authentication, journaling, habit tracking, profile management, and wellness modules.",
      },
      {
        icon: "🤖",
        title: "AI Wellness Assistant",
        description:
          "Integrated a Llama-2 conversational assistant using Hugging Face models for contextual guidance.",
      },
      {
        icon: "📡",
        title: "REST API Integration",
        description:
          "Connected React frontend with MongoDB-backed APIs for persistent user data.",
      },
      {
        icon: "🧩",
        title: "Reusable Component Architecture",
        description:
          "Designed modular React components for maintainability, scalability, and responsive layouts.",
      },
    ],
    tech: [
      { name: "React", role: "Frontend" },
      { name: "JavaScript", role: "Language" },
      { name: "MongoDB", role: "Database" },
      { name: "HTML", role: "Markup" },
      { name: "CSS", role: "Styling" },
      { name: "Bootstrap", role: "UI Framework" },
    ],
  },

  {
    id: "linux-shell",
    name: "Custom Linux Shell",
    kind: "Systems Programming",
    github: "https://github.com/mayida12/os_project",
    live: "https://github.com/mayida12/os_project",
    stack: ["C", "Linux", "System Calls"],
    size: "1.9 MB",
    modified: "Aug 05, 2026",
    tagline:
      "A Unix-like shell built from scratch supporting command execution, pipes, process management, and built-in commands.",
    status: "Completed",
    features: [
      {
        icon: "💻",
        title: "Unix Command Execution",
        description:
          "Implemented execution of external commands along with built-in shell commands.",
      },
      {
        icon: "🔀",
        title: "Pipes & Process Control",
        description:
          "Developed pipe handling and process management using fork(), execvp(), wait(), and pipe().",
      },
      {
        icon: "📂",
        title: "Directory Navigation",
        description:
          "Supported working directory changes, command parsing, and shell navigation features.",
      },
      {
        icon: "⚡",
        title: "Operating Systems Concepts",
        description:
          "Strengthened understanding of Linux system programming, memory management, scheduling, and IPC.",
      },
    ],
    tech: [
      { name: "C", role: "Programming Language" },
      { name: "Linux", role: "Operating System" },
      { name: "System Calls", role: "Process Management" },
      { name: "fork()", role: "Process Creation" },
      { name: "execvp()", role: "Command Execution" },
      { name: "pipe()", role: "Inter-Process Communication" },
    ],
  },
];


export function getProject(id: string) {
  return projects.find((p) => p.id === id);
}