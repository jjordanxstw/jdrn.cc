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
  statement:
    'I’m a full-stack engineer who works on the parts of a product that can’t be wrong: orders, payments, auth, and the data underneath them.',
  now: 'Software Engineer at SolveServe Group in Bangkok. Computer Engineering at Chulalongkorn University, class of 2026.',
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

export interface Role {
  title: string
  org: string
  orgHref?: string
  /** Real-colour logo from scripts/logos.mjs, shown on a white plate */
  logo?: string
  period: string
  context?: string
  summary: string
  /** Products worked on in this role, shown as screenshot tiles under the summary. */
  products?: RoleProduct[]
}

/** A product tile under a role: either a case study (image and status come from its MDX)
 *  or a live product with its own screenshot in src/assets/experience. */
export type RoleProduct =
  | { caseStudy: string; blurb: string }
  | {
      name: string
      blurb: string
      image: 'khavee'
      position?: string
      site: LiveSite & { url: string }
    }

export const experience: { items: Role[] } = {
  items: [
    {
      title: 'Software Engineer',
      org: 'SolveServe Group',
      orgHref: 'https://solveserve.group',
      logo: '/logos/solveserve.png',
      period: 'Dec 2025 – now',
      context: 'Part-time while finishing my degree, full-time from August 2026.',
      summary:
        'Two products at a software house. On Pookie Woofie I own the backend, the shared API contract and the CI/CD pipeline. On Khavee AI I am one of three engineers, across the Next.js client that animates 3D avatars and the APIs behind it.',
      products: [
        {
          caseStudy: 'pookie',
          blurb: 'Dog-matching mobile app. Backend, architecture and CI/CD.',
        },
        {
          name: 'Khavee AI',
          blurb: 'Real-time AI avatars: VRM characters animated in the browser.',
          image: 'khavee',
          position: 'center',
          site: { url: 'https://platform.khavee.ai', state: 'live', status: 'Live' },
        },
      ],
    },
    {
      title: 'Backend Developer Intern',
      org: 'Stream I.T. Consulting',
      orgHref: 'https://www.stream.co.th',
      logo: '/logos/stream.png',
      period: 'May – Jul 2026',
      summary:
        'Built REST endpoints and Oracle DB migrations in NestJS for a system delivered to Thailand’s Office of Insurance Commission, across 4 of the project’s 5 sprints. I turned Figma designs into API contracts the frontend could build on.',
    },
    {
      title: 'Frontend Developer Intern',
      org: 'Index Living Mall',
      orgHref: 'https://www.indexlivingmall.com',
      logo: '/logos/index.png',
      period: 'May – Jul 2024',
      summary:
        'Replaced spreadsheet-based staff scheduling with an internal React calendar app. My first production code in a review-and-merge workflow.',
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
  line: 'Happy to talk about full-stack roles, and about systems that have to be right.',
}

export const seo = {
  title: 'Suttawit Kaewmuangfang — Software Engineer',
  description:
    'Full-stack engineer in Bangkok working on the parts of a product that can’t be wrong: orders, payments, auth and data. Case studies: ARTHEN, Pookie Woofie, Meducation.',
  ogImage: '/og.png',
}
