import { getContactAndSeo, getProjects } from '@/lib/cms/queries';
import { SITE_URL, toAbsoluteUrl } from '@/lib/seo';

export async function GET() {
  const [seo, projects] = await Promise.all([
    getContactAndSeo(),
    getProjects(),
  ]);

  const caseStudyLines = projects.map((project) => {
    const blurb = project.headline || project.summaryParagraphs[0] || '';
    return `- [${project.title} — ${project.category}](${toAbsoluteUrl(`/projects/${project.slug}`)}): ${blurb}`;
  });

  const socialLines = seo.socialChannels.map(
    (channel) => `- [${channel.label}](${channel.href}): ${channel.displayText}`,
  );

  const body = [
    `# ${seo.siteName}`,
    '',
    `> ${seo.description}`,
    '',
    '## Core Pages',
    '',
    `- [${seo.siteName} Portfolio](${SITE_URL}/): Interactive macOS-inspired portfolio showcasing software engineering, enterprise CMS platforms, AI engineering workflows, photo gallery, and contact channels.`,
    `- [Projects Shelf](${toAbsoluteUrl('/projects')}): ${seo.projectsDescription}`,
    `- [About](${toAbsoluteUrl('/about')}): ${seo.aboutDescription}`,
    `- [Resume (CV)](${toAbsoluteUrl('/resume')}): ${seo.resumeDescription}`,
    `- [Contact](${toAbsoluteUrl('/contact')}): ${seo.contactDescription}`,
    `- [Full LLM Profile & Technical Context](${toAbsoluteUrl('/llms-full.txt')}): Complete Markdown documentation of professional experience, technical stack, education, and contact details.`,
    '',
    '## Case Studies',
    '',
    ...caseStudyLines,
    '',
    '## Profiles & Contact',
    '',
    `- [Email](mailto:${seo.email}): ${seo.email}`,
    ...socialLines,
    '',
    '## Optional',
    '',
    `- [XML Sitemap](${toAbsoluteUrl('/sitemap.xml')}): Search engine sitemap for the portfolio domain.`,
    `- [Robots Policy](${toAbsoluteUrl('/robots.txt')}): Crawler rules for search engines and AI agents.`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
      'X-Robots-Tag': 'index, follow',
    },
  });
}
