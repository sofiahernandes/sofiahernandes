'use client';

import type React from 'react';
import { createContext, useContext } from 'react';
import type { PortfolioContentBundle } from '@/lib/cms/types';

const PortfolioContentContext = createContext<PortfolioContentBundle | null>(
  null,
);

export function PortfolioContentProvider({
  value,
  children,
}: {
  value: PortfolioContentBundle;
  children: React.ReactNode;
}) {
  return (
    <PortfolioContentContext.Provider value={value}>
      {children}
    </PortfolioContentContext.Provider>
  );
}

export function usePortfolioContent(): PortfolioContentBundle {
  const ctx = useContext(PortfolioContentContext);
  if (!ctx) {
    throw new Error(
      'usePortfolioContent must be used inside PortfolioContentProvider.',
    );
  }
  return ctx;
}
