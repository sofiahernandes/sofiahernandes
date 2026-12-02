'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import type { PortfolioProject } from '@/lib/cms/types';
import { usePortfolioContent } from '@/components/portfolio-content-context';
import { ProjectsShelfView } from '@/components/projects-window';
import Resume from '@/components/resume';
import BackIcon from '../../public/images/previous-icon.svg?component';
import NextIcon from '../../public/images/next-icon.svg?component';
import PlayIcon from '../../public/images/play-icon.svg?component';

type ClothingType = 'top' | 'bottom';
type SelectedClothes = Record<ClothingType, string | null>;

function AboutFolderWindow({ isActive }: { isActive?: boolean }) {
  const Heading = isActive ? 'h1' : 'h2';
  const { about } = usePortfolioContent();
  const clothes = about.wardrobe;

  const defaultTop =
    clothes.find((item) => item.type === 'top' && item.isDefault)?.src ??
    clothes.find((item) => item.type === 'top')?.src ??
    null;
  const defaultBottom =
    clothes.find((item) => item.type === 'bottom' && item.isDefault)?.src ??
    clothes.find((item) => item.type === 'bottom')?.src ??
    null;

  const [startIndex, setStartIndex] = useState(0);
  const [selectedClothes, setSelectedClothes] = useState<SelectedClothes>({
    top: defaultTop,
    bottom: defaultBottom,
  });

  const visibleClothes = useMemo(() => {
    if (clothes.length === 0) return [];
    const count = Math.min(3, clothes.length);
    return Array.from(
      { length: count },
      (_, offset) => clothes[(startIndex + offset) % clothes.length],
    );
  }, [clothes, startIndex]);

  const cycleClothes = (direction: 1 | -1) => {
    if (clothes.length === 0) return;
    setStartIndex(
      (current) => (current + direction + clothes.length) % clothes.length,
    );
  };

  const setClothing = (type: ClothingType, src: string | null) => {
    setSelectedClothes((current) => ({
      ...current,
      [type]: src,
    }));
  };

  const selectedTop = clothes.find((item) => item.src === selectedClothes.top);
  const selectedBottom = clothes.find(
    (item) => item.src === selectedClothes.bottom,
  );
  const highlightedItem = visibleClothes[1] ?? visibleClothes[0];

  return (
    <section className="relative h-full overflow-hidden bg-[#f7f3f0]">
      <div className="desktop-folder-border pointer-events-none absolute inset-y-0 left-0 w-12 md:w-20">
        <Image
          src={about.borderImage.url}
          alt=""
          fill
          sizes="80px"
          className="object-cover object-left"
          priority
        />
      </div>
      <div className="desktop-folder-border pointer-events-none absolute inset-y-0 right-0 w-12 md:w-20">
        <Image
          src={about.borderImage.url}
          alt=""
          fill
          sizes="80px"
          className="object-cover object-right"
          priority
        />
      </div>

      <div className="desktop-folder-layout mx-auto grid h-full max-w-full grid-cols-1 gap-6 overflow-y-auto overflow-x-hidden px-14 py-6 md:min-h-0 md:grid-cols-[minmax(0,1.3fr)_minmax(300px,1.3fr)] md:grid-rows-[minmax(0,1.3fr)] md:gap-8 md:overflow-hidden md:px-24">
        <article className="desktop-folder-article min-h-0 self-center md:flex md:flex-col md:overflow-hidden md:self-stretch">
          <Heading className="text-3xl font-extrabold text-balance">
            {about.title}
          </Heading>

          <div className="desktop-folder-scroll-region relative min-h-0 md:flex-1">
            <div className="scrollbar-none h-full overflow-y-auto text-sm text-[#352924]">
              <p
                key={about.content}
                className="my-4 whitespace-pre-line text-balance"
              >
                {about.content}
              </p>
            </div>
            <div className="pointer-events-none absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-[#f7f3f0] to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-4 bg-gradient-to-t from-[#f7f3f0] to-transparent" />
          </div>
        </article>

        <aside className="relative h-full overflow-hidden rounded-sm bg-[#D8C8BF]">
          <div className="absolute inset-0 flex items-end justify-center overflow-hidden">
            <div className="relative h-full aspect-[382/1300] origin-bottom scale-[0.95] select-none pointer-events-none">
              <Image
                src={about.characterImage.url}
                alt={about.characterAlt}
                fill
                className="object-contain select-none pointer-events-none"
                priority
              />
              {selectedTop && (
                <div className="absolute left-1/2 top-[18%] h-[28%] -translate-x-1/2">
                  <Image
                    src={selectedTop.src}
                    alt={selectedTop.label}
                    width={selectedTop.width}
                    height={selectedTop.height}
                    className="h-full w-auto max-w-none object-contain select-none pointer-events-none"
                    priority
                  />
                </div>
              )}
              {selectedBottom && (
                <div className="absolute left-1/2 top-[44%] h-[59%] -translate-x-1/2">
                  <Image
                    src={selectedBottom.src}
                    alt={selectedBottom.label}
                    width={selectedBottom.width}
                    height={selectedBottom.height}
                    className="h-full w-auto max-w-none object-contain mr-[0.3rem] select-none pointer-events-none"
                    priority
                  />
                </div>
              )}
            </div>
          </div>

          {visibleClothes.length > 0 && (
            <div className="absolute inset-x-1 md:inset-x-2 bottom-2 z-10 grid gap-1 md:gap-2">
              <div className="grid grid-cols-3 gap-1 md:gap-1.5">
                {visibleClothes.map((item) => {
                  const selected = selectedClothes[item.type] === item.src;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setClothing(item.type, item.src)}
                      className={`group rounded-sm md:p-1 ${
                        selected
                          ? 'glass-highlight'
                          : 'glass hover:glass-highlight'
                      }`}
                      aria-pressed={selected}
                    >
                      <div className="relative mx-auto aspect-[5/3.5] w-full max-w-[9rem]">
                        <Image
                          src={item.src}
                          alt={item.label}
                          fill
                          sizes="(max-width: 1024px) 25vw, 12vw"
                          className="object-contain"
                          priority
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-3 gap-1 md:gap-2">
                <button
                  type="button"
                  onClick={() => cycleClothes(-1)}
                  className="flex justify-center items-center glass hover:glass-highlight rounded-sm px-6 py-2"
                  aria-label="Show previous clothes"
                >
                  <BackIcon className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    highlightedItem &&
                    setClothing(highlightedItem.type, highlightedItem.src)
                  }
                  className="flex justify-center items-center glass hover:glass-highlight rounded-sm px-6 py-2"
                  aria-label="Select highlighted clothing item"
                >
                  <PlayIcon className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => cycleClothes(1)}
                  className="flex justify-center items-center glass hover:glass-highlight rounded-sm px-6 py-2"
                  aria-label="Show next clothes"
                >
                  <NextIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}

export default function FolderWindow({
  title,
  isActive,
  onSelectProject,
}: {
  title?: string;
  isActive?: boolean;
  onSelectProject?: (project: PortfolioProject) => void;
}) {
  const { desktop } = usePortfolioContent();

  if (title === desktop.folderLabels.about || title === 'About') {
    return <AboutFolderWindow isActive={isActive} />;
  }
  if (title === desktop.folderLabels.resume || title === 'Resume') {
    return <Resume isActive={isActive} />;
  }
  if (title === desktop.folderLabels.projects || title === 'Projects') {
    return (
      <ProjectsShelfView
        isActive={isActive}
        onSelectProject={(project) => onSelectProject?.(project)}
      />
    );
  }

  return <div className="h-full w-full bg-white p-5 text-sm" />;
}
