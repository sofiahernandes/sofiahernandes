import type { Metadata } from 'next';
import { ProjectsShelfSeoContent } from '@/components/seo-page-content';
import { getContactAndSeo, getProjects } from '@/lib/cms/queries';
import { buildPageMetadata, getProjectsCollectionJsonLd } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getContactAndSeo();
  return buildPageMetadata({
    seo,
    title: 'Projects',
    description: seo.projectsDescription,
    path: '/projects',
  });
}

export default async function ProjectsPage() {
  const [seo, projects] = await Promise.all([
    getContactAndSeo(),
    getProjects(),
  ]);
  const jsonLd = getProjectsCollectionJsonLd(seo, projects);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProjectsShelfSeoContent seo={seo} projects={projects} />
    </>
  );
}
