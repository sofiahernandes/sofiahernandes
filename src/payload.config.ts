import path from 'path';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob';
import { buildConfig } from 'payload';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

import { FinderPhotos } from './collections/FinderPhotos';
import { Media } from './collections/Media';
import { Projects } from './collections/Projects';
import { Users } from './collections/Users';
import { AboutContent } from './globals/AboutContent';
import { ContactAndSeo } from './globals/ContactAndSeo';
import { DesktopSettings } from './globals/DesktopSettings';
import { ResumeContent } from './globals/ResumeContent';

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);
const payloadSecret =
  process.env.PAYLOAD_SECRET ||
  (process.env.NODE_ENV === 'production' ? '' : 'dev-payload-secret');

const blobToken = process.env.BLOB_READ_WRITE_TOKEN;

export default buildConfig({
  admin: {
    user: Users.slug,
    theme: 'light',
    components: {
      beforeLogin: ['@/components/admin/GoogleSignInButton#default'],
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Projects, FinderPhotos],
  globals: [DesktopSettings, AboutContent, ResumeContent, ContactAndSeo],
  plugins: [
    vercelBlobStorage({
      enabled: Boolean(blobToken),
      collections: {
        media: true,
      },
      token: blobToken || '',
      clientUploads: true,
    }),
  ],
  db: postgresAdapter({
    pool: {
      connectionString:
        process.env.CMS_POSTGRES_URL ||
        process.env.CMS_DATABASE_URL ||
        process.env.DATABASE_URL ||
        process.env.POSTGRES_URL ||
        '',
    },
    push:
      process.env.NODE_ENV !== 'production' ||
      process.env.PAYLOAD_DB_PUSH === 'true',
  }),
  secret: payloadSecret,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  sharp,
});
