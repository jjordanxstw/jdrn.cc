import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const work = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** The case study's claim, used as the page headline. */
      headline: z.string(),
      /** What the thing is, in a few words. */
      kind: z.string(),
      /** One or two sentences for the home page card. */
      summary: z.string(),
      year: z.number().int(),
      role: z.string(),
      team: z.string(),
      status: z.string(),
      /** Names from src/data/tech.ts, most important first (cards show the first six). */
      stack: z.array(z.string()),
      order: z.number().int(),
      cover: image(),
      coverAlt: z.string(),
      coverCaption: z.string(),
      /** The live product (shown as an address bar on the cover and as a Visit button). */
      site: z
        .object({
          url: z.url().optional(),
          label: z.string().optional(),
          state: z.enum(['live', 'holding', 'private', 'dev']),
          status: z.string(),
        })
        .refine((s) => s.url || s.label, 'site needs a url or, for unreleased products, a label'),
      links: z.array(z.object({ label: z.string(), href: z.url() })).default([]),
      glance: z.object({
        problem: z.string(),
        role: z.string(),
        decision: z.string(),
        outcome: z.string(),
      }),
    }),
})

export const collections = { work }
