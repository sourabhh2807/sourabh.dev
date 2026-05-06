/* Project data — sourced from prompt + DESIGN_SPEC.md §4 (4 projects only,
   SouraGG removed per spec §12 "Removed from earlier draft"). Illustration
   names map 1:1 to components in src/components/illustrations/. */

export type Project = {
  num: string;
  name: string;
  description: string;
  tags: string[];
  stack: string[];
  status: string;
  links: {
    github: string | null;
    live: string | null;
    caseStudy: string;
  };
  illustration:
    | "NucleusGraph"
    | "WaveCityDash"
    | "ScrapeLog"
    | "HomelabChart";
};

export const projects: Project[] = [
  {
    num: "01",
    name: "NUCLEUS",
    description:
      "Multi-agent YouTube Shorts automation pipeline. 6 specialist agents orchestrated end-to-end.",
    tags: ["Multi-Agent AI", "Production Pipeline", "LLM Orchestration"],
    stack: [
      "Gemini 2.5 Flash",
      "Edge TTS",
      "Pexels API",
      "MoviePy",
      "YouTube API",
      "GitHub Actions",
    ],
    status: "NERVE-1 in production",
    links: {
      github: "https://github.com/sourabhh2807",
      live: null,
      caseStudy: "#nucleus",
    },
    illustration: "NucleusGraph",
  },
  {
    num: "02",
    name: "WaveCity",
    description:
      "Real estate lead-capture platform for an NCR client. Live in production, shipping leads.",
    tags: ["Client Work", "Full-Stack", "Production"],
    stack: ["React", "Supabase", "Netlify"],
    status: "Live",
    links: {
      github: "https://github.com/sourabhh2807",
      live: "https://wavecity-projects.netlify.app",
      caseStudy: "#wavecity",
    },
    illustration: "WaveCityDash",
  },
  {
    num: "03",
    name: "LinkedIn Automation",
    description:
      "Hybrid scrape-then-confirm engine. Modular Python + Playwright with SQLite persistence.",
    tags: ["Automation", "Browser Engineering", "Data Pipelines"],
    stack: ["Playwright", "Python", "SQLite"],
    status: "In progress",
    links: {
      github: "https://github.com/sourabhh2807",
      live: null,
      caseStudy: "#linkedin",
    },
    illustration: "ScrapeLog",
  },
  {
    num: "04",
    name: "Homelab Platform",
    description:
      "Production-grade infrastructure as a portfolio. Docker, k3s, Terraform, full GitOps.",
    tags: ["Infrastructure", "GitOps", "Observability"],
    stack: [
      "Docker",
      "k3s",
      "Terraform",
      "GitHub Actions",
      "Grafana",
      "Prometheus",
    ],
    status: "Continuously evolving",
    links: {
      github: "https://github.com/sourabhh2807",
      live: null,
      caseStudy: "#homelab",
    },
    illustration: "HomelabChart",
  },
];
