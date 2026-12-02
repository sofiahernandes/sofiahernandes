import path from 'path';
import type { CollectionConfig } from 'payload';
import { anyone, authenticatedAdmin } from '@/lib/access';
import { CMS_CACHE_TAGS, safeRevalidate } from '@/lib/cms/revalidate';

const revalidateMediaConsumers = () => {
  safeRevalidate({
    tags: Object.values(CMS_CACHE_TAGS),
    paths: ['/', '/about', '/projects', '/resume', '/contact'],
  });
};

export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    group: 'Media',
    useAsTitle: 'alt',
    defaultColumns: ['filename', 'alt', 'category', 'mimeType', 'updatedAt'],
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
        if (!data?.alt && typeof data?.filename === 'string') {
          data.alt = data.filename.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ');
        }

        return data;
      },
    ],
    afterChange: [
      () => {
        revalidateMediaConsumers();
      },
    ],
    afterDelete: [
      () => {
        revalidateMediaConsumers();
      },
    ],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
    {
      name: 'caption',
      type: 'text',
      required: false,
    },
    {
      name: 'category',
      type: 'select',
      defaultValue: 'other',
      options: [
        { label: 'Desktop & Windows', value: 'desktop' },
        { label: 'About & Character', value: 'about' },
        { label: 'Wardrobe / Clothes', value: 'clothes' },
        { label: 'Finder Gallery', value: 'finder' },
        { label: 'Projects', value: 'projects' },
        { label: 'Resume / PDF', value: 'resume' },
        { label: 'SEO & OpenGraph', value: 'seo' },
        { label: 'Icons & Dock', value: 'icons' },
        { label: 'Other', value: 'other' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'seedKey',
      type: 'text',
      unique: true,
      index: true,
      required: false,
      admin: {
        position: 'sidebar',
        readOnly: true,
        description: 'Internal key used by the seed script to prevent duplicate uploads.',
      },
    },
  ],
  upload: {
    staticDir: path.resolve(process.cwd(), 'temp/media'),
    mimeTypes: [
      'image/*',
      'video/mp4',
      'video/webm',
      'application/pdf',
    ],
  },
};
