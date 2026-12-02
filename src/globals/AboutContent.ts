import type { GlobalConfig } from 'payload';
import { anyone, authenticatedAdmin } from '@/lib/access';
import { CMS_CACHE_TAGS, safeRevalidate } from '@/lib/cms/revalidate';

export const AboutContent: GlobalConfig = {
  slug: 'about-content',
  label: 'About & Character',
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
          tags: [CMS_CACHE_TAGS.aboutContent],
          paths: ['/', '/about', '/llms.txt', '/llms-full.txt'],
        });
      },
    ],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      defaultValue: 'A Little About Me',
    },
    {
      name: 'paragraphs',
      label: 'Bio Paragraphs',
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
      name: 'borderImage',
      label: 'Decorative Side Border Image',
      type: 'upload',
      relationTo: 'media',
      required: false,
    },
    {
      name: 'characterImage',
      label: 'Illustrated Character Base Image',
      type: 'upload',
      relationTo: 'media',
      required: false,
    },
    {
      name: 'characterAlt',
      type: 'text',
      defaultValue: 'Illustrated character to dress up',
    },
    {
      name: 'wardrobe',
      label: 'Interactive Wardrobe Clothes',
      type: 'array',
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
          type: 'row',
          fields: [
            {
              name: 'type',
              type: 'select',
              required: true,
              options: [
                { label: 'Top (Shirt)', value: 'top' },
                { label: 'Bottom (Pants / Skirt)', value: 'bottom' },
              ],
            },
            {
              name: 'isDefault',
              label: 'Selected by default',
              type: 'checkbox',
              defaultValue: false,
            },
          ],
        },
      ],
    },
  ],
};
