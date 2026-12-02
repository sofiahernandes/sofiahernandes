import type { Metadata } from 'next';
import { ContactSeoContent } from '@/components/seo-page-content';
import { getContactAndSeo } from '@/lib/cms/queries';
import { buildPageMetadata, getSubPageJsonLd } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getContactAndSeo();
  return buildPageMetadata({
    seo,
    title: 'Contact',
    description: seo.contactDescription,
    path: '/contact',
  });
}

export default async function ContactPage() {
  const seo = await getContactAndSeo();
  const jsonLd = getSubPageJsonLd({
    seo,
    path: '/contact',
    name: 'Contact',
    description: seo.contactDescription,
    pageType: 'ContactPage',
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ContactSeoContent seo={seo} />
    </>
  );
}
