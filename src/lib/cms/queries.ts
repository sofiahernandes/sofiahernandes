import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import config from '@payload-config';
import { getPayload } from 'payload';
import {
  FALLBACK_ABOUT_CONTENT,
  FALLBACK_CONTACT_AND_SEO,
  FALLBACK_DESKTOP_SETTINGS,
  FALLBACK_FINDER_PHOTOS,
  FALLBACK_PROJECTS,
  FALLBACK_RESUME_CONTENT,
} from '@/lib/cms/fallbacks';
import {
  mapAboutContent,
  mapContactAndSeo,
  mapDesktopSettings,
  mapFinderPhoto,
  mapProject,
  mapResumeContent,
} from '@/lib/cms/mappers';
import { CMS_CACHE_TAGS } from '@/lib/cms/revalidate';
import type {
  FinderPhotoData,
  PortfolioContentBundle,
  PortfolioProject,
} from '@/lib/cms/types';

type GlobalSlug =
  | 'desktop-settings'
  | 'about-content'
  | 'resume-content'
  | 'contact-and-seo';

function hasDatabaseConfig(): boolean {
  return Boolean(
    process.env.DATABASE_URL ||
      process.env.POSTGRES_URL ||
      process.env.CMS_DATABASE_URL ||
      process.env.CMS_POSTGRES_URL,
  );
}

function createGlobalQuery<TDoc, TResult>(
  slug: GlobalSlug,
  tag: string,
  mapDoc: (doc?: TDoc | null) => TResult,
  fallback: TResult,
) {
  const fetchCached = unstable_cache(
    async (): Promise<TResult> => {
      if (!hasDatabaseConfig()) return fallback;

      try {
        const payload = await getPayload({ config });
        const doc = await payload.findGlobal({ slug, depth: 2 });
        return mapDoc(doc as TDoc);
      } catch {
        return fallback;
      }
    },
    [`cms-${slug}`],
    { tags: [tag], revalidate: 3600 },
  );

  return cache(() => fetchCached());
}

export const getDesktopSettings = createGlobalQuery(
  'desktop-settings',
  CMS_CACHE_TAGS.desktopSettings,
  mapDesktopSettings,
  FALLBACK_DESKTOP_SETTINGS,
);
export const getAboutContent = createGlobalQuery(
  'about-content',
  CMS_CACHE_TAGS.aboutContent,
  mapAboutContent,
  FALLBACK_ABOUT_CONTENT,
);
export const getResumeContent = createGlobalQuery(
  'resume-content',
  CMS_CACHE_TAGS.resumeContent,
  mapResumeContent,
  FALLBACK_RESUME_CONTENT,
);
export const getContactAndSeo = createGlobalQuery(
  'contact-and-seo',
  CMS_CACHE_TAGS.contactAndSeo,
  mapContactAndSeo,
  FALLBACK_CONTACT_AND_SEO,
);

const fetchProjectsCached = unstable_cache(
  async (): Promise<PortfolioProject[]> => {
    if (!hasDatabaseConfig()) return FALLBACK_PROJECTS;

    try {
      const payload = await getPayload({ config });
      const result = await payload.find({
        collection: 'projects',
        where: {
          published: {
            not_equals: false,
          },
        },
        sort: 'order',
        limit: 100,
        depth: 2,
      });

      if (result.docs.length === 0) {
        return FALLBACK_PROJECTS;
      }

      return result.docs.map(mapProject);
    } catch {
      return FALLBACK_PROJECTS;
    }
  },
  ['cms-projects'],
  { tags: [CMS_CACHE_TAGS.projects], revalidate: 3600 },
);

const fetchFinderPhotosCached = unstable_cache(
  async (): Promise<FinderPhotoData[]> => {
    if (!hasDatabaseConfig()) return FALLBACK_FINDER_PHOTOS;

    try {
      const payload = await getPayload({ config });
      const result = await payload.find({
        collection: 'finder-photos',
        where: {
          visible: {
            not_equals: false,
          },
        },
        sort: 'order',
        limit: 200,
        depth: 2,
      });

      const mapped = result.docs
        .map(mapFinderPhoto)
        .filter((item): item is FinderPhotoData => Boolean(item));

      return mapped.length > 0 ? mapped : FALLBACK_FINDER_PHOTOS;
    } catch {
      return FALLBACK_FINDER_PHOTOS;
    }
  },
  ['cms-finder-gallery'],
  { tags: [CMS_CACHE_TAGS.finderGallery], revalidate: 3600 },
);

export const getProjects = cache(() => fetchProjectsCached());
export const getFinderPhotos = cache(() => fetchFinderPhotosCached());

export const getProjectBySlug = cache(
  async (slug: string): Promise<PortfolioProject | null> => {
    const projects = await getProjects();
    return projects.find((project) => project.slug === slug) ?? null;
  },
);

export const getPortfolioBundle = cache(
  async (): Promise<PortfolioContentBundle> => {
    const [desktop, about, resume, contactAndSeo, projects, finderPhotos] =
      await Promise.all([
        getDesktopSettings(),
        getAboutContent(),
        getResumeContent(),
        getContactAndSeo(),
        getProjects(),
        getFinderPhotos(),
      ]);

    return {
      desktop,
      about,
      resume,
      contactAndSeo,
      projects,
      finderPhotos,
    };
  },
);
