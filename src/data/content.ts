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

// 4 — WORK (horizontal gallery) — ≤3 techs, live href when public
export const projects: Projects = {
  index: '03 — Selected Work',
  items: [
    {
      n: '01',
      title: 'SolveServe Group',
      stack: 'Next.js · React · AI/ML',
      href: 'https://solveserve.group',
      image: '/solveserve.png',
    },
    {
      n: '02',
      title: 'Khavee AI',
      stack: 'Next.js · Three.js · VRM',
      href: null,
      image: '/khavee.png',
    },
    {
      n: '03',
      title: 'Flutter Chat App',
      stack: 'Flutter · Firebase · WebSocket',
      href: null,
      image: '/chatapp.png',
    },
    {
      n: '04',
      title: 'Chat Admin Dashboard',
      stack: 'React · Refine · Ant Design',
      href: null,
      image: '/users.png',
    },
    {
      n: '05',
      title: 'PetBridge',
      stack: 'Next.js · Supabase · Tailwind',
      href: 'https://pet-bridge-care.vercel.app/',
      image: '/petbridge.png',
    },
    {
      n: '06',
      title: 'Calendar Web App',
      stack: 'React · JavaScript',
      href: null,
      image: '/calendar.webp',
    },
    {
      n: '07',
      title: 'This Portfolio',
      stack: 'React · GSAP · Three.js',
      href: null,
      image: '/port.png',
    },
  ],
}

// 5 — EXPERIENCE (vertical list) — newest first
export const experience: Experience = {
  index: '04 — Experience',
  items: [
    { n: '01', role: 'Event Organizer', company: 'CEDT Innovation Summit', period: '2025' },
    { n: '02', role: 'Frontend Developer Intern', company: 'Index Living Mall', period: '2024' },
    { n: '03', role: 'Education Camp Organizer', company: 'BCOZ Camp', period: '2024' },
    { n: '04', role: 'Participant', company: 'TOI Camp 2', period: '2022' },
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
  { url: '/models/psyche.glb', scale: 1.85, label: 'Cupid & Psyche' },
  { url: '/models/angel.glb', scale: 1.95, label: 'Graveyard Angel' },
  { url: '/models/psyche.glb', scale: 1.85, label: 'Cupid & Psyche' },
]
