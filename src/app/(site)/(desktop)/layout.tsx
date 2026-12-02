import type React from 'react';
import Desktop from '@/components/desktop';
import { PortfolioContentProvider } from '@/components/portfolio-content-context';
import { getPortfolioBundle } from '@/lib/cms/queries';

export default async function DesktopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const bundle = await getPortfolioBundle();

  return (
    <PortfolioContentProvider value={bundle}>
      <Desktop>{children}</Desktop>
    </PortfolioContentProvider>
  );
}
