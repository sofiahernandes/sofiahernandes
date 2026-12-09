import type {
  ContactAndSeoData,
  DesktopSettingsData,
  PortfolioProject,
} from '@/lib/cms/types';
import {
  FALLBACK_CONTACT_AND_SEO,
  FALLBACK_DESKTOP_SETTINGS,
} from '@/lib/cms/fallbacks';

export type DesktopRouteKind =
  | 'home'
  | 'projects'
  | 'project-detail'
  | 'about'
  | 'resume'
  | 'contact';

export interface DesktopRouteMatch {
  kind: DesktopRouteKind;
  path: string;
  windowId: string;
  title: string;
  documentTitle: string;
  project?: PortfolioProject;
}

export interface DesktopFolderRouteConfig {
  id: 'folder-1' | 'folder-2' | 'folder-3' | 'folder-4';
  kind: 'projects' | 'about' | 'resume' | 'contact';
  title: string;
  href: '/projects' | '/about' | '/resume' | '/contact';
  x: string;
  y: string;
}

export function getDesktopFolderRoutes(
  folderLabels: DesktopSettingsData['folderLabels'] = FALLBACK_DESKTOP_SETTINGS.folderLabels,
): DesktopFolderRouteConfig[] {
  return [
    {
      id: 'folder-1',
      kind: 'projects',
      title: folderLabels.projects || 'Projects',
      href: '/projects',
      x: '1rem',
      y: '20%',
    },
    {
      id: 'folder-2',
      kind: 'about',
      title: folderLabels.about || 'About',
      href: '/about',
      x: '4rem',
      y: '35%',
    },
    {
      id: 'folder-3',
      kind: 'resume',
      title: folderLabels.resume || 'Resume',
      href: '/resume',
      x: '1rem',
      y: '50%',
    },
    {
      id: 'folder-4',
      kind: 'contact',
      title: folderLabels.contact || 'Contact',
      href: '/contact',
      x: '4rem',
      y: '65%',
    },
  ];
}

export function normalizeDesktopPath(pathname: string): string {
  const clean = pathname.split(/[?#]/)[0] || '/';
  if (clean === '/') return '/';
  return clean.replace(/\/+$/, '') || '/';
}

export function getProjectPath(slug: string): string {
  return `/projects/${slug}`;
}

export function formatDocumentTitle(
  pageTitle?: string,
  seo: Pick<ContactAndSeoData, 'title' | 'siteName'> = FALLBACK_CONTACT_AND_SEO,
): string {
  if (!pageTitle) return seo.title;
  return `${pageTitle} | ${seo.siteName}`;
}

export function resolveDesktopRoute(
  pathname: string,
  projects: PortfolioProject[],
  desktop: DesktopSettingsData = FALLBACK_DESKTOP_SETTINGS,
  seo: Pick<ContactAndSeoData, 'title' | 'siteName'> = FALLBACK_CONTACT_AND_SEO,
): DesktopRouteMatch | null {
  const normalized = normalizeDesktopPath(pathname);

  if (normalized === '/') {
    return {
      kind: 'home',
      path: '/',
      windowId: 'home',
      title: desktop.homeWindow.title || 'Home',
      documentTitle: formatDocumentTitle(undefined, seo),
    };
  }

  const folder = getDesktopFolderRoutes(desktop.folderLabels).find(
    (route) => route.href === normalized,
  );
  if (folder) {
    return {
      kind: folder.kind,
      path: folder.href,
      windowId: folder.id,
      title: folder.title,
      documentTitle: formatDocumentTitle(folder.title, seo),
    };
  }

  if (normalized.startsWith('/projects/')) {
    const slug = decodeURIComponent(normalized.slice('/projects/'.length));
    if (!slug || slug.includes('/')) return null;

    const project = projects.find((item) => item.slug === slug);
    if (!project) return null;

    return {
      kind: 'project-detail',
      path: getProjectPath(project.slug),
      windowId: 'project-detail',
      title: `${desktop.folderLabels.projects || 'Projects'} — ${project.title}`,
      documentTitle: formatDocumentTitle(`${project.title} — Project`, seo),
      project,
    };
  }

  return null;
}

export function resolveRouteForWindow(
  windowInfo: {
    id: string;
    projectSlug?: string;
  },
  projects: PortfolioProject[],
  desktop: DesktopSettingsData = FALLBACK_DESKTOP_SETTINGS,
  seo: Pick<ContactAndSeoData, 'title' | 'siteName'> = FALLBACK_CONTACT_AND_SEO,
): { path: string; documentTitle: string } {
  const folder = getDesktopFolderRoutes(desktop.folderLabels).find(
    (route) => route.id === windowInfo.id,
  );
  if (folder) {
    return {
      path: folder.href,
      documentTitle: formatDocumentTitle(folder.title, seo),
    };
  }

  if (windowInfo.id === 'project-detail') {
    const project = projects.find(
      (item) => item.slug === windowInfo.projectSlug,
    );
    if (project) {
      return {
        path: getProjectPath(project.slug),
        documentTitle: formatDocumentTitle(`${project.title} — Project`, seo),
      };
    }
    return {
      path: '/projects',
      documentTitle: formatDocumentTitle(
        desktop.folderLabels.projects || 'Projects',
        seo,
      ),
    };
  }

  return {
    path: '/',
    documentTitle: formatDocumentTitle(undefined, seo),
  };
}

export function isPlainLeftClick(event: {
  button: number;
  metaKey: boolean;
  ctrlKey: boolean;
  shiftKey: boolean;
  altKey: boolean;
}): boolean {
  return (
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  );
}
