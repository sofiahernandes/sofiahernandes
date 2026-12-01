'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type React from 'react';
import Image from 'next/image';
import Window, { AppWindow } from '@/components/window';
import { DesktopBootProvider } from '@/components/desktop-boot-context';
import Navbar from './navbar';
import Dock, { AppConfig } from './dock';
import {
  clampDesktopWindow,
  getDesktopViewport,
  getDesktopWorkArea,
  isCompactDesktopViewport,
} from '@/lib/desktop-viewport';
import {
  DESKTOP_FOLDER_ROUTES,
  formatDocumentTitle,
  isPlainLeftClick,
  normalizeDesktopPath,
  resolveDesktopRoute,
  resolveRouteForWindow,
} from '@/lib/desktop-routes';
import type { PortfolioProject } from '@/lib/content/projects';

const appsConfig: AppConfig[] = [
  {
    id: 'finder',
    name: 'Finder',
    src: '/images/finder.png',
    component: 'Finder',
    active: false,
  },
  {
    id: 'terminal',
    name: 'Terminal',
    src: '/images/terminal.png',
    component: 'Terminal',
    active: false,
  },
  {
    id: 'email',
    name: 'Email',
    src: '/images/email.png',
    component: 'Email',
    active: false,
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    src: '/images/linkedin.png',
    component: 'LinkedIn',
    active: false,
  },
  {
    id: 'instagram',
    name: 'Instagram',
    src: '/images/instagram.png',
    component: 'Instagram',
    active: false,
  },
  {
    id: 'github',
    name: 'GitHub',
    src: '/images/github.png',
    component: 'Github',
    active: false,
  },
];

const bootImages = [
  '/images/home.png',
  '/images/garden.png',
  '/images/folder.png',
];

const aboutImages = [
  '/images/border.png',
  '/images/character.png',
  '/images/clothes/shirt-1.png',
  '/images/clothes/shirt-2.png',
  '/images/clothes/shirt-3.png',
  '/images/clothes/pants-1.png',
  '/images/clothes/pants-2.png',
];

type HistorySyncMode = 'push' | 'replace' | 'none';

function syncBrowserUrl(
  path: string,
  documentTitle: string,
  mode: HistorySyncMode,
) {
  if (typeof window === 'undefined') return;
  document.title = documentTitle;
  if (mode === 'none') return;

  const targetPath = normalizeDesktopPath(path);
  const currentPath = normalizeDesktopPath(window.location.pathname);
  if (currentPath === targetPath) return;

  if (mode === 'push') {
    window.history.pushState({ desktopPath: targetPath }, '', targetPath);
  } else {
    window.history.replaceState({ desktopPath: targetPath }, '', targetPath);
  }
}

function buildBaseDesktopWindows(): { garden: AppWindow; home: AppWindow } {
  const { width: winWidth, height: winHeight } = getDesktopViewport();
  const mobile = isCompactDesktopViewport();
  const workArea = getDesktopWorkArea();
  const aspectRatio = 2700 / 1539;
  const gardenAspectRatio = 1175 / 940;
  const chromeHeight = 28;
  const maxWindowWidth = Math.max(320, winWidth - (mobile ? 16 : 200));
  const maxWindowHeight = Math.max(220, workArea.height);
  const maxContentWidth = maxWindowWidth;
  const maxContentHeight = maxWindowHeight - chromeHeight;
  const homeMaxContentHeight = maxContentHeight * (mobile ? 0.9 : 0.95);
  const width = Math.min(maxContentWidth, homeMaxContentHeight * aspectRatio);
  const height = width / aspectRatio + chromeHeight;
  const gardenMaxContentHeight = Math.max(
    260,
    (workArea.height - chromeHeight) * (mobile ? 1.2 : 1.1),
  );
  const gardenContentWidth = Math.min(
    width * (mobile ? 0.7 : 0.65),
    gardenMaxContentHeight * gardenAspectRatio,
  );
  const gardenSize = {
    width: gardenContentWidth,
    height: gardenContentWidth / gardenAspectRatio + chromeHeight,
  };
  const homeWindow = clampDesktopWindow(
    {
      x: mobile ? (winWidth - width) / 2 : winWidth - width - 24,
      y: mobile ? 40 : (winHeight - height) / 2.5,
    },
    { width, height },
  );
  const homeLift = Math.min(height * 0.1, mobile ? 40 : 72);
  const { position, size } = clampDesktopWindow(
    {
      x: homeWindow.position.x,
      y: homeWindow.position.y - homeLift,
    },
    homeWindow.size,
  );
  const gardenOffset = {
    x: Math.min(width * 0.1, mobile ? 50 : 150),
    y: Math.min(height * 0.74, mobile ? 184 : 324),
  };
  const gardenWindow = clampDesktopWindow(
    {
      x: position.x - gardenOffset.x,
      y: position.y + gardenOffset.y,
    },
    gardenSize,
  );

  return {
    garden: {
      id: 'garden',
      title: 'Garden',
      component: 'Garden',
      position: gardenWindow.position,
      size: gardenWindow.size,
      innerWidth: winWidth,
      innerHeight: winHeight,
    },
    home: {
      id: 'home',
      title: 'Home',
      component: 'Home',
      position,
      size,
      innerWidth: winWidth,
      innerHeight: winHeight,
    },
  };
}

function buildFolderWindow(title: string, id: string): AppWindow {
  const { width: winWidth, height: winHeight } = getDesktopViewport();
  const mobile = isCompactDesktopViewport();
  const isAbout = title === 'About';
  const isResume = title === 'Resume';
  const isProjects = title === 'Projects';
  const workArea = getDesktopWorkArea();
  const chromeHeight = 28;
  const sideMargin = mobile ? 8 : 16;

  const width = isAbout
    ? (() => {
        const maxWindowWidth = Math.min(
          workArea.width,
          Math.max(320, winWidth - sideMargin * 2),
        );

        return Math.min(maxWindowWidth, Math.max(520, winWidth * 0.72));
      })()
    : isProjects
      ? Math.min(
          workArea.width,
          mobile
            ? winWidth * 0.94
            : Math.max(620, Math.min(860, winWidth * 0.62)),
        )
      : isResume
        ? Math.min(
            workArea.width,
            mobile
              ? winWidth
              : Math.max(600, Math.min(780, winWidth * 0.6)),
          )
        : mobile
          ? winWidth * 0.9
          : Math.min(520, Math.max(320, winWidth * 0.34), workArea.width);

  const height = isAbout
    ? Math.min(workArea.height, width / (2700 / 1540) + chromeHeight)
    : isProjects
      ? Math.min(
          workArea.height,
          mobile ? winHeight * 0.72 : Math.max(360, Math.min(440, winHeight * 0.5)),
        )
      : isResume
        ? Math.min(
            workArea.height,
            mobile ? winHeight * 0.75 : Math.max(480, winHeight * 0.78),
          )
        : mobile
          ? winHeight * 0.7
          : Math.min(360, Math.max(240, winHeight * 0.3), workArea.height);

  const { position, size } = clampDesktopWindow(
    {
      x:
        isAbout || isResume || isProjects
          ? (winWidth - width) / 2
          : mobile
            ? (winWidth - width) / 2
            : winWidth * 0.28,
      y:
        isAbout || isResume || isProjects
          ? (winHeight - height) / 2
          : mobile
            ? (winHeight - height) / 2
            : winHeight * 0.2,
    },
    { width, height },
  );

  return {
    id,
    title,
    component:
      title === 'Contact'
        ? 'Contact'
        : title === 'Resume'
          ? 'Resume'
          : title === 'Projects'
            ? 'Projects'
            : 'Folder',
    position,
    size,
    innerWidth: winWidth,
    innerHeight: winHeight,
  };
}

function buildProjectDetailWindow(project: PortfolioProject): AppWindow {
  const { width: winWidth, height: winHeight } = getDesktopViewport();
  const fullPosition = { x: 0, y: 32 };
  const fullSize = { width: winWidth, height: Math.max(200, winHeight - 32) };

  return {
    id: 'project-detail',
    title: `Projects — ${project.title}`,
    component: 'Projects',
    projectSlug: project.slug,
    initialMaximized: true,
    position: fullPosition,
    size: fullSize,
    innerWidth: winWidth,
    innerHeight: winHeight,
  };
}

const Desktop = ({ children }: { children?: React.ReactNode }) => {
  const [openWindows, setOpenWindows] = useState<AppWindow[]>([]);
  const [focusStack, setFocusStack] = useState<string[]>([]);
  const [activeWindowId, setActiveWindowId] = useState<string | null>(null);
  const [desktopChromeReady, setDesktopChromeReady] = useState(false);
  const [desktopBootReady, setDesktopBootReady] = useState(false);

  const desktopRef = useRef<HTMLDivElement>(null);
  const openedHomeRef = useRef(false);
  const preloadPromisesRef = useRef(new Map<string, Promise<void>>());
  const openWindowsRef = useRef<AppWindow[]>([]);
  const focusStackRef = useRef<string[]>([]);
  const activeWindowIdRef = useRef<string | null>(null);

  const commitWindowState = useCallback(
    (
      nextWindows: AppWindow[],
      nextStack: string[],
      nextActiveId: string | null,
    ) => {
      openWindowsRef.current = nextWindows;
      focusStackRef.current = nextStack;
      activeWindowIdRef.current = nextActiveId;
      setOpenWindows(nextWindows);
      setFocusStack(nextStack);
      setActiveWindowId(nextActiveId);
    },
    [],
  );

  const preloadImages = useCallback((group: string, sources: string[]) => {
    const existingPreload = preloadPromisesRef.current.get(group);
    if (existingPreload) return existingPreload;

    const preload = Promise.all(
      sources.map(
        (src) =>
          new Promise<void>((resolve) => {
            const image = new globalThis.Image();
            image.onload = () => resolve();
            image.onerror = () => resolve();
            image.src = src;
          }),
      ),
    ).then(() => undefined);

    preloadPromisesRef.current.set(group, preload);
    return preload;
  }, []);

  const focusWindow = useCallback(
    (id: string, historyMode: HistorySyncMode = 'replace') => {
      const targetWindow = openWindowsRef.current.find((w) => w.id === id);
      if (!targetWindow) return;

      const nextStack = [
        ...focusStackRef.current.filter((item) => item !== id),
        id,
      ];
      commitWindowState(openWindowsRef.current, nextStack, id);

      const route = resolveRouteForWindow(targetWindow);
      syncBrowserUrl(route.path, route.documentTitle, historyMode);
    },
    [commitWindowState],
  );

  const closeWindow = useCallback(
    (id: string, historyMode: HistorySyncMode = 'replace') => {
      const nextWindows = openWindowsRef.current.filter((w) => w.id !== id);
      const nextStack = focusStackRef.current.filter((item) => item !== id);

      let nextActiveId = activeWindowIdRef.current;
      if (nextActiveId === id) {
        nextActiveId =
          nextStack.length > 0 ? nextStack[nextStack.length - 1] : null;
      }

      commitWindowState(nextWindows, nextStack, nextActiveId);

      if (nextActiveId) {
        const nextActiveWindow = nextWindows.find((w) => w.id === nextActiveId);
        if (nextActiveWindow) {
          const route = resolveRouteForWindow(nextActiveWindow);
          syncBrowserUrl(route.path, route.documentTitle, historyMode);
          return;
        }
      }

      syncBrowserUrl('/', formatDocumentTitle(), historyMode);
    },
    [commitWindowState],
  );

  const handleDesktopClick = (e: React.MouseEvent) => {
    if (e.target === desktopRef.current) {
      commitWindowState(openWindowsRef.current, focusStackRef.current, null);
      syncBrowserUrl('/', formatDocumentTitle(), 'replace');
    }
  };

  const openOrFocusAppWindow = useCallback(
    (app: AppWindow, historyMode: HistorySyncMode) => {
      const exists = openWindowsRef.current.some((w) => w.id === app.id);
      const nextWindows = exists
        ? openWindowsRef.current.map((w) => (w.id === app.id ? app : w))
        : [...openWindowsRef.current, app];
      const nextStack = [
        ...focusStackRef.current.filter((item) => item !== app.id),
        app.id,
      ];

      commitWindowState(nextWindows, nextStack, app.id);
      const route = resolveRouteForWindow(app);
      syncBrowserUrl(route.path, route.documentTitle, historyMode);
    },
    [commitWindowState],
  );

  const handleLaunchApp = useCallback(
    (appConfig: AppConfig) => {
      const existingWindow = openWindowsRef.current.find(
        (w) => w.id === appConfig.id,
      );
      if (existingWindow) {
        focusWindow(appConfig.id, 'replace');
        return;
      }

      const { width: winWidth, height: winHeight } = getDesktopViewport();
      const isMobile = isCompactDesktopViewport();
      const workArea = getDesktopWorkArea();
      const width = Math.min(isMobile ? winWidth * 0.9 : 700, workArea.width);
      const height = Math.min(
        isMobile ? winHeight * 0.7 : 500,
        workArea.height,
      );

      const { position, size } = clampDesktopWindow(
        {
          x: (winWidth - width) / 2,
          y: (winHeight - height) / 2,
        },
        { width, height },
      );

      openOrFocusAppWindow(
        {
          id: appConfig.id,
          title: appConfig.name,
          component: appConfig.component,
          position,
          size,
          innerWidth: winWidth,
          innerHeight: winHeight,
        },
        'replace',
      );
    },
    [focusWindow, openOrFocusAppWindow],
  );

  const handleOpenFolder = useCallback(
    (title: string, id: string, historyMode: HistorySyncMode = 'push') => {
      const existingWindow = openWindowsRef.current.find((w) => w.id === id);
      if (existingWindow) {
        focusWindow(id, historyMode);
        return;
      }

      if (title === 'About') void preloadImages('about', aboutImages);

      const folderWindow = buildFolderWindow(title, id);
      openOrFocusAppWindow(folderWindow, historyMode);
    },
    [focusWindow, openOrFocusAppWindow, preloadImages],
  );

  const handleOpenProjectDetail = useCallback(
    (project: PortfolioProject, historyMode: HistorySyncMode = 'push') => {
      const nextWindow = buildProjectDetailWindow(project);
      openOrFocusAppWindow(nextWindow, historyMode);
    },
    [openOrFocusAppWindow],
  );

  const handleBackToProjectsShelf = useCallback(() => {
    const withoutDetail = openWindowsRef.current.filter(
      (w) => w.id !== 'project-detail',
    );
    const stackWithoutDetail = focusStackRef.current.filter(
      (id) => id !== 'project-detail',
    );
    const shelfWindow =
      withoutDetail.find((w) => w.id === 'folder-1') ??
      buildFolderWindow('Projects', 'folder-1');

    const nextWindows = withoutDetail.some((w) => w.id === 'folder-1')
      ? withoutDetail
      : [...withoutDetail, shelfWindow];
    const nextStack = [
      ...stackWithoutDetail.filter((id) => id !== 'folder-1'),
      'folder-1',
    ];

    commitWindowState(nextWindows, nextStack, 'folder-1');
    syncBrowserUrl('/projects', formatDocumentTitle('Projects'), 'push');
  }, [commitWindowState]);

  const handleNavigateHome = useCallback(() => {
    const withoutDetail = openWindowsRef.current.filter(
      (w) => w.id !== 'project-detail',
    );
    const stackWithoutDetail = focusStackRef.current.filter(
      (id) => id !== 'project-detail',
    );
    const existingHome = withoutDetail.find((w) => w.id === 'home');
    const homeWindow = existingHome ?? buildBaseDesktopWindows().home;

    const nextWindows = existingHome
      ? withoutDetail
      : [...withoutDetail, homeWindow];
    const nextStack = [
      ...stackWithoutDetail.filter((id) => id !== 'home'),
      'home',
    ];

    commitWindowState(nextWindows, nextStack, 'home');
    syncBrowserUrl('/', formatDocumentTitle(), 'push');
  }, [commitWindowState]);

  useEffect(() => {
    let cancelled = false;

    const bootDesktop = async () => {
      const initialRoute = resolveDesktopRoute(window.location.pathname);
      const isDeepLink = Boolean(initialRoute && initialRoute.kind !== 'home');

      if (initialRoute?.kind === 'about') {
        void preloadImages('about', aboutImages);
      }

      await Promise.all([
        preloadImages('boot', bootImages),
        new Promise<void>((resolve) =>
          window.setTimeout(resolve, isDeepLink ? 120 : 650),
        ),
      ]);

      if (cancelled || openedHomeRef.current) return;
      openedHomeRef.current = true;

      const { garden, home } = buildBaseDesktopWindows();
      const initialWindows: AppWindow[] = [garden, home];
      const initialStack: string[] = ['garden', 'home'];
      let initialActiveId = 'home';

      if (initialRoute) {
        if (initialRoute.kind === 'project-detail' && initialRoute.project) {
          const detailWindow = buildProjectDetailWindow(initialRoute.project);
          initialWindows.push(detailWindow);
          initialStack.push(detailWindow.id);
          initialActiveId = detailWindow.id;
        } else if (
          initialRoute.kind === 'projects' ||
          initialRoute.kind === 'about' ||
          initialRoute.kind === 'resume' ||
          initialRoute.kind === 'contact'
        ) {
          const folderWindow = buildFolderWindow(
            initialRoute.title,
            initialRoute.windowId,
          );
          initialWindows.push(folderWindow);
          initialStack.push(folderWindow.id);
          initialActiveId = folderWindow.id;
        }

        document.title = initialRoute.documentTitle;
      }

      commitWindowState(initialWindows, initialStack, initialActiveId);

      window.requestAnimationFrame(() => {
        if (!cancelled) {
          setDesktopChromeReady(true);
          setDesktopBootReady(true);
          window.setTimeout(() => {
            void preloadImages('about', aboutImages);
          }, 1000);
        }
      });
    };

    void bootDesktop();

    return () => {
      cancelled = true;
    };
  }, [commitWindowState, preloadImages]);

  useEffect(() => {
    const handlePopState = () => {
      const route = resolveDesktopRoute(window.location.pathname);

      if (!route || route.kind === 'home') {
        const withoutDetail = openWindowsRef.current.filter(
          (w) => w.id !== 'project-detail',
        );
        const stackWithoutDetail = focusStackRef.current.filter(
          (id) => id !== 'project-detail',
        );
        const hasHome = withoutDetail.some((w) => w.id === 'home');
        const nextActiveId = hasHome
          ? 'home'
          : stackWithoutDetail.length > 0
            ? stackWithoutDetail[stackWithoutDetail.length - 1]
            : null;
        const nextStack = hasHome
          ? [...stackWithoutDetail.filter((id) => id !== 'home'), 'home']
          : stackWithoutDetail;

        commitWindowState(withoutDetail, nextStack, nextActiveId);
        document.title = formatDocumentTitle();
        return;
      }

      if (route.kind === 'project-detail' && route.project) {
        handleOpenProjectDetail(route.project, 'none');
        document.title = route.documentTitle;
        return;
      }

      // Close maximized project detail when navigating back to a folder route
      if (openWindowsRef.current.some((w) => w.id === 'project-detail')) {
        const withoutDetail = openWindowsRef.current.filter(
          (w) => w.id !== 'project-detail',
        );
        const stackWithoutDetail = focusStackRef.current.filter(
          (id) => id !== 'project-detail',
        );
        commitWindowState(
          withoutDetail,
          stackWithoutDetail,
          activeWindowIdRef.current === 'project-detail'
            ? null
            : activeWindowIdRef.current,
        );
      }

      handleOpenFolder(route.title, route.windowId, 'none');
      document.title = route.documentTitle;
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [commitWindowState, handleOpenFolder, handleOpenProjectDetail]);

  const getWindowZIndex = (win: AppWindow): number => {
    const isActive = activeWindowId === win.id;
    if (win.projectSlug) {
      return isActive ? 40 : 30;
    }
    const stackIndex = focusStack.indexOf(win.id);
    return Math.min(19, Math.max(1, stackIndex + 1));
  };

  return (
    <DesktopBootProvider ready={desktopBootReady}>
      {children}
      <main className="desktop-orientation-frame desktop-viewport bg-gray-50">
      <div
        className={`desktop-stage desktop-scene relative ${
          desktopBootReady ? 'is-ready' : ''
        }`}
      >
        <div
          ref={desktopRef}
          className="relative h-full w-full overflow-hidden"
          onClick={handleDesktopClick}
        >
          <Navbar onNavigateHome={handleNavigateHome} />

          <div
            className={`desktop-folders-grid desktop-chrome-reveal desktop-folders-reveal absolute inset-0 hidden pt-8 pb-20 md:block ${
              desktopChromeReady ? 'is-ready' : ''
            }`}
          >
            {DESKTOP_FOLDER_ROUTES.map((folder) => (
              <a
                key={folder.id}
                href={folder.href}
                className="desktop-folder-icon absolute pointer-events-auto flex flex-col items-center gap-1 text-xs text-black drop-shadow-sm transition-all duration-300 hover:scale-105"
                style={{ left: folder.x, top: folder.y }}
                onClick={(e) => {
                  if (!isPlainLeftClick(e)) return;
                  e.preventDefault();
                  e.stopPropagation();
                  handleOpenFolder(folder.title, folder.id);
                }}
              >
                <Image
                  src="/images/folder.png"
                  alt={folder.title}
                  width={72}
                  height={72}
                  className="desktop-folder-icon-image select-none drop-shadow-black drop-shadow-md"
                  priority
                />
                <span className="desktop-folder-icon-label">
                  {folder.title}
                </span>
              </a>
            ))}
          </div>

          <div className="absolute inset-0 pt-8 pb-20 pointer-events-none">
            {openWindows.map((win) => (
              <div key={win.id} className="pointer-events-auto">
                <Window
                  window={win}
                  isActive={activeWindowId === win.id}
                  zIndex={getWindowZIndex(win)}
                  onClose={() => closeWindow(win.id)}
                  onFocus={() => focusWindow(win.id, 'replace')}
                  onOpenFolder={(title, id) => handleOpenFolder(title, id)}
                  onSelectProject={(project) =>
                    handleOpenProjectDetail(project)
                  }
                  onBackToShelf={handleBackToProjectsShelf}
                />
              </div>
            ))}
          </div>

          <Dock
            apps={appsConfig}
            onOpenApp={handleLaunchApp}
            className={`desktop-chrome-reveal desktop-dock-reveal ${
              desktopChromeReady ? 'is-ready' : ''
            }`}
          />
        </div>
      </div>
      <div
        className={`desktop-boot-screen ${desktopBootReady ? 'is-ready' : ''}`}
        aria-hidden={desktopBootReady}
      >
        <div className="desktop-boot-folders">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="desktop-boot-dock">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
    </main>
    </DesktopBootProvider>
  );
};

export default Desktop;
