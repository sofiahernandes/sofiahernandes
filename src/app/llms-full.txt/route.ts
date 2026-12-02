import {
  getAboutContent,
  getContactAndSeo,
  getProjects,
  getResumeContent,
} from '@/lib/cms/queries';
import { SITE_URL, toAbsoluteUrl } from '@/lib/seo';

export async function GET() {
  const [seo, about, resume, projects] = await Promise.all([
    getContactAndSeo(),
    getAboutContent(),
    getResumeContent(),
    getProjects(),
  ]);

  const languagesLine = seo.author.languages
    .map((lang) =>
      lang.proficiency ? `${lang.name} (${lang.proficiency})` : lang.name,
    )
    .join(', ');

  const experienceSection = resume.experience.flatMap((item) => [
    `### ${item.company} — ${item.role} (${item.period})`,
    `- ${item.summary}`,
    '',
  ]);

  const skillsSection = resume.skills.map(
    (skill) => `- **${skill.group}:** ${skill.items}`,
  );

  const projectsInline = projects
    .map(
      (project) =>
        `[${project.title}](${toAbsoluteUrl(`/projects/${project.slug}`)})`,
    )
    .join(', ');

  const socialLinks = seo.socialChannels.map(
    (channel) => `- [${channel.label}](${channel.href}): ${channel.displayText}`,
  );

  const body = [
    `# ${seo.author.name} — Complete Technical Profile`,
    '',
    `> ${seo.description}`,
    '',
    '## Overview',
    '',
    `- **Full Name:** ${seo.author.name}${seo.author.alternateName ? ` (also known as ${seo.author.alternateName})` : ''}`,
    `- **Role:** ${seo.author.role}`,
    `- **Location:** ${seo.author.city}, ${seo.author.region}, ${seo.author.countryName}`,
    `- **Website:** ${SITE_URL}/`,
    `- **Email:** mailto:${seo.email}`,
    ...(seo.phoneDisplay ? [`- **Phone:** ${seo.phoneDisplay}`] : []),
    ...(languagesLine ? [`- **Languages:** ${languagesLine}`] : []),
    '',
    '## Professional Bio',
    '',
    ...about.paragraphs.flatMap((p) => [p, '']),
    '## Professional Experience',
    '',
    ...experienceSection,
    '## Education & Honors',
    '',
    `- **Degree:** ${resume.education.degree} (${resume.education.period})`,
    ...(resume.education.honors
      ? [`- **Honors:** ${resume.education.honors}`]
      : []),
    ...(resume.education.coursework
      ? [`- **Coursework:** ${resume.education.coursework}`]
      : []),
    '',
    '## Technical Stack',
    '',
    ...skillsSection,
    '',
    '## Selected Projects',
    '',
    ...projects.flatMap((project) => [
      `### ${project.title} (${project.year}) — ${project.category}`,
      ...(project.headline ? [`_${project.headline}_`] : []),
      ...(project.summaryParagraphs[0] ? [project.summaryParagraphs[0]] : []),
      `- Case study: ${toAbsoluteUrl(`/projects/${project.slug}`)}`,
      ...(project.tags.length > 0 ? [`- Tags: ${project.tags.join(', ')}`] : []),
      '',
    ]),
    '## Verified Links',
    '',
    `- [Portfolio Website](${SITE_URL}/): Official interactive desktop portfolio.`,
    `- [Projects](${toAbsoluteUrl('/projects')}): Selected case studies (${projectsInline}).`,
    `- [About](${toAbsoluteUrl('/about')}): Bio and engineering background.`,
    `- [Resume](${toAbsoluteUrl('/resume')}): View and download PDF resume (${toAbsoluteUrl(resume.pdfUrl)}).`,
    `- [Contact](${toAbsoluteUrl('/contact')}): Direct contact channels.`,
    ...socialLinks,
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
