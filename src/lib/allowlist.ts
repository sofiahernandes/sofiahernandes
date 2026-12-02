export const SUPER_ADMIN_EMAIL = (
  process.env.ADMIN_EMAIL || 'sofiahernandes.dev@gmail.com'
)
  .trim()
  .toLowerCase();

export function isSuperAdminEmail(email?: string | null): boolean {
  const normalizedEmail = email?.trim().toLowerCase();
  return Boolean(normalizedEmail && normalizedEmail === SUPER_ADMIN_EMAIL);
}

export function isAllowedEmail(email?: string | null): boolean {
  return isSuperAdminEmail(email);
}
