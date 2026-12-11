'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileStickyBar } from '@/components/layout/MobileStickyBar';
import { FloatingChatWidget } from '@/components/shared/FloatingChatWidget';

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith('/admin');

  if (isAdminRoute) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex flex-col pb-14 lg:pb-0">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingChatWidget />
      <MobileStickyBar />
    </div>
  );
}
