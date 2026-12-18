import { defineCollection } from 'astro:content'
import { z } from 'astro/zod'
import { glob } from 'astro/loaders'

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    pubDate: z.date(),
    description: z.string(),
    tags: z.array(z.string()),
    featuredimage: z.string().optional(),
    featuredimageAlt: z.string().optional(),
    imageFit: z.enum(['cover', 'contain']).optional(),
    draft: z.boolean().optional(),
  }),
})

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    pubDate: z.date(),
    description: z.string(),
    tags: z.array(z.string()),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    imageFit: z.enum(['cover', 'contain']).optional(),
    github: z.string().optional(),
    url: z.string().optional(),
    /** Optional canonical case-study URL (e.g. on mossaistudio.com) when this page is a lightweight stub. */
    caseStudy: z.url().optional(),
    /** Optional release download link and artifact checksum shown beneath project actions. */
    release: z
      .object({
        label: z.string().optional(),
        url: z.string(),
        artifact: z.string().optional(),
        sha256: z.string().optional(),
      })
      .optional(),
    /** Status line shown as a callout on the project page, e.g. paused or retired. */
    notice: z.string().optional(),
    featured: z.boolean().optional(),
    draft: z.boolean().optional(),
    category: z.enum(['Launched', 'Development', 'Paused']).optional(),
  }),
})

export const collections = { blog, projects }
