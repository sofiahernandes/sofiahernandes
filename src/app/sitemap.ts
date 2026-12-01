import type { MetadataRoute } from 'next';
import { portfolioProjects } from '@/lib/content/projects';
import { SITE_URL, toAbsoluteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: toAbsoluteUrl('/projects'),
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: toAbsoluteUrl('/about'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: toAbsoluteUrl('/resume'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: toAbsoluteUrl('/contact'),
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.7,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = portfolioProjects.map(
    (project) => ({
      url: toAbsoluteUrl(`/projects/${project.slug}`),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
      images: [toAbsoluteUrl(project.coverImage)],
    }),
  );

  return [...staticRoutes, ...projectRoutes];
}
