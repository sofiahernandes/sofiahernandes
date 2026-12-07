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
  AboutContentData,
  ContactAndSeoData,
  DesktopSettingsData,
  FinderPhotoData,
  PortfolioContentBundle,
  PortfolioProject,
  ResumeContentData,
} from '@/lib/cms/types';

function hasDatabaseConfig(): boolean {
  return Boolean(
    process.env.DATABASE_URL ||
      process.env.POSTGRES_URL ||
      process.env.CMS_DATABASE_URL ||
      process.env.CMS_POSTGRES_URL,
  );
}

const fetchDesktopSettingsCached = unstable_cache(
  async (): Promise<DesktopSettingsData> => {
    if (!hasDatabaseConfig()) return FALLBACK_DESKTOP_SETTINGS;

    try {
      const payload = await getPayload({ config });
      const doc = await payload.findGlobal({
        slug: 'desktop-settings',
        depth: 2,
      });
      return mapDesktopSettings(doc);
    } catch {
      return FALLBACK_DESKTOP_SETTINGS;
    }
  },
  ['cms-desktop-settings'],
  { tags: [CMS_CACHE_TAGS.desktopSettings], revalidate: 3600 },
);

const fetchAboutContentCached = unstable_cache(
  async (): Promise<AboutContentData> => {
    if (!hasDatabaseConfig()) return FALLBACK_ABOUT_CONTENT;

    try {
      const payload = await getPayload({ config });
      const doc = await payload.findGlobal({
        slug: 'about-content',
        depth: 2,
      });
      return mapAboutContent(doc);
    } catch {
      return FALLBACK_ABOUT_CONTENT;
    }
  },
  ['cms-about-content'],
  { tags: [CMS_CACHE_TAGS.aboutContent], revalidate: 3600 },
);

const fetchResumeContentCached = unstable_cache(
  async (): Promise<ResumeContentData> => {
    if (!hasDatabaseConfig()) return FALLBACK_RESUME_CONTENT;

    try {
      const payload = await getPayload({ config });
      const doc = await payload.findGlobal({
        slug: 'resume-content',
        depth: 2,
      });
      return mapResumeContent(doc);
    } catch {
      return FALLBACK_RESUME_CONTENT;
    }
  },
  ['cms-resume-content'],
  { tags: [CMS_CACHE_TAGS.resumeContent], revalidate: 3600 },
);

const fetchContactAndSeoCached = unstable_cache(
  async (): Promise<ContactAndSeoData> => {
    if (!hasDatabaseConfig()) return FALLBACK_CONTACT_AND_SEO;

    try {
      const payload = await getPayload({ config });
      const doc = await payload.findGlobal({
        slug: 'contact-and-seo',
        depth: 2,
      });
      return mapContactAndSeo(doc);
    } catch {
      return FALLBACK_CONTACT_AND_SEO;
    }
  },
  ['cms-contact-and-seo'],
  { tags: [CMS_CACHE_TAGS.contactAndSeo], revalidate: 3600 },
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

export const getDesktopSettings = cache(() => fetchDesktopSettingsCached());
export const getAboutContent = cache(() => fetchAboutContentCached());
export const getResumeContent = cache(() => fetchResumeContentCached());
export const getContactAndSeo = cache(() => fetchContactAndSeoCached());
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
