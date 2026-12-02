import type { Block, CollectionConfig } from 'payload';
import { anyone, authenticatedAdmin } from '@/lib/access';
import { CMS_CACHE_TAGS, safeRevalidate } from '@/lib/cms/revalidate';

const TextSectionBlock: Block = {
  slug: 'textSection',
  labels: {
    singular: 'Editorial Text Section',
    plural: 'Editorial Text Sections',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
    },
    {
      name: 'lead',
      type: 'textarea',
      required: false,
    },
    {
      name: 'paragraphs',
      type: 'array',
      required: true,
      minRows: 1,
      fields: [
        {
          name: 'text',
          type: 'textarea',
          required: true,
        },
      ],
    },
  ],
};

const MediaGridBlock: Block = {
  slug: 'mediaGrid',
  labels: {
    singular: 'Media Grid',
    plural: 'Media Grids',
  },
  fields: [
    {
      name: 'columns',
      type: 'select',
      defaultValue: '2',
      options: [
        { label: '1 Column', value: '1' },
        { label: '2 Columns', value: '2' },
      ],
    },
    {
      name: 'caption',
      type: 'text',
      required: false,
    },
    {
      name: 'items',
      type: 'array',
      required: true,
      minRows: 1,
      fields: [
        {
          name: 'media',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'alt',
          label: 'Alt text override',
          type: 'text',
          required: false,
        },
        {
          name: 'caption',
          type: 'text',
          required: false,
        },
        {
          name: 'span',
          type: 'select',
          defaultValue: 'full',
          options: [
            { label: 'Full Width', value: 'full' },
            { label: 'Half Width', value: 'half' },
          ],
        },
        {
          name: 'aspectRatio',
          type: 'select',
          defaultValue: '16/9',
          options: [
            { label: '16:9', value: '16/9' },
            { label: '4:3', value: '4/3' },
            { label: 'Auto', value: 'auto' },
          ],
        },
      ],
    },
  ],
};

function slugify(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

const revalidateProjects = (slug?: string) => {
  safeRevalidate({
    tags: [CMS_CACHE_TAGS.projects],
    paths: [
      '/',
      '/projects',
      ...(slug ? [`/projects/${slug}`] : []),
      '/sitemap.xml',
      '/llms.txt',
      '/llms-full.txt',
    ],
  });
};

export const Projects: CollectionConfig = {
  slug: 'projects',
  admin: {
    group: 'Portfolio',
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'year', 'order', 'published'],
  },
  access: {
    read: anyone,
    create: authenticatedAdmin,
    update: authenticatedAdmin,
    delete: authenticatedAdmin,
  },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (data && !data.slug && typeof data.title === 'string') {
          data.slug = slugify(data.title);
        }
        return data;
      },
    ],
    afterChange: [
      ({ doc }) => {
        revalidateProjects(typeof doc?.slug === 'string' ? doc.slug : undefined);
      },
    ],
    afterDelete: [
      ({ doc }) => {
        revalidateProjects(typeof doc?.slug === 'string' ? doc.slug : undefined);
      },
    ],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
      admin: {
        position: 'sidebar',
        description: 'Lower numbers appear first on the Projects shelf.',
      },
    },
    {
      name: 'published',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'headline',
      type: 'text',
      required: false,
    },
    {
      type: 'row',
      fields: [
        {
          name: 'category',
          type: 'text',
          required: true,
        },
        {
          name: 'year',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'coverImage',
      label: 'Book Cover Image',
      type: 'upload',
      relationTo: 'media',
      required: false,
      admin: {
        description:
          'Vertical cover image shown on the Projects shelf (recommended 600×820).',
      },
    },
    {
      name: 'links',
      type: 'array',
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
        },
        {
          name: 'href',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'summaryParagraphs',
      label: 'Summary Paragraphs',
      type: 'array',
      required: true,
      minRows: 1,
      fields: [
        {
          name: 'text',
          type: 'textarea',
          required: true,
        },
      ],
    },
    {
      name: 'tags',
      label: 'Capabilities & Tags',
      type: 'array',
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'credits',
      label: 'Project Details / Credits',
      type: 'array',
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
        },
        {
          name: 'value',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'process',
      label: 'Engineering Process',
      type: 'textarea',
      required: true,
    },
    {
      name: 'sections',
      label: 'Case Study Sections',
      type: 'blocks',
      blocks: [TextSectionBlock, MediaGridBlock],
    },
  ],
};
