import type { GlobalConfig } from 'payload';
import { anyone, authenticatedAdmin } from '@/lib/access';
import { CMS_CACHE_TAGS, safeRevalidate } from '@/lib/cms/revalidate';

export const ContactAndSeo: GlobalConfig = {
  slug: 'contact-and-seo',
  label: 'Contact & SEO',
  admin: {
    group: 'Site',
  },
  access: {
    read: anyone,
    update: authenticatedAdmin,
  },
  hooks: {
    afterChange: [
      () => {
        safeRevalidate({
          tags: [CMS_CACHE_TAGS.contactAndSeo],
          paths: [
            '/',
            '/about',
            '/projects',
            '/resume',
            '/contact',
            '/sitemap.xml',
            '/manifest.webmanifest',
            '/llms.txt',
            '/llms-full.txt',
          ],
        });
      },
    ],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Contact Window',
          fields: [
            {
              name: 'contactHeading',
              type: 'text',
              required: true,
              defaultValue: 'Contact Sofia Botechia Hernandes',
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'phoneLabel',
                  type: 'text',
                  defaultValue: 'Phone number',
                },
                {
                  name: 'phoneDisplay',
                  type: 'text',
                  defaultValue: '+55(11)94447-8200',
                },
                {
                  name: 'phoneSchema',
                  label: 'Phone (Schema / tel: format)',
                  type: 'text',
                  defaultValue: '+55-11-94447-8200',
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'emailLabel',
                  type: 'text',
                  defaultValue: 'Email',
                },
                {
                  name: 'email',
                  type: 'email',
                  required: true,
                  defaultValue: 'sofiahernandes.dev@gmail.com',
                },
              ],
            },
            {
              name: 'socialChannels',
              label: 'Social & Contact Links',
              type: 'array',
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'label',
                      type: 'text',
                      required: true,
                    },
                    {
                      name: 'displayText',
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
                  name: 'includeInJsonLd',
                  label: 'Include in Schema.org sameAs',
                  type: 'checkbox',
                  defaultValue: true,
                },
              ],
            },
          ],
        },
        {
          label: 'SEO & Identity',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'siteName',
                  type: 'text',
                  required: true,
                  defaultValue: 'Sofia Botechia Hernandes',
                },
                {
                  name: 'shortName',
                  type: 'text',
                  required: true,
                  defaultValue: 'Sofia Botechia',
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'title',
                  label: 'Default Page Title',
                  type: 'text',
                  required: true,
                  defaultValue:
                    'Sofia Botechia Hernandes | Software Developer & AI Engineer',
                },
                {
                  name: 'titleTemplate',
                  type: 'text',
                  required: true,
                  defaultValue: '%s | Sofia Botechia Hernandes',
                },
              ],
            },
            {
              name: 'description',
              label: 'Default Meta Description',
              type: 'textarea',
              required: true,
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'locale',
                  type: 'text',
                  defaultValue: 'en_US',
                },
                {
                  name: 'twitterCreator',
                  type: 'text',
                  defaultValue: '@sofiabotechia',
                },
              ],
            },
            {
              name: 'ogImage',
              label: 'Default OpenGraph Image (1200×630)',
              type: 'upload',
              relationTo: 'media',
              required: false,
            },
            {
              name: 'ogImageAlt',
              type: 'text',
              defaultValue:
                'Sofia Botechia Hernandes — Software Developer & AI Engineer interactive macOS desktop portfolio',
            },
            {
              name: 'keywords',
              type: 'array',
              fields: [
                {
                  name: 'value',
                  type: 'text',
                  required: true,
                },
              ],
            },
            {
              name: 'author',
              label: 'Author / Schema.org Person',
              type: 'group',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'name', type: 'text', required: true },
                    { name: 'alternateName', type: 'text' },
                    { name: 'role', type: 'text', required: true },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'givenName', type: 'text' },
                    { name: 'additionalName', type: 'text' },
                    { name: 'familyName', type: 'text' },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'city', type: 'text' },
                    { name: 'region', type: 'text' },
                    { name: 'country', type: 'text' },
                    { name: 'countryName', type: 'text' },
                  ],
                },
                {
                  name: 'worksFor',
                  type: 'text',
                },
                {
                  name: 'languages',
                  type: 'array',
                  fields: [
                    { name: 'name', type: 'text', required: true },
                    { name: 'code', type: 'text', required: true },
                    { name: 'proficiency', type: 'text' },
                  ],
                },
                {
                  name: 'knowsAbout',
                  type: 'array',
                  fields: [{ name: 'topic', type: 'text', required: true }],
                },
              ],
            },
          ],
        },
        {
          label: 'Route Descriptions & 404',
          fields: [
            {
              name: 'aboutDescription',
              label: '/about Meta Description',
              type: 'textarea',
            },
            {
              name: 'projectsDescription',
              label: '/projects Meta Description',
              type: 'textarea',
            },
            {
              name: 'resumeDescription',
              label: '/resume Meta Description',
              type: 'textarea',
            },
            {
              name: 'contactDescription',
              label: '/contact Meta Description',
              type: 'textarea',
            },
            {
              name: 'notFound',
              label: '404 Page Content',
              type: 'group',
              fields: [
                {
                  name: 'heading',
                  type: 'text',
                  defaultValue: '404 — Page Not Found',
                },
                {
                  name: 'description',
                  type: 'textarea',
                  defaultValue:
                    'The requested resource does not exist on Sofia Botechia Hernandes’s portfolio.',
                },
                {
                  name: 'ctaLabel',
                  type: 'text',
                  defaultValue: 'Return to Desktop Portfolio',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
