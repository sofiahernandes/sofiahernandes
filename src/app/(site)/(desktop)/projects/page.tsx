import type { Metadata } from 'next';
import { ProjectsShelfSeoContent } from '@/components/seo-page-content';
import { buildPageMetadata, getProjectsCollectionJsonLd } from '@/lib/seo';

const PROJECTS_DESCRIPTION =
  'Selected case studies by Sofia Botechia Hernandes: Amazônia living brand platform, Margaret AI agent toolkit, Lumière healthcare system, Arkana campaign platform, and Manà marketplace.';

export const metadata: Metadata = buildPageMetadata({
  title: 'Projects',
  description: PROJECTS_DESCRIPTION,
  path: '/projects',
});

export default function ProjectsPage() {
  const jsonLd = getProjectsCollectionJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProjectsShelfSeoContent />
    </>
  );
}
