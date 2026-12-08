export interface CmsMedia {
  url: string;
  alt: string;
  width?: number;
  height?: number;
  mimeType?: string;
  filename?: string;
}

export interface DockAppItem {
  id: string;
  name: string;
  src: string;
  actionType: 'window' | 'external';
  component?: 'Finder' | 'Terminal';
  href?: string;
  dividerBefore?: boolean;
}

export interface DesktopSettingsData {
  homeWindow: {
    title: string;
    image: CmsMedia;
    srHeading: string;
  };
  gardenWindow: {
    title: string;
    image: CmsMedia;
  };
  folderIcon: CmsMedia;
  folderLabels: {
    projects: string;
    about: string;
    resume: string;
    contact: string;
  };
  projectsUi: {
    shelfTitle: string;
    capabilitiesLabel: string;
    processLabel: string;
    detailsLabel: string;
  };
  navbar: {
    logo: CmsMedia;
    homeAriaLabel: string;
    menuItems: string[];
  };
  dockApps: DockAppItem[];
  terminal: {
    prompt: string;
    welcomeMessage: string;
    helpHeader: string;
    helpLines: string[];
    notFoundHint: string;
  };
}

export interface WardrobeItem {
  id: string;
  label: string;
  src: string;
  type: 'top' | 'bottom';
  width: number;
  height: number;
  isDefault: boolean;
}

export interface AboutContentData {
  title: string;
  paragraphs: string[];
  content: string;
  borderImage: CmsMedia;
  characterImage: CmsMedia;
  characterAlt: string;
  wardrobe: WardrobeItem[];
}

export interface ResumeExperienceItem {
  company: string;
  role: string;
  period: string;
  summary: string;
}

export interface ResumeSkillGroup {
  group: string;
  items: string;
}

export interface ResumeContentData {
  title: string;
  summary: string;
  displayFileName: string;
  downloadButtonLabel: string;
  pdfUrl: string;
  experience: ResumeExperienceItem[];
  education: {
    degree: string;
    period: string;
    honors: string;
    coursework: string;
  };
  skills: ResumeSkillGroup[];
}

export interface SocialChannelItem {
  label: string;
  displayText: string;
  href: string;
  includeInJsonLd: boolean;
}

export interface ContactAndSeoData {
  contactHeading: string;
  phoneLabel: string;
  phoneDisplay: string;
  phoneSchema: string;
  emailLabel: string;
  email: string;
  socialChannels: SocialChannelItem[];
  siteName: string;
  shortName: string;
  title: string;
  titleTemplate: string;
  description: string;
  locale: string;
  alternateLocales: string[];
  twitterCreator: string;
  ogImage: {
    url: string;
    alt: string;
    width: number;
    height: number;
    type: string;
  };
  keywords: string[];
  author: {
    name: string;
    alternateName: string;
    givenName: string;
    additionalName: string;
    familyName: string;
    role: string;
    city: string;
    region: string;
    country: string;
    countryName: string;
    worksFor: string;
    languages: Array<{
      name: string;
      code: string;
      proficiency: string;
    }>;
    knowsAbout: string[];
  };
  aboutDescription: string;
  projectsDescription: string;
  resumeDescription: string;
  contactDescription: string;
  notFound: {
    heading: string;
    description: string;
    ctaLabel: string;
  };
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectCredit {
  label: string;
  value: string;
}

export interface ProjectMediaItem {
  type: 'video' | 'image';
  src: string;
  alt: string;
  caption?: string;
  span?: 'full' | 'half';
  aspectRatio?: '16/9' | '4/3' | 'auto';
}

export type ProjectCaseStudySection =
  | {
      type: 'text';
      heading: string;
      lead?: string;
      paragraphs: string[];
    }
  | {
      type: 'media-grid';
      columns?: 1 | 2;
      items: ProjectMediaItem[];
      caption?: string;
    };

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  headline?: string;
  category: string;
  year: string;
  coverImage: string | null;
  links: ProjectLink[];
  summaryParagraphs: string[];
  tags: string[];
  credits: ProjectCredit[];
  process: string;
  sections?: ProjectCaseStudySection[];
}

export interface FinderPhotoData {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  group: 'old' | 'new' | 'featured';
}

export interface PortfolioContentBundle {
  desktop: DesktopSettingsData;
  about: AboutContentData;
  resume: ResumeContentData;
  contactAndSeo: ContactAndSeoData;
  projects: PortfolioProject[];
  finderPhotos: FinderPhotoData[];
}
