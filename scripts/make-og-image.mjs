/**
 * Generates the default social share card, the Apple touch icon and the favicon
 * fallbacks.
 *
 * Every page that does not have its own image falls back to this card, so it
 * needs to feel like the Observatory: a deep sky, warm bone type, and brass
 * orbit lines. Inter ships as woff2 for the browser, which librsvg cannot read,
 * so the card is rasterised with DejaVu Serif and Lato from the system.
 *
 * Run with `npm run og:image` after changing the astronaut sprite, the favicon, or
 * the copy below. The outputs are committed, so this does not run during dev/build.
 */
import sharp from 'sharp'
import { mkdirSync, writeFileSync } from 'node:fs'

const IMAGES = 'public/images'
const ASTRONAUT = `${IMAGES}/tarlow-astro-meditate.png`
const FAVICON = 'public/favicon.svg'
const NIGHT = '#05070C'
const DEEP = '#090C13'
const INK = '#EFE8DB'
const BODY = '#D3CCBF'
const MUTED = '#8C94A3'
const BRASS = '#CFAE7B'
const BRASS_BRIGHT = '#E7C796'
const MOSS = '#9DB4AC'

mkdirSync(IMAGES, { recursive: true })

const SERIF = 'DejaVu Serif, Liberation Serif, serif'
const SANS = 'Lato, DejaVu Sans, sans-serif'

const W = 1200
const H = 630
const PAD = 84
const ORBIT_CX = 940
const ORBIT_CY = 315
const MOON_CX = ORBIT_CX
const MOON_CY = 414
const MOON_R = 88
const ASTRO_H = 236
const ASTRO_TOP = 120

// A deterministic star field keeps the committed card stable between runs.
let seed = 31
const random = () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296
  return seed / 4294967296
}
const stars = Array.from({ length: 54 }, () => {
  const x = Math.round(random() * W)
  const y = Math.round(random() * H)
  const r = random() > 0.86 ? 1.5 : 0.65
  const opacity = (0.15 + random() * 0.4).toFixed(2)
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}" opacity="${opacity}"/>`
}).join('')

const card = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <radialGradient id="glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${BRASS}" stop-opacity="0.16"/>
      <stop offset="52%" stop-color="${MOSS}" stop-opacity="0.07"/>
      <stop offset="100%" stop-color="${BRASS}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="meditateHalo" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${BRASS_BRIGHT}" stop-opacity="0.22"/>
      <stop offset="56%" stop-color="${MOSS}" stop-opacity="0.1"/>
      <stop offset="100%" stop-color="${NIGHT}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="moonBody" cx="38%" cy="28%" r="72%">
      <stop offset="0%" stop-color="#3C4559"/>
      <stop offset="46%" stop-color="#1E2534"/>
      <stop offset="86%" stop-color="#101520"/>
      <stop offset="100%" stop-color="${DEEP}"/>
    </radialGradient>
    <radialGradient id="moonRim" cx="50%" cy="0%" r="78%">
      <stop offset="0%" stop-color="${BRASS_BRIGHT}" stop-opacity="0.46"/>
      <stop offset="44%" stop-color="${MOSS}" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="${DEEP}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${DEEP}" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="${NIGHT}" stop-opacity="0.95"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="${NIGHT}"/>
  <rect x="0" y="0" width="${W}" height="${H}" fill="url(#fade)"/>
  <circle cx="${ORBIT_CX}" cy="${ORBIT_CY}" r="315" fill="url(#glow)"/>
  <circle cx="${ORBIT_CX}" cy="${ORBIT_CY}" r="205" fill="none" stroke="${BRASS}" stroke-opacity="0.14"/>
  <circle cx="${ORBIT_CX}" cy="${ORBIT_CY}" r="151" fill="none" stroke="${BRASS}" stroke-opacity="0.3" stroke-dasharray="3 8"/>
  <line x1="${ORBIT_CX - 285}" y1="${ORBIT_CY + 188}" x2="${ORBIT_CX + 240}" y2="${ORBIT_CY - 215}" stroke="${BRASS}" stroke-opacity="0.12"/>
  ${stars}
  <circle cx="1084" cy="170" r="3.6" fill="${BRASS}"/>
  <circle cx="1084" cy="170" r="10" fill="${BRASS}" opacity="0.08"/>
  <circle cx="158" cy="505" r="2.4" fill="${BODY}" opacity="0.65"/>

  <ellipse cx="${MOON_CX}" cy="390" rx="136" ry="30" fill="none" stroke="${BRASS}" stroke-opacity="0.22" stroke-width="1" transform="rotate(-10 ${MOON_CX} 390)"/>
  <circle cx="${MOON_CX}" cy="248" r="110" fill="url(#meditateHalo)"/>
  <circle cx="${MOON_CX}" cy="${MOON_CY}" r="${MOON_R}" fill="url(#moonBody)" stroke="rgba(231, 199, 150, 0.28)" stroke-width="1"/>
  <circle cx="${MOON_CX}" cy="${MOON_CY}" r="${MOON_R - 1}" fill="url(#moonRim)"/>
  <ellipse cx="${MOON_CX - 40}" cy="${MOON_CY - 10}" rx="16" ry="9" fill="#0D111A" fill-opacity="0.56" stroke="rgba(239, 232, 219, 0.08)" stroke-width="0.9" transform="rotate(-10 ${MOON_CX - 40} ${MOON_CY - 10})"/>
  <ellipse cx="${MOON_CX + 40}" cy="${MOON_CY - 2}" rx="20" ry="11" fill="#0D111A" fill-opacity="0.52" stroke="rgba(239, 232, 219, 0.07)" stroke-width="0.9" transform="rotate(8 ${MOON_CX + 40} ${MOON_CY - 2})"/>
  <ellipse cx="${MOON_CX - 2}" cy="${MOON_CY + 36}" rx="13" ry="7" fill="#0D111A" fill-opacity="0.5"/>
  <circle cx="${MOON_CX + 22}" cy="${MOON_CY - 33}" r="5.2" fill="#0D111A" fill-opacity="0.45"/>
  <circle cx="${MOON_CX - 23}" cy="${MOON_CY + 19}" r="4.2" fill="#0D111A" fill-opacity="0.45"/>
  <g opacity="0.92">
    <path d="M${MOON_CX - 54} ${MOON_CY - 61} Q${MOON_CX - 44} ${MOON_CY - 70} ${MOON_CX - 32} ${MOON_CY - 66} Q${MOON_CX - 24} ${MOON_CY - 74} ${MOON_CX - 16} ${MOON_CY - 68}" fill="none" stroke="${MOSS}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M${MOON_CX + 18} ${MOON_CY - 70} Q${MOON_CX + 29} ${MOON_CY - 76} ${MOON_CX + 38} ${MOON_CY - 67} Q${MOON_CX + 48} ${MOON_CY - 70} ${MOON_CX + 56} ${MOON_CY - 61}" fill="none" stroke="${MOSS}" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="${MOON_CX - 43}" cy="${MOON_CY - 68}" r="2.3" fill="${MOSS}"/>
    <circle cx="${MOON_CX + 31}" cy="${MOON_CY - 72}" r="2.1" fill="${MOSS}"/>
    <circle cx="${MOON_CX + 44}" cy="${MOON_CY - 67}" r="1.7" fill="${BRASS_BRIGHT}"/>
  </g>
  <ellipse cx="${MOON_CX}" cy="${MOON_CY - 70}" rx="42" ry="8.5" fill="${NIGHT}" fill-opacity="0.7"/>

  <text x="${PAD}" y="94" font-family="${SANS}" font-size="16" font-weight="600" letter-spacing="6" fill="${BRASS}">TARLOW.SPACE / FIELD NOTES</text>
  <text x="${PAD - 5}" y="258" font-family="${SERIF}" font-size="126" letter-spacing="-5" fill="${INK}">Tarlow.</text>
  <rect x="${PAD}" y="304" width="76" height="2" fill="${BRASS}" opacity="0.75"/>
  <text x="${PAD}" y="384" font-family="${SERIF}" font-size="45" font-style="italic" letter-spacing="-1" fill="${BRASS}">Local tools and dev notes.</text>
  <text x="${PAD}" y="456" font-family="${SANS}" font-size="24" fill="${MUTED}">Local-first software, AI agents, and project logs.</text>
  <line x1="${PAD}" y1="548" x2="${W - PAD}" y2="548" stroke="${INK}" stroke-opacity="0.12"/>
  <text x="${PAD}" y="584" font-family="${SANS}" font-size="18" font-weight="600" letter-spacing="2" fill="${BRASS}">tarlow.space</text>
  <text x="${W - PAD}" y="584" font-family="${SANS}" font-size="16" letter-spacing="2" fill="${MUTED}" text-anchor="end">PORTLAND, OREGON / 45.52 N</text>
</svg>`

const astronaut = await sharp(ASTRONAUT)
  .resize({ height: ASTRO_H, fit: 'contain' })
  .modulate({ brightness: 0.96, saturation: 0.95 })
  .png()
  .toBuffer()

const astroMeta = await sharp(astronaut).metadata()
const astroLeft = Math.round(ORBIT_CX - (astroMeta.width ?? ASTRO_H) / 2)

await sharp({ create: { width: W, height: H, channels: 3, background: NIGHT } })
  .composite([
    { input: Buffer.from(card) },
    { input: astronaut, top: ASTRO_TOP, left: astroLeft },
  ])
  .png({ compressionLevel: 9 })
  .toFile(`${IMAGES}/og-default.png`)

const ogMeta = await sharp(`${IMAGES}/og-default.png`).metadata()
console.log(`og-default.png ${ogMeta.width}x${ogMeta.height}`)

// Apple touch icons are opaque and square, so no transparency and no rounding.
await sharp(FAVICON)
  .resize(180, 180, { fit: 'contain', background: NIGHT })
  .flatten({ background: NIGHT })
  .png()
  .toFile(`${IMAGES}/apple-touch-icon.png`)

const iconMeta = await sharp(`${IMAGES}/apple-touch-icon.png`).metadata()
console.log(`apple-touch-icon.png ${iconMeta.width}x${iconMeta.height}`)

// Modern browsers use favicon.svg. The PNG and ICO are fallbacks for older
// tabs and RSS readers; the ICO is a single 48px PNG wrapped in an ICONDIR.
const faviconPng = await sharp(FAVICON).resize(48, 48).png().toBuffer()
writeFileSync('public/favicon.png', faviconPng)

const header = Buffer.alloc(6)
header.writeUInt16LE(0, 0)
header.writeUInt16LE(1, 2)
header.writeUInt16LE(1, 4)
const entry = Buffer.alloc(16)
entry.writeUInt8(48, 0)
entry.writeUInt8(48, 1)
entry.writeUInt8(0, 2)
entry.writeUInt8(0, 3)
entry.writeUInt16LE(1, 4)
entry.writeUInt16LE(32, 6)
entry.writeUInt32LE(faviconPng.length, 8)
entry.writeUInt32LE(22, 12)
writeFileSync('public/favicon.ico', Buffer.concat([header, entry, faviconPng]))
console.log('favicon.ico + favicon.png written')
