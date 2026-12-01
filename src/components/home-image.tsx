'use client';

import Image from 'next/image';
import { SEO_CONFIG } from '@/lib/seo';

export default function HomeImage({ isActive }: { isActive?: boolean }) {
  const Heading = isActive ? 'h1' : 'h2';

  return (
    <div className="relative h-full w-full overflow-hidden bg-white">
      <div className="sr-only">
        <Heading>
          Sofia Botechia Hernandes — Software Developer &amp; AI Engineer
        </Heading>
        <p>{SEO_CONFIG.description}</p>
      </div>
      <Image
        src="/images/home.png"
        alt="Sofia Botechia Hernandes — Software Developer and AI Engineer portfolio cover"
        fill
        className="object-contain"
        priority
      />
    </div>
  );
}
