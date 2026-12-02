import type { GlobalConfig } from 'payload';
import { anyone, authenticatedAdmin } from '@/lib/access';
import { CMS_CACHE_TAGS, safeRevalidate } from '@/lib/cms/revalidate';

export const DesktopSettings: GlobalConfig = {
  slug: 'desktop-settings',
  label: 'Desktop & Navigation',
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
          tags: [CMS_CACHE_TAGS.desktopSettings],
          paths: ['/', '/about', '/projects', '/resume', '/contact'],
        });
      },
    ],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Windows & Artwork',
          fields: [
            {
              name: 'homeWindow',
              label: 'Home Window',
              type: 'group',
              fields: [
                {
                  name: 'title',
                  type: 'text',
                  required: true,
                  defaultValue: 'Home',
                },
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  required: false,
                },
                {
                  name: 'imageAlt',
                  type: 'text',
                  defaultValue:
                    'Sofia Botechia Hernandes — Software Developer and AI Engineer portfolio cover',
                },
                {
                  name: 'srHeading',
                  label: 'Accessible Heading (SR-Only)',
                  type: 'text',
                  defaultValue:
                    'Sofia Botechia Hernandes — Software Developer & AI Engineer',
                },
              ],
            },
            {
              name: 'gardenWindow',
              label: 'Garden Window',
              type: 'group',
              fields: [
                {
                  name: 'title',
                  type: 'text',
                  required: true,
                  defaultValue: 'Garden',
                },
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  required: false,
                },
                {
                  name: 'imageAlt',
                  type: 'text',
                  defaultValue:
                    'Illustrated garden artwork in Sofia Botechia Hernandes portfolio',
                },
              ],
            },
            {
              name: 'folderIcon',
              label: 'Desktop Folder Icon',
              type: 'upload',
              relationTo: 'media',
              required: false,
            },
            {
              name: 'folderLabels',
              label: 'Desktop Folder Labels',
              type: 'group',
              fields: [
                {
                  name: 'projects',
                  type: 'text',
                  defaultValue: 'Projects',
                },
                {
                  name: 'about',
                  type: 'text',
                  defaultValue: 'About',
                },
                {
                  name: 'resume',
                  type: 'text',
                  defaultValue: 'Resume',
                },
                {
                  name: 'contact',
                  type: 'text',
                  defaultValue: 'Contact',
                },
              ],
            },
            {
              name: 'projectsUi',
              label: 'Projects Window Labels',
              type: 'group',
              fields: [
                {
                  name: 'shelfTitle',
                  type: 'text',
                  defaultValue: 'Projects',
                },
                {
                  name: 'capabilitiesLabel',
                  type: 'text',
                  defaultValue: 'Capabilities & Tags',
                },
                {
                  name: 'processLabel',
                  type: 'text',
                  defaultValue: 'Engineering Process',
                },
                {
                  name: 'detailsLabel',
                  type: 'text',
                  defaultValue: 'Project Details',
                },
              ],
            },
          ],
        },
        {
          label: 'Navbar & Dock',
          fields: [
            {
              name: 'navbar',
              type: 'group',
              fields: [
                {
                  name: 'logo',
                  type: 'upload',
                  relationTo: 'media',
                  required: false,
                },
                {
                  name: 'logoAlt',
                  type: 'text',
                  defaultValue: 'Sofia Botechia Hernandes icon',
                },
                {
                  name: 'homeAriaLabel',
                  type: 'text',
                  defaultValue: 'Sofia Botechia Hernandes Home',
                },
                {
                  name: 'menuItems',
                  type: 'array',
                  fields: [
                    {
                      name: 'label',
                      type: 'text',
                      required: true,
                    },
                  ],
                },
              ],
            },
            {
              name: 'dockApps',
              label: 'Dock Applications & Shortcuts',
              type: 'array',
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'appId',
                      label: 'ID',
                      type: 'text',
                      required: true,
                    },
                    {
                      name: 'name',
                      type: 'text',
                      required: true,
                    },
                  ],
                },
                {
                  name: 'icon',
                  type: 'upload',
                  relationTo: 'media',
                  required: false,
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'actionType',
                      type: 'select',
                      required: true,
                      defaultValue: 'window',
                      options: [
                        { label: 'Open Desktop Window', value: 'window' },
                        { label: 'Open External Link', value: 'external' },
                      ],
                    },
                    {
                      name: 'windowComponent',
                      type: 'select',
                      required: false,
                      options: [
                        { label: 'Finder', value: 'Finder' },
                        { label: 'Terminal', value: 'Terminal' },
                      ],
                      admin: {
                        condition: (_, siblingData) =>
                          siblingData?.actionType === 'window',
                      },
                    },
                    {
                      name: 'href',
                      label: 'External URL / mailto:',
                      type: 'text',
                      required: false,
                      admin: {
                        condition: (_, siblingData) =>
                          siblingData?.actionType === 'external',
                      },
                    },
                  ],
                },
                {
                  name: 'dividerBefore',
                  label: 'Show divider before this item',
                  type: 'checkbox',
                  defaultValue: false,
                },
              ],
            },
          ],
        },
        {
          label: 'Terminal',
          fields: [
            {
              name: 'terminal',
              type: 'group',
              fields: [
                {
                  name: 'prompt',
                  type: 'text',
                  defaultValue: 'sofia.hernandes@macbook-pro ~ $',
                },
                {
                  name: 'welcomeMessage',
                  type: 'text',
                  defaultValue: "Type 'help' to see available commands",
                },
                {
                  name: 'helpHeader',
                  type: 'text',
                  defaultValue: 'Available commands:',
                },
                {
                  name: 'helpLines',
                  type: 'array',
                  fields: [
                    {
                      name: 'text',
                      type: 'text',
                      required: true,
                    },
                  ],
                },
                {
                  name: 'notFoundHint',
                  type: 'text',
                  defaultValue: 'Type "help" to see available commands',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
