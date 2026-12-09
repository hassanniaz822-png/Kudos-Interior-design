import { siteSettings } from '@/data/siteSettings';

export function FloatingChatWidget() {
  const { floatingChat } = siteSettings;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2.5">
      <a
        href={floatingChat.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={floatingChat.ariaLabel}
        className="group inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C69749]"
      >
        <span className="bg-surface text-text-primary border border-border-subtle px-3.5 py-2 text-xs font-medium tracking-wide shadow-[0_10px_28px_rgba(28,27,26,0.16)] transition-transform duration-200 group-hover:-translate-x-0.5 whitespace-nowrap">
          {floatingChat.badgeLabel}
        </span>

        <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#25D366] group-hover:bg-[#1EBE5D] text-white shadow-[0_10px_28px_rgba(37,211,102,0.38)] transition-all duration-200 group-hover:scale-105 shrink-0">
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-6 h-6"
            aria-hidden="true"
          >
            <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.391c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.344-5.141-4.547-.141-.203-1.219-1.625-1.219-3.094 0-1.469.766-2.188 1.047-2.484.266-.297.594-.375.797-.375.203 0 .391.016.563.016.188 0 .422-.063.656.516.25.594.844 2.063.922 2.219.078.141.125.313.031.516-.094.203-.141.328-.297.5-.141.172-.313.391-.438.516-.141.156-.297.313-.125.609.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.469.297.141.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.141.281.094 1.734.813 2.031.969.297.141.5.219.578.344.078.125.078.719-.172 1.422z" />
          </svg>
        </span>
      </a>
    </div>
  );
}
