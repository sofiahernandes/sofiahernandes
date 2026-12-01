import type { Metadata } from 'next';
import { AboutSeoContent } from '@/components/seo-page-content';
import { buildPageMetadata, getSubPageJsonLd } from '@/lib/seo';

const ABOUT_DESCRIPTION =
  'Learn about Sofia Botechia Hernandes, a Software Developer & AI Engineer in São Paulo building enterprise rebranding web platforms, headless CMS architectures, and AI automations.';

export const metadata: Metadata = buildPageMetadata({
  title: 'About',
  description: ABOUT_DESCRIPTION,
  path: '/about',
  type: 'profile',
});

export default function AboutPage() {
  const jsonLd = getSubPageJsonLd({
    path: '/about',
    name: 'About',
    description: ABOUT_DESCRIPTION,
    pageType: 'AboutPage',
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AboutSeoContent />
    </>
  );
}
