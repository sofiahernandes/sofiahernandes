'use client';

import Image from 'next/image';
import { usePortfolioContent } from '@/components/portfolio-content-context';

export default function HomeImage({ isActive }: { isActive?: boolean }) {
  const Heading = isActive ? 'h1' : 'h2';
  const { desktop, contactAndSeo } = usePortfolioContent();

  return (
    <div className="relative h-full w-full overflow-hidden bg-white">
      <div className="sr-only">
        <Heading>{desktop.homeWindow.srHeading}</Heading>
        <p>{contactAndSeo.description}</p>
      </div>
      <Image
        src={desktop.homeWindow.image.url}
        alt={desktop.homeWindow.image.alt}
        fill
        className="object-contain"
        priority
      />
    </div>
  );
}
