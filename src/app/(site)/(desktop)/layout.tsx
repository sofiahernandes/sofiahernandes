import type React from 'react';
import Desktop from '@/components/desktop';

export default function DesktopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
      <Desktop />
    </>
  );
}
