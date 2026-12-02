import type { Metadata, Viewport } from 'next';
import '@/styles/globals.css';
import type React from 'react';
import { dmSans } from '@/app/fonts';
import { getContactAndSeo, getProjects } from '@/lib/cms/queries';
import { getPortfolioJsonLd, SITE_URL, toAbsoluteUrl } from '@/lib/seo';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
  colorScheme: 'light',
};

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getContactAndSeo();
  const ogUrl = toAbsoluteUrl(seo.ogImage.url);

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: seo.title,
      template: seo.titleTemplate,
    },
    description: seo.description,
    applicationName: seo.siteName,
    authors: [{ name: seo.author.name, url: `${SITE_URL}/` }],
    creator: seo.author.name,
    publisher: seo.author.name,
    keywords: [...seo.keywords],
    category: 'technology',
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      type: 'website',
      url: `${SITE_URL}/`,
      siteName: seo.siteName,
      title: seo.title,
      description: seo.description,
      locale: seo.locale,
      alternateLocale: [...seo.alternateLocales],
      images: [
        {
          url: ogUrl,
          secureUrl: ogUrl,
          width: seo.ogImage.width,
          height: seo.ogImage.height,
          alt: seo.ogImage.alt,
          type: seo.ogImage.type,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
      creator: seo.twitterCreator,
      images: [
        {
          url: ogUrl,
          width: seo.ogImage.width,
          height: seo.ogImage.height,
          alt: seo.ogImage.alt,
        },
      ],
    },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: '48x48', type: 'image/x-icon' },
        { url: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' },
        { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
      shortcut: ['/favicon.ico'],
      apple: [
        { url: '/apple-touch.png', sizes: '180x180', type: 'image/png' },
      ],
    },
    manifest: '/manifest.webmanifest',
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
  };
}

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [seo, projects] = await Promise.all([
    getContactAndSeo(),
    getProjects(),
  ]);
  const jsonLd = getPortfolioJsonLd(seo, projects);

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`blue font-sans scroll-auto ${dmSans.className}`}
    >
      <head>
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="LLM Summary"
        />
        <link
          rel="alternate"
          type="text/plain"
          href="/llms-full.txt"
          title="LLM Full Profile"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`min-h-screen overflow-x-clip overflow-y-auto p-0! m-0! bg-background font-sans antialiased ${dmSans.className}`}
        style={{
          padding: 0,
          margin: 0,
        }}
      >
        {children}
      </body>
    </html>
  );
}
