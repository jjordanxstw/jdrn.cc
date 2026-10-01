// ============================================================
//  Site content — single source of truth for every page except
//  the case studies (src/content/work/*.mdx).
//  Rule: no invented metrics. Every number traces to a repo, a test, or the owner.
// ============================================================

export const identity = {
  name: 'Suttawit Kaewmuangfang',
  short: 'Suttawit K.',
  role: 'Software Engineer',
  location: 'Bangkok, Thailand',
}

export const contact = {
  email: 'contact@jdrn.cc',
  github: 'https://github.com/jjordanxstw',
  linkedin: 'https://linkedin.com/in/jjordanxstw',
  resume: '/resume.pdf',
}

export const nav = [
  { label: 'Work', href: '/#work' },
  { label: 'About', href: '/about' },
  { label: 'Résumé', href: contact.resume },
] as const

export const hero = {
  statement:
    'I’m a full-stack engineer who works on the parts of a product that can’t be wrong: orders, payments, auth, and the data underneath them.',
  now: 'Software Engineer at SolveServe Group in Bangkok. Computer Engineering at Chulalongkorn University, class of 2026.',
  note: 'One sentence, one focus. A list of frameworks says what I have touched; this says what I can be trusted with.',
}

export const sculpture = {
  src: '/sculpture/victory-1bit.png',
  source: '/sculpture/victory-gray.png',
  width: 600,
  height: 800,
  caption: 'Augustus Saint-Gaudens, Victory, 1892–1903.',
  credit: 'The Metropolitan Museum of Art, 17.90.1. Public domain, image CC0.',
  creditHref: 'https://www.metmuseum.org/art/collection/search/12019',
  note: 'The only decoration on the site. It is 1-bit because the palette is: two values, black and white. A carry-over from the first version of this portfolio, minus the WebGL.',
}

export const workIntro = {
  note: 'Two systems I can defend line by line, instead of eight I would have to summarize. Depth over breadth.',
}

export interface Role {
  title: string
  org: string
  orgHref?: string
  period: string
  context?: string
  summary: string
}

export const experience: { note: string; items: Role[] } = {
  note: 'Each line says what the work was for, not which tools were open. Tools are in the toolbox below.',
  items: [
    {
      title: 'Software Engineer',
      org: 'SolveServe Group',
      orgHref: 'https://solveserve.group',
      period: 'Dec 2025 – now',
      context: 'Part-time while finishing my degree, full-time from August 2026.',
      summary:
        'One of three engineers on Khavee AI, a web platform for real-time AI avatars. I work on both sides: the Next.js interface, where 3D VRM characters are animated from the Khavee SDK’s speech and motion, and the backend APIs and database migrations behind it.',
    },
    {
      title: 'Backend Developer Intern',
      org: 'Stream I.T. Consulting',
      period: 'May – Jul 2026',
      summary:
        'Built REST endpoints and Oracle DB migrations in NestJS for a system delivered to Thailand’s Office of Insurance Commission, across 4 of the project’s 5 sprints. I turned Figma designs into API contracts the frontend could build on.',
    },
    {
      title: 'Frontend Developer Intern',
      org: 'Index Living Mall',
      period: 'May – Jul 2024',
      summary:
        'Replaced spreadsheet-based staff scheduling with an internal React calendar app. My first production code in a review-and-merge workflow.',
    },
  ],
}

export const toolbox: { note: string; items: { term: string; detail: string }[] } = {
  note: 'A logo wall shows how many things I have touched. A reason shows what I would pick for your problem.',
  items: [
    {
      term: 'Day to day',
      detail: 'TypeScript end to end: React and Next.js in front, Hono or NestJS behind.',
    },
    {
      term: 'Data',
      detail:
        'PostgreSQL first. Anything that must stay correct under concurrency is written in SQL; Drizzle or Supabase for the rest.',
    },
    {
      term: 'Runtime',
      detail: 'Cloudflare Workers with Hyperdrive, R2 and KV, or Vercel. Docker for local parity.',
    },
    {
      term: 'Habits',
      detail:
        'Zod at every boundary, a test for every invariant, migrations in version control, and a short “deliberately not built” list.',
    },
  ],
}

export const closing = {
  line: 'Happy to talk about full-stack roles, and about systems that have to be right.',
}

export const seo = {
  title: 'Suttawit Kaewmuangfang — Software Engineer',
  description:
    'Full-stack engineer in Bangkok working on the parts of a product that can’t be wrong: orders, payments, auth and data. Case studies: ARTHEN, Meducation.',
  ogImage: '/og.png',
}
