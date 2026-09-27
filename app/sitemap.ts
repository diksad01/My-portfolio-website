import type { MetadataRoute } from 'next'
export default function sitemap(): MetadataRoute.Sitemap { return [{ url: 'https://saddiqmusaadam.com/', lastModified: new Date(), changeFrequency: 'monthly', priority: 1 }] }
