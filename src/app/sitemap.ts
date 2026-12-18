import type { MetadataRoute } from 'next';
import { MATERIALS } from '@/data/materials';
import { getSiteUrl } from '@/data/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/materiais`, lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/calculadora`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/qualidade`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/empresa`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/contato`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 }
  ];

  const materialRoutes: MetadataRoute.Sitemap = MATERIALS.map((mat) => ({
    url: `${baseUrl}/materiais/${mat.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.9
  }));

  return [...staticRoutes, ...materialRoutes];
}
