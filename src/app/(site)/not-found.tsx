import type { Metadata } from 'next';
import Link from 'next/link';
import { getContactAndSeo } from '@/lib/cms/queries';

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getContactAndSeo();
  return {
    title: 'Page Not Found',
    description: seo.notFound.description,
    robots: {
      index: false,
      follow: true,
    },
  };
}

export default async function SiteNotFound() {
  const seo = await getContactAndSeo();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-6 text-center text-black">
      <h1 className="text-4xl font-extrabold tracking-tight">
        {seo.notFound.heading}
      </h1>
      <p className="mt-3 max-w-md text-sm text-gray-500">
        {seo.notFound.description}
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center rounded-sm bg-black px-6 py-2 text-sm font-medium text-white transition-opacity hover:opacity-50"
      >
        {seo.notFound.ctaLabel}
      </Link>
    </main>
  );
}
