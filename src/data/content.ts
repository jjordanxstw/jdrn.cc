// ============================================================
//  ข้อมูลทั้งหมดของเว็บ — แก้ที่ไฟล์นี้ที่เดียว
//  All site content lives here. Components only render it.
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
  wordmark: 'SK',
  name: 'Suttawit Kaewmuangfang',
  role: 'Full-Stack Developer',
}

// เมนู — ต้องตรงกับ id ของ section (ตัวพิมพ์เล็ก)
export const nav = ['Index', 'About', 'Work', 'Contact'] as const

// 1 — HERO (cinematic)
export const hero: Hero = {
  kicker: 'Portfolio / 2026',
  line1: 'I build things',
  line2: 'that live on', // italic
  line3: 'the web.',
  name: 'Suttawit Kaewmuangfang',
  role: 'Full-Stack Developer',
  meta: 'Chulalongkorn Engineering — Bangkok',
}

// 2 — ABOUT (slow atmospheric) — พื้นที่เล่าตัวตน/แนวคิด
export const about: About = {
  index: '01 — About',
  lede: ['From algorithms', 'to interfaces people', 'use.'], // คำสุดท้าย italic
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
      items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Three.js', 'GSAP', 'Flutter'],
    },
    {
      name: 'Backend',
      items: ['Node.js', 'Express', 'NestJS', 'PostgreSQL', 'MongoDB', 'REST APIs'],
    },
    { name: 'Tools', items: ['Git', 'Docker', 'Figma', 'Vercel', 'CI/CD', 'GitLab'] },
  ],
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
      href: null,
      image: '/khavee.png',
    },
    {
      n: '03',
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
      n: '04',
      title: 'Chat Admin Dashboard',
      description:
        'Full control over the messaging platform — a Refine + Ant Design dashboard for users, activity, and data.',
      technologies: ['React', 'Refine', 'Ant Design', 'TypeScript'],
      href: null,
      image: '/users.png',
    },
    {
      n: '05',
      title: 'PetBridge',
      description:
        'A marketplace where pet owners trade second-hand supplies — search, listings, and auth that feel effortless.',
      technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Supabase'],
      href: 'https://pet-bridge-care.vercel.app/',
      image: '/petbridge.png',
    },
    {
      n: '06',
      title: 'Calendar Web App',
      description:
        'An internal calendar that replaced scattered spreadsheets for the team at Index Living Mall.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'React'],
      href: null,
      image: '/calendar.webp',
    },
    {
      n: '07',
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
      role: 'Event Organizer',
      company: 'CEDT Innovation Summit',
      period: '2025',
      description:
        "Coordinated speakers, sponsors, and logistics for Chulalongkorn's largest student-run tech summit.",
    },
    {
      n: '02',
      role: 'Frontend Developer Intern',
      company: 'Index Living Mall',
      period: '2024',
      description:
        'Shipped an internal calendar app the whole team used — my first time building features in a professional Git workflow.',
    },
    {
      n: '03',
      role: 'Education Camp Organizer',
      company: 'BCOZ Camp',
      period: '2024',
      description:
        'Designed and ran multi-day activities for 50+ high-school students exploring computer engineering.',
    },
    {
      n: '04',
      role: 'Participant',
      company: 'TOI Camp 2',
      period: '2022',
      description:
        'Trained among Thailand’s top competitive programmers, where I learned to think harder rather than type faster.',
    },
  ],
}

// 6 — CONTACT (footer)
export const contact: Contact = {
  index: '05 — Contact',
  email: 'dansuttawit.dang@gmail.com',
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
  title: 'Suttawit Kaewmuangfang — Full-Stack Developer',
  description:
    'Computer engineering student and developer at SolveServe Group. I build web experiences that solve real problems — from AI avatars to secure chat apps.',
  keywords: [
    'Suttawit Kaewmuangfang',
    'full-stack developer',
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
//  โมเดล 3D — background เงียบ ๆ ทางขวา (ดู Rig.tsx / Sculpture.tsx)
//  Real meshopt-compressed sculptures. 3 crossfade slots; the angel
//  bridges between the two psyche appearances. url:null → sigil placeholder.
// ============================================================
export const models: ModelDef[] = [
  { url: '/models/psyche.glb', scale: 1.60, label: 'Cupid & Psyche' },
  { url: '/models/angel.glb', scale: 1.75, label: 'Graveyard Angel' },
  { url: '/models/psyche.glb', scale: 1.45, label: 'Cupid & Psyche' },
]

// Gothic-window backdrop ที่อยู่ "หลัง" ประติมากรรมทุกตัว (ดู GothicWindow.tsx / Rig.tsx).
// ไม่ใช่ slot crossfade — เป็นกรอบนิ่ง ๆ จาง ๆ ตัวเดียว; ประติมากรรมที่ crossfade อยู่ด้านหน้า
// ใช้ตำแหน่งเดียวกันหมด จึงเห็นเป็น background ของแต่ละโมเดล. Placement tuned in GothicWindow.tsx.
export const backdropModelUrl = '/models/window.glb'
