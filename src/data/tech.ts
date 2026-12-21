// ============================================================
//  Tech stack — grouped, with evidence. Single source of truth for
//  the Stack section, the stack chips on work cards and case-study meta.
//  Rule: `usedIn` lists only places the tool was actually used.
// ============================================================

/** Filter chips in the Stack section, in display order. */
export const places = [
  'ARTHEN',
  'Meducation',
  'fieldsync',
  'motion-bridge',
  'tinyembed',
  'thai-codeswitch-asr',
  'SolveServe',
  'Stream I.T.',
  'This site',
] as const
export type Place = (typeof places)[number] | 'Index Living Mall' | 'TOI'

export interface Tech {
  name: string
  /** `si:<slug>` (Simple Icons) or `dev:<name>` (Devicon) for brand logos, otherwise a Lucide icon. */
  icon: string
  usedIn: Place[]
}

export interface TechGroup {
  name: string
  why: string
  items: Tech[]
}

export const stack: TechGroup[] = [
  {
    name: 'Languages',
    why: 'Mostly TypeScript and SQL at work. Go, Rust, C and Python in my open-source projects.',
    items: [
      {
        name: 'TypeScript',
        icon: 'si:typescript',
        usedIn: ['ARTHEN', 'SolveServe', 'Meducation', 'fieldsync', 'This site'],
      },
      {
        name: 'SQL',
        icon: 'Database',
        usedIn: ['ARTHEN', 'SolveServe', 'Meducation', 'Stream I.T.', 'fieldsync'],
      },
      { name: 'Go', icon: 'si:go', usedIn: ['fieldsync'] },
      { name: 'Rust', icon: 'si:rust', usedIn: ['motion-bridge'] },
      { name: 'C', icon: 'si:c', usedIn: ['tinyembed'] },
      {
        name: 'Python',
        icon: 'si:python',
        usedIn: ['thai-codeswitch-asr', 'motion-bridge', 'tinyembed', 'SolveServe'],
      },
      { name: 'JavaScript', icon: 'si:javascript', usedIn: ['Index Living Mall', 'motion-bridge'] },
      { name: 'C++', icon: 'si:cplusplus', usedIn: ['TOI'] },
    ],
  },
  {
    name: 'Frontend & mobile',
    why: 'React in most projects: Next.js for products, Vite for admin tools, Expo for mobile, Astro for this site.',
    items: [
      {
        name: 'React',
        icon: 'si:react',
        usedIn: ['ARTHEN', 'SolveServe', 'Meducation', 'fieldsync', 'Index Living Mall'],
      },
      {
        name: 'Next.js',
        icon: 'si:nextdotjs',
        usedIn: ['ARTHEN', 'SolveServe', 'Meducation'],
      },
      { name: 'Expo', icon: 'si:expo', usedIn: ['SolveServe', 'fieldsync'] },
      { name: 'Vite', icon: 'si:vite', usedIn: ['ARTHEN', 'Meducation'] },
      { name: 'TanStack', icon: 'si:tanstack', usedIn: ['ARTHEN', 'SolveServe', 'Meducation'] },
      {
        name: 'Tailwind CSS',
        icon: 'si:tailwindcss',
        usedIn: ['SolveServe', 'Meducation', 'This site'],
      },
      { name: 'Mantine', icon: 'si:mantine', usedIn: ['SolveServe'] },
      { name: 'Three.js', icon: 'si:threedotjs', usedIn: ['SolveServe', 'motion-bridge'] },
      { name: 'Astro', icon: 'si:astro', usedIn: ['This site'] },
    ],
  },
  {
    name: 'Backend & APIs',
    why: 'REST APIs with request validation. Hono on Cloudflare Workers, NestJS for larger services, a Go server for sync.',
    items: [
      {
        name: 'Node.js',
        icon: 'si:nodedotjs',
        usedIn: ['ARTHEN', 'SolveServe', 'Meducation', 'Stream I.T.'],
      },
      { name: 'NestJS', icon: 'si:nestjs', usedIn: ['SolveServe', 'Meducation', 'Stream I.T.'] },
      { name: 'Hono', icon: 'si:hono', usedIn: ['ARTHEN'] },
      { name: 'Zod', icon: 'si:zod', usedIn: ['ARTHEN', 'SolveServe'] },
      { name: 'Socket.IO', icon: 'si:socketdotio', usedIn: ['SolveServe'] },
      { name: 'Better Auth', icon: 'si:betterauth', usedIn: ['ARTHEN'] },
      { name: 'Stripe', icon: 'si:stripe', usedIn: ['SolveServe'] },
      { name: 'ERPNext / Frappe', icon: 'si:frappe', usedIn: ['SolveServe'] },
      { name: 'FFmpeg', icon: 'si:ffmpeg', usedIn: ['SolveServe'] },
    ],
  },
  {
    name: 'Data',
    why: 'Mostly PostgreSQL, through Drizzle, Prisma, pgx or Supabase, with plain SQL where it matters. SQLite on devices.',
    items: [
      {
        name: 'PostgreSQL',
        icon: 'si:postgresql',
        usedIn: ['ARTHEN', 'SolveServe', 'Meducation', 'fieldsync'],
      },
      { name: 'Prisma', icon: 'si:prisma', usedIn: ['SolveServe'] },
      { name: 'Drizzle', icon: 'si:drizzle', usedIn: ['ARTHEN', 'SolveServe'] },
      { name: 'Redis', icon: 'si:redis', usedIn: ['SolveServe'] },
      { name: 'SQLite', icon: 'si:sqlite', usedIn: ['fieldsync'] },
      { name: 'pgvector', icon: 'Database', usedIn: ['SolveServe'] },
      { name: 'Supabase', icon: 'si:supabase', usedIn: ['Meducation'] },
      { name: 'Neon', icon: 'si:neon', usedIn: ['ARTHEN'] },
      { name: 'Oracle DB', icon: 'dev:oracle', usedIn: ['Stream I.T.'] },
    ],
  },
  {
    name: 'ML & native code',
    why: 'Speech recognition and embedding models, measured against the tools they are compared with. Native builds for Windows, macOS and Linux.',
    items: [
      { name: 'PyTorch', icon: 'si:pytorch', usedIn: ['thai-codeswitch-asr', 'tinyembed'] },
      {
        name: 'Hugging Face',
        icon: 'si:huggingface',
        usedIn: ['thai-codeswitch-asr', 'tinyembed'],
      },
      { name: 'ONNX Runtime', icon: 'si:onnx', usedIn: ['tinyembed'] },
      { name: 'NumPy', icon: 'si:numpy', usedIn: ['motion-bridge'] },
      { name: 'OpenAI API', icon: 'Bot', usedIn: ['SolveServe'] },
      { name: 'WebAssembly', icon: 'si:webassembly', usedIn: ['motion-bridge', 'SolveServe'] },
      { name: 'CMake', icon: 'si:cmake', usedIn: ['tinyembed'] },
    ],
  },
  {
    name: 'Infrastructure',
    why: 'Simple, low-cost hosting: Cloudflare Workers, Vercel, Render or a single Docker host, with deploys from CI.',
    items: [
      {
        name: 'Docker',
        icon: 'si:docker',
        usedIn: ['ARTHEN', 'SolveServe', 'fieldsync'],
      },
      {
        name: 'GitHub Actions',
        icon: 'si:githubactions',
        usedIn: [
          'ARTHEN',
          'SolveServe',
          'fieldsync',
          'motion-bridge',
          'tinyembed',
          'thai-codeswitch-asr',
        ],
      },
      { name: 'Dokploy', icon: 'Server', usedIn: ['SolveServe'] },
      { name: 'Caddy', icon: 'si:caddy', usedIn: ['fieldsync'] },
      { name: 'OpenTelemetry', icon: 'si:opentelemetry', usedIn: ['fieldsync'] },
      { name: 'Cloudflare Workers', icon: 'si:cloudflareworkers', usedIn: ['ARTHEN'] },
      { name: 'Vercel', icon: 'si:vercel', usedIn: ['Meducation', 'This site'] },
      { name: 'Render', icon: 'si:render', usedIn: ['Meducation'] },
      { name: 'GitHub Pages', icon: 'si:githubpages', usedIn: ['motion-bridge'] },
      { name: 'Turborepo', icon: 'si:turborepo', usedIn: ['ARTHEN', 'SolveServe'] },
      { name: 'pnpm', icon: 'si:pnpm', usedIn: ['ARTHEN', 'SolveServe', 'Meducation'] },
      { name: 'uv', icon: 'si:uv', usedIn: ['thai-codeswitch-asr', 'tinyembed'] },
    ],
  },
  {
    name: 'Quality',
    why: 'Tests for the rules that matter most, load and simulation tests where correctness depends on timing, and error tracking in production.',
    items: [
      { name: 'Vitest', icon: 'si:vitest', usedIn: ['ARTHEN', 'SolveServe'] },
      { name: 'Jest', icon: 'si:jest', usedIn: ['SolveServe', 'fieldsync'] },
      {
        name: 'Playwright',
        icon: 'dev:playwright',
        usedIn: ['SolveServe', 'Meducation', 'This site'],
      },
      {
        name: 'pytest',
        icon: 'si:pytest',
        usedIn: ['thai-codeswitch-asr', 'motion-bridge', 'tinyembed'],
      },
      { name: 'k6', icon: 'si:k6', usedIn: ['fieldsync'] },
      { name: 'Ruff', icon: 'si:ruff', usedIn: ['thai-codeswitch-asr'] },
      { name: 'Sentry', icon: 'si:sentry', usedIn: ['ARTHEN'] },
      {
        name: 'Git',
        icon: 'si:git',
        usedIn: [
          'ARTHEN',
          'SolveServe',
          'Meducation',
          'Stream I.T.',
          'fieldsync',
          'motion-bridge',
          'tinyembed',
          'thai-codeswitch-asr',
        ],
      },
    ],
  },
]

const byName = new Map(stack.flatMap((g) => g.items.map((t) => [t.name, t] as const)))

/** Look up a tool by name; case studies reference the registry so icons stay consistent. */
export function tech(name: string): Tech {
  const found = byName.get(name)
  if (!found) throw new Error(`Unknown tech "${name}" — add it to src/data/tech.ts`)
  return found
}

export const evidenceLabel: Partial<Record<Place, string>> = {
  TOI: 'Olympiad camp',
  'Index Living Mall': 'Index Living Mall',
}
