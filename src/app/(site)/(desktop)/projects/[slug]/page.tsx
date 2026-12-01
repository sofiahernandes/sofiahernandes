import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProjectDetailSeoContent } from '@/components/seo-page-content';
import { portfolioProjects } from '@/lib/content/projects';
import {
  buildPageMetadata,
  getProjectCaseStudyJsonLd,
  SEO_CONFIG,
} from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return portfolioProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolioProjects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: 'Project Not Found',
      robots: { index: false, follow: true },
    };
  }

  const description = project.headline
    ? `${project.headline} ${project.summaryParagraphs[0]}`.slice(0, 160)
    : project.summaryParagraphs[0].slice(0, 160);

  return buildPageMetadata({
    title: `${project.title} — Project`,
    description,
    path: `/projects/${project.slug}`,
    type: 'article',
    keywords: [
      ...SEO_CONFIG.keywords,
      project.title,
      project.category,
      ...project.tags,
    ],
    image: {
      url: project.coverImage,
      alt: `${project.title} — ${project.category} by ${SEO_CONFIG.author.name}`,
      width: 600,
      height: 820,
    },
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = portfolioProjects.find((item) => item.slug === slug);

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
