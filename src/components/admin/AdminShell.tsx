'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  CheckCircle2,
  ExternalLink,
  FileText,
  FolderKanban,
  Images,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  RotateCcw,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useAdmin } from '@/components/admin/AdminContext';
import { KudosLogo } from '@/components/shared/KudosLogo';
import type { AdminSessionUser } from '@/lib/auth/jwt';

interface AdminNavEntry {
  label: string;
  href: string;
  icon: typeof LayoutDashboard;
  breadcrumb: string;
}

const ADMIN_NAV_ITEMS: AdminNavEntry[] = [
  {
    label: 'Overview',
    href: '/admin',
    icon: LayoutDashboard,
    breadcrumb: 'Overview Dashboard',
  },
  {
    label: 'Hero Slider',
    href: '/admin/slides',
    icon: SlidersHorizontal,
    breadcrumb: 'Hero Slider Manager',
  },
  {
    label: 'Site Content',
    href: '/admin/content',
    icon: FileText,
    breadcrumb: 'Site & Page Text Editor',
  },
  {
    label: 'Media Library',
    href: '/admin/media',
    icon: Images,
    breadcrumb: 'Media & Image Library',
  },
  {
    label: 'Projects & Reviews',
    href: '/admin/projects',
    icon: FolderKanban,
    breadcrumb: 'Projects & Testimonials',
  },
  {
    label: 'Inquiries',
    href: '/admin/inquiries',
    icon: Inbox,
    breadcrumb: 'Appointments & Inquiries',
  },
];

export function AdminShell({
  children,
  session,
}: {
  children: ReactNode;
  session: AdminSessionUser;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const { lastSavedNote, clearLastSavedNote, resetAllToDefaults, state } =
    useAdmin();

  const handleSignOut = async () => {
    setIsSigningOut(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } finally {
      router.push('/admin/login');
      router.refresh();
    }
  };

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!lastSavedNote) return;
    const timer = window.setTimeout(clearLastSavedNote, 3600);
    return () => window.clearTimeout(timer);
  }, [lastSavedNote, clearLastSavedNote]);

  const currentNav =
    ADMIN_NAV_ITEMS.find((item) =>
      item.href === '/admin'
        ? pathname === '/admin'
        : pathname.startsWith(item.href)
    ) ?? ADMIN_NAV_ITEMS[0];

  const newInquiryCount = state.inquiries.filter(
    (inq) => inq.status === 'New'
  ).length;

  const renderNavLinks = () => (
    <nav aria-label="Admin Navigation" className="px-3 py-5 space-y-1 flex-1">
      {ADMIN_NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const active =
          item.href === '/admin'
            ? pathname === '/admin'
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center justify-between gap-3 px-4 py-3 text-[13px] font-semibold transition-colors ${
              active
                ? 'bg-[#30373E] text-[#DAA14C]'
                : 'text-white/80 hover:bg-[#30373E]/60 hover:text-white'
            }`}
          >
            <span className="flex items-center gap-3 whitespace-nowrap">
              <Icon
                className={`w-4 h-4 shrink-0 ${
                  active ? 'text-[#DAA14C]' : 'text-white/60'
                }`}
                aria-hidden="true"
              />
              <span>{item.label}</span>
            </span>

            {item.href === '/admin/inquiries' && newInquiryCount > 0 && (
              <span className="text-[11px] font-semibold tabular-nums text-[#DAA14C]">
                {newInquiryCount} new
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#F8F8F8] text-[#202020] flex">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-[260px] lg:shrink-0 bg-[#23262D] text-white border-r border-white/10">
        <div className="h-16 px-6 flex items-center justify-between border-b border-white/10">
          <KudosLogo size="sm" />
          <span className="text-[11px] uppercase tracking-[0.14em] text-[#DAA14C] font-bold">
            Studio
          </span>
        </div>

        {renderNavLinks()}

        <div className="p-5 border-t border-white/10 space-y-3">
          <div className="space-y-0.5">
            <p className="text-xs font-semibold text-white truncate">
              {session.name}
            </p>
            <p className="text-[11px] text-[#9B9B9B] truncate">
              Admin · {session.email}
            </p>
          </div>
          <Link
            href="/"
            className="w-full inline-flex items-center justify-center gap-2 border border-white/20 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-white hover:border-[#DAA14C] hover:text-[#DAA14C] transition-colors whitespace-nowrap"
          >
            <span>Open Public Site</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </Link>
          <button
            type="button"
            disabled={isSigningOut}
            onClick={handleSignOut}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#30373E] hover:bg-[#DAA14C] text-white px-4 py-2 text-[11px] font-bold uppercase tracking-[0.1em] transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60"
          >
            <LogOut className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{isSigningOut ? 'Signing Out...' : 'Sign Out'}</span>
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-200 ${
          mobileOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!mobileOpen}
      >
        <div
          className="absolute inset-0 bg-black/60"
          onClick={() => setMobileOpen(false)}
        />
        <aside
          className={`absolute top-0 left-0 bottom-0 w-[268px] bg-[#23262D] text-white border-r border-white/10 flex flex-col transition-transform duration-200 ${
            mobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="h-16 px-5 flex items-center justify-between border-b border-white/10">
            <KudosLogo size="sm" />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close admin navigation"
              className="inline-flex items-center justify-center w-10 h-10 text-white hover:text-[#DAA14C] cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
          {renderNavLinks()}
          <div className="p-5 border-t border-white/10 space-y-2.5">
            <p className="text-xs font-semibold text-white truncate">
              {session.name} (Admin)
            </p>
            <Link
              href="/"
              className="w-full inline-flex items-center justify-center gap-2 border border-white/20 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-white hover:border-[#DAA14C] hover:text-[#DAA14C] transition-colors"
            >
              <span>Open Public Site</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <button
              type="button"
              disabled={isSigningOut}
              onClick={handleSignOut}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#30373E] hover:bg-[#DAA14C] text-white px-4 py-2 text-[11px] font-bold uppercase tracking-[0.1em] transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isSigningOut ? 'Signing Out...' : 'Sign Out'}</span>
            </button>
          </div>
        </aside>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar Contract: Breadcrumb Left, Actions Right */}
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-[#E8E8E8] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open admin navigation"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-[#E8E8E8] text-[#23262D] hover:border-[#DAA14C] hover:text-[#DAA14C] transition-colors cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2 text-sm min-w-0 truncate">
              <Link
                href="/admin"
                className="text-[#535353] hover:text-[#DAA14C] transition-colors font-medium whitespace-nowrap"
              >
                Kudos Studio
              </Link>
              <span className="text-[#9B9B9B]" aria-hidden="true">
                /
              </span>
              <span className="font-semibold text-[#202020] truncate">
                {currentNav.breadcrumb}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={resetAllToDefaults}
              className="inline-flex items-center gap-1.5 border border-[#E8E8E8] bg-white px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#535353] hover:border-[#23262D] hover:text-[#202020] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Reset Defaults</span>
            </button>

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 bg-[#23262D] hover:bg-[#DAA14C] text-white px-4 py-2 text-[11px] font-bold uppercase tracking-[0.08em] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View Site</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </header>

        {/* Feedback Toast Bar */}
        {lastSavedNote && (
          <div className="bg-[#23262D] text-white border-b border-[#DAA14C]/40 px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4">
            <p className="flex items-center gap-2 text-xs sm:text-sm text-white">
              <CheckCircle2
                className="w-4 h-4 text-[#DAA14C] shrink-0"
                aria-hidden="true"
              />
              <span>{lastSavedNote}</span>
            </p>
            <button
              type="button"
              onClick={clearLastSavedNote}
              aria-label="Dismiss notification"
              className="text-white/70 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1360px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
