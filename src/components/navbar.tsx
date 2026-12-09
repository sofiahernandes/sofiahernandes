'use client';

import Image from 'next/image';
import { isPlainLeftClick } from '@/lib/desktop-routes';
import { usePortfolioContent } from '@/components/portfolio-content-context';

interface NavbarProps {
  onNavigateHome?: () => void;
}

export default function Navbar({ onNavigateHome }: NavbarProps) {
  const { desktop } = usePortfolioContent();

  const formattedDatetime = new Intl.DateTimeFormat('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
    .format(new Date())
    .replace(/,/g, '');

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-8 bg-white backdrop-blur-md select-none">
      <div className="flex h-full items-center justify-between px-6 text-sm">
        <div className="flex items-center gap-5">
          <a
            href="/"
            aria-label={desktop.navbar.homeAriaLabel}
            className="transition-all duration-200 hover:opacity-50"
            onClick={(e) => {
              if (!onNavigateHome || !isPlainLeftClick(e)) return;
              e.preventDefault();
              onNavigateHome();
            }}
          >
            <Image
              src={desktop.navbar.logo.url}
              alt={desktop.navbar.logo.alt}
              width={20}
              height={20}
              className="h-5 w-5"
              priority
            />
          </a>

          <nav className="desktop-menu hidden md:flex gap-5">
            {desktop.navbar.menuItems.map((label, index) => (
              <span key={`${label}-${index}`}>{label}</span>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <span>{formattedDatetime}</span>
        </div>
      </div>
    </header>
  );
}
