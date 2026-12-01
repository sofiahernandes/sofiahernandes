import type { Metadata } from 'next';
import { ResumeSeoContent } from '@/components/seo-page-content';
import { buildPageMetadata, getSubPageJsonLd } from '@/lib/seo';

const RESUME_DESCRIPTION =
  'View and download the resume (CV) of Sofia Botechia Hernandes — Software Developer & AI Engineer experienced in Next.js, TypeScript, Headless CMS, and multi-agent AI systems.';

export const metadata: Metadata = buildPageMetadata({
  title: 'Resume',
  description: RESUME_DESCRIPTION,
  path: '/resume',
  type: 'profile',
});

export default function ResumePage() {
  const jsonLd = getSubPageJsonLd({
    path: '/resume',
    name: 'Resume',
    description: RESUME_DESCRIPTION,
    pageType: 'ProfilePage',
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ResumeSeoContent />
    </>
  );
}
