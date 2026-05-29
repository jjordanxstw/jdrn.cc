// ============================================================
//  Content type definitions (single source of truth: content.ts)
// ============================================================
export interface Identity {
  wordmark: string
  name: string
  role: string
}

export interface Hero {
  kicker: string
  line1: string
  line2: string // rendered italic
  line3: string
  name: string
  role: string
  meta: string
}

export interface About {
  index: string
  lede: string[] // last item rendered italic when length > 2
  body: string
}

export interface SkillGroup {
  name: string
  items: string[]
}

export interface Skills {
  index: string
  groups: SkillGroup[]
}

export interface ProjectItem {
  n: string
  title: string
  description: string
  technologies: string[]
  href: string | null
  image?: string
}

export interface Projects {
  index: string
  items: ProjectItem[]
}

export interface ExperienceItem {
  n: string
  role: string
  company: string
  period: string
  description: string
}

export interface Experience {
  index: string
  items: ExperienceItem[]
}

export interface Social {
  label: string
  href: string
}

export interface Contact {
  index: string
  email: string
  phone: string
  location: string
  line: string
  resumeUrl: string
  socials: Social[]
}

/** A 3D background model slot. `url: null` falls back to the sigil placeholder. */
export interface ModelDef {
  url: string | null
  scale: number
  label: string
}

/** SEO metadata mirrored into index.html. */
export interface Seo {
  title: string
  description: string
  keywords: string[]
  author: string
  ogImage: string
}
