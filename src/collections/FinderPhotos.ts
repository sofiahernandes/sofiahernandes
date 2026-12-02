import type { CollectionConfig } from 'payload';
import { anyone, authenticatedAdmin } from '@/lib/access';
import { CMS_CACHE_TAGS, safeRevalidate } from '@/lib/cms/revalidate';

const revalidateFinder = () => {
  safeRevalidate({
    tags: [CMS_CACHE_TAGS.finderGallery],
    paths: ['/'],
  });
};

export const FinderPhotos: CollectionConfig = {
  slug: 'finder-photos',
  admin: {
    group: 'Portfolio',
    useAsTitle: 'label',
    defaultColumns: ['label', 'group', 'order', 'visible'],
  },
  access: {
    read: anyone,
    create: authenticatedAdmin,
    update: authenticatedAdmin,
    delete: authenticatedAdmin,
  },
  hooks: {
    afterChange: [
      () => {
        revalidateFinder();
      },
    ],
    afterDelete: [
      () => {
        revalidateFinder();
      },
    ],
  },
  fields: [
    {
      name: 'label',
      type: 'text',
      required: true,
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'alt',
      type: 'text',
      required: false,
      admin: {
        description: 'Optional override; falls back to the Media alt text.',
      },
    },
    {
      name: 'group',
      type: 'select',
      defaultValue: 'old',
      options: [
        { label: 'Old Images', value: 'old' },
        { label: 'New Images', value: 'new' },
        { label: 'Featured', value: 'featured' },
      ],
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
      },
    },
    {
      name: 'visible',
      type: 'checkbox',
      defaultValue: true,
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
      },
    },
  ],
};
