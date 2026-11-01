const FALLBACK_SITE_URL = 'http://localhost:3000'

function normalizeUrl(url: string): string {
  const withProtocol = /^https?:\/\//.test(url) ? url : `https://${url}`
  return withProtocol.replace(/\/+$/, '')
}

/**
 * Canonical public URL of the site. Prefers NEXT_PUBLIC_SERVER_URL, then falls
 * back to the Vercel production domain so preview/staging builds still resolve.
 */
export const siteUrl = (() => {
  const explicit = process.env.NEXT_PUBLIC_SERVER_URL?.trim()
  if (explicit) return normalizeUrl(explicit)

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim()
  if (vercel) return normalizeUrl(vercel)

  return FALLBACK_SITE_URL
})()

export const siteName = 'Bella Frisør Salong'

export const siteDescription =
  'Frisørsalong i Haslum, Bærum med klipp for menn, kvinner og barn. Bestill time online.'

export const business = {
  name: siteName,
  legalName: 'Bella Frisørsalong',
  telephone: '+4791900738',
  email: 'bellaasalong@gmail.com',
  streetAddress: 'Kirkeveien 62',
  postalCode: '1344',
  addressLocality: 'Haslum',
  addressRegion: 'Akershus',
  addressCountry: 'NO',
  priceRange: '$$',
  sameAs: [
    'https://www.instagram.com/bella_frisorsalong/',
    'https://www.facebook.com/profile.php?id=100076087878115',
    'https://www.tiktok.com/@bella.frisorsalong',
  ],
  openingHours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '10:00', closes: '18:00' },
    { days: ['Saturday'], opens: '10:00', closes: '18:00' },
    { days: ['Sunday'], opens: '12:00', closes: '16:00' },
  ],
} as const

/** Paths that should never be crawled or indexed. */
export const disallowedPaths = ['/admin', '/api', '/email-preview']
