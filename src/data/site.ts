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
  note: 'One sentence, one focus. A list of frameworks says what I have touched; this says what I can be trusted with.',
}

export const sculpture = {
  src: '/sculpture/victory-1bit.png',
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
  /** Single-colour mask from scripts/logos.mjs */
  logo?: string
  /** Percentage of the logo tile the mark fills (default 78). */
  logoFill?: number
  period: string
  context?: string
  summary: string
  /** Screenshot under the role, in src/assets/experience */
  image?: { file: 'khavee'; alt: string; caption: string }
}

export const experience: { note: string; items: Role[] } = {
  note: 'Each line says what the work was for, not which tools were open. Tools are in the stack below.',
  items: [
    {
      title: 'Software Engineer',
      org: 'SolveServe Group',
      orgHref: 'https://solveserve.group',
      logo: '/logos/solveserve.png',
      period: 'Dec 2025 – now',
      context: 'Part-time while finishing my degree, full-time from August 2026.',
      summary:
        'One of three engineers on Khavee AI, a web platform for real-time AI avatars. I work on both sides: the Next.js interface, where 3D VRM characters are animated from the Khavee SDK’s speech and motion, and the backend APIs and database migrations behind it.',
      image: {
        file: 'khavee',
        alt: 'Khavee AI sign-in page with a full-body 3D anime-style avatar standing beside the form.',
        caption: 'Khavee AI. The avatar is a VRM model rendered and animated in the browser.',
      },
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
      logoFill: 100,
      period: 'May – Jul 2024',
      summary:
        'Replaced spreadsheet-based staff scheduling with an internal React calendar app. My first production code in a review-and-merge workflow.',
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
