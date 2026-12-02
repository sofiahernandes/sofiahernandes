import type { GlobalConfig } from 'payload';
import { anyone, authenticatedAdmin } from '@/lib/access';
import { CMS_CACHE_TAGS, safeRevalidate } from '@/lib/cms/revalidate';

export const ResumeContent: GlobalConfig = {
  slug: 'resume-content',
  label: 'Resume (CV)',
  admin: {
    group: 'Portfolio',
  },
  access: {
    read: anyone,
    update: authenticatedAdmin,
  },
  hooks: {
    afterChange: [
      () => {
        safeRevalidate({
          tags: [CMS_CACHE_TAGS.resumeContent],
          paths: ['/', '/resume', '/llms.txt', '/llms-full.txt'],
        });
      },
    ],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      defaultValue: 'Resume — Sofia Botechia Hernandes',
    },
    {
      name: 'summary',
      type: 'textarea',
      required: true,
    },
    {
      type: 'row',
      fields: [
        {
          name: 'displayFileName',
          label: 'Display / Download File Name',
          type: 'text',
          required: true,
          defaultValue: 'Sofia_Hernandes_Resume.pdf',
        },
        {
          name: 'downloadButtonLabel',
          type: 'text',
          defaultValue: 'Download PDF',
        },
      ],
    },
    {
      name: 'pdfFile',
      label: 'Resume PDF File',
      type: 'upload',
      relationTo: 'media',
      required: false,
    },
    {
      name: 'experience',
      label: 'Professional Experience',
      type: 'array',
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'company',
              type: 'text',
              required: true,
            },
            {
              name: 'role',
              type: 'text',
              required: true,
            },
            {
              name: 'period',
              type: 'text',
              required: true,
            },
          ],
        },
        {
          name: 'summary',
          type: 'textarea',
          required: true,
        },
      ],
    },
    {
      name: 'education',
      type: 'group',
      fields: [
        {
          name: 'degree',
          type: 'text',
          required: true,
        },
        {
          name: 'period',
          type: 'text',
          required: true,
        },
        {
          name: 'honors',
          type: 'text',
          required: false,
        },
        {
          name: 'coursework',
          label: 'Relevant Coursework (used in llms-full.txt)',
          type: 'textarea',
          required: false,
        },
      ],
    },
    {
      name: 'skills',
      label: 'Technical Stack',
      type: 'array',
      fields: [
        {
          name: 'group',
          type: 'text',
          required: true,
        },
        {
          name: 'items',
          type: 'textarea',
          required: true,
        },
      ],
    },
  ],
};
