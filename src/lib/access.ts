import type { Access, FieldAccess } from 'payload';
import { isSuperAdminEmail } from '@/lib/allowlist';

export type AdminRole = 'super-admin' | 'admin';

export interface AuthUserLike {
  id?: string | number;
  email?: string | null;
  role?: AdminRole | string | null;
}

export function isSuperAdminUser(user?: AuthUserLike | null): boolean {
  if (!user) return false;
  return user.role === 'super-admin' || isSuperAdminEmail(user.email);
}

export function isAdminUser(user?: AuthUserLike | null): boolean {
  if (!user) return false;
  return (
    user.role === 'super-admin' ||
    user.role === 'admin' ||
    isSuperAdminEmail(user.email)
  );
}

export const anyone: Access = () => true;

export const authenticatedAdmin: Access = ({ req: { user } }) =>
  isAdminUser(user as AuthUserLike | null);

export const superAdminOnly: Access = ({ req: { user } }) =>
  isSuperAdminUser(user as AuthUserLike | null);

export const superAdminOrSelf: Access = ({ req: { user } }) => {
  const typedUser = user as AuthUserLike | null;
  if (!typedUser) return false;
  if (isSuperAdminUser(typedUser)) return true;

  return {
    id: {
      equals: typedUser.id,
    },
  };
};

export const superAdminFieldAccess: FieldAccess = ({ req: { user } }) =>
  isSuperAdminUser(user as AuthUserLike | null);
