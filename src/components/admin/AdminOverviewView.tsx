'use client';

import Link from 'next/link';
import {
  ArrowRight,
  FileText,
  FolderKanban,
  Images,
  Inbox,
  SlidersHorizontal,
} from 'lucide-react';
import { useAdmin } from '@/components/admin/AdminContext';
import { AdminImage } from '@/components/admin/AdminImage';

export function AdminOverviewView() {
  const { state, storageMode, cloudinaryConfigured } = useAdmin();

  const activeSlidesCount = state.slides.filter((s) => s.isActive).length;
  const newInquiriesCount = state.inquiries.filter(
    (inq) => inq.status === 'New'
  ).length;
  const bookedInquiriesCount = state.inquiries.filter(
    (inq) => inq.status === 'Booked'
  ).length;

  const summaryStats = [
    {
      label: 'Hero Slides',
      value: state.slides.length,
      detail: `${activeSlidesCount} active on homepage`,
      href: '/admin/slides',
    },
    {
      label: 'Portfolio Projects',
      value: state.projects.length,
      detail: 'Kitchens, wardrobes & flooring',
      href: '/admin/projects',
    },
    {
      label: 'Testimonials',
      value: state.testimonials.length,
      detail: 'Verified client reviews',
      href: '/admin/projects',
    },
    {
      label: 'Media Assets',
      value: state.mediaAssets.length,
      detail: 'Centralized showroom & project URLs',
      href: '/admin/media',
    },
    {
      label: 'Inquiries',
      value: state.inquiries.length,
      detail: `${newInquiriesCount} new · ${bookedInquiriesCount} booked`,
      href: '/admin/inquiries',
    },
  ];

  const quickActions = [
    {
      title: 'Edit Hero Slider',
      description: 'Update the 6 homepage banner slides, headlines, CTAs, and imagery.',
      href: '/admin/slides',
      icon: SlidersHorizontal,
    },
    {
      title: 'Update Showroom & Section Copy',
      description: 'Modify North Harrow showroom contacts, 41-year intro, and headings.',
      href: '/admin/content',
      icon: FileText,
    },
    {
      title: 'Manage Media Library',
      description: 'Add new image URLs with live preview, copy URLs, or swap assets.',
      href: '/admin/media',
      icon: Images,
    },
    {
      title: 'Projects & Client Reviews',
      description: 'Add or edit completed installations and client testimonials.',
      href: '/admin/projects',
      icon: FolderKanban,
    },
    {
      title: 'Review Appointment Inquiries',
      description: 'Filter incoming consultations and update booking statuses.',
      href: '/admin/inquiries',
      icon: Inbox,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Page Intro */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#DAA14C] font-bold mb-1.5">
            North Harrow Studio Workspace
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#202020] tracking-tight">
            Content &amp; Inquiry Overview
          </h1>
          <p className="text-sm text-[#535353] mt-1.5 max-w-2xl">
            {storageMode === 'database'
              ? 'Connected to Neon PostgreSQL with Drizzle ORM.'
              : 'Running in safe preview fallback mode (set DATABASE_URL to persist changes in Neon PostgreSQL).'}{' '}
            {cloudinaryConfigured
              ? 'Cloudinary signed uploads are active.'
              : 'Register image URLs directly or configure Cloudinary keys for file uploads.'}
          </p>
        </div>

        <Link
          href="/admin/slides"
          className="inline-flex items-center justify-center gap-2 bg-[#DAA14C] hover:bg-[#E7B161] text-white px-5 py-3 text-xs font-extrabold uppercase tracking-[0.1em] transition-colors whitespace-nowrap shrink-0"
        >
          <span>Manage Hero Slider</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Unified Summary Stat Grid */}
      <section
        aria-label="Workspace Summary Metrics"
        className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 bg-white border border-[#E8E8E8] divide-y sm:divide-y-0 sm:divide-x divide-[#E8E8E8]"
      >
        {summaryStats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="p-5 sm:p-6 hover:bg-[#FAFAFA] transition-colors group"
          >
            <p className="text-[11px] uppercase tracking-[0.12em] text-[#535353] font-semibold">
              {stat.label}
            </p>
            <p className="text-3xl font-bold text-[#202020] tabular-nums mt-2 group-hover:text-[#DAA14C] transition-colors">
              {stat.value}
            </p>
            <p className="text-xs text-[#535353] mt-1.5">{stat.detail}</p>
          </Link>
        ))}
      </section>

      {/* Main Two-Column Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left: Active Hero Slider Queue */}
        <section className="xl:col-span-7 bg-white border border-[#E8E8E8]">
          <div className="px-6 py-4 border-b border-[#E8E8E8] flex items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-bold text-[#202020]">
                Homepage Hero Slides
              </h2>
              <p className="text-xs text-[#535353] mt-0.5">
                Current rotation order and active slide states
              </p>
            </div>
            <Link
              href="/admin/slides"
              className="text-xs font-bold uppercase tracking-[0.08em] text-[#DAA14C] hover:text-[#23262D] transition-colors whitespace-nowrap shrink-0"
            >
              Edit Slides
            </Link>
          </div>

          <div className="divide-y divide-[#F0F0F0]">
            {state.slides.map((slide, index) => (
              <div
                key={slide.id}
                className="px-6 py-3.5 flex items-center gap-4 hover:bg-[#FAFAFA] transition-colors"
              >
                <span className="text-xs font-mono font-semibold text-[#535353] tabular-nums w-6 shrink-0">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="w-20 h-12 shrink-0 bg-[#23262D] overflow-hidden border border-[#E8E8E8]">
                  <AdminImage
                    src={slide.imageUrl}
                    alt={slide.imageAlt}
                    fallbackLabel="Slide image"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#202020] truncate">
                    {slide.headline}
                  </p>
                  <p className="text-xs text-[#535353] truncate mt-0.5">
                    {slide.primaryCtaLabel} · {slide.primaryCtaHref}
                  </p>
                </div>
                <span
                  className={`text-xs font-semibold whitespace-nowrap shrink-0 ${
                    slide.isActive ? 'text-[#16A34A]' : 'text-[#9B9B9B]'
                  }`}
                >
                  {slide.isActive ? 'Active' : 'Hidden'}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Right: Quick Action Links */}
        <section className="xl:col-span-5 bg-white border border-[#E8E8E8]">
          <div className="px-6 py-4 border-b border-[#E8E8E8]">
            <h2 className="text-base font-bold text-[#202020]">
              Quick Actions
            </h2>
            <p className="text-xs text-[#535353] mt-0.5">
              Jump directly to any Kudos studio editor
            </p>
          </div>

          <div className="divide-y divide-[#F0F0F0]">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Link
                  key={action.href}
                  href={action.href}
                  className="px-6 py-4 flex items-start justify-between gap-4 hover:bg-[#FAFAFA] transition-colors group"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="w-9 h-9 bg-[#23262D] text-[#DAA14C] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#DAA14C] group-hover:text-white transition-colors">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#202020] group-hover:text-[#DAA14C] transition-colors">
                        {action.title}
                      </p>
                      <p className="text-xs text-[#535353] mt-0.5 leading-relaxed">
                        {action.description}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-[#9B9B9B] group-hover:text-[#DAA14C] shrink-0 mt-1 transition-colors"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </section>
      </div>

      {/* Bottom Recent Inquiries Table */}
      <section className="bg-white border border-[#E8E8E8]">
        <div className="px-6 py-4 border-b border-[#E8E8E8] flex items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-[#202020]">
              Recent Appointment Inquiries
            </h2>
            <p className="text-xs text-[#535353] mt-0.5">
              Latest consultation and wardrobe home-measure requests
            </p>
          </div>
          <Link
            href="/admin/inquiries"
            className="text-xs font-bold uppercase tracking-[0.08em] text-[#DAA14C] hover:text-[#23262D] transition-colors whitespace-nowrap shrink-0"
          >
            View All ({state.inquiries.length})
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E8E8E8] bg-[#FAFAFA] text-[11px] uppercase tracking-[0.1em] text-[#535353]">
                <th className="py-3 px-6 font-semibold">Client</th>
                <th className="py-3 px-4 font-semibold">Service</th>
                <th className="py-3 px-4 font-semibold">Type</th>
                <th className="py-3 px-4 font-semibold">Postcode</th>
                <th className="py-3 px-4 font-semibold">Submitted</th>
                <th className="py-3 px-6 font-semibold text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F0F0] text-sm">
              {state.inquiries.slice(0, 5).map((inq) => (
                <tr key={inq.id} className="hover:bg-[#FAFAFA] transition-colors">
                  <td className="py-3 px-6">
                    <p className="font-semibold text-[#202020]">{inq.fullName}</p>
                    <p className="text-xs text-[#535353]">{inq.email}</p>
                  </td>
                  <td className="py-3 px-4 text-[#202020] whitespace-nowrap">
                    {inq.service}
                  </td>
                  <td className="py-3 px-4 text-xs text-[#535353] whitespace-nowrap">
                    {inq.preferredType}
                  </td>
                  <td className="py-3 px-4 font-mono text-xs text-[#535353] tabular-nums whitespace-nowrap">
                    {inq.postcode}
                  </td>
                  <td className="py-3 px-4 font-mono text-xs text-[#535353] tabular-nums whitespace-nowrap">
                    {inq.submittedDate}
                  </td>
                  <td className="py-3 px-6 text-right whitespace-nowrap">
                    <span
                      className={`text-xs font-bold ${
                        inq.status === 'New'
                          ? 'text-[#D97706]'
                          : inq.status === 'Booked'
                            ? 'text-[#16A34A]'
                            : 'text-[#23262D]'
                      }`}
                    >
                      {inq.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
