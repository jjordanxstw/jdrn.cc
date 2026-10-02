// ============================================================
//  Tech stack — grouped, with evidence. Single source of truth for
//  the Stack section, the stack chips on work cards and case-study meta.
//  Rule: `usedIn` lists only places the tool was actually used.
// ============================================================

export const places = ['ARTHEN', 'Meducation', 'SolveServe', 'Stream I.T.', 'This site'] as const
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
    why: 'TypeScript for everything that ships. SQL wherever correctness under concurrency matters.',
    items: [
      {
        name: 'TypeScript',
        icon: 'si:typescript',
        usedIn: ['ARTHEN', 'Meducation', 'SolveServe', 'This site'],
      },
      { name: 'SQL', icon: 'Database', usedIn: ['ARTHEN', 'Meducation', 'Stream I.T.'] },
      { name: 'JavaScript', icon: 'si:javascript', usedIn: ['Index Living Mall'] },
      { name: 'C++', icon: 'si:cplusplus', usedIn: ['TOI'] },
    ],
  },
  {
    name: 'Frontend',
    why: 'React and Next.js for products, Vite for admin tools, Astro for content.',
    items: [
      {
        name: 'React',
        icon: 'si:react',
        usedIn: ['ARTHEN', 'Meducation', 'SolveServe', 'Index Living Mall'],
      },
      { name: 'Next.js', icon: 'si:nextdotjs', usedIn: ['ARTHEN', 'Meducation', 'SolveServe'] },
      { name: 'Vite', icon: 'si:vite', usedIn: ['ARTHEN', 'Meducation'] },
      { name: 'TanStack', icon: 'si:tanstack', usedIn: ['ARTHEN', 'Meducation'] },
      { name: 'Tailwind CSS', icon: 'si:tailwindcss', usedIn: ['Meducation', 'This site'] },
      { name: 'Three.js', icon: 'si:threedotjs', usedIn: ['SolveServe'] },
      { name: 'Astro', icon: 'si:astro', usedIn: ['This site'] },
    ],
  },
  {
    name: 'Backend & APIs',
    why: 'Typed REST with a schema at every boundary. Hono at the edge, NestJS for larger services.',
    items: [
      { name: 'Node.js', icon: 'si:nodedotjs', usedIn: ['ARTHEN', 'Meducation', 'Stream I.T.'] },
      { name: 'NestJS', icon: 'si:nestjs', usedIn: ['Meducation', 'Stream I.T.'] },
      { name: 'Hono', icon: 'si:hono', usedIn: ['ARTHEN'] },
      { name: 'Zod', icon: 'si:zod', usedIn: ['ARTHEN'] },
      { name: 'Better Auth', icon: 'si:betterauth', usedIn: ['ARTHEN'] },
    ],
  },
  {
    name: 'Data',
    why: 'PostgreSQL first. Critical paths in SQL, the rest through Drizzle or Supabase.',
    items: [
      { name: 'PostgreSQL', icon: 'si:postgresql', usedIn: ['ARTHEN', 'Meducation'] },
      { name: 'Drizzle', icon: 'si:drizzle', usedIn: ['ARTHEN'] },
      { name: 'Supabase', icon: 'si:supabase', usedIn: ['Meducation'] },
      { name: 'Neon', icon: 'si:neon', usedIn: ['ARTHEN'] },
      { name: 'Oracle DB', icon: 'dev:oracle', usedIn: ['Stream I.T.'] },
    ],
  },
  {
    name: 'Infrastructure',
    why: 'Boring, cheap and explainable. Edge Workers or Vercel, Docker for local parity, deploys from CI.',
    items: [
      { name: 'Cloudflare Workers', icon: 'si:cloudflareworkers', usedIn: ['ARTHEN'] },
      { name: 'Vercel', icon: 'si:vercel', usedIn: ['Meducation', 'This site'] },
      { name: 'Render', icon: 'si:render', usedIn: ['Meducation'] },
      { name: 'Docker', icon: 'si:docker', usedIn: ['ARTHEN'] },
      { name: 'GitHub Actions', icon: 'si:githubactions', usedIn: ['ARTHEN'] },
      { name: 'Turborepo', icon: 'si:turborepo', usedIn: ['ARTHEN'] },
      { name: 'pnpm', icon: 'si:pnpm', usedIn: ['ARTHEN', 'Meducation'] },
    ],
  },
  {
    name: 'Quality',
    why: 'A test for every invariant, and errors I hear about before users report them.',
    items: [
      { name: 'Vitest', icon: 'si:vitest', usedIn: ['ARTHEN'] },
      { name: 'Playwright', icon: 'dev:playwright', usedIn: ['Meducation', 'This site'] },
      { name: 'Sentry', icon: 'si:sentry', usedIn: ['ARTHEN'] },
      {
        name: 'Git',
        icon: 'si:git',
        usedIn: ['ARTHEN', 'Meducation', 'SolveServe', 'Stream I.T.'],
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
