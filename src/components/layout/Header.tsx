'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ChevronDown,
  ChevronRight,
  Instagram,
  Mail,
  Menu,
  Phone,
  X,
  Youtube,
} from 'lucide-react';
import { siteSettings } from '@/data/siteSettings';
import { KudosLogo } from '@/components/shared/KudosLogo';
import type { NavItem, SocialLink } from '@/types/content';

function HeaderSocialIcon({ platform }: { platform: SocialLink['platform'] }) {
  if (platform === 'Instagram') {
    return <Instagram className="w-3.5 h-3.5" aria-hidden="true" />;
  }
  if (platform === 'YouTube') {
    return <Youtube className="w-3.5 h-3.5" aria-hidden="true" />;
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
  if (platform === 'Houzz') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-3.5 h-3.5"
        aria-hidden="true"
      >
        <path d="M12.5 3L5 7.4V21h5.2v-5.8h3.6V21H19V11.2L12.5 7.5V3z" />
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
  const [pinnedFlyoutId, setPinnedFlyoutId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobileL1, setExpandedMobileL1] = useState<string | null>(null);
  const [expandedMobileL2, setExpandedMobileL2] = useState<string | null>(null);

  const navContainerRef = useRef<HTMLDivElement | null>(null);
  const closeDropdownTimerRef = useRef<number | null>(null);
  const closeFlyoutTimerRef = useRef<number | null>(null);

  const isOverlayHero = pathname === '/' || pathname === '/fitted-wardrobes';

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
    setPinnedFlyoutId(null);
  }, [clearTimers]);

  const scheduleDropdownClose = useCallback(() => {
    if (closeDropdownTimerRef.current !== null) {
      window.clearTimeout(closeDropdownTimerRef.current);
    }
    closeDropdownTimerRef.current = window.setTimeout(() => {
      setOpenDropdownId(null);
      setOpenFlyoutId(null);
      setPinnedFlyoutId(null);
    }, 220);
  }, []);

  const scheduleFlyoutClose = useCallback(() => {
    if (closeFlyoutTimerRef.current !== null) {
      window.clearTimeout(closeFlyoutTimerRef.current);
    }
    closeFlyoutTimerRef.current = window.setTimeout(() => {
      setOpenFlyoutId((current) => (pinnedFlyoutId === current ? current : null));
    }, 180);
  }, [pinnedFlyoutId]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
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

  const isSubItemActive = (item: NavItem): boolean => {
    if (pathname === item.href) return true;
    if (!item.children) return false;
    return item.children.some((grandChild) => pathname === grandChild.href);
  };

  const phoneHref = `tel:${siteSettings.phone.replace(/[^+\d]/g, '')}`;
  const emailHref = `mailto:${siteSettings.email}`;

  return (
    <>
      <div
        className={
          isOverlayHero
            ? 'fixed top-0 inset-x-0 z-50 transition-colors duration-300'
            : 'sticky top-0 z-50'
        }
      >
        {/* Top Announcement Strip matching >>> SUMMER SALE IS NOW ON <<< */}
        <div className="bg-[#1B1D22] text-white border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 py-1.5 text-center">
            <Link
              href={siteSettings.announcementBanner.href}
              className="text-[12px] sm:text-[13px] font-bold tracking-[0.06em] text-white hover:text-accent-gold transition-colors"
            >
              {siteSettings.announcementBanner.text}
            </Link>
          </div>
        </div>

        {/* Tier 1: Top Utility Bar (Desktop) */}
        <div
          className={`hidden lg:block border-b border-white/10 transition-colors duration-300 ${
            isOverlayHero && !isScrolled
              ? 'bg-[#23262D]/55 backdrop-blur-xs'
              : 'bg-[#23262D]'
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 xl:px-10 h-11 flex items-center justify-between gap-6 text-xs text-white/90">
            {/* Left: Social Links */}
            <div className="flex items-center gap-2.5">
              {siteSettings.socialLinks.map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex items-center justify-center w-7 h-7 text-white/85 hover:text-accent-gold transition-colors"
                >
                  <HeaderSocialIcon platform={social.platform} />
                </a>
              ))}
            </div>

            {/* Right: Email, Phone & Gold Book appointment CTA */}
            <div className="flex items-center gap-5">
              <a
                href={emailHref}
                className="inline-flex items-center gap-2 text-white/90 hover:text-accent-gold transition-colors whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5 text-accent-gold" aria-hidden="true" />
                <span>
                  <span className="text-white/60 mr-1">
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
                className="inline-flex items-center gap-2 text-white/90 hover:text-accent-gold transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-accent-gold" aria-hidden="true" />
                <span>
                  <span className="text-white/60 mr-1">
                    {siteSettings.utilityBarLabels.phonePrefix}
                  </span>
                  {siteSettings.phone}
                </span>
              </a>

              <Link
                href={siteSettings.headerCta.href}
                className="inline-flex items-center justify-center bg-accent-gold hover:bg-accent-gold-hover text-white px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors"
              >
                {siteSettings.headerCta.label}
              </Link>
            </div>
          </div>
        </div>

        {/* Tier 2: Main Navigation Bar */}
        <header
          className={`transition-all duration-300 border-b ${
            isOverlayHero && !isScrolled
              ? 'bg-gradient-to-b from-[#23262D]/80 to-[#23262D]/35 border-white/10 backdrop-blur-[2px]'
              : 'bg-[#23262D]/98 backdrop-blur-md border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.28)]'
          }`}
        >
          <div
            ref={navContainerRef}
            className="max-w-7xl mx-auto px-5 sm:px-6 xl:px-10 h-20 flex items-center justify-between gap-8"
          >
            {/* Left: Original Kudos Logo */}
            <KudosLogo size="lg" />

            {/* Desktop 4 Primary Navigation Items */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-8 xl:gap-11 h-full"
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
                      if (pinnedDropdownId && pinnedDropdownId !== item.id) {
                        setPinnedDropdownId(null);
                      }
                      if (openDropdownId !== item.id) {
                        setOpenFlyoutId(null);
                        setPinnedFlyoutId(null);
                      }
                    }}
                    onMouseLeave={() => {
                      if (pinnedDropdownId !== item.id) {
                        scheduleDropdownClose();
                      }
                    }}
                  >
                    <div className="group/nav flex items-center gap-1">
                      <Link
                        href={item.href}
                        onClick={() => closeAllDesktopMenus()}
                        className={`relative py-2 text-[13px] xl:text-[13.5px] font-semibold uppercase tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-accent-gold after:transition-all after:duration-200 ${
                          active || isDropdownOpen
                            ? 'text-accent-gold after:w-full'
                            : 'text-white group-hover/nav:text-accent-gold after:w-0 group-hover/nav:after:w-full'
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
                              setPinnedFlyoutId(null);
                            } else {
                              setPinnedDropdownId(item.id);
                              setOpenDropdownId(item.id);
                              setOpenFlyoutId(null);
                              setPinnedFlyoutId(null);
                            }
                          }}
                          className={`p-1 transition-colors cursor-pointer ${
                            active || isDropdownOpen
                              ? 'text-accent-gold'
                              : 'text-white/80 group-hover/nav:text-accent-gold'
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

                    {/* Level 1 Dropdown Panel */}
                    {hasChildren && item.children && isDropdownOpen && (
                      <div
                        onMouseEnter={() => {
                          clearTimers();
                          setOpenDropdownId(item.id);
                        }}
                        className={`absolute top-full -mt-1 pt-2 min-w-[290px] w-max max-w-[340px] z-50 ${
                          alignRight ? 'right-0' : 'left-0'
                        }`}
                      >
                        <ul className="bg-white text-[#23262D] border border-[#E8E8E8] shadow-[0_18px_45px_rgba(0,0,0,0.22)] py-2.5">
                          {item.children.map((child) => {
                            const childActive = isSubItemActive(child);
                            const hasGrandChildren = Boolean(
                              child.children && child.children.length > 0
                            );
                            const isFlyoutOpen =
                              openFlyoutId === child.id ||
                              pinnedFlyoutId === child.id;

                            return (
                              <li
                                key={child.id}
                                className="relative border-b border-[#F2F2F2] last:border-b-0"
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
                                  if (hasGrandChildren && pinnedFlyoutId !== child.id) {
                                    scheduleFlyoutClose();
                                  }
                                }}
                              >
                                <div
                                  className={`group/row flex items-center justify-between transition-colors ${
                                    childActive || isFlyoutOpen
                                      ? 'bg-[#FAFAFA] text-accent-gold'
                                      : 'text-[#23262D] hover:bg-[#FAFAFA] hover:text-accent-gold'
                                  }`}
                                >
                                  <Link
                                    href={child.href}
                                    onClick={(event) => {
                                      if (hasGrandChildren && !isFlyoutOpen) {
                                        event.preventDefault();
                                        clearTimers();
                                        setPinnedDropdownId(item.id);
                                        setOpenDropdownId(item.id);
                                        setPinnedFlyoutId(child.id);
                                        setOpenFlyoutId(child.id);
                                        return;
                                      }
                                      closeAllDesktopMenus();
                                    }}
                                    className={`flex-1 flex items-center justify-between px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.06em] whitespace-nowrap transition-colors ${
                                      childActive || isFlyoutOpen
                                        ? 'text-accent-gold'
                                        : 'text-[#23262D] group-hover/row:text-accent-gold'
                                    }`}
                                  >
                                    <span>{child.label}</span>
                                  </Link>

                                  {hasGrandChildren && (
                                    <button
                                      type="button"
                                      aria-label={`Toggle ${child.label} submenu`}
                                      aria-expanded={isFlyoutOpen}
                                      aria-haspopup="true"
                                      onClick={() => {
                                        clearTimers();
                                        setPinnedDropdownId(item.id);
                                        setOpenDropdownId(item.id);
                                        if (isFlyoutOpen) {
                                          setPinnedFlyoutId(null);
                                          setOpenFlyoutId(null);
                                        } else {
                                          setPinnedFlyoutId(child.id);
                                          setOpenFlyoutId(child.id);
                                        }
                                      }}
                                      className={`pr-5 pl-2 py-3 cursor-pointer transition-colors ${
                                        childActive || isFlyoutOpen
                                          ? 'text-accent-gold'
                                          : 'text-[#23262D] group-hover/row:text-accent-gold'
                                      }`}
                                    >
                                      <ChevronRight
                                        className="w-3.5 h-3.5 shrink-0"
                                        aria-hidden="true"
                                      />
                                    </button>
                                  )}
                                </div>

                                {/* Level 2 Nested White Flyout Panel */}
                                {hasGrandChildren &&
                                  child.children &&
                                  isFlyoutOpen && (
                                    <div
                                      onMouseEnter={() => {
                                        clearTimers();
                                        setOpenDropdownId(item.id);
                                        setOpenFlyoutId(child.id);
                                      }}
                                      onMouseLeave={() => {
                                        if (pinnedFlyoutId !== child.id) {
                                          scheduleFlyoutClose();
                                        }
                                      }}
                                      className={`absolute -top-2.5 min-w-[215px] w-max z-50 before:content-[''] before:absolute before:top-0 before:bottom-0 before:w-5 ${
                                        alignRight
                                          ? 'right-full pr-1.5 before:-right-4'
                                          : 'left-full pl-1.5 before:-left-4'
                                      }`}
                                    >
                                      <ul className="bg-white text-[#23262D] border border-[#E8E8E8] shadow-[0_18px_45px_rgba(0,0,0,0.22)] py-2.5">
                                        {child.children.map((grandChild) => {
                                          const grandChildActive =
                                            pathname === grandChild.href;
                                          return (
                                            <li
                                              key={grandChild.id}
                                              className="border-b border-[#F2F2F2] last:border-b-0"
                                            >
                                              <Link
                                                href={grandChild.href}
                                                onClick={() => closeAllDesktopMenus()}
                                                className={`block px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.06em] whitespace-nowrap transition-colors ${
                                                  grandChildActive
                                                    ? 'bg-[#FAFAFA] text-accent-gold'
                                                    : 'text-[#23262D] hover:bg-[#FAFAFA] hover:text-accent-gold'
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
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-white hover:text-accent-gold transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </header>
      </div>

      {/* Mobile Slide-Over Navigation Drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
          mobileMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        <div
          className="absolute inset-0 bg-black/65 backdrop-blur-[2px]"
          onClick={() => setMobileMenuOpen(false)}
        />

        <aside
          aria-label="Mobile Navigation"
          className={`absolute top-0 right-0 bottom-0 w-full max-w-sm bg-[#23262D] text-white border-l border-white/10 flex flex-col transition-transform duration-300 ease-out ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between px-6 h-20 border-b border-white/10 shrink-0">
            <KudosLogo size="md" onClick={() => setMobileMenuOpen(false)} />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-11 h-11 text-white hover:text-accent-gold transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>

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
                      className={`py-3 text-[13px] font-semibold uppercase tracking-[0.06em] transition-colors ${
                        active ? 'text-accent-gold' : 'text-white'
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
                        className="inline-flex items-center justify-center w-10 h-10 text-white/75 hover:text-accent-gold cursor-pointer"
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
                        const childActive = isSubItemActive(child);

                        return (
                          <div key={child.id}>
                            <div className="flex items-center justify-between">
                              <Link
                                href={child.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`py-2 text-xs font-semibold uppercase tracking-[0.06em] transition-colors ${
                                  childActive
                                    ? 'text-accent-gold'
                                    : 'text-[#EDEDED] hover:text-white'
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
                                  className="inline-flex items-center justify-center w-9 h-9 text-[#EDEDED] hover:text-accent-gold cursor-pointer"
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
                              <div className="pl-3 py-1 space-y-1 border-l border-accent-gold/40 ml-1">
                                {child.children.map((grandChild) => (
                                  <Link
                                    key={grandChild.id}
                                    href={grandChild.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`block py-1.5 text-xs font-medium uppercase tracking-[0.06em] transition-colors ${
                                      pathname === grandChild.href
                                        ? 'text-accent-gold'
                                        : 'text-[#9B9B9B] hover:text-white'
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

          <div className="p-6 bg-[#1B1D22] border-t border-white/10 space-y-4 shrink-0">
            <div className="space-y-2 text-xs text-[#EDEDED]">
              <p className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-accent-gold shrink-0" aria-hidden="true" />
                <a href={emailHref} className="hover:text-white truncate">
                  {siteSettings.email}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-accent-gold shrink-0" aria-hidden="true" />
                <a href={phoneHref} className="hover:text-white tabular-nums">
                  {siteSettings.phone}
                </a>
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              {siteSettings.socialLinks.map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex items-center justify-center w-9 h-9 border border-white/15 text-white/85 hover:border-accent-gold hover:text-accent-gold transition-colors"
                >
                  <HeaderSocialIcon platform={social.platform} />
                </a>
              ))}
            </div>

            <Link
              href={siteSettings.headerCta.href}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center bg-accent-gold hover:bg-accent-gold-hover text-white px-5 py-3 text-xs font-extrabold uppercase tracking-[0.11em] transition-colors"
            >
              {siteSettings.headerCta.label}
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
