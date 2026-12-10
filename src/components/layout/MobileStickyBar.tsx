import Link from 'next/link';
import { Calendar, Mail, MessageCircle } from 'lucide-react';
import { siteSettings } from '@/data/siteSettings';
import type { MobileStickyAction } from '@/types/content';

function StickyActionIcon({ id }: { id: MobileStickyAction['id'] }) {
  if (id === 'whatsapp') {
    return (
      <MessageCircle
        className="w-4 h-4 text-[#25D366] mb-1"
        aria-hidden="true"
      />
    );
  }
  if (id === 'email') {
    return <Mail className="w-4 h-4 text-accent-gold mb-1" aria-hidden="true" />;
  }
  return <Calendar className="w-4 h-4 text-accent-gold mb-1" aria-hidden="true" />;
}

export function MobileStickyBar() {
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-white border-t border-[#E8E8E8] shadow-[0_-4px_20px_rgba(0,0,0,0.12)]">
      <div className="grid grid-cols-3 divide-x divide-[#E8E8E8]">
        {siteSettings.mobileStickyActions.map((action) => {
          const hoverColor =
            action.id === 'whatsapp'
              ? 'hover:text-[#25D366]'
              : 'hover:text-accent-gold';
          const className = `flex flex-col items-center justify-center py-2.5 text-[#202020] ${hoverColor} transition-colors`;

          if (action.isExternal || action.href.startsWith('mailto:')) {
            return (
              <a
                key={action.id}
                href={action.href}
                target={action.isExternal ? '_blank' : undefined}
                rel={action.isExternal ? 'noopener noreferrer' : undefined}
                className={className}
              >
                <StickyActionIcon id={action.id} />
                <span className="text-[11px] font-bold uppercase tracking-[0.06em]">
                  {action.label}
                </span>
              </a>
            );
          }

          return (
            <Link key={action.id} href={action.href} className={className}>
              <StickyActionIcon id={action.id} />
              <span className="text-[11px] font-bold uppercase tracking-[0.06em]">
                {action.label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
