'use client';

import type React from 'react';
import { createContext, useContext } from 'react';

const DesktopBootContext = createContext(false);

export function DesktopBootProvider({
  ready,
  children,
}: {
  ready: boolean;
  children: React.ReactNode;
}) {
  return (
    <DesktopBootContext.Provider value={ready}>
      {children}
    </DesktopBootContext.Provider>
  );
}

export function PreBootOnly({ children }: { children: React.ReactNode }) {
  const ready = useContext(DesktopBootContext);
  if (ready) return null;
  return <>{children}</>;
}
