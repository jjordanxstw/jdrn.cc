// ============================================================
//  All site content — edit only this file for copy changes
//  Components render values from here.
// ============================================================
import type {
  About,
  Contact,
  Experience,
  Hero,
  Identity,
  ModelDef,
  Projects,
  Seo,
  Skills,
} from '../types'

export const identity: Identity = {
  wordmark: 'Suttawit K.',
  name: 'Suttawit Kaewmuangfang',
  role: 'Software Engineer',
}

// Navigation labels — must match section ids (lowercased)
export const nav = ['Index', 'About', 'Work', 'Contact'] as const

// 1 — HERO (cinematic)
export const hero: Hero = {
  kicker: 'Portfolio / 2026',
  line1: 'I build things',
  line2: 'that live on', // italic
  line3: 'the web.',
  name: 'Suttawit Kaewmuangfang',
  role: 'Software Engineer',
  meta: 'Chulalongkorn Engineering — Bangkok',
}

// 2 — ABOUT (slow atmospheric) — personal / concept area
export const about: About = {
  index: '01 — About',
  lede: ['From algorithms', 'to interfaces people', 'use.'], // last word rendered italic
  body:
    'It started with late-night algorithms at the Thailand Olympiad in Informatics ' +
    'camp — the rush when logic finally clicks. That curiosity pulled me toward the web, ' +
    'where code becomes something people can see and use. Today I build real products at ' +
    'SolveServe Group, shipping features that matter and learning from teams who ship.',
}

// 3 — SKILLS
export const skills: Skills = {
  index: '02 — Skills',
  groups: [
    {
      name: 'Frontend',
      items: [
        'React',
        'Next.js',
        'TypeScript',
        'JavaScript',
        'HTML',
        'CSS',
        'Tailwind CSS',
        'Three.js',
        'Framer Motion',
        'GSAP',
        'VRM',
        'Khavee SDK',
        'Flutter',
      ],
    },
    {
      name: 'Backend',
      items: [
        'Node.js',
        'Express',
        'NestJS',
        'PostgreSQL',
        'MongoDB',
        'OracleDB',        
        'Supabase',
        'Firebase',
        'WebSocket',
      ],
    },
    {
      name: 'Tools',
      items: [
        'Git',
        'Docker',
        'Figma',
        'Vercel',
        'CI/CD',
        'GitLab',
        'Refine',
        'Ant Design',
        'Dart',
      ],
    },
  ],
}

// Canonical labels and small icons for technologies used across projects/skills.
export const techMeta: Record<string, { label: string; icon?: string }> = {
  'React': { label: 'React', icon: '⚛️' },
  'Next.js': { label: 'Next.js', icon: '➡️' },
  'TypeScript': { label: 'TypeScript', icon: '🟦' },
  'JavaScript': { label: 'JavaScript', icon: '🟨' },
  'HTML': { label: 'HTML' },
  'CSS': { label: 'CSS' },
  'Tailwind CSS': { label: 'Tailwind CSS' },
  'Three.js': { label: 'Three.js' },
  'Framer Motion': { label: 'Framer Motion' },
  'GSAP': { label: 'GSAP' },
  'VRM': { label: 'VRM' },
  'Khavee SDK': { label: 'Khavee SDK' },
  'Flutter': { label: 'Flutter' },
  'Dart': { label: 'Dart' },
  'Flutter Secure Storage': { label: 'Flutter Secure Storage' },
  'Node.js': { label: 'Node.js' },
  'Express': { label: 'Express' },
  'NestJS': { label: 'NestJS' },
  'PostgreSQL': { label: 'PostgreSQL' },
  'MongoDB': { label: 'MongoDB' },
  'Supabase': { label: 'Supabase' },
  'Firebase': { label: 'Firebase' },
  'REST APIs': { label: 'REST APIs' },
  'WebSocket': { label: 'WebSocket' },
  'AI/ML': { label: 'AI/ML' },
  'Git': { label: 'Git' },
  'Docker': { label: 'Docker' },
  'Figma': { label: 'Figma' },
  'Vercel': { label: 'Vercel' },
  'CI/CD': { label: 'CI/CD' },
  'GitLab': { label: 'GitLab' },
  'Vite': { label: 'Vite' },
  'Refine': { label: 'Refine' },
  'Ant Design': { label: 'Ant Design' },
  'Agile': { label: 'Agile' },
  'SDLC': { label: 'SDLC' },
}

// 4 — WORK (horizontal gallery) — full tech stacks (from the previous portfolio) + 1-line copy
export const projects: Projects = {
  index: '03 — Selected Work',
  items: [
    {
      n: '01',
      title: 'SolveServe Group',
      description:
        'Turning ambitious ideas into shipped software — AI products and full-scale web platforms, built the way real teams ship.',
      technologies: ['Next.js', 'React', 'Node.js', 'AI/ML', 'Agile', 'SDLC'],
      href: 'https://solveserve.group',
      image: '/solveserve.png',
    },
    {
      n: '02',
      title: 'Khavee AI',
      description:
        'Made AI avatars feel alive — integrating the Khavee SDK so virtual characters speak, move, and respond in real time.',
      technologies: ['Next.js', 'React', 'TypeScript', 'VRM', 'Three.js', 'Khavee SDK'],
      href: 'https://platform.khavee.ai',
      image: '/khavee.png',
    },
    {
      n: '03',
      title: 'Meducation — Medical Learning Portal',
      description:
        'Production-grade monorepo for a medical learning platform: Next.js student app, Refine admin panel, and a NestJS API with shared TypeScript contracts.',
      technologies: ['Next.js', 'React', 'NestJS', 'TypeScript', 'Vite', 'Refine', 'Supabase', 'PostgreSQL'],
      href: 'https://github.com/jjordanxstw/Meducation',
      image: '/meducation.png',
    },
    {
      n: '04',
      title: 'Flutter Chat App',
      description:
        'A secure messaging app built from scratch — passcode auth, real-time conversations, and a web admin panel.',
      technologies: [
        'Flutter',
        'Dart',
        'Firebase',
        'WebSocket',
        'Flutter Secure Storage',
        'PostgreSQL',
      ],
      href: null,
      image: '/chatapp.png',
    },
    {
      n: '05',
      title: 'Chat Admin Dashboard',
      description:
        'Full control over the messaging platform — a Refine + Ant Design dashboard for users, activity, and data.',
      technologies: ['React', 'Refine', 'Ant Design', 'TypeScript'],
      href: null,
      image: '/users.png',
    },
    {
      n: '06',
      title: 'PetBridge',
      description:
        'A marketplace where pet owners trade second-hand supplies — search, listings, and auth that feel effortless.',
      technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Supabase'],
      href: 'https://pet-bridge-care.vercel.app',
      image: '/petbridge.png',
    },
    {
      n: '07',
      title: 'Calendar Web App',
      description:
        'An internal calendar that replaced scattered spreadsheets for the team at Index Living Mall.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'React'],
      href: null,
      image: '/calendar.webp',
    },
    {
      n: '08',
      title: 'This Portfolio',
      description:
        'A living canvas to experiment with motion, 3D, and typographic storytelling — built to be proud of.',
      technologies: ['Next.js', 'React', 'Tailwind CSS', 'GSAP', 'Framer Motion'],
      href: null,
      image: '/port.png',
    },
  ],
}

// 5 — EXPERIENCE (vertical list) — newest first, each with a one-line summary
export const experience: Experience = {
  index: '04 — Experience',
  items: [
    {
      n: '01',
      role: 'Currently a Software Engineer at SolveServe Group',
      company: 'SolveServe Group',
      period: 'Dec 2025 - Present',
      description: 'Created AI products and web platforms, collaborating across teams to ship features that matter.',
    },
    {
      n: '02',
      role: 'Backend Developer Intern',
      company: 'Stream I.T. Consulting',
      period: '18 May 2026 - 31 Jul 2026',
      description: 'Developed and maintained backend services for various client projects, ensuring optimal performance and scalability.',
    },
    {
      n: '03',
      role: 'Event Organizer',
      company: 'CEDT Innovation Summit',
      period: 'May 2025',
      description:
        "Coordinated speakers, sponsors, and logistics for Chulalongkorn's largest student-run tech summit.",
    },
    {
      n: '04',
      role: 'Education Camp Organizer',
      company: 'BCOZ Camp',
      period: 'Dec 2025',
      description:
        'Designed and ran multi-day activities for 50+ high-school students exploring computer engineering.',
    },
    {
      n: '05',
      role: 'Frontend Developer Intern',
      company: 'Index Living Mall',
      period: '13 May 2024 - 26 Jul 2024',
      description:
        'Shipped an internal calendar app the whole team used — my first time building features in a professional Git workflow.',
    },
    {
      n: '06',
      role: 'Participant — Thailand Olympiad in Informatics Camp',
      company: 'TOI Camp 2',
      period: 'Apr 2022',
      description:
        'Trained among Thailand’s top competitive programmers, where I learned to think harder rather than type faster.',
    },
  ],
}

// 6 — CONTACT (footer)
export const contact: Contact = {
  index: '05 — Contact',
  email: 'contact@jdrn.cc',
  phone: '+66 65 461 2459',
  location: 'Bangkok, Thailand',
  line: 'dan4114',
  resumeUrl: '/resume.pdf',
  socials: [
    { label: 'GitHub', href: 'https://github.com/jjordanxstw' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/jjordanxstw' },
  ],
}

// SEO — mirrored into index.html (kept here so content stays in one place)
export const seo: Seo = {
  title: 'Suttawit K.',
  description:
    'Computer engineering student and developer at SolveServe Group. I build web experiences that solve real problems — from AI avatars to secure chat apps.',
  keywords: [
    'Suttawit Kaewmuangfang',
    'software engineer',
    'react',
    'next.js',
    'three.js',
    'portfolio',
    'computer engineering',
  ],
  author: 'Suttawit Kaewmuangfang',
  ogImage: '/port.png', // existing asset; replace with a dedicated OG card if desired
}

// ============================================================
//  3D models — subtle background on the right (see Rig.tsx / Sculpture.tsx)
//  Real meshopt-compressed sculptures. 3 crossfade slots; the angel
//  bridges between the two psyche appearances. url:null → sigil placeholder.
// ============================================================
export const models: ModelDef[] = [
  { url: '/models/psyche.glb', scale: 1.60, label: 'Cupid & Psyche' },
  { url: '/models/angel.glb', scale: 1.75, label: 'Graveyard Angel' },
  { url: '/models/female.glb', scale: 1.45, label: 'Cupid & Psyche' },
]

// Gothic-window backdrop rendered behind every sculpture (see GothicWindow.tsx / Rig.tsx).
// Not a crossfade slot — a single static, subtle frame; crossfading sculptures appear in front.
// Uses the same placement for all slots so it reads as the background for each model.
export const backdropModelUrl = '/models/window.glb'
