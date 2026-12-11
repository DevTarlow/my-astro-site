/**
 * Where retired project and blog post addresses point now.
 *
 * Several itch.io projects and earlier apps (plus their announcement posts)
 * were removed from the site. Like tagRedirects, astro.config.mjs merges this
 * map into `redirects` so Astro writes a static client-side redirect page with
 * `noindex` and a canonical pointing at the surviving index instead of 404ing.
 */

const BLOG_INDEX = '/blog/'
const PROJECTS_INDEX = '/projects/'

/** Retired project slugs with no surviving project page. */
const retiredProjects = [
  'bliptalk-studio',
  'blog-wiz-md',
  'crunchr',
  'indiegamescout',
  'my-parrot',
  'pixel-juice-studio',
  'sunshine-family-dashboard',
]

/** Retired blog post slugs with no surviving post. */
const retiredPosts = [
  'family-dashboard-major-update-2-0',
  // Astro's glob loader slugifies spaces to hyphens, so the live route used
  // hyphens; keep the space variant too so percent-encoded links resolve.
  'from-idea-to-github-launching-the-sunshine-family-dashboard',
  'from-idea to-github-launching-the-sunshine-family-dashboard',
  'how-i-built-indiegamescout-an-itch-io-stats-tracker',
  'pixel-juice-studio-is-out',
  'project-talk-blog-wiz-md-creating-useful-tools-to-help-my-flow',
]

/** @type {Record<string, string>} */
export const contentRedirects = {}

for (const slug of retiredProjects) {
  contentRedirects[`/projects/${slug}/`] = PROJECTS_INDEX
}

for (const slug of retiredPosts) {
  contentRedirects[`/blog/${slug}/`] = BLOG_INDEX
}
