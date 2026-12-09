import { portfolioProjects } from '@/lib/content/projects';
import type {
  AboutContentData,
  ContactAndSeoData,
  DesktopSettingsData,
  FinderPhotoData,
  PortfolioProject,
  ResumeContentData,
} from '@/lib/cms/types';

export const FALLBACK_DESKTOP_SETTINGS: DesktopSettingsData = {
  homeWindow: {
    title: 'Home',
    image: {
      url: '/images/home.png',
      alt: 'Sofia Botechia Hernandes — Software Developer and AI Engineer portfolio cover',
    },
    srHeading: 'Sofia Botechia Hernandes — Software Developer & AI Engineer',
  },
  gardenWindow: {
    title: 'Garden',
    image: {
      url: '/images/garden.png',
      alt: 'Illustrated garden artwork in Sofia Botechia Hernandes portfolio',
    },
  },
  folderIcon: {
    url: '/images/folder.png',
    alt: 'Desktop folder icon',
  },
  folderLabels: {
    projects: 'Projects',
    about: 'About',
    resume: 'Resume',
    contact: 'Contact',
  },
  projectsUi: {
    shelfTitle: 'Projects',
    capabilitiesLabel: 'Capabilities & Tags',
    processLabel: 'Engineering Process',
    detailsLabel: 'Project Details',
  },
  navbar: {
    logo: {
      url: '/favicon.svg',
      alt: 'Sofia Botechia Hernandes icon',
    },
    homeAriaLabel: 'Sofia Botechia Hernandes Home',
    menuItems: ['Finder', 'File', 'Edit', 'View', 'Go', 'Window', 'Help'],
  },
  dockApps: [
    {
      id: 'finder',
      name: 'Finder',
      src: '/images/finder.png',
      actionType: 'window',
      component: 'Finder',
      dividerBefore: false,
    },
    {
      id: 'terminal',
      name: 'Terminal',
      src: '/images/terminal.png',
      actionType: 'window',
      component: 'Terminal',
      dividerBefore: false,
    },
    {
      id: 'email',
      name: 'Email',
      src: '/images/email.png',
      actionType: 'external',
      href: 'mailto:sofiahernandes.dev@gmail.com',
      dividerBefore: true,
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      src: '/images/linkedin.png',
      actionType: 'external',
      href: 'https://www.linkedin.com/in/sofiahernandes',
      dividerBefore: false,
    },
    {
      id: 'instagram',
      name: 'Instagram',
      src: '/images/instagram.png',
      actionType: 'external',
      href: 'https://www.instagram.com/sofiabotechia',
      dividerBefore: false,
    },
    {
      id: 'github',
      name: 'GitHub',
      src: '/images/github.png',
      actionType: 'external',
      href: 'https://github.com/sofiahernandes',
      dividerBefore: false,
    },
  ],
  terminal: {
    prompt: 'sofia.hernandes@macbook-pro ~ $',
    welcomeMessage: "Type 'help' to see available commands",
    helpHeader: 'Available commands:',
    helpLines: [
      '  help:       Show this help message',
      '  clear:      Clear the terminal',
      '  ls:         List apps in the portfolio',
      '  projects:   My projects library shelf',
      '  about:      A little about me',
      '  resume:     My exportable resume',
      '  contact:    Contact information',
    ],
    notFoundHint: 'Type "help" to see available commands',
  },
};

const defaultAboutParagraphs = [
  'As a Software Developer, I build operationally critical web applications that support large brands through major rebranding and restructuring initiatives. My work focuses on developing systems designed to handle complex architectures and support dynamic management by non-technical teams through panels and other visual interfaces. While engineering these platforms, I turn corporate requirements into maintainable, production-ready systems that teams use to manage and showcase information daily.',
  'As part of these efforts, I have worked on large projects for Amazônia, Ativos (Banco do Brasil), Banco da Amazônia, Crown, GCB Investimentos, Totvs Techfin, and others; building and managing the digital aspects of their rebranding initiatives.',
  'Alongside building public brand platforms, my work as a AI Engineer involves designing and deploying internal AI automations and workflows tools to accelerate everyday processes across different sectors of my organization. To achieve this, I build secure and optimized automations (including fully managed plugins for internal tools, custom AI agents, and optimized API integrations) meant to eliminate manual friction and simplify complex tasks for non-technical teams. These integrations translate advanced AI capabilities into straightforward product interfaces, directly improving operational speed, consistency, and efficiency for internal users.',
];

export const FALLBACK_ABOUT_CONTENT: AboutContentData = {
  title: 'A Little About Me',
  paragraphs: defaultAboutParagraphs,
  content: defaultAboutParagraphs.join('\n\n'),
  borderImage: {
    url: '/images/border.png',
    alt: '',
  },
  characterImage: {
    url: '/images/character.png',
    alt: 'Illustrated character to dress up',
  },
  characterAlt: 'Illustrated character to dress up',
  wardrobe: [
    {
      id: 'shirt-1',
      label: 'Blue printed top',
      src: '/images/clothes/shirt-1.png',
      type: 'top',
      width: 251,
      height: 362,
      isDefault: false,
    },
    {
      id: 'shirt-2',
      label: 'Brown one-shoulder top',
      src: '/images/clothes/shirt-2.png',
      type: 'top',
      width: 201,
      height: 334,
      isDefault: true,
    },
    {
      id: 'shirt-3',
      label: 'Brazil jersey top',
      src: '/images/clothes/shirt-3.png',
      type: 'top',
      width: 320,
      height: 374,
      isDefault: false,
    },
    {
      id: 'pants-1',
      label: 'Blue jeans',
      src: '/images/clothes/pants-1.png',
      type: 'bottom',
      width: 325,
      height: 839,
      isDefault: false,
    },
    {
      id: 'pants-2',
      label: 'Dark skirt',
      src: '/images/clothes/pants-2.png',
      type: 'bottom',
      width: 491,
      height: 864,
      isDefault: true,
    },
  ],
};

export const FALLBACK_RESUME_CONTENT: ResumeContentData = {
  title: 'Resume — Sofia Botechia Hernandes',
  summary:
    'Curriculum vitae and downloadable PDF resume of Sofia Botechia Hernandes, Software Developer & AI Engineer based in São Paulo, Brazil.',
  displayFileName: 'Sofia_Hernandes_Resume.pdf',
  downloadButtonLabel: 'Download PDF',
  pdfUrl: '/images/resume/Sofia_Hernandes_Resume.pdf',
  experience: [
    {
      company: 'FutureBrand',
      role: 'Software Engineer Intern',
      period: 'Aug 2025 – Present',
      summary:
        'Develops production-grade headless CMS platforms, internal developer tooling, and AI applications across 16+ enterprise websites and 26 production repositories, including rebranding platforms for Amazônia, Ativos (Banco do Brasil), Banco da Amazônia, Crown, GCB Investimentos, and Totvs Techfin.',
    },
    {
      company: 'Freelance',
      role: 'Software Developer & UX/UI Designer',
      period: 'Mar 2022 – Jul 2025',
      summary:
        'Designed and built custom full-stack web applications and digital products for businesses and creators, from UX research and Figma prototyping to cloud deployment.',
    },
  ],
  education: {
    degree: "Bachelor's Degree in Computer Science",
    period: '2026 – 2028',
    honors: 'Academic Merit Award (2× Best Student)',
    coursework:
      'Algorithms and Programming Logic, Software Engineering and Systems Architecture, Full-Stack Web Development, Object-Oriented Programming and Data Structures, Database Projects, Business Management and Organizational Dynamics, AWS Cloud Practitioner Fundamentals.',
  },
  skills: [
    {
      group: 'Frontend Engineering',
      items:
        'Next.js, React, React Native, TypeScript, Tailwind CSS, Framer Motion, GSAP',
    },
    {
      group: 'Backend & Headless CMS',
      items:
        'Node.js, Express, Payload CMS, Strapi, WordPress, Prisma, REST APIs',
    },
    {
      group: 'AI Engineering',
      items:
        'Model APIs, RAG Systems, Prompt Engineering, Multi-Agent Applications, Agentic Workflows, AI-powered CMS Automation, MCP Ecosystem',
    },
    {
      group: 'Databases & Cloud',
      items: 'PostgreSQL, MySQL, SQLite, AWS, Vercel, Railway, Cloudinary',
    },
  ],
};

export const FALLBACK_CONTACT_AND_SEO: ContactAndSeoData = {
  contactHeading: 'Contact Sofia Botechia Hernandes',
  phoneLabel: 'Phone number',
  phoneDisplay: '+55(11)94447-8200',
  phoneSchema: '+55-11-94447-8200',
  emailLabel: 'Email',
  email: 'sofiahernandes.dev@gmail.com',
  socialChannels: [
    {
      label: 'LinkedIn',
      displayText: 'https://www.linkedin.com/in/sofiahernandes',
      href: 'https://www.linkedin.com/in/sofiahernandes/',
      includeInJsonLd: true,
    },
    {
      label: 'Instagram',
      displayText: 'https://www.instagram.com/sofiabotechia',
      href: 'https://www.instagram.com/sofiabotechia/',
      includeInJsonLd: true,
    },
    {
      label: 'GitHub',
      displayText: 'https://github.com/sofiahernandes',
      href: 'https://github.com/sofiahernandes',
      includeInJsonLd: true,
    },
  ],
  siteName: 'Sofia Botechia Hernandes',
  shortName: 'Sofia Botechia',
  title: 'Sofia Botechia Hernandes | Software Developer & AI Engineer',
  titleTemplate: '%s | Sofia Botechia Hernandes',
  description:
    'Portfolio of Sofia Botechia Hernandes, a Software Developer & AI Engineer in São Paulo building scalable web platforms, CMS architectures, and AI automations.',
  locale: 'en_US',
  alternateLocales: ['pt_BR'],
  twitterCreator: '@sofiabotechia',
  ogImage: {
    url: '/images/og-image.png',
    alt: 'Sofia Botechia Hernandes — Software Developer & AI Engineer interactive macOS desktop portfolio',
    width: 1200,
    height: 630,
    type: 'image/png',
  },
  keywords: [
    'Sofia Botechia Hernandes',
    'Sofia Botechia',
    'Sofia Hernandes',
    'Software Developer',
    'Software Engineer',
    'AI Engineer',
    'Full-Stack Developer',
    'Next.js Developer',
    'React Developer',
    'TypeScript',
    'Payload CMS',
    'Strapi',
    'AI Automations',
    'Multi-Agent Systems',
    'RAG Systems',
    'Agentic Workflows',
    'São Paulo Software Engineer',
    'Brazil Software Developer',
  ],
  author: {
    name: 'Sofia Botechia Hernandes',
    alternateName: 'Sofia Botechia',
    givenName: 'Sofia',
    additionalName: 'Botechia',
    familyName: 'Hernandes',
    role: 'Software Developer & AI Engineer',
    city: 'São Paulo',
    region: 'SP',
    country: 'BR',
    countryName: 'Brazil',
    worksFor: 'FutureBrand',
    languages: [
      { name: 'Portuguese', code: 'pt', proficiency: 'Native' },
      { name: 'English', code: 'en', proficiency: 'C2 Proficient' },
      { name: 'Spanish', code: 'es', proficiency: 'C1 Advanced' },
    ],
    knowsAbout: [
      'Software Engineering',
      'Artificial Intelligence Engineering',
      'Next.js',
      'React',
      'React Native',
      'TypeScript',
      'Node.js',
      'Payload CMS',
      'Strapi',
      'WordPress',
      'Prisma',
      'PostgreSQL',
      'MySQL',
      'SQLite',
      'RAG Systems',
      'Multi-Agent Applications',
      'Agentic Workflows',
      'Prompt Engineering',
      'AWS Cloud Architecture',
    ],
  },
  aboutDescription:
    'Learn about Sofia Botechia Hernandes, a Software Developer & AI Engineer in São Paulo building enterprise rebranding web platforms, headless CMS architectures, and AI automations.',
  projectsDescription:
    'Selected case studies by Sofia Botechia Hernandes: Amazônia living brand platform, Margaret AI agent toolkit, Lumière healthcare system, Arkana campaign platform, and Manà marketplace.',
  resumeDescription:
    'View and download the resume (CV) of Sofia Botechia Hernandes — Software Developer & AI Engineer experienced in Next.js, TypeScript, Headless CMS, and multi-agent AI systems.',
  contactDescription:
    'Contact Sofia Botechia Hernandes via email, LinkedIn, GitHub, or Instagram for software engineering, AI automation, and web architecture collaborations.',
  notFound: {
    heading: '404 — Page Not Found',
    description:
      'The requested resource does not exist on Sofia Botechia Hernandes’s portfolio.',
    ctaLabel: 'Return to Desktop Portfolio',
  },
};

export const FALLBACK_PROJECTS: PortfolioProject[] = portfolioProjects;

export const FALLBACK_FINDER_PHOTOS: FinderPhotoData[] = (
  [
    [1071, 811],
    [1079, 803],
    [1067, 811],
    [1079, 808],
    [1078, 808],
    [1077, 808],
    [1078, 804],
    [1072, 808],
    [1074, 804],
    [602, 807],
    [1076, 803],
    [1071, 796],
  ] as const
).map(([width, height], index) => ({
  id: `fallback-finder-${index + 1}`,
  src: `/images/finder/finder-old-images-${index + 1}.png`,
  alt: `Sofia Botechia Hernandes gallery photo ${index + 1}`,
  width,
  height,
  group: 'old',
}));
