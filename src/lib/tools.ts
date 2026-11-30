// Maps the tool names written in a project's `stack` to an icon and a group.
// Two names can share one `id` (Cloudflare and Cloudflare Workers), so the tools strip counts them as one tool.
// A name that isn't listed still works: it gets a generic icon and its own group.
export interface Tool {
  id: string;
  icon: `lucide:${string}` | `brand:${string}`;
}

const tools: Record<string, Tool> = {
  "Next.js": { id: "nextjs", icon: "brand:nextdotjs" },
  TypeScript: { id: "typescript", icon: "brand:typescript" },
  "Node.js": { id: "nodejs", icon: "brand:nodedotjs" },
  Express: { id: "express", icon: "brand:express" },
  SQLite: { id: "sqlite", icon: "brand:sqlite" },
  "Socket.IO": { id: "socketio", icon: "brand:socketdotio" },
  React: { id: "react", icon: "brand:react" },
  Astro: { id: "astro", icon: "brand:astro" },
  "Tailwind CSS": { id: "tailwind", icon: "brand:tailwindcss" },
  Supabase: { id: "supabase", icon: "brand:supabase" },
  PostgreSQL: { id: "postgresql", icon: "brand:postgresql" },
  Cloudflare: { id: "cloudflare", icon: "brand:cloudflare" },
  "Cloudflare Workers": { id: "cloudflare", icon: "brand:cloudflareworkers" },
  "Google Workspace": { id: "google-workspace", icon: "brand:google" },
  "Google Sheets": { id: "google-sheets", icon: "brand:googlesheets" },
  "Google Colab": { id: "google-colab", icon: "brand:googlecolab" },
  "YouTube Data API": { id: "youtube-api", icon: "brand:youtube" },
  Python: { id: "python", icon: "brand:python" },
  Metricool: { id: "metricool", icon: "lucide:chart-column" },
};

export function toolFor(name: string): Tool & { label: string } {
  const tool = tools[name] ?? { id: name.toLowerCase().replace(/\W+/g, "-"), icon: "lucide:code-xml" as const };
  return { ...tool, label: name };
}
