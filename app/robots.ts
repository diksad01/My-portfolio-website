import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: 'https://saddiqmusa.tech/sitemap.xml',
    host: 'https://saddiqmusa.tech',
  }
}
