import type { Metadata } from 'next';
import { HomeSeoContent } from '@/components/seo-page-content';
import { buildPageMetadata, SEO_CONFIG } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  description: SEO_CONFIG.description,
  path: '/',
});

export default function HomePage() {
  return <HomeSeoContent />;
}
