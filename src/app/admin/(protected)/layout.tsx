import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { redirect } from 'next/navigation';
import { AdminStateProvider } from '@/components/admin/AdminContext';
import { AdminShell } from '@/components/admin/AdminShell';
import { getServerSession } from '@/lib/auth/guards';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin Console',
  description:
    'Kudos Interior Designs content, media, portfolio, and inquiry management console.',
};

export default async function ProtectedAdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await getServerSession();
  if (!session) {
    redirect('/admin/login');
  }

  return (
    <AdminStateProvider>
      <AdminShell session={session}>{children}</AdminShell>
    </AdminStateProvider>
  );
}
