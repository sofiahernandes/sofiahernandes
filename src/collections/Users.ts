import { cookies } from 'next/headers';
import type { CollectionConfig } from 'payload';
import {
  isAdminUser,
  superAdminFieldAccess,
  superAdminOnly,
  superAdminOrSelf,
  type AuthUserLike,
} from '@/lib/access';
import { isSuperAdminEmail } from '@/lib/allowlist';
import {
  GOOGLE_ID_TOKEN_COOKIE,
  googleAuthStrategy,
} from '@/lib/google-auth';

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    group: 'System',
    useAsTitle: 'email',
    defaultColumns: ['email', 'name', 'role', 'updatedAt'],
  },
  auth: {
    strategies: [googleAuthStrategy],
  },
  access: {
    admin: ({ req: { user } }) => isAdminUser(user as AuthUserLike | null),
    create: superAdminOnly,
    read: superAdminOrSelf,
    update: superAdminOrSelf,
    delete: superAdminOnly,
  },
  hooks: {
    beforeChange: [
      ({ data, originalDoc }) => {
        const email =
          typeof data?.email === 'string'
            ? data.email
            : typeof originalDoc?.email === 'string'
              ? originalDoc.email
              : '';

        if (isSuperAdminEmail(email)) {
          return {
            ...data,
            role: 'super-admin',
          };
        }

        return data;
      },
    ],
    beforeDelete: [
      async ({ id, req }) => {
        const doc = await req.payload.findByID({
          collection: 'users',
          id,
          overrideAccess: true,
        });

        if (doc && isSuperAdminEmail(doc.email)) {
          throw new Error('Cannot delete the primary super-admin account.');
        }
      },
    ],
    afterLogout: [
      async () => {
        try {
          const cookieStore = await cookies();
          cookieStore.delete(GOOGLE_ID_TOKEN_COOKIE);
        } catch {
          // Ignore outside Next.js request context
        }
      },
    ],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
    },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'admin',
      saveToJWT: true,
      options: [
        { label: 'Super Admin', value: 'super-admin' },
        { label: 'Admin', value: 'admin' },
      ],
      access: {
        create: superAdminFieldAccess,
        update: superAdminFieldAccess,
      },
      admin: {
        description:
          'Super Admins can manage users and all content. Admins can manage all site content.',
      },
    },
  ],
  versions: false,
};
