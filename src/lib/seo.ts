import type { Metadata } from 'next';
import {
  portfolioProjects,
  type PortfolioProject,
} from '@/lib/content/projects';

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://sofiab-portfolio.vercel.app'
).replace(/\/+$/, '');

export const SEO_CONFIG = {
  siteName: 'Sofia Botechia Hernandes',
  shortName: 'Sofia Botechia',
  title: 'Sofia Botechia Hernandes | Software Developer & AI Engineer',
  titleTemplate: '%s | Sofia Botechia Hernandes',
  description:
    'Portfolio of Sofia Botechia Hernandes, a Software Developer & AI Engineer in São Paulo building scalable web platforms, CMS architectures, and AI automations.',
  locale: 'en_US',
  alternateLocales: ['pt_BR'],
  author: {
    name: 'Sofia Botechia Hernandes',
    alternateName: 'Sofia Botechia',
    role: 'Software Developer & AI Engineer',
    email: 'sofiahernandes.dev@gmail.com',
    phone: '+55-11-94447-8200',
    location: {
      city: 'São Paulo',
      region: 'SP',
      country: 'BR',
      countryName: 'Brazil',
    },
    url: SITE_URL,
    github: 'https://github.com/sofiahernandes',
    linkedin: 'https://www.linkedin.com/in/sofiahernandes',
    instagram: 'https://www.instagram.com/sofiabotechia/',
  },
  ogImage: {
    url: `${SITE_URL}/images/og-image.png`,
    secureUrl: `${SITE_URL}/images/og-image.png`,
    width: 1200,
    height: 630,
    alt: 'Sofia Botechia Hernandes — Software Developer & AI Engineer interactive macOS desktop portfolio',
    type: 'image/png',
  },
  keywords: [
    'Sofia Botechia Hernandes',
    'Sofia Botechia',
    'Sofia Hernandes',
    'Software Developer',
    'Software Engineer',
    'AI Engineer',
    'Full-Stack Developer',
    'Next.js Developer',
    'React Developer',
    'TypeScript',
    'Payload CMS',
    'Strapi',
    'AI Automations',
    'Multi-Agent Systems',
    'RAG Systems',
    'Agentic Workflows',
    'São Paulo Software Engineer',
    'Brazil Software Developer',
  ],
} as const;

export function toAbsoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  image,
  type = 'website',
}: {
  title?: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: {
    url: string;
    alt: string;
    width?: number;
    height?: number;
  };
  type?: 'website' | 'article' | 'profile';
}): Metadata {
  const canonicalUrl = path === '/' ? `${SITE_URL}/` : toAbsoluteUrl(path);
  const fullTitle = title ? `${title} | ${SEO_CONFIG.siteName}` : SEO_CONFIG.title;
  const ogImageUrl = image ? toAbsoluteUrl(image.url) : SEO_CONFIG.ogImage.url;
  const ogImageAlt = image?.alt ?? SEO_CONFIG.ogImage.alt;
  const ogImageWidth = image?.width ?? SEO_CONFIG.ogImage.width;
  const ogImageHeight = image?.height ?? SEO_CONFIG.ogImage.height;

  return {
    ...(title ? { title } : { title: { absolute: SEO_CONFIG.title } }),
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type,
      url: canonicalUrl,
      siteName: SEO_CONFIG.siteName,
      title: fullTitle,
      description,
      locale: SEO_CONFIG.locale,
      alternateLocale: [...SEO_CONFIG.alternateLocales],
      images: [
        {
          url: ogImageUrl,
          secureUrl: ogImageUrl,
          width: ogImageWidth,
          height: ogImageHeight,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      creator: '@sofiabotechia',
      images: [
        {
          url: ogImageUrl,
          width: ogImageWidth,
          height: ogImageHeight,
          alt: ogImageAlt,
        },
      ],
    },
  };
}

export function getPortfolioJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SEO_CONFIG.siteName,
        alternateName: SEO_CONFIG.shortName,
        description: SEO_CONFIG.description,
        inLanguage: 'en-US',
        publisher: {
          '@id': `${SITE_URL}/#person`,
        },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/#profilepage`,
        url: `${SITE_URL}/`,
        name: SEO_CONFIG.title,
        description: SEO_CONFIG.description,
        inLanguage: 'en-US',
        isPartOf: {
          '@id': `${SITE_URL}/#website`,
        },
        about: {
          '@id': `${SITE_URL}/#person`,
        },
        mainEntity: {
          '@id': `${SITE_URL}/#person`,
        },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          '@id': `${SITE_URL}/#primaryimage`,
          url: SEO_CONFIG.ogImage.url,
          contentUrl: SEO_CONFIG.ogImage.url,
          width: SEO_CONFIG.ogImage.width,
          height: SEO_CONFIG.ogImage.height,
          caption: SEO_CONFIG.ogImage.alt,
        },
        breadcrumb: {
          '@id': `${SITE_URL}/#breadcrumb`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${SITE_URL}/#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_URL}/`,
          },
        ],
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: SEO_CONFIG.author.name,
        alternateName: SEO_CONFIG.author.alternateName,
        givenName: 'Sofia',
        additionalName: 'Botechia',
        familyName: 'Hernandes',
        jobTitle: SEO_CONFIG.author.role,
        description: SEO_CONFIG.description,
        url: `${SITE_URL}/`,
        image: {
          '@id': `${SITE_URL}/#primaryimage`,
        },
        email: `mailto:${SEO_CONFIG.author.email}`,
        telephone: SEO_CONFIG.author.phone,
        address: {
          '@type': 'PostalAddress',
          addressLocality: SEO_CONFIG.author.location.city,
          addressRegion: SEO_CONFIG.author.location.region,
          addressCountry: SEO_CONFIG.author.location.country,
        },
        worksFor: {
          '@type': 'Organization',
          name: 'FutureBrand',
        },
        knowsLanguage: [
          {
            '@type': 'Language',
            name: 'Portuguese',
            alternateName: 'pt',
          },
          {
            '@type': 'Language',
            name: 'English',
            alternateName: 'en',
          },
          {
            '@type': 'Language',
            name: 'Spanish',
            alternateName: 'es',
          },
        ],
        knowsAbout: [
          'Software Engineering',
          'Artificial Intelligence Engineering',
          'Next.js',
          'React',
          'React Native',
          'TypeScript',
          'Node.js',
          'Payload CMS',
          'Strapi',
          'WordPress',
          'Prisma',
          'PostgreSQL',
          'MySQL',
          'SQLite',
          'RAG Systems',
          'Multi-Agent Applications',
          'Agentic Workflows',
          'Prompt Engineering',
          'AWS Cloud Architecture',
        ],
        sameAs: [
          SEO_CONFIG.author.github,
          SEO_CONFIG.author.linkedin,
          SEO_CONFIG.author.instagram,
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/#projects`,
        name: 'Selected Engineering & AI Projects by Sofia Botechia Hernandes',
        itemListElement: portfolioProjects.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: project.title,
          url: toAbsoluteUrl(`/projects/${project.slug}`),
          description: project.summaryParagraphs[0],
        })),
      },
    ],
  };
}

export function getSubPageJsonLd({
  path,
  name,
  description,
  pageType,
}: {
  path: string;
  name: string;
  description: string;
  pageType: 'AboutPage' | 'ContactPage' | 'ProfilePage' | 'CollectionPage';
}) {
  const url = toAbsoluteUrl(path);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': pageType,
        '@id': `${url}#webpage`,
        url,
        name: `${name} | ${SEO_CONFIG.siteName}`,
        description,
        inLanguage: 'en-US',
        isPartOf: {
          '@id': `${SITE_URL}/#website`,
        },
        about: {
          '@id': `${SITE_URL}/#person`,
        },
        breadcrumb: {
          '@id': `${url}#breadcrumb`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name,
            item: url,
          },
        ],
      },
    ],
  };
}

export function getProjectsCollectionJsonLd() {
  const url = toAbsoluteUrl('/projects');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${url}#webpage`,
        url,
        name: `Projects | ${SEO_CONFIG.siteName}`,
        description:
          'Selected software engineering, headless CMS, distributed systems, and AI agent projects built by Sofia Botechia Hernandes.',
        inLanguage: 'en-US',
        isPartOf: {
          '@id': `${SITE_URL}/#website`,
        },
        about: {
          '@id': `${SITE_URL}/#person`,
        },
        mainEntity: {
          '@id': `${url}#itemlist`,
        },
        breadcrumb: {
          '@id': `${url}#breadcrumb`,
        },
      },
      {
        '@type': 'ItemList',
        '@id': `${url}#itemlist`,
        name: 'Portfolio Projects by Sofia Botechia Hernandes',
        numberOfItems: portfolioProjects.length,
        itemListElement: portfolioProjects.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: toAbsoluteUrl(`/projects/${project.slug}`),
          name: project.title,
          description: project.summaryParagraphs[0],
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Projects',
            item: url,
          },
        ],
      },
    ],
  };
}

export function getProjectCaseStudyJsonLd(project: PortfolioProject) {
  const url = toAbsoluteUrl(`/projects/${project.slug}`);
  const coverUrl = toAbsoluteUrl(project.coverImage);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        '@id': `${url}#project`,
        url,
        name: project.title,
        headline: project.headline || project.title,
        description: project.summaryParagraphs[0],
        genre: project.category,
        dateCreated: project.year,
        inLanguage: 'en-US',
        image: coverUrl,
        keywords: project.tags.join(', '),
        creator: {
          '@id': `${SITE_URL}/#person`,
        },
        author: {
          '@id': `${SITE_URL}/#person`,
        },
        isPartOf: {
          '@id': `${SITE_URL}/#website`,
        },
        sameAs: project.links.map((link) => link.href),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Projects',
            item: toAbsoluteUrl('/projects'),
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: project.title,
            item: url,
          },
        ],
      },
    ],
  };
}
