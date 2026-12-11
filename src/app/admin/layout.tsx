import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { AdminStateProvider } from '@/components/admin/AdminContext';
import { AdminShell } from '@/components/admin/AdminShell';

export const metadata: Metadata = {
  title: 'Admin Preview Console',
  description:
    'Kudos Interior Designs local content, media, portfolio, and inquiry management preview console.',
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <AdminStateProvider>
      <AdminShell>{children}</AdminShell>
    </AdminStateProvider>
  );
}
