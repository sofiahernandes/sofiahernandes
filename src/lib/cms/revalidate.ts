import { revalidatePath, revalidateTag } from 'next/cache';

export const CMS_CACHE_TAGS = {
  desktopSettings: 'cms:desktop-settings',
  aboutContent: 'cms:about-content',
  resumeContent: 'cms:resume-content',
  contactAndSeo: 'cms:contact-and-seo',
  projects: 'cms:projects',
  finderGallery: 'cms:finder-gallery',
} as const;

export function safeRevalidate({
  tags = [],
  paths = [],
}: {
  tags?: string[];
  paths?: string[];
}) {
  if (process.env.PAYLOAD_SEED === 'true') {
    return;
  }

  for (const tag of tags) {
    try {
      revalidateTag(tag);
    } catch {
      // Ignore when running outside a Next.js request context (e.g. CLI scripts)
    }
  }

  for (const path of paths) {
    try {
      revalidatePath(path);
    } catch {
      // Ignore when running outside a Next.js request context (e.g. CLI scripts)
    }
  }
}
