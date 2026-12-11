import { Suspense } from 'react';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { AdminLoginForm } from '@/components/admin/AdminLoginForm';
import { getServerSession } from '@/lib/auth/guards';
import { getJwtConfigError } from '@/lib/auth/jwt';
import { getAuthStatusSummary } from '@/lib/auth/store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin Sign In',
  description: 'Sign in to the Kudos Interior Designs studio administration console.',
};

export default async function AdminLoginPage() {
  const session = await getServerSession();
  if (session) {
    redirect('/admin');
  }

  const [summary, jwtConfigError] = await Promise.all([
    getAuthStatusSummary(),
    Promise.resolve(getJwtConfigError()),
  ]);

  return (
    <Suspense fallback={null}>
      <AdminLoginForm
        initialNeedsSetup={summary.needsSetup}
        initialConfigError={jwtConfigError}
      />
    </Suspense>
  );
}
