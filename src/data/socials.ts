export interface SocialLink {
  id: 'github' | 'bluesky' | 'x' | 'youtube'
  label: string
  href: string
  ariaLabel: string
}

export const SOCIALS: readonly SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/DevTarlow/',
    ariaLabel: 'Tarlow on GitHub',
  },
  {
    id: 'bluesky',
    label: 'Bluesky',
    href: 'https://bsky.app/profile/mossaistudio.bsky.social',
    ariaLabel: 'Tarlow on Bluesky',
  },
  {
    id: 'x',
    label: 'X',
    href: 'https://x.com/MossAIStudio',
    ariaLabel: 'Tarlow on X',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    href: 'https://www.youtube.com/@mossaistudio',
    ariaLabel: 'Tarlow on YouTube',
  },
] as const

export const SOCIAL_URLS = SOCIALS.map((s) => s.href)
