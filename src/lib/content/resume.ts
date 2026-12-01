export interface ResumeExperience {
  company: string;
  role: string;
  period: string;
  summary: string;
}

export const resumeContent = {
  fileName: 'Sofia_Hernandes_Resume.pdf',
  pdfPath: '/images/resume/Sofia_Hernandes_Resume.pdf',
  title: 'Resume — Sofia Botechia Hernandes',
  summary:
    'Curriculum vitae and downloadable PDF resume of Sofia Botechia Hernandes, Software Developer & AI Engineer based in São Paulo, Brazil.',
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
  ] satisfies ResumeExperience[],
  education: {
    degree: "Bachelor's Degree in Computer Science",
    period: '2026 – 2028',
    honors: 'Academic Merit Award (2× Best Student)',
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
} as const;
