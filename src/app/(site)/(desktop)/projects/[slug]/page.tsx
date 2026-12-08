import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProjectDetailSeoContent } from '@/components/seo-page-content';
import {
  getContactAndSeo,
  getProjectBySlug,
  getProjects,
} from '@/lib/cms/queries';
import { buildPageMetadata, getProjectCaseStudyJsonLd } from '@/lib/seo';

export const dynamicParams = true;

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [project, seo] = await Promise.all([
    getProjectBySlug(slug),
    getContactAndSeo(),
  ]);

  if (!project) {
    return {
      title: 'Project Not Found',
      robots: { index: false, follow: true },
    };
  }

  const firstSummary = project.summaryParagraphs[0] || '';
  const description = project.headline
    ? `${project.headline} ${firstSummary}`.slice(0, 160)
    : firstSummary.slice(0, 160);

  return buildPageMetadata({
    seo,
    title: `${project.title} — Project`,
    description,
    path: `/projects/${project.slug}`,
    type: 'article',
    keywords: [
      ...seo.keywords,
      project.title,
      project.category,
      ...project.tags,
    ],
    image: project.coverImage
      ? {
          url: project.coverImage,
          alt: `${project.title} — ${project.category} by ${seo.author.name}`,
          width: 600,
          height: 820,
        }
      : undefined,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const jsonLd = getProjectCaseStudyJsonLd(project);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProjectDetailSeoContent project={project} />
    </>
  );
}
