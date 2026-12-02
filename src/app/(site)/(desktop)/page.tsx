import type { Metadata } from 'next';
import { HomeSeoContent } from '@/components/seo-page-content';
import {
  getContactAndSeo,
  getDesktopSettings,
  getProjects,
} from '@/lib/cms/queries';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getContactAndSeo();
  return buildPageMetadata({
    seo,
    description: seo.description,
    path: '/',
  });
}

export default async function HomePage() {
  const [desktop, seo, projects] = await Promise.all([
    getDesktopSettings(),
    getContactAndSeo(),
    getProjects(),
  ]);

  return <HomeSeoContent desktop={desktop} seo={seo} projects={projects} />;
}
