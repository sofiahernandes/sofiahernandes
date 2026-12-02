'use client';

import { useSearchParams } from 'next/navigation';

export default function GoogleSignInButton() {
  const searchParams = useSearchParams();
  const error = searchParams.get('error');

  return (
    <div style={{ width: '100%', marginBottom: '1.25rem' }}>
      {error === 'forbidden' && (
        <p
          style={{
            marginBottom: '0.75rem',
            padding: '0.625rem 0.75rem',
            borderRadius: '6px',
            backgroundColor: '#fef2f2',
            border: '1px solid #fecaca',
            color: '#991b1b',
            fontSize: '0.85rem',
          }}
        >
          This Google account is not authorized to access the admin panel.
        </p>
      )}

      {error === 'google_auth' && (
        <p
          style={{
            marginBottom: '0.75rem',
            padding: '0.625rem 0.75rem',
            borderRadius: '6px',
            backgroundColor: '#fef2f2',
            border: '1px solid #fecaca',
            color: '#991b1b',
            fontSize: '0.85rem',
          }}
        >
          Google sign-in failed. Please try again.
        </p>
      )}

      <a
        href="/auth/google/start"
        style={{
          display: 'inline-flex',
          width: '100%',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem',
          borderRadius: '8px',
          border: '1px solid rgba(0,0,0,0.2)',
          padding: '0.65rem 1rem',
          fontSize: '0.875rem',
          fontWeight: 500,
          textDecoration: 'none',
          color: 'inherit',
        }}
      >
        Sign in with Google
      </a>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          marginTop: '1rem',
          color: 'rgba(0,0,0,0.45)',
          fontSize: '0.75rem',
        }}
      >
        <span
          style={{ flex: 1, height: '1px', backgroundColor: 'rgba(0,0,0,0.12)' }}
        />
        <span>or sign in with email &amp; password</span>
        <span
          style={{ flex: 1, height: '1px', backgroundColor: 'rgba(0,0,0,0.12)' }}
        />
      </div>
    </div>
  );
}
