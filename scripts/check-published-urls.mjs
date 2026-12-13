/**
 * Fail the build when a published URL disappears without a redirect.
 *
 * Astro empties dist/ before it writes the new sitemap, so the previous build's
 * sitemap is gone by the time a check can compare against it. The baseline is
 * therefore the live site's sitemap, which is what the last deploy published.
 *
 * Retired on purpose? Add the old address to contentRedirects
 * (src/lib/content-redirects.mjs) or tagRedirects (src/lib/tag-redirects.mjs).
 * The redirect page keeps the old link working, and this check accepts the loss.
 * /blog/page/N/ URLs are exempt because deleting a post renumbers the pages.
 *
 * Runs as `postbuild`, so a cold checkout and a build without network both
 * continue: if the baseline cannot be read the check warns and exits 0 rather
 * than turning a deploy into a network test. Set SITEMAP_BASELINE_STRICT=1 to
 * exit 1 instead when the baseline cannot be read. SITEMAP_BASELINE can point
 * at another sitemap URL or a local file instead.
 */
import { readFile } from 'node:fs/promises'
import { contentRedirects } from '../src/lib/content-redirects.mjs'
import { tagRedirects } from '../src/lib/tag-redirects.mjs'

const CURRENT_SITEMAP = new URL('../dist/sitemap-0.xml', import.meta.url)
const FETCH_TIMEOUT_MS = 8000
const STRICT = process.env.SITEMAP_BASELINE_STRICT === '1'
/** A removed post changes the last page number, so these cannot all be kept. */
const PAGINATION = /^\/blog\/page\/\d+\/$/

function locs (xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1].trim())
}

/**
 * Page URLs end in a slash, file routes do not. Decode the path so a redirect
 * key written with a space (`/blog/tags/local llm/`) matches the percent-
 * encoded address a sitemap would carry.
 */
function canonical (pathname) {
  let path = pathname
  try {
    path = decodeURIComponent(path)
  } catch {
    // Keep the raw spelling if the percent encoding is malformed.
  }
  return /\.[a-z0-9]+$/i.test(path) ? path : path.replace(/\/?$/, '/')
}

function paths (xml) {
  // A saved baseline may carry relative paths; the live sitemap always does not.
  return new Set(locs(xml).map((loc) => canonical(new URL(loc, 'https://sitemap.invalid').pathname)))
}

async function fetchSitemap (url) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    headers: { 'user-agent': 'tarlow-space-published-url-check' },
  })
  if (!response.ok) throw new Error(`${response.status}${response.statusText ? ` ${response.statusText}` : ''}`)
  return { source: url, xml: await response.text() }
}

async function loadBaseline (origin) {
  const override = process.env.SITEMAP_BASELINE
  if (override) {
    if (/^https?:\/\//i.test(override)) return fetchSitemap(override)
    return { source: override, xml: await readFile(override, 'utf8') }
  }
  return fetchSitemap(`${origin}/sitemap-0.xml`)
}

function warnAndSkip (message) {
  if (STRICT) {
    console.error(`published URLs: ${message} (SITEMAP_BASELINE_STRICT=1)`)
    process.exit(1)
  }
  console.warn(`published URLs: ${message} Skipping the check.`)
  process.exit(0)
}

let currentXml
try {
  currentXml = await readFile(CURRENT_SITEMAP, 'utf8')
} catch {
  warnAndSkip('dist/sitemap-0.xml is missing.')
}

const currentLocs = locs(currentXml)
if (currentLocs.length === 0) warnAndSkip('dist/sitemap-0.xml lists no URLs.')

const current = new Set(currentLocs.map((loc) => canonical(new URL(loc).pathname)))
const origin = new URL(currentLocs[0]).origin

let baseline
try {
  baseline = await loadBaseline(origin)
} catch (error) {
  warnAndSkip(`could not read the baseline sitemap (${error.message}).`)
}

const baselinePaths = paths(baseline.xml)
if (baselinePaths.size === 0) warnAndSkip(`${baseline.source} lists no URLs.`)

const redirected = new Set(
  Object.keys({ ...contentRedirects, ...tagRedirects }).map((from) => canonical(from)),
)
const vanished = [...baselinePaths].filter((path) => !current.has(path) && !PAGINATION.test(path))
const missing = vanished.filter((path) => !redirected.has(path))

if (missing.length > 0) {
  console.error(
    `\npublished URLs: ${missing.length} address${missing.length === 1 ? '' : 'es'} in ${baseline.source} ` +
      `vanished from this build and have no redirect:`,
  )
  for (const path of missing.sort()) console.error(`  ${path}`)
  console.error(
    '\nAdd each retired address to contentRedirects in src/lib/content-redirects.mjs or to ' +
      'tagRedirects in src/lib/tag-redirects.mjs, or restore the page, then build again. ' +
      '/blog/page/N/ URLs are exempt because removing a post renumbers them. ' +
      'If this branch is behind origin, pull before retiring anything.\n',
  )
  process.exit(1)
}

const kept = vanished.length
console.log(
  `published URLs: ${current.size} checked against ${baseline.source}, ` +
    (kept === 0
      ? 'nothing disappeared.'
      : `${kept} retired address${kept === 1 ? '' : 'es'} already redirected.`),
)
