import { PreBootOnly } from '@/components/desktop-boot-context';
import type {
  AboutContentData,
  ContactAndSeoData,
  DesktopSettingsData,
  PortfolioProject,
  ResumeContentData,
} from '@/lib/cms/types';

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

export function HomeSeoContent({
  desktop,
  seo,
  projects,
}: {
  desktop: DesktopSettingsData;
  seo: ContactAndSeoData;
  projects: PortfolioProject[];
}) {
  return (
    <PreBootOnly>
      <article className="sr-only">
        <header>
          <h1>{desktop.homeWindow.srHeading}</h1>
          <p>{seo.description}</p>
        </header>

        <PrimarySectionLinks />

        <section aria-labelledby="home-projects-heading">
          <h2 id="home-projects-heading">Selected Projects</h2>
          <ul>
            {projects.map((project) => (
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

export function AboutSeoContent({ about }: { about: AboutContentData }) {
  return (
    <PreBootOnly>
      <article className="sr-only">
        <header>
          <h1>{about.title}</h1>
        </header>

        {about.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}

        <PrimarySectionLinks />
      </article>
    </PreBootOnly>
  );
}

export function ResumeSeoContent({ resume }: { resume: ResumeContentData }) {
  return (
    <PreBootOnly>
      <article className="sr-only">
        <header>
          <h1>{resume.title}</h1>
          <p>{resume.summary}</p>
          <p>
            <a href={resume.pdfUrl}>Download {resume.displayFileName}</a>
          </p>
        </header>

        <section>
          <h2>Professional Experience</h2>
          {resume.experience.map((item) => (
            <div key={`${item.company}-${item.period}`}>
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
            {resume.education.degree} ({resume.education.period})
            {resume.education.honors ? ` — ${resume.education.honors}.` : '.'}
          </p>
        </section>

        <section>
          <h2>Technical Stack</h2>
          <ul>
            {resume.skills.map((skill) => (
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

export function ContactSeoContent({ seo }: { seo: ContactAndSeoData }) {
  return (
    <PreBootOnly>
      <article className="sr-only">
        <header>
          <h1>{seo.contactHeading}</h1>
        </header>

        <ul>
          {seo.phoneDisplay && (
            <li>
              {seo.phoneLabel}: {seo.phoneDisplay}
            </li>
          )}
          <li>
            {seo.emailLabel}:{' '}
            <a href={`mailto:${seo.email}`}>{seo.email}</a>
          </li>
          {seo.socialChannels.map((channel) => (
            <li key={`${channel.label}-${channel.href}`}>
              {channel.label}:{' '}
              <a href={channel.href} rel="noopener noreferrer">
                {channel.displayText}
              </a>
            </li>
          ))}
        </ul>

        <PrimarySectionLinks />
      </article>
    </PreBootOnly>
  );
}

export function ProjectsShelfSeoContent({
  seo,
  projects,
}: {
  seo: ContactAndSeoData;
  projects: PortfolioProject[];
}) {
  return (
    <PreBootOnly>
      <article className="sr-only">
        <header>
          <h1>Projects — {seo.siteName}</h1>
        </header>

        <ul>
          {projects.map((project) => (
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
