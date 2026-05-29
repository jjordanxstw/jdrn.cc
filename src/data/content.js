// ============================================================
//  ข้อมูลทั้งหมดของเว็บ — แก้ที่ไฟล์นี้ที่เดียว
// ============================================================
export const identity = {
  wordmark: 'SK',
  name: 'Suttawit Kaewmuangfang',
  role: 'Full-Stack Developer',
}

// เมนู — ต้องตรงกับ id ของ section (ตัวพิมพ์เล็ก)
export const nav = ['Index', 'About', 'Work', 'Contact']

// 1 — HERO (cinematic)
export const hero = {
  kicker: 'Portfolio / 2026',
  line1: 'I build things',
  line2: 'that live on',   // italic
  line3: 'the web.',
  name: 'Suttawit Kaewmuangfang',
  role: 'Full-Stack Developer',
  meta: 'Chulalongkorn Engineering — Bangkok',
}

// 2 — ABOUT (slow atmospheric) — พื้นที่เล่าตัวตน/แนวคิด
export const about = {
  index: '01 — About',
  lede: ['From algorithms', 'to interfaces people', 'use.'], // คำสุดท้าย italic
  body:
    'It started with late-night algorithms at the Thailand Olympiad in Informatics ' +
    'camp — the rush when logic finally clicks. That curiosity pulled me toward the web, ' +
    'where code becomes something people can see and use. Today I build real products at ' +
    'SolveServe Group, shipping features that matter and learning from teams who ship.',
}

// 3 — SKILLS
export const skills = {
  index: '02 — Skills',
  groups: [
    { name: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Three.js', 'GSAP', 'Framer Motion', 'Flutter'] },
    { name: 'Backend',  items: ['Node.js', 'Express', 'NestJS', 'PostgreSQL', 'MongoDB', 'REST APIs'] },
    { name: 'Tools',    items: ['Git', 'Docker', 'Figma', 'Vercel', 'CI/CD', 'GitLab'] },
  ],
}

// 4 — WORK (horizontal gallery)
export const projects = {
  index: '03 — Selected Work',
  items: [
    { n: '01', title: 'SolveServe Group',      stack: 'Next.js · React · AI/ML',     href: 'https://solveserve.group' },
    { n: '02', title: 'Khavee AI',             stack: 'Next.js · Three.js · VRM',     href: null },
    { n: '03', title: 'Flutter Chat App',      stack: 'Flutter · Firebase · WebSocket', href: null },
    { n: '04', title: 'Chat Admin Dashboard',  stack: 'React · Refine · Ant Design',  href: null },
    { n: '05', title: 'PetBridge',             stack: 'Next.js · Supabase · Tailwind', href: 'https://pet-bridge-care.vercel.app/' },
    { n: '06', title: 'Calendar Web App',      stack: 'React · JavaScript',           href: null },
    { n: '07', title: 'This Portfolio',        stack: 'React · GSAP · Three.js',      href: null },
  ],
}

// 5 — EXPERIENCE (vertical list)
export const experience = {
  index: '04 — Experience',
  items: [
    { n: '01', role: 'Event Organizer',          company: 'CEDT Innovation Summit', period: '2025' },
    { n: '02', role: 'Frontend Developer Intern', company: 'Index Living Mall',      period: '2024' },
    { n: '03', role: 'Education Camp Organizer',  company: 'BCOZ Camp',              period: '2024' },
    { n: '04', role: 'Participant',               company: 'TOI Camp 2',            period: '2022' },
  ],
}

// 6 — CONTACT (footer)
export const contact = {
  index: '05 — Contact',
  email: 'dansuttawit.dang@gmail.com',
  phone: '+66 65 461 2459',
  location: 'Bangkok, Thailand',
  line: 'dan4114',
  socials: [
    { label: 'GitHub',   href: 'https://github.com/jjordanxstw' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/jjordanxstw' },
  ],
}

// ============================================================
//  โมเดล 3D — วาง .glb ใน public/models/ แล้วใส่ path ที่ url
//  (โมเดลถูกตั้งให้เป็น background เงียบ ๆ ทางขวา — ดู Rig.jsx)
// ============================================================
export const models = [
  { url: null /* '/models/psyche.glb' */, scale: 1.6, label: 'Psyche' },
  { url: null /* '/models/david.glb'  */, scale: 1.6, label: 'David'  },
  { url: null /* '/models/atlas.glb'  */, scale: 1.6, label: 'Atlas'  },
]
