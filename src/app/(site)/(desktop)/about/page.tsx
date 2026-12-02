import type { Metadata } from 'next';
import { AboutSeoContent } from '@/components/seo-page-content';
import { getAboutContent, getContactAndSeo } from '@/lib/cms/queries';
import { buildPageMetadata, getSubPageJsonLd } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getContactAndSeo();
  return buildPageMetadata({
    seo,
    title: 'About',
    description: seo.aboutDescription,
    path: '/about',
    type: 'profile',
  });
}

export default async function AboutPage() {
  const [about, seo] = await Promise.all([
    getAboutContent(),
    getContactAndSeo(),
  ]);
  const jsonLd = getSubPageJsonLd({
    seo,
    path: '/about',
    name: 'About',
    description: seo.aboutDescription,
    pageType: 'AboutPage',
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AboutSeoContent about={about} />
    </>
  );
}
