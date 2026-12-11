'use client';

import { useState } from 'react';
import { Mail, MapPin, Phone, Search } from 'lucide-react';
import { useAdmin } from '@/components/admin/AdminContext';
import type { InquiryStatus } from '@/types/admin';

const STATUS_FILTERS: ('All' | InquiryStatus)[] = [
  'All',
  'New',
  'Contacted',
  'Booked',
];

const STATUS_CYCLE: Record<InquiryStatus, InquiryStatus> = {
  New: 'Contacted',
  Contacted: 'Booked',
  Booked: 'New',
};

export function AdminInquiriesManager() {
  const { state, updateInquiryStatus } = useAdmin();
  const [statusFilter, setStatusFilter] = useState<'All' | InquiryStatus>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(
    () => state.inquiries[0]?.id ?? ''
  );

  const filteredInquiries = state.inquiries.filter((inq) => {
    const matchesStatus = statusFilter === 'All' || inq.status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      inq.fullName.toLowerCase().includes(q) ||
      inq.email.toLowerCase().includes(q) ||
      inq.service.toLowerCase().includes(q) ||
      inq.postcode.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const selectedInquiry =
    state.inquiries.find((i) => i.id === selectedId) ??
    filteredInquiries[0] ??
    null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <p className="text-[11px] uppercase tracking-[0.16em] text-[#DAA14C] font-bold mb-1">
          Consultation Pipeline
        </p>
        <h1 className="text-2xl font-bold text-[#202020] tracking-tight">
          Appointments &amp; Contact Inquiries
        </h1>
        <p className="text-sm text-[#535353] mt-1">
          Review North Harrow showroom appointments, wardrobe home measures, and
          project inquiries with status filtering and quick status updates.
        </p>
      </div>

      {/* Filter Tabs + Search */}
      <div className="bg-white border border-[#E8E8E8] p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {STATUS_FILTERS.map((status) => {
            const count =
              status === 'All'
                ? state.inquiries.length
                : state.inquiries.filter((i) => i.status === status).length;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`px-3.5 py-2 text-xs font-bold uppercase tracking-[0.06em] transition-colors cursor-pointer ${
                  statusFilter === status
                    ? 'bg-[#23262D] text-[#DAA14C]'
                    : 'bg-[#F8F8F8] text-[#535353] hover:text-[#202020]'
                }`}
              >
                {status}{' '}
                <span className="tabular-nums opacity-80">({count})</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72 shrink-0">
          <Search
            className="w-4 h-4 text-[#9B9B9B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search client, service, postcode..."
            className="w-full border border-[#E8E8E8] pl-9 pr-3 py-2 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
          />
        </div>
      </div>

      {/* Table + Detail Panel */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-8 bg-white border border-[#E8E8E8] overflow-hidden">
          {filteredInquiries.length === 0 ? (
            <div className="p-10 text-center space-y-3">
              <p className="text-sm font-semibold text-[#202020]">
                No inquiries match the selected filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStatusFilter('All');
                  setSearchQuery('');
                }}
                className="text-xs font-bold uppercase tracking-[0.08em] text-[#DAA14C] cursor-pointer"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E8E8E8] bg-[#FAFAFA] text-[11px] uppercase tracking-[0.1em] text-[#535353]">
                    <th className="py-3 px-5 font-semibold">Client</th>
                    <th className="py-3 px-4 font-semibold">Service</th>
                    <th className="py-3 px-4 font-semibold">Postcode</th>
                    <th className="py-3 px-4 font-semibold">Date</th>
                    <th className="py-3 px-5 font-semibold text-right">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0F0F0] text-sm">
                  {filteredInquiries.map((inq) => {
                    const isSelected = selectedInquiry?.id === inq.id;
                    return (
                      <tr
                        key={inq.id}
                        onClick={() => setSelectedId(inq.id)}
                        className={`cursor-pointer transition-colors ${
                          isSelected ? 'bg-[#F8F8F8]' : 'hover:bg-[#FAFAFA]'
                        }`}
                      >
                        <td className="py-3.5 px-5">
                          <p className="font-semibold text-[#202020]">
                            {inq.fullName}
                          </p>
                          <p className="text-xs text-[#535353]">
                            {inq.preferredType}
                          </p>
                        </td>
                        <td className="py-3.5 px-4 text-[#202020] whitespace-nowrap">
                          {inq.service}
                        </td>
                        <td className="py-3.5 px-4 font-mono text-xs tabular-nums text-[#535353] whitespace-nowrap">
                          {inq.postcode}
                        </td>
                        <td className="py-3.5 px-4 font-mono text-xs tabular-nums text-[#535353] whitespace-nowrap">
                          {inq.submittedDate}
                        </td>
                        <td
                          className="py-3.5 px-5 text-right whitespace-nowrap"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              updateInquiryStatus(
                                inq.id,
                                STATUS_CYCLE[inq.status]
                              )
                            }
                            title="Click to cycle status"
                            className={`px-3 py-1 text-xs font-bold border transition-colors cursor-pointer ${
                              inq.status === 'New'
                                ? 'border-[#D97706]/40 bg-[#FEF3C7]/40 text-[#B45309]'
                                : inq.status === 'Booked'
                                  ? 'border-[#16A34A]/40 bg-[#DCFCE7]/50 text-[#15803D]'
                                  : 'border-[#23262D]/25 bg-[#F8F8F8] text-[#23262D]'
                            }`}
                          >
                            {inq.status}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Selected Inquiry Detail Inspector */}
        {selectedInquiry && (
          <aside className="xl:col-span-4 bg-white border border-[#E8E8E8] p-6 space-y-5">
            <div className="border-b border-[#F0F0F0] pb-4">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#DAA14C] font-bold">
                {selectedInquiry.preferredType}
              </p>
              <h2 className="text-lg font-bold text-[#202020] mt-1">
                {selectedInquiry.fullName}
              </h2>
              <p className="text-xs text-[#535353] mt-0.5 tabular-nums">
                Submitted {selectedInquiry.submittedDate} ·{' '}
                {selectedInquiry.service}
              </p>
            </div>

            <div className="space-y-2.5 text-sm text-[#202020]">
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#DAA14C] shrink-0" aria-hidden="true" />
                <span className="truncate">{selectedInquiry.email}</span>
              </p>
              <p className="flex items-center gap-2.5 tabular-nums">
                <Phone className="w-4 h-4 text-[#DAA14C] shrink-0" aria-hidden="true" />
                <span>{selectedInquiry.phone}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#DAA14C] shrink-0" aria-hidden="true" />
                <span className="font-mono text-xs tabular-nums">
                  {selectedInquiry.postcode}
                </span>
              </p>
            </div>

            <div className="border-t border-[#F0F0F0] pt-4">
              <p className="text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-2">
                Project Notes
              </p>
              <p className="text-sm text-[#202020] leading-relaxed bg-[#F8F8F8] border border-[#E8E8E8] p-4">
                {selectedInquiry.message}
              </p>
            </div>

            <div className="border-t border-[#F0F0F0] pt-4 space-y-2.5">
              <p className="text-xs uppercase tracking-[0.08em] font-semibold text-[#535353]">
                Update Status
              </p>
              <div className="grid grid-cols-3 gap-2">
                {(['New', 'Contacted', 'Booked'] as InquiryStatus[]).map(
                  (status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() =>
                        updateInquiryStatus(selectedInquiry.id, status)
                      }
                      className={`py-2 text-xs font-bold border transition-colors cursor-pointer ${
                        selectedInquiry.status === status
                          ? 'bg-[#23262D] border-[#23262D] text-[#DAA14C]'
                          : 'bg-white border-[#E8E8E8] text-[#535353] hover:border-[#DAA14C]'
                      }`}
                    >
                      {status}
                    </button>
                  )
                )}
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
