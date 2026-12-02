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
  const labels = desktop.folderLabels;

  if (normalized === '/') {
    return {
      kind: 'home',
      path: '/',
      windowId: 'home',
      title: desktop.homeWindow.title || 'Home',
      documentTitle: formatDocumentTitle(undefined, seo),
    };
  }

  if (normalized === '/projects') {
    return {
      kind: 'projects',
      path: '/projects',
      windowId: 'folder-1',
      title: labels.projects || 'Projects',
      documentTitle: formatDocumentTitle(labels.projects || 'Projects', seo),
    };
  }

  if (normalized === '/about') {
    return {
      kind: 'about',
      path: '/about',
      windowId: 'folder-2',
      title: labels.about || 'About',
      documentTitle: formatDocumentTitle(labels.about || 'About', seo),
    };
  }

  if (normalized === '/resume') {
    return {
      kind: 'resume',
      path: '/resume',
      windowId: 'folder-3',
      title: labels.resume || 'Resume',
      documentTitle: formatDocumentTitle(labels.resume || 'Resume', seo),
    };
  }

  if (normalized === '/contact') {
    return {
      kind: 'contact',
      path: '/contact',
      windowId: 'folder-4',
      title: labels.contact || 'Contact',
      documentTitle: formatDocumentTitle(labels.contact || 'Contact', seo),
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
      title: `${labels.projects || 'Projects'} — ${project.title}`,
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
  const labels = desktop.folderLabels;

  switch (windowInfo.id) {
    case 'folder-1':
      return {
        path: '/projects',
        documentTitle: formatDocumentTitle(labels.projects || 'Projects', seo),
      };
    case 'folder-2':
      return {
        path: '/about',
        documentTitle: formatDocumentTitle(labels.about || 'About', seo),
      };
    case 'folder-3':
      return {
        path: '/resume',
        documentTitle: formatDocumentTitle(labels.resume || 'Resume', seo),
      };
    case 'folder-4':
      return {
        path: '/contact',
        documentTitle: formatDocumentTitle(labels.contact || 'Contact', seo),
      };
    case 'project-detail': {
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
        documentTitle: formatDocumentTitle(labels.projects || 'Projects', seo),
      };
    }
    default:
      return {
        path: '/',
        documentTitle: formatDocumentTitle(undefined, seo),
      };
  }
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
