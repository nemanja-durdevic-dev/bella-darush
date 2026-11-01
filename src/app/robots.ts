import type { MetadataRoute } from 'next'
import { disallowedPaths, siteUrl } from '@/lib/site'

/**
 * Explicitly allows the crawlers used by Google, Bing and AI assistants such as
 * ChatGPT, so a missing or restrictive rule can never silently block them.
 */
const allowedBots = [
  'Googlebot',
  'Googlebot-Image',
  'Bingbot',
  'OAI-Searchbot',
  'ChatGPT-User',
  'GPTBot',
  'PerplexityBot',
  'Applebot',
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: allowedBots,
        allow: '/',
        disallow: disallowedPaths,
      },
      {
        userAgent: '*',
        allow: '/',
        disallow: disallowedPaths,
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: new URL(siteUrl).host,
  }
}
