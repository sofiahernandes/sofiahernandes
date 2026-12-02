'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import type { FinderPhotoData } from '@/lib/cms/types';
import { usePortfolioContent } from '@/components/portfolio-content-context';

function filterFinderImages(
  images: FinderPhotoData[],
  selectedFilter: string,
): FinderPhotoData[] {
  switch (selectedFilter) {
    case 'old':
      return images.filter((image) => image.group === 'old');
    case 'new':
      return images.filter((image) => image.group === 'new');
    case 'all':
    default:
      return images;
  }
}

function distributeIntoTwoColumns(
  images: FinderPhotoData[],
): [FinderPhotoData[], FinderPhotoData[]] {
  const columns: [FinderPhotoData[], FinderPhotoData[]] = [[], []];
  const heights: [number, number] = [0, 0];
  const breaks: [number[], number[]] = [[], []];
  const remaining = [...images];

  while (remaining.length > 0) {
    const targetCol = heights[0] <= heights[1] ? 0 : 1;
    const otherCol = targetCol === 0 ? 1 : 0;
    const currentHeight = heights[targetCol];
    const otherBreaks = breaks[otherCol];

    let pickIndex = remaining.findIndex((img) => {
      const relHeight = img.height / img.width;
      const nextBreak = currentHeight + relHeight;
      return !otherBreaks.some((b) => Math.abs(b - nextBreak) < 0.01);
    });

    if (pickIndex === -1) {
      pickIndex = 0;
    }

    const [picked] = remaining.splice(pickIndex, 1);
    const relHeight = picked.height / picked.width;

    columns[targetCol].push(picked);
    heights[targetCol] += relHeight;
    breaks[targetCol].push(heights[targetCol]);
  }

  return columns;
}

function FinderImageCard({ image }: { image: FinderPhotoData }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <figure
      className="group relative overflow-hidden rounded-xl bg-gray-100 shadow-sm"
      style={{ aspectRatio: `${image.width} / ${image.height}` }}
    >
      {!loaded && (
        <div
          aria-hidden="true"
          className="finder-skeleton absolute inset-0 rounded-xl"
        />
      )}
      <Image
        src={image.src}
        alt={image.alt || 'Gallery photo'}
        width={image.width}
        height={image.height}
        sizes="(max-width: 768px) 45vw, 340px"
        onLoad={() => setLoaded(true)}
        className={`block h-full w-full object-cover transition-opacity duration-200 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </figure>
  );
}

export default function Finder() {
  const { finderPhotos } = usePortfolioContent();
  const [selectedFilter] = useState('all');

  const images = useMemo(
    () => filterFinderImages(finderPhotos, selectedFilter),
    [finderPhotos, selectedFilter],
  );

  const [leftColumn, rightColumn] = useMemo(
    () => distributeIntoTwoColumns(images),
    [images],
  );

  return (
    <div className="h-full w-full overflow-y-auto bg-white p-3">
      <div className="grid grid-cols-2 items-start gap-3">
        {[leftColumn, rightColumn].map((column, colIndex) => (
          <div key={colIndex} className="flex flex-col gap-3">
            {column.map((image) => (
              <FinderImageCard key={image.id} image={image} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
