import type { Metadata } from 'next';
import { ResumeSeoContent } from '@/components/seo-page-content';
import { getContactAndSeo, getResumeContent } from '@/lib/cms/queries';
import { buildPageMetadata, getSubPageJsonLd } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getContactAndSeo();
  return buildPageMetadata({
    seo,
    title: 'Resume',
    description: seo.resumeDescription,
    path: '/resume',
    type: 'profile',
  });
}

export default async function ResumePage() {
  const [resume, seo] = await Promise.all([
    getResumeContent(),
    getContactAndSeo(),
  ]);
  const jsonLd = getSubPageJsonLd({
    seo,
    path: '/resume',
    name: 'Resume',
    description: seo.resumeDescription,
    pageType: 'ProfilePage',
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ResumeSeoContent resume={resume} />
    </>
  );
}
