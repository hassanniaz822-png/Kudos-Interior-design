'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { siteSettings } from '@/data/siteSettings';
import { KudosLogo } from '@/components/shared/KudosLogo';
import type { NavItem, SocialLink } from '@/types/content';

function HeaderSocialIcon({ platform }: { platform: SocialLink['platform'] }) {
  if (platform === 'Instagram') {
    return <Instagram className="w-3.5 h-3.5" aria-hidden="true" />;
  }
  if (platform === 'LinkedIn') {
    return <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />;
  }
  if (platform === 'Pinterest') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-3.5 h-3.5"
        aria-hidden="true"
      >
        <path d="M8 20l4-9" />
        <path d="M10.7 14c.437 1.263 1.43 2 2.55 2c2.071 0 3.75-1.554 3.75-4a5 5 0 1 0-9.7 1.7" />
        <circle cx="12" cy="12" r="9" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-3.5 h-3.5"
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [pinnedDropdownId, setPinnedDropdownId] = useState<string | null>(null);
  const [openFlyoutId, setOpenFlyoutId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobileL1, setExpandedMobileL1] = useState<string | null>(null);
  const [expandedMobileL2, setExpandedMobileL2] = useState<string | null>(null);

  const navContainerRef = useRef<HTMLDivElement | null>(null);
  const closeDropdownTimerRef = useRef<number | null>(null);
  const closeFlyoutTimerRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    if (closeDropdownTimerRef.current !== null) {
      window.clearTimeout(closeDropdownTimerRef.current);
      closeDropdownTimerRef.current = null;
    }
    if (closeFlyoutTimerRef.current !== null) {
      window.clearTimeout(closeFlyoutTimerRef.current);
      closeFlyoutTimerRef.current = null;
    }
  }, []);

  const closeAllDesktopMenus = useCallback(() => {
    clearTimers();
    setOpenDropdownId(null);
    setPinnedDropdownId(null);
    setOpenFlyoutId(null);
  }, [clearTimers]);

  const scheduleDropdownClose = useCallback(() => {
    if (closeDropdownTimerRef.current !== null) {
      window.clearTimeout(closeDropdownTimerRef.current);
    }
    closeDropdownTimerRef.current = window.setTimeout(() => {
      setOpenDropdownId(null);
      setOpenFlyoutId(null);
    }, 180);
  }, []);

  const scheduleFlyoutClose = useCallback(() => {
    if (closeFlyoutTimerRef.current !== null) {
      window.clearTimeout(closeFlyoutTimerRef.current);
    }
    closeFlyoutTimerRef.current = window.setTimeout(() => {
      setOpenFlyoutId(null);
    }, 150);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    closeAllDesktopMenus();
  }, [pathname, closeAllDesktopMenus]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeAllDesktopMenus();
        setMobileMenuOpen(false);
      }
    };
    const handlePointerDown = (event: PointerEvent) => {
      if (
        navContainerRef.current &&
        !navContainerRef.current.contains(event.target as Node)
      ) {
        closeAllDesktopMenus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
      clearTimers();
    };
  }, [closeAllDesktopMenus, clearTimers]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const isPathActive = (href: string): boolean => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const isNavItemActive = (item: NavItem): boolean => {
    if (isPathActive(item.href)) return true;
    if (!item.children) return false;
    return item.children.some((child) => isNavItemActive(child));
  };

  const phoneHref = `tel:${siteSettings.phone.replace(/[^+\d]/g, '')}`;
  const emailHref = `mailto:${siteSettings.email}`;

  return (
    <>
      {/* Tier 1: Top Utility Bar (Desktop) */}
      <div className="hidden lg:block bg-[#191C20] text-[#E6E2DA] border-b border-white/10 relative z-50">
        <div className="max-w-7xl mx-auto px-6 xl:px-10 h-11 flex items-center justify-between gap-6 text-xs">
          {/* Left: Social Links */}
          <div className="flex items-center gap-3">
            {siteSettings.socialLinks.map((social) => (
              <a
                key={social.platform}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="inline-flex items-center justify-center w-7 h-7 text-[#D8D3CB] hover:text-[#C69749] transition-colors"
              >
                <HeaderSocialIcon platform={social.platform} />
              </a>
            ))}
          </div>

          {/* Right: Email, Phone & Gold Book Appointment CTA */}
          <div className="flex items-center gap-6">
            <a
              href={emailHref}
              className="inline-flex items-center gap-2 text-[#D8D3CB] hover:text-[#FAF9F6] transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-[#C69749]" aria-hidden="true" />
              <span>
                <span className="text-[#9E9990] mr-1">
                  {siteSettings.utilityBarLabels.emailPrefix}
                </span>
                {siteSettings.email}
              </span>
            </a>

            <span className="text-white/15" aria-hidden="true">
              |
            </span>

            <a
              href={phoneHref}
              className="inline-flex items-center gap-2 text-[#D8D3CB] hover:text-[#FAF9F6] transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#C69749]" aria-hidden="true" />
              <span>
                <span className="text-[#9E9990] mr-1">
                  {siteSettings.utilityBarLabels.phonePrefix}
                </span>
                {siteSettings.phone}
              </span>
            </a>

            <Link
              href={siteSettings.headerCta.href}
              className="inline-flex items-center gap-2 bg-[#C69749] hover:bg-[#B89768] text-[#1C1B1A] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap shrink-0 transition-colors"
            >
              <span>{siteSettings.headerCta.label}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Tier 2: Main Dark Charcoal / Slate Sticky Navigation Bar */}
      <header
        className={`sticky top-0 z-50 transition-all duration-200 border-b ${
          isScrolled
            ? 'bg-[#1F2327]/95 backdrop-blur-md border-white/15 shadow-[0_10px_30px_rgba(0,0,0,0.22)]'
            : 'bg-[#1F2327] border-white/10'
        }`}
      >
        <div
          ref={navContainerRef}
          className="max-w-7xl mx-auto px-5 sm:px-6 xl:px-10 h-20 flex items-center justify-between gap-8"
        >
          {/* Left: kudos INTERIOR DESIGNS Brand Mark */}
          <KudosLogo size="lg" />

          {/* Desktop 4 Primary Navigation Items */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-9 xl:gap-11 h-full"
          >
            {siteSettings.navigation.map((item, index) => {
              const active = isNavItemActive(item);
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const isDropdownOpen =
                openDropdownId === item.id || pinnedDropdownId === item.id;
              const alignRight = index >= siteSettings.navigation.length - 2;

              return (
                <div
                  key={item.id}
                  className="relative h-full flex items-center"
                  onMouseEnter={() => {
                    clearTimers();
                    setOpenDropdownId(item.id);
                    if (openDropdownId !== item.id) {
                      setOpenFlyoutId(null);
                    }
                  }}
                  onMouseLeave={() => {
                    if (pinnedDropdownId !== item.id) {
                      scheduleDropdownClose();
                    }
                  }}
                >
                  <div className="flex items-center gap-1">
                    <Link
                      href={item.href}
                      onClick={() => closeAllDesktopMenus()}
                      className={`relative py-2.5 text-[13px] font-medium uppercase tracking-[0.16em] whitespace-nowrap shrink-0 transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-[#C69749] after:transition-all after:duration-200 ${
                        active || isDropdownOpen
                          ? 'text-[#C69749] after:w-full'
                          : 'text-[#FAF9F6] hover:text-[#C69749] after:w-0 hover:after:w-full'
                      }`}
                    >
                      {item.label}
                    </Link>

                    {hasChildren && (
                      <button
                        type="button"
                        aria-label={`Toggle ${item.label} submenu`}
                        aria-expanded={isDropdownOpen}
                        aria-haspopup="true"
                        onClick={() => {
                          clearTimers();
                          if (pinnedDropdownId === item.id) {
                            setPinnedDropdownId(null);
                            setOpenDropdownId(null);
                            setOpenFlyoutId(null);
                          } else {
                            setPinnedDropdownId(item.id);
                            setOpenDropdownId(item.id);
                          }
                        }}
                        className={`p-1.5 transition-colors cursor-pointer ${
                          active || isDropdownOpen
                            ? 'text-[#C69749]'
                            : 'text-[#FAF9F6]/70 hover:text-[#C69749]'
                        }`}
                      >
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isDropdownOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    )}
                  </div>

                  {/* Level 1 Crisp White Dropdown Panel with Invisible Hover Bridge */}
                  {hasChildren && item.children && isDropdownOpen && (
                    <div
                      onMouseEnter={() => {
                        clearTimers();
                        setOpenDropdownId(item.id);
                      }}
                      className={`absolute top-full -mt-1 pt-2.5 w-[244px] z-50 ${
                        alignRight ? 'right-0' : 'left-0'
                      }`}
                    >
                      <ul className="bg-white text-[#1C1B1A] border border-[#E5E0D8] shadow-[0_20px_50px_rgba(0,0,0,0.24)] py-1.5">
                        {item.children.map((child) => {
                          const childActive = isNavItemActive(child);
                          const hasGrandChildren = Boolean(
                            child.children && child.children.length > 0
                          );
                          const isFlyoutOpen = openFlyoutId === child.id;

                          return (
                            <li
                              key={child.id}
                              className="relative"
                              onMouseEnter={() => {
                                if (closeFlyoutTimerRef.current !== null) {
                                  window.clearTimeout(closeFlyoutTimerRef.current);
                                  closeFlyoutTimerRef.current = null;
                                }
                                if (hasGrandChildren) {
                                  setOpenFlyoutId(child.id);
                                } else {
                                  scheduleFlyoutClose();
                                }
                              }}
                              onMouseLeave={() => {
                                if (hasGrandChildren) {
                                  scheduleFlyoutClose();
                                }
                              }}
                            >
                              <div className="flex items-center justify-between border-b border-[#F3EFEA] last:border-b-0">
                                <Link
                                  href={child.href}
                                  onClick={() => closeAllDesktopMenus()}
                                  className={`flex-1 flex items-center justify-between px-5 py-3 text-[12px] uppercase tracking-[0.12em] font-medium transition-colors ${
                                    childActive || isFlyoutOpen
                                      ? 'bg-[#FAF9F6] text-[#9E7E52]'
                                      : 'text-[#1C1B1A] hover:bg-[#FAF9F6] hover:text-[#9E7E52]'
                                  }`}
                                >
                                  <span>{child.label}</span>
                                  {hasGrandChildren && (
                                    <ChevronRight
                                      className="w-3.5 h-3.5 text-[#9E7E52] shrink-0"
                                      aria-hidden="true"
                                    />
                                  )}
                                </Link>
                              </div>

                              {/* Level 2 Nested White Flyout Panel (e.g. FLOORINGS -> SHOP / FLOORING) */}
                              {hasGrandChildren &&
                                child.children &&
                                isFlyoutOpen && (
                                  <div
                                    onMouseEnter={() => {
                                      clearTimers();
                                      setOpenDropdownId(item.id);
                                      setOpenFlyoutId(child.id);
                                    }}
                                    onMouseLeave={() => scheduleFlyoutClose()}
                                    className="absolute -top-1.5 right-full pr-2 -mr-1 xl:right-auto xl:left-full xl:pl-2 xl:-ml-1 xl:pr-0 xl:mr-0 w-[192px] z-50 before:content-[''] before:absolute before:-left-4 before:top-0 before:bottom-0 before:w-5 after:content-[''] after:absolute after:-right-4 after:top-0 after:bottom-0 after:w-5"
                                  >
                                    <ul className="bg-white text-[#1C1B1A] border border-[#E5E0D8] shadow-[0_20px_50px_rgba(0,0,0,0.24)] py-1.5">
                                      {child.children.map((grandChild) => {
                                        const grandChildActive = isPathActive(
                                          grandChild.href
                                        );
                                        return (
                                          <li
                                            key={grandChild.id}
                                            className="border-b border-[#F3EFEA] last:border-b-0"
                                          >
                                            <Link
                                              href={grandChild.href}
                                              onClick={() => closeAllDesktopMenus()}
                                              className={`block px-5 py-3 text-[12px] uppercase tracking-[0.12em] font-medium transition-colors ${
                                                grandChildActive
                                                  ? 'bg-[#FAF9F6] text-[#9E7E52]'
                                                  : 'text-[#1C1B1A] hover:bg-[#FAF9F6] hover:text-[#9E7E52]'
                                              }`}
                                            >
                                              {grandChild.label}
                                            </Link>
                                          </li>
                                        );
                                      })}
                                    </ul>
                                  </div>
                                )}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#FAF9F6] hover:text-[#C69749] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Slide-Over Navigation Drawer (Supports Multi-Level Expansion) */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
          mobileMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"
          onClick={() => setMobileMenuOpen(false)}
        />

        <aside
          aria-label="Mobile Navigation"
          className={`absolute top-0 right-0 bottom-0 w-full max-w-sm bg-[#1F2327] text-[#FAF9F6] border-l border-white/10 flex flex-col transition-transform duration-300 ease-out ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between px-6 h-20 border-b border-white/10 shrink-0">
            <KudosLogo size="md" onClick={() => setMobileMenuOpen(false)} />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-11 h-11 text-[#FAF9F6] hover:text-[#C69749] transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>

          {/* Drawer Multi-Level Accordions */}
          <nav className="flex-1 overflow-y-auto px-6 py-5 space-y-1">
            {siteSettings.navigation.map((item) => {
              const active = isNavItemActive(item);
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const isExpandedL1 = expandedMobileL1 === item.id;

              return (
                <div key={item.id} className="border-b border-white/10 py-1">
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`py-3 text-sm uppercase tracking-[0.16em] font-medium transition-colors ${
                        active ? 'text-[#C69749]' : 'text-[#FAF9F6]'
                      }`}
                    >
                      {item.label}
                    </Link>

                    {hasChildren && (
                      <button
                        type="button"
                        aria-label={`Expand ${item.label}`}
                        aria-expanded={isExpandedL1}
                        onClick={() => {
                          setExpandedMobileL1((prev) =>
                            prev === item.id ? null : item.id
                          );
                          setExpandedMobileL2(null);
                        }}
                        className="inline-flex items-center justify-center w-10 h-10 text-[#FAF9F6]/75 hover:text-[#C69749] cursor-pointer"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isExpandedL1 ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    )}
                  </div>

                  {hasChildren && item.children && isExpandedL1 && (
                    <div className="pl-3 pb-3 space-y-1 border-l border-white/15 ml-1">
                      {item.children.map((child) => {
                        const hasGrandChildren = Boolean(
                          child.children && child.children.length > 0
                        );
                        const isExpandedL2 = expandedMobileL2 === child.id;
                        const childActive = isNavItemActive(child);

                        return (
                          <div key={child.id}>
                            <div className="flex items-center justify-between">
                              <Link
                                href={child.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`py-2 text-xs uppercase tracking-[0.12em] transition-colors ${
                                  childActive
                                    ? 'text-[#C69749] font-medium'
                                    : 'text-[#D8D3CB] hover:text-[#FAF9F6]'
                                }`}
                              >
                                {child.label}
                              </Link>

                              {hasGrandChildren && (
                                <button
                                  type="button"
                                  aria-label={`Expand ${child.label}`}
                                  aria-expanded={isExpandedL2}
                                  onClick={() =>
                                    setExpandedMobileL2((prev) =>
                                      prev === child.id ? null : child.id
                                    )
                                  }
                                  className="inline-flex items-center justify-center w-9 h-9 text-[#D8D3CB] hover:text-[#C69749] cursor-pointer"
                                >
                                  <ChevronDown
                                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                      isExpandedL2 ? 'rotate-180' : ''
                                    }`}
                                    aria-hidden="true"
                                  />
                                </button>
                              )}
                            </div>

                            {hasGrandChildren && child.children && isExpandedL2 && (
                              <div className="pl-3 py-1 space-y-1 border-l border-[#C69749]/40 ml-1">
                                {child.children.map((grandChild) => (
                                  <Link
                                    key={grandChild.id}
                                    href={grandChild.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`block py-1.5 text-xs uppercase tracking-[0.12em] transition-colors ${
                                      isPathActive(grandChild.href)
                                        ? 'text-[#C69749] font-medium'
                                        : 'text-[#A8A49E] hover:text-[#FAF9F6]'
                                    }`}
                                  >
                                    {grandChild.label}
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Drawer Footer: Contact & Book Appointment CTA */}
          <div className="p-6 bg-[#191C20] border-t border-white/10 space-y-4 shrink-0">
            <div className="space-y-2 text-xs text-[#D8D3CB]">
              <p className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-[#C69749] shrink-0" aria-hidden="true" />
                <a href={emailHref} className="hover:text-[#FAF9F6] truncate">
                  {siteSettings.email}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-[#C69749] shrink-0" aria-hidden="true" />
                <a href={phoneHref} className="hover:text-[#FAF9F6] tabular-nums">
                  {siteSettings.phone}
                </a>
              </p>
            </div>

            <div className="flex items-center gap-3">
              {siteSettings.socialLinks.map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex items-center justify-center w-9 h-9 border border-white/15 text-[#D8D3CB] hover:border-[#C69749] hover:text-[#C69749] transition-colors"
                >
                  <HeaderSocialIcon platform={social.platform} />
                </a>
              ))}
            </div>

            <Link
              href={siteSettings.headerCta.href}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#C69749] hover:bg-[#B89768] text-[#1C1B1A] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
            >
              <span>{siteSettings.headerCta.label}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
