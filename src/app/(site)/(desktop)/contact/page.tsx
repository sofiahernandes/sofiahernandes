import type { Metadata } from 'next';
import { ContactSeoContent } from '@/components/seo-page-content';
import { buildPageMetadata, getSubPageJsonLd } from '@/lib/seo';

const CONTACT_DESCRIPTION =
  'Contact Sofia Botechia Hernandes via email, LinkedIn, GitHub, or Instagram for software engineering, AI automation, and web architecture collaborations.';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact',
  description: CONTACT_DESCRIPTION,
  path: '/contact',
});

export default function ContactPage() {
  const jsonLd = getSubPageJsonLd({
    path: '/contact',
    name: 'Contact',
    description: CONTACT_DESCRIPTION,
    pageType: 'ContactPage',
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ContactSeoContent />
    </>
  );
}
