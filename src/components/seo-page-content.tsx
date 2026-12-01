import { PreBootOnly } from '@/components/desktop-boot-context';
import { aboutContent } from '@/lib/content/about';
import {
  portfolioProjects,
  type PortfolioProject,
} from '@/lib/content/projects';
import { resumeContent } from '@/lib/content/resume';
import { SEO_CONFIG } from '@/lib/seo';

function PrimarySectionLinks() {
  return (
    <nav aria-label="Portfolio sections">
      <ul>
        <li>
          <a href="/">Home</a>
        </li>
        <li>
          <a href="/projects">Projects</a>
        </li>
        <li>
          <a href="/about">About</a>
        </li>
        <li>
          <a href="/resume">Resume</a>
        </li>
        <li>
          <a href="/contact">Contact</a>
        </li>
      </ul>
    </nav>
  );
}

export function HomeSeoContent() {
  return (
    <PreBootOnly>
      <article className="sr-only">
        <header>
          <h1>
            Sofia Botechia Hernandes — Software Developer &amp; AI Engineer
          </h1>
          <p>{SEO_CONFIG.description}</p>
        </header>

        <PrimarySectionLinks />

        <section aria-labelledby="home-projects-heading">
          <h2 id="home-projects-heading">Selected Projects</h2>
          <ul>
            {portfolioProjects.map((project) => (
              <li key={project.id}>
                <a href={`/projects/${project.slug}`}>
                  {project.title} — {project.category} ({project.year})
                </a>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </PreBootOnly>
  );
}

export function AboutSeoContent() {
  return (
    <PreBootOnly>
      <article className="sr-only">
        <header>
          <h1>{aboutContent.title}</h1>
        </header>

        <p>{aboutContent.content}</p>

        <PrimarySectionLinks />
      </article>
    </PreBootOnly>
  );
}

export function ResumeSeoContent() {
  return (
    <PreBootOnly>
      <article className="sr-only">
        <header>
          <h1>{resumeContent.title}</h1>
          <p>{resumeContent.summary}</p>
          <p>
            <a href={resumeContent.pdfPath}>
              Download {resumeContent.fileName}
            </a>
          </p>
        </header>

        <section>
          <h2>Professional Experience</h2>
          {resumeContent.experience.map((item) => (
            <div key={item.company}>
              <h3>
                {item.company} — {item.role} ({item.period})
              </h3>
              <p>{item.summary}</p>
            </div>
          ))}
        </section>

        <section>
          <h2>Education</h2>
          <p>
            {resumeContent.education.degree} ({resumeContent.education.period}) —{' '}
            {resumeContent.education.honors}.
          </p>
        </section>

        <section>
          <h2>Technical Stack</h2>
          <ul>
            {resumeContent.skills.map((skill) => (
              <li key={skill.group}>
                {skill.group}: {skill.items}
              </li>
            ))}
          </ul>
        </section>

        <PrimarySectionLinks />
      </article>
    </PreBootOnly>
  );
}

export function ContactSeoContent() {
  return (
    <PreBootOnly>
      <article className="sr-only">
        <header>
          <h1>Contact Sofia Botechia Hernandes</h1>
        </header>

        <ul>
          <li>Phone: +55 (11) 94447-8200</li>
          <li>
            Email:{' '}
            <a href={`mailto:${SEO_CONFIG.author.email}`}>
              {SEO_CONFIG.author.email}
            </a>
          </li>
          <li>
            LinkedIn:{' '}
            <a href={SEO_CONFIG.author.linkedin} rel="noopener noreferrer">
              {SEO_CONFIG.author.linkedin}
            </a>
          </li>
          <li>
            Instagram:{' '}
            <a href={SEO_CONFIG.author.instagram} rel="noopener noreferrer">
              {SEO_CONFIG.author.instagram}
            </a>
          </li>
          <li>
            GitHub:{' '}
            <a href={SEO_CONFIG.author.github} rel="noopener noreferrer">
              {SEO_CONFIG.author.github}
            </a>
          </li>
        </ul>

        <PrimarySectionLinks />
      </article>
    </PreBootOnly>
  );
}

export function ProjectsShelfSeoContent() {
  return (
    <PreBootOnly>
      <article className="sr-only">
        <header>
          <h1>Projects — Sofia Botechia Hernandes</h1>
        </header>

        <ul>
          {portfolioProjects.map((project) => (
            <li key={project.id}>
              <h2>
                <a href={`/projects/${project.slug}`}>{project.title}</a>
              </h2>
              {project.headline && <p>{project.headline}</p>}
              <p>
                {project.category} · {project.year}
              </p>
              <p>{project.summaryParagraphs[0]}</p>
            </li>
          ))}
        </ul>

        <PrimarySectionLinks />
      </article>
    </PreBootOnly>
  );
}

export function ProjectDetailSeoContent({
  project,
}: {
  project: PortfolioProject;
}) {
  return (
    <PreBootOnly>
      <article className="sr-only">
        <header>
          <h1>{project.title}</h1>
          {project.headline && <p>{project.headline}</p>}
          <p>
            {project.category} · {project.year}
          </p>
          {project.summaryParagraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </header>

        {project.sections?.map((section, index) =>
          section.type === 'text' ? (
            <section key={index}>
              <h2>{section.heading}</h2>
              {section.lead && <p>{section.lead}</p>}
              {section.paragraphs.map((paragraph, pIndex) => (
                <p key={pIndex}>{paragraph}</p>
              ))}
            </section>
          ) : null,
        )}

        <section>
          <h2>Engineering Process</h2>
          <p>{project.process}</p>
        </section>

        <section>
          <h2>Capabilities &amp; Tags</h2>
          <ul>
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Project Details</h2>
          <dl>
            {project.credits.map((credit) => (
              <div key={credit.label}>
                <dt>{credit.label}</dt>
                <dd>{credit.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {project.links.length > 0 && (
          <section>
            <h2>Project Links</h2>
            <ul>
              {project.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} rel="noopener noreferrer">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <PrimarySectionLinks />
      </article>
    </PreBootOnly>
  );
}
