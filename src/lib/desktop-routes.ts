import {
  portfolioProjects,
  type PortfolioProject,
} from '@/lib/content/projects';
import { SEO_CONFIG } from '@/lib/seo';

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
  title: 'Projects' | 'About' | 'Resume' | 'Contact';
  href: '/projects' | '/about' | '/resume' | '/contact';
  x: string;
  y: string;
}

export const DESKTOP_FOLDER_ROUTES: DesktopFolderRouteConfig[] = [
  { id: 'folder-1', title: 'Projects', href: '/projects', x: '1rem', y: '20%' },
  { id: 'folder-2', title: 'About', href: '/about', x: '4rem', y: '35%' },
  { id: 'folder-3', title: 'Resume', href: '/resume', x: '1rem', y: '50%' },
  { id: 'folder-4', title: 'Contact', href: '/contact', x: '4rem', y: '65%' },
];

export function normalizeDesktopPath(pathname: string): string {
  const clean = pathname.split(/[?#]/)[0] || '/';
  if (clean === '/') return '/';
  return clean.replace(/\/+$/, '') || '/';
}

export function getProjectPath(slug: string): string {
  return `/projects/${slug}`;
}

export function formatDocumentTitle(pageTitle?: string): string {
  if (!pageTitle) return SEO_CONFIG.title;
  return `${pageTitle} | ${SEO_CONFIG.siteName}`;
}

export function resolveDesktopRoute(pathname: string): DesktopRouteMatch | null {
  const normalized = normalizeDesktopPath(pathname);

  if (normalized === '/') {
    return {
      kind: 'home',
      path: '/',
      windowId: 'home',
      title: 'Home',
      documentTitle: formatDocumentTitle(),
    };
  }

  if (normalized === '/projects') {
    return {
      kind: 'projects',
      path: '/projects',
      windowId: 'folder-1',
      title: 'Projects',
      documentTitle: formatDocumentTitle('Projects'),
    };
  }

  if (normalized === '/about') {
    return {
      kind: 'about',
      path: '/about',
      windowId: 'folder-2',
      title: 'About',
      documentTitle: formatDocumentTitle('About'),
    };
  }

  if (normalized === '/resume') {
    return {
      kind: 'resume',
      path: '/resume',
      windowId: 'folder-3',
      title: 'Resume',
      documentTitle: formatDocumentTitle('Resume'),
    };
  }

  if (normalized === '/contact') {
    return {
      kind: 'contact',
      path: '/contact',
      windowId: 'folder-4',
      title: 'Contact',
      documentTitle: formatDocumentTitle('Contact'),
    };
  }

  if (normalized.startsWith('/projects/')) {
    const slug = decodeURIComponent(normalized.slice('/projects/'.length));
    if (!slug || slug.includes('/')) return null;

    const project = portfolioProjects.find((item) => item.slug === slug);
    if (!project) return null;

    return {
      kind: 'project-detail',
      path: getProjectPath(project.slug),
      windowId: 'project-detail',
      title: `Projects — ${project.title}`,
      documentTitle: formatDocumentTitle(`${project.title} — Project`),
      project,
    };
  }

  return null;
}

export function resolveRouteForWindow(windowInfo: {
  id: string;
  projectSlug?: string;
}): { path: string; documentTitle: string } {
  switch (windowInfo.id) {
    case 'folder-1':
      return {
        path: '/projects',
        documentTitle: formatDocumentTitle('Projects'),
      };
    case 'folder-2':
      return {
        path: '/about',
        documentTitle: formatDocumentTitle('About'),
      };
    case 'folder-3':
      return {
        path: '/resume',
        documentTitle: formatDocumentTitle('Resume'),
      };
    case 'folder-4':
      return {
        path: '/contact',
        documentTitle: formatDocumentTitle('Contact'),
      };
    case 'project-detail': {
      const project = portfolioProjects.find(
        (item) => item.slug === windowInfo.projectSlug,
      );
      if (project) {
        return {
          path: getProjectPath(project.slug),
          documentTitle: formatDocumentTitle(`${project.title} — Project`),
        };
      }
      return {
        path: '/projects',
        documentTitle: formatDocumentTitle('Projects'),
      };
    }
    default:
      return {
        path: '/',
        documentTitle: formatDocumentTitle(),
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
