import type { MetadataRoute } from 'next';
import { articles } from '@/data/articles';
import { caseStudies } from '@/data/studio';

const SITE_URL = 'https://lordimran.example.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ['', '/journal', '/the-rift', '/decoded', '/studio', '/vault', '/about', '/contact'].map(
    (route) => ({ url: `${SITE_URL}${route}`, lastModified: new Date() })
  );

  const articleRoutes = articles.map((a) => ({
    url: `${SITE_URL}/journal/${a.slug}`,
    lastModified: new Date(a.date)
  }));

  const studioRoutes = caseStudies.map((c) => ({
    url: `${SITE_URL}/studio/${c.slug}`,
    lastModified: new Date()
  }));

  return [...staticRoutes, ...articleRoutes, ...studioRoutes];
}
