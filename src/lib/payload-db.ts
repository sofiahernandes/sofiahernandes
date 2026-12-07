import { postgresAdapter } from '@payloadcms/db-postgres';

export function getPayloadDatabaseAdapter() {
  const connectionString =
    // The Vercel Neon integration prefixes injected variables with `CMS_`.
    process.env.CMS_POSTGRES_URL ||
    process.env.CMS_DATABASE_URL ||
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    '';

  return postgresAdapter({
    pool: {
      connectionString,
    },
    push:
      process.env.NODE_ENV !== 'production' ||
      process.env.PAYLOAD_DB_PUSH === 'true',
  });
}
