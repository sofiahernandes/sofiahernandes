import crypto from 'node:crypto';
import { createRemoteJWKSet, jwtVerify } from 'jose';
import type { AuthStrategy, Payload } from 'payload';
import { isSuperAdminEmail } from '@/lib/allowlist';

export const GOOGLE_ID_TOKEN_COOKIE = 'payload_google_id_token';
export const GOOGLE_OAUTH_STATE_COOKIE = 'payload_google_oauth_state';

const issuer = 'https://accounts.google.com';
const jwks = createRemoteJWKSet(
  new URL('https://www.googleapis.com/oauth2/v3/certs'),
);

function getGoogleClientId() {
  const clientId = process.env.GOOGLE_CLIENT_ID;

  if (!clientId) {
    throw new Error('Missing GOOGLE_CLIENT_ID.');
  }

  return clientId;
}

export function resolveGoogleRedirectUri(requestUrl?: string): string {
  if (process.env.GOOGLE_REDIRECT_URI) {
    return process.env.GOOGLE_REDIRECT_URI;
  }

  if (requestUrl) {
    return new URL('/auth/google/callback', requestUrl).toString();
  }

  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  ).replace(/\/+$/, '');
  return `${siteUrl}/auth/google/callback`;
}

export async function verifyGoogleIdToken(idToken: string) {
  const { payload } = await jwtVerify(idToken, jwks, {
    issuer,
    audience: getGoogleClientId(),
  });

  const email = String(payload.email || '')
    .trim()
    .toLowerCase();

  if (!email || payload.email_verified === false) {
    throw new Error('Unverified Google email.');
  }

  return {
    email,
    name: typeof payload.name === 'string' ? payload.name : '',
    claims: payload,
  };
}

export async function findOrProvisionGoogleUser({
  payload,
  email,
  name,
}: {
  payload: Payload;
  email: string;
  name?: string;
}) {
  const normalizedEmail = email.trim().toLowerCase();
  const existing = await payload.find({
    collection: 'users',
    where: {
      email: {
        equals: normalizedEmail,
      },
    },
    limit: 1,
    overrideAccess: true,
  });

  if (existing.docs[0]) {
    return existing.docs[0];
  }

  if (!isSuperAdminEmail(normalizedEmail)) {
    return null;
  }

  return payload.create({
    collection: 'users',
    data: {
      email: normalizedEmail,
      name: name || 'Sofia Botechia Hernandes',
      role: 'super-admin',
      password: crypto.randomBytes(32).toString('hex'),
    },
    overrideAccess: true,
  });
}

export const googleAuthStrategy: AuthStrategy = {
  name: 'google',
  authenticate: async ({ headers, payload }) => {
    const cookieHeader = headers.get('cookie') || '';
    const match = cookieHeader.match(
      /(?:^|;\s*)payload_google_id_token=([^;]+)/,
    );

    if (!match) {
      return { user: null };
    }

    try {
      const idToken = decodeURIComponent(match[1]);
      const verified = await verifyGoogleIdToken(idToken);
      const user = await findOrProvisionGoogleUser({
        payload,
        email: verified.email,
        name: verified.name,
      });

      return {
        user: user
          ? {
              ...user,
              collection: 'users',
              _strategy: 'google',
            }
          : null,
      };
    } catch {
      return { user: null };
    }
  },
};
