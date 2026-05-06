/* Tools — DESIGN_SPEC.md §4 (Stack section). Three columns rendered in order. */

export type StackCategory = "Infrastructure" | "AI & Backend" | "Frontend & Tools";

export type StackItem = {
  name: string;
  href: string; // links to official docs (open in new tab per spec §4)
};

export const stack: Record<StackCategory, StackItem[]> = {
  Infrastructure: [
    { name: "Linux", href: "https://www.kernel.org/doc/html/latest/" },
    { name: "Docker", href: "https://docs.docker.com/" },
    { name: "Kubernetes (k3s)", href: "https://docs.k3s.io/" },
    { name: "Terraform", href: "https://developer.hashicorp.com/terraform/docs" },
    { name: "AWS", href: "https://docs.aws.amazon.com/" },
    { name: "GitHub Actions", href: "https://docs.github.com/actions" },
    { name: "Jenkins", href: "https://www.jenkins.io/doc/" },
    { name: "Grafana", href: "https://grafana.com/docs/" },
    { name: "Prometheus", href: "https://prometheus.io/docs/introduction/overview/" },
  ],
  "AI & Backend": [
    { name: "Python", href: "https://docs.python.org/3/" },
    { name: "Java", href: "https://docs.oracle.com/en/java/" },
    { name: "Anthropic API", href: "https://docs.anthropic.com/" },
    { name: "Gemini API", href: "https://ai.google.dev/gemini-api/docs" },
    { name: "Multi-agent systems", href: "https://www.anthropic.com/research" },
    { name: "RAG", href: "https://docs.anthropic.com/en/docs/build-with-claude/rag" },
    { name: "MySQL", href: "https://dev.mysql.com/doc/" },
    { name: "Postgres", href: "https://www.postgresql.org/docs/" },
    { name: "SQLite", href: "https://www.sqlite.org/docs.html" },
  ],
  "Frontend & Tools": [
    { name: "TypeScript", href: "https://www.typescriptlang.org/docs/" },
    { name: "React", href: "https://react.dev/" },
    { name: "Next.js", href: "https://nextjs.org/docs" },
    { name: "Tailwind CSS", href: "https://tailwindcss.com/docs" },
    { name: "Supabase", href: "https://supabase.com/docs" },
    { name: "Vercel", href: "https://vercel.com/docs" },
    { name: "Netlify", href: "https://docs.netlify.com/" },
    { name: "Git", href: "https://git-scm.com/doc" },
    { name: "Playwright", href: "https://playwright.dev/docs/intro" },
  ],
};

export const stackOrder: StackCategory[] = [
  "Infrastructure",
  "AI & Backend",
  "Frontend & Tools",
];
