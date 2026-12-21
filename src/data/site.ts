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
  { label: 'Experience', href: '/#experience' },
  { label: 'Stack', href: '/#stack' },
  { label: 'About', href: '/about' },
] as const

export const hero = {
  statement: 'I’m a full-stack engineer who works mostly on backends and databases.',
  now: 'Software Engineer at SolveServe Group in Bangkok. B.Eng. in Computer Engineering and Digital Technology, Chulalongkorn University, 2026.',
}

export const sculpture = {
  src: '/sculpture/victory-1bit.png',
  width: 600,
  height: 800,
  caption: 'Augustus Saint-Gaudens, Victory, 1892–1903.',
  credit: 'The Metropolitan Museum of Art, 17.90.1. Public domain, image CC0.',
  creditHref: 'https://www.metmuseum.org/art/collection/search/12019',
}

/** A live product link, shown as a browser address bar above its screenshot. */
export interface LiveSite {
  /** Omit for a product that has no public address yet (then `label` is shown instead). */
  url?: string
  /** Shown in the address pill when there is no URL, e.g. "iOS & Android app". */
  label?: string
  /** live = open to everyone; holding = temporarily closed; private = sign-in required;
   *  dev = not released yet */
  state: 'live' | 'holding' | 'private' | 'dev'
  /** What a visitor will find, in a few words. */
  status: string
}

/** A link's host and path without the protocol or a trailing slash, e.g. "github.com/jjordanxstw/fieldsync". */
export function address(url: string): string {
  const u = new URL(url)
  return (u.host + u.pathname).replace(/\/$/, '')
}

export interface Role {
  title: string
  org: string
  orgHref?: string
  /** Real-colour logo from scripts/logos.mjs, shown on a white plate */
  logo?: string
  period: string
  context?: string
  summary: string
  /** Separate pieces of work in this role, one line each, shown as a list under the summary. */
  points?: string[]
}

export const experience: { items: Role[] } = {
  items: [
    {
      title: 'Software Engineer',
      org: 'SolveServe Group',
      orgHref: 'https://solveserve.group',
      logo: '/logos/solveserve.png',
      period: 'Dec 2025 – now',
      context: 'Part-time while finishing my degree, full-time since August 2026.',
      summary: 'Full-stack work across several products at a software house.',
      points: [
        'Designed the architecture and built the backend and CI/CD for a client’s mobile app, moving a Firebase prototype to a NestJS and PostgreSQL monorepo with CI-gated deploys to staging and production.',
        'One of three engineers on the company’s real-time 3D avatar product. Integrated a third-party AI 3D-model generation API end to end, from signed webhooks to the generator UI, and rebuilt the web app and landing site to a new design.',
        'Prototyped low-cost motion capture for the avatars instead of hiring an animator: added a second webcam to an open-source pose tracker for depth, good enough for simple clips like idle and talking.',
        'Set up and built most of a private hospital’s bilingual WordPress site. CI lints every push and builds the exact zip that ships; the host allows only wp-admin access, so releases go out as a backup restore.',
        'On the company’s online course platform (NestJS, Next.js, PostgreSQL with pgvector), built checkout with Stripe, card payments through a Thai provider and bank-transfer slips, a voice tutor that answers from lesson content and cites the lessons it used, and coding exercises graded in a WebAssembly sandbox.',
        'Added an air-conditioning service module to an ERPNext proof of concept for a client: service jobs, billing and Thai tax invoices, in Python on Frappe with a React and Mantine front end.',
      ],
    },
    {
      title: 'Backend Developer Intern',
      org: 'Stream I.T. Consulting',
      orgHref: 'https://www.stream.co.th',
      logo: '/logos/stream.png',
      period: 'May – Jul 2026',
      summary:
        'Built REST endpoints and Oracle DB migrations in NestJS from Figma designs, on a system for a Thai government regulator, across four of the project’s five sprints.',
    },
    {
      title: 'Frontend Developer Intern',
      org: 'Index Living Mall',
      orgHref: 'https://www.indexlivingmall.com',
      logo: '/logos/index.png',
      period: 'May – Jul 2024',
      summary:
        'Built an internal React calendar app to replace spreadsheet-based staff scheduling.',
    },
  ],
}

export const education = {
  degree: 'B.Eng. Computer Engineering and Digital Technology',
  school: 'Chulalongkorn University',
  logo: '/logos/chula.png',
  years: '2023–2026',
  before: 'Thailand Olympiad in Informatics camp',
}

export const closing = {
  line: 'I’m open to full-stack and backend roles. Email is the best way to reach me.',
}

export const seo = {
  title: 'Suttawit Kaewmuangfang — Software Engineer',
  description:
    'Suttawit Kaewmuangfang, a full-stack software engineer in Bangkok. Case studies: ARTHEN, Meducation, and open-source projects in Go, Rust, C and Python.',
  ogImage: '/og.png',
}
