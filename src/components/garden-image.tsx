'use client';

import Image from 'next/image';
import { usePortfolioContent } from '@/components/portfolio-content-context';

export default function GardenImage() {
  const { desktop } = usePortfolioContent();

  return (
    <div className="relative h-full w-full overflow-hidden bg-white">
      <Image
        src={desktop.gardenWindow.image.url}
        alt={desktop.gardenWindow.image.alt}
        fill
        className="object-cover"
        priority
      />
    </div>
  );
}
