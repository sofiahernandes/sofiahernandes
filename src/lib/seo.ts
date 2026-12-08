import type { Metadata } from 'next';
import {
  FALLBACK_CONTACT_AND_SEO,
  FALLBACK_PROJECTS,
} from '@/lib/cms/fallbacks';
import type { ContactAndSeoData, PortfolioProject } from '@/lib/cms/types';

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://sofiabotechia.vercel.app/'
).replace(/\/+$/, '');

export function toAbsoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export function buildPageMetadata({
  seo = FALLBACK_CONTACT_AND_SEO,
  title,
  description,
  path,
  keywords,
  image,
  type = 'website',
}: {
  seo?: ContactAndSeoData;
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
  const fullTitle = title ? `${title} | ${seo.siteName}` : seo.title;
  const ogImageUrl = image
    ? toAbsoluteUrl(image.url)
    : toAbsoluteUrl(seo.ogImage.url);
  const ogImageAlt = image?.alt ?? seo.ogImage.alt;
  const ogImageWidth = image?.width ?? seo.ogImage.width;
  const ogImageHeight = image?.height ?? seo.ogImage.height;

  return {
    ...(title ? { title } : { title: { absolute: seo.title } }),
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type,
      url: canonicalUrl,
      siteName: seo.siteName,
      title: fullTitle,
      description,
      locale: seo.locale,
      alternateLocale: [...seo.alternateLocales],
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
      creator: seo.twitterCreator,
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

export function getPortfolioJsonLd(
  seo: ContactAndSeoData = FALLBACK_CONTACT_AND_SEO,
  projects: PortfolioProject[] = FALLBACK_PROJECTS,
) {
  const ogImageUrl = toAbsoluteUrl(seo.ogImage.url);
  const sameAs = seo.socialChannels
    .filter((channel) => channel.includeInJsonLd && channel.href)
    .map((channel) => channel.href);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: seo.siteName,
        alternateName: seo.shortName,
        description: seo.description,
        inLanguage: 'en-US',
        publisher: {
          '@id': `${SITE_URL}/#person`,
        },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/#profilepage`,
        url: `${SITE_URL}/`,
        name: seo.title,
        description: seo.description,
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
          url: ogImageUrl,
          contentUrl: ogImageUrl,
          width: seo.ogImage.width,
          height: seo.ogImage.height,
          caption: seo.ogImage.alt,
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
        name: seo.author.name,
        alternateName: seo.author.alternateName,
        givenName: seo.author.givenName,
        additionalName: seo.author.additionalName,
        familyName: seo.author.familyName,
        jobTitle: seo.author.role,
        description: seo.description,
        url: `${SITE_URL}/`,
        image: {
          '@id': `${SITE_URL}/#primaryimage`,
        },
        email: `mailto:${seo.email}`,
        telephone: seo.phoneSchema,
        address: {
          '@type': 'PostalAddress',
          addressLocality: seo.author.city,
          addressRegion: seo.author.region,
          addressCountry: seo.author.country,
        },
        worksFor: {
          '@type': 'Organization',
          name: seo.author.worksFor,
        },
        knowsLanguage: seo.author.languages.map((lang) => ({
          '@type': 'Language',
          name: lang.name,
          alternateName: lang.code,
        })),
        knowsAbout: seo.author.knowsAbout,
        sameAs,
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/#projects`,
        name: `Selected Engineering & AI Projects by ${seo.author.name}`,
        itemListElement: projects.map((project, index) => ({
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
  seo = FALLBACK_CONTACT_AND_SEO,
  path,
  name,
  description,
  pageType,
}: {
  seo?: ContactAndSeoData;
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
        name: `${name} | ${seo.siteName}`,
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

export function getProjectsCollectionJsonLd(
  seo: ContactAndSeoData = FALLBACK_CONTACT_AND_SEO,
  projects: PortfolioProject[] = FALLBACK_PROJECTS,
) {
  const url = toAbsoluteUrl('/projects');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${url}#webpage`,
        url,
        name: `Projects | ${seo.siteName}`,
        description: seo.projectsDescription,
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
        name: `Portfolio Projects by ${seo.author.name}`,
        numberOfItems: projects.length,
        itemListElement: projects.map((project, index) => ({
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
  const coverUrl = project.coverImage
    ? toAbsoluteUrl(project.coverImage)
    : undefined;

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
        ...(coverUrl ? { image: coverUrl } : {}),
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
