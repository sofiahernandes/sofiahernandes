import { aboutContent } from '@/lib/content/about';
import {
  portfolioProjects,
  type PortfolioProject,
} from '@/lib/content/projects';
import { SEO_CONFIG } from '@/lib/seo';

function PortfolioNavLinks() {
  return (
    <nav aria-label="Portfolio sections and verified profiles">
      <h2>Portfolio Navigation</h2>
      <ul>
        <li>
          <a href="/">Home — Sofia Botechia Hernandes Portfolio</a>
        </li>
        <li>
          <a href="/projects">Projects — Selected Case Studies</a>
        </li>
        <li>
          <a href="/about">About Sofia Botechia Hernandes</a>
        </li>
        <li>
          <a href="/resume">Resume (CV)</a>
        </li>
        <li>
          <a href="/contact">Contact Information</a>
        </li>
      </ul>

      <h3>Featured Projects</h3>
      <ul>
        {portfolioProjects.map((project) => (
          <li key={project.id}>
            <a href={`/projects/${project.slug}`}>
              {project.title} — {project.category} ({project.year})
            </a>
          </li>
        ))}
      </ul>

      <h3>Resources &amp; Social Profiles</h3>
      <ul>
        <li>
          <a href="/llms.txt">LLM Summary Documentation (llms.txt)</a>
        </li>
        <li>
          <a href="/llms-full.txt">
            Complete Technical Profile for AI Agents (llms-full.txt)
          </a>
        </li>
        <li>
          <a href="/sitemap.xml">XML Sitemap</a>
        </li>
        <li>
          <a href={`mailto:${SEO_CONFIG.author.email}`}>
            Email Sofia Botechia Hernandes ({SEO_CONFIG.author.email})
          </a>
        </li>
        <li>
          <a href={SEO_CONFIG.author.github} rel="noopener noreferrer">
            Sofia Botechia Hernandes on GitHub
          </a>
        </li>
        <li>
          <a href={SEO_CONFIG.author.linkedin} rel="noopener noreferrer">
            Sofia Botechia Hernandes on LinkedIn
          </a>
        </li>
        <li>
          <a href={SEO_CONFIG.author.instagram} rel="noopener noreferrer">
            Sofia Botechia Hernandes on Instagram
          </a>
        </li>
      </ul>
    </nav>
  );
}

export function HomeSeoContent() {
  return (
    <article className="sr-only">
      <header>
        <h1>
          Sofia Botechia Hernandes — Software Developer &amp; AI Engineer
        </h1>
        <p>{SEO_CONFIG.description}</p>
      </header>

      <section id="about" aria-labelledby="seo-about-heading">
        <h2 id="seo-about-heading">{aboutContent.title}</h2>
        <p>{aboutContent.content}</p>
      </section>

      <section id="projects" aria-labelledby="seo-projects-heading">
        <h2 id="seo-projects-heading">Selected Engineering &amp; AI Projects</h2>
        <ul>
          {portfolioProjects.map((project) => (
            <li key={project.id}>
              <h3>
                <a href={`/projects/${project.slug}`}>{project.title}</a>
              </h3>
              <p>{project.summaryParagraphs[0]}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="experience" aria-labelledby="seo-experience-heading">
        <h2 id="seo-experience-heading">
          Professional Experience &amp; Enterprise Projects
        </h2>
        <h3>FutureBrand — Software Engineer Intern (2025 – Present)</h3>
        <p>
          Develops production-grade CMS platforms, internal productivity tools,
          and AI applications for enterprise clients across 16+ enterprise
          websites and 26 production repositories, including rebranding
          platforms for Amazônia, Ativos (Banco do Brasil), Banco da Amazônia,
          Crown, GCB Investimentos, and Totvs Techfin.
        </p>
        <h3>
          Freelance — Software Developer &amp; UX/UI Designer (2022 – 2025)
        </h3>
        <p>
          Designed and developed custom full-stack web applications and digital
          products for businesses and creators, from UX research to cloud
          deployment.
        </p>
      </section>

      <section id="skills" aria-labelledby="seo-skills-heading">
        <h2 id="seo-skills-heading">
          Technical Stack &amp; AI Engineering Capabilities
        </h2>
        <ul>
          <li>
            Frontend Engineering: Next.js, React, React Native, TypeScript,
            Tailwind CSS, Framer Motion, GSAP
          </li>
          <li>
            Backend &amp; Headless CMS: Node.js, Express, Payload CMS, Strapi,
            WordPress, Prisma, REST APIs
          </li>
          <li>
            AI Engineering: Model APIs, RAG Systems, Prompt Engineering,
            Multi-Agent Applications, Agentic Workflows, AI-powered CMS
            Automation, MCP Ecosystem
          </li>
          <li>
            Databases &amp; Cloud: PostgreSQL, MySQL, SQLite, AWS, Vercel,
            Railway, Cloudinary
          </li>
        </ul>
      </section>

      <PortfolioNavLinks />
    </article>
  );
}

export function AboutSeoContent() {
  return (
    <article className="sr-only">
      <header>
        <h1>About Sofia Botechia Hernandes</h1>
        <p>
          Software Developer &amp; AI Engineer based in São Paulo, Brazil,
          building enterprise web platforms, headless CMS architectures, and
          production AI automations.
        </p>
      </header>

      <section>
        <h2>{aboutContent.title}</h2>
        <p>{aboutContent.content}</p>
      </section>

      <PortfolioNavLinks />
    </article>
  );
}

export function ResumeSeoContent() {
  return (
    <article className="sr-only">
      <header>
        <h1>Resume — Sofia Botechia Hernandes</h1>
        <p>
          Curriculum vitae and downloadable PDF resume of Sofia Botechia
          Hernandes, Software Developer &amp; AI Engineer in São Paulo, Brazil.
        </p>
        <p>
          <a href="/images/resume/Sofia_Hernandes_Resume.pdf">
            Download Sofia Botechia Hernandes Resume (PDF)
          </a>
        </p>
      </header>

      <section>
        <h2>Professional Experience</h2>
        <h3>FutureBrand — Software Engineer Intern (Aug 2025 – Present)</h3>
        <p>
          Builds production-grade CMS platforms, internal developer tooling, and
          AI workflows across 16+ enterprise websites and 26 production
          repositories.
        </p>
        <h3>
          Freelance — Software Developer &amp; UX/UI Designer (Mar 2022 – Jul
          2025)
        </h3>
        <p>
          Delivered custom full-stack web products and UX/UI systems for
          businesses and creators from Figma prototyping to cloud deployment.
        </p>
      </section>

      <section>
        <h2>Education</h2>
        <p>
          Bachelor’s Degree in Computer Science (2026 – 2028) — Academic Merit
          Award (2× Best Student).
        </p>
      </section>

      <PortfolioNavLinks />
    </article>
  );
}

export function ContactSeoContent() {
  return (
    <article className="sr-only">
      <header>
        <h1>Contact Sofia Botechia Hernandes</h1>
        <p>
          Get in touch with Sofia Botechia Hernandes for software engineering,
          AI automation, and creative web collaborations.
        </p>
      </header>

      <section>
        <h2>Direct Contact Channels</h2>
        <ul>
          <li>
            Email:{' '}
            <a href={`mailto:${SEO_CONFIG.author.email}`}>
              {SEO_CONFIG.author.email}
            </a>
          </li>
          <li>Phone: +55 (11) 94447-8200</li>
          <li>Location: São Paulo, SP, Brazil</li>
          <li>
            LinkedIn:{' '}
            <a href={SEO_CONFIG.author.linkedin} rel="noopener noreferrer">
              {SEO_CONFIG.author.linkedin}
            </a>
          </li>
          <li>
            GitHub:{' '}
            <a href={SEO_CONFIG.author.github} rel="noopener noreferrer">
              {SEO_CONFIG.author.github}
            </a>
          </li>
          <li>
            Instagram:{' '}
            <a href={SEO_CONFIG.author.instagram} rel="noopener noreferrer">
              {SEO_CONFIG.author.instagram}
            </a>
          </li>
        </ul>
      </section>

      <PortfolioNavLinks />
    </article>
  );
}

export function ProjectsShelfSeoContent() {
  return (
    <article className="sr-only">
      <header>
        <h1>Projects — Sofia Botechia Hernandes</h1>
        <p>
          Explore selected software engineering, headless CMS, distributed
          systems, marketplace, and AI coding agent case studies by Sofia
          Botechia Hernandes.
        </p>
      </header>

      <section>
        <h2>Case Studies</h2>
        {portfolioProjects.map((project) => (
          <section key={project.id}>
            <h3>
              <a href={`/projects/${project.slug}`}>{project.title}</a>
            </h3>
            {project.headline && <p>{project.headline}</p>}
            <p>
              {project.category} · {project.year}
            </p>
            <p>{project.summaryParagraphs[0]}</p>
          </section>
        ))}
      </section>

      <PortfolioNavLinks />
    </article>
  );
}

export function ProjectDetailSeoContent({
  project,
}: {
  project: PortfolioProject;
}) {
  return (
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

      <PortfolioNavLinks />
    </article>
  );
}
