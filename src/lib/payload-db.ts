import { postgresAdapter } from '@payloadcms/db-postgres';

export function getPayloadDatabaseAdapter() {
  const connectionString =
    process.env.DATABASE_URL || process.env.POSTGRES_URL || '';

  return postgresAdapter({
    pool: {
      connectionString,
    },
    push:
      process.env.NODE_ENV !== 'production' ||
      process.env.PAYLOAD_DB_PUSH === 'true',
  });
}
