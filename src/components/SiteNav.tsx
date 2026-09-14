'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Phone, Menu, X } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { trackEvent } from '@/lib/analytics';

interface SiteNavProps {
  variant?: 'dark' | 'light';
}

const NAV_LINKS = [
  { href: '/group-health', label: 'Group Health' },
  { href: '/healthcare-costs', label: 'Healthcare Costs' },
  { href: '/about', label: 'About Us' },
];

export function SiteNav({ variant = 'dark' }: SiteNavProps) {
  const pathname = usePathname();
  const isDark = variant === 'dark';
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav
      className={`sticky top-0 z-50 backdrop-blur-md ${
        isDark
          ? 'bg-ocean/80 border-b border-white/10'
          : 'bg-white/80 border-b border-slate-200/50'
      }`}
    >
      <div className="container mx-auto px-6 py-3">
        <div className="flex items-center justify-between gap-6">
          <Link href="/" className="flex items-center shrink-0" aria-label="BoostWellbeing home">
            <BrandLogo variant={isDark ? 'negative' : 'positive'} className="h-10 lg:h-11 w-auto" priority />
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8 whitespace-nowrap">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={
                    isActive
                      ? isDark
                        ? 'text-white font-semibold underline underline-offset-8 decoration-moss decoration-2'
                        : 'text-ocean font-semibold underline underline-offset-8 decoration-moss decoration-2'
                      : isDark
                        ? 'text-white/80 hover:text-white transition-colors font-medium'
                        : 'text-slate-600 hover:text-ocean transition-colors font-medium'
                  }
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href="tel:+6421720710"
              onClick={() => trackEvent('phone_link_click', { location: 'navbar_desktop' })}
              className={`inline-flex items-center gap-1.5 font-medium ${
                isDark ? 'text-white/80 hover:text-white' : 'text-slate-600 hover:text-ocean'
              } transition-colors`}
              aria-label="Call 021 720 710"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden xl:inline">021 720 710</span>
            </a>
            <Link
              href="/portal/login"
              onClick={() => trackEvent('client_login_click', { location: 'navbar_desktop' })}
              className={`text-sm font-medium transition-colors ${
                isDark ? 'text-white/60 hover:text-white' : 'text-slate-500 hover:text-ocean'
              }`}
            >
              Client Login
            </Link>
            <Link
              href="/contact"
              onClick={() => trackEvent('cta_click', { label: 'get_started', location: 'navbar_desktop' })}
              className={`px-6 py-2.5 rounded-lg font-semibold hover:shadow-xl transition-all ${
                isDark ? 'bg-moss text-ocean hover:bg-white' : 'bg-ocean text-white hover:bg-ocean-light'
              }`}
            >
              Get Started
            </Link>
          </div>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden p-2 rounded-lg ${
              isDark ? 'text-white hover:bg-white/10' : 'text-ocean hover:bg-slate-100'
            } transition-colors`}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className={`lg:hidden mt-4 pb-4 border-t ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
            <div className="flex flex-col gap-1 pt-4">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`py-3 px-4 rounded-lg text-lg font-medium ${
                      isActive
                        ? isDark
                          ? 'text-white bg-white/10'
                          : 'text-ocean bg-ocean/10'
                        : isDark
                          ? 'text-white/80 hover:text-white hover:bg-white/5'
                          : 'text-slate-700 hover:text-ocean hover:bg-cream'
                    } transition-colors`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <a
                href="tel:+6421720710"
                onClick={() => trackEvent('phone_link_click', { location: 'navbar_mobile' })}
                className={`py-3 px-4 rounded-lg text-lg font-medium inline-flex items-center gap-2 ${
                  isDark ? 'text-white/80 hover:text-white hover:bg-white/5' : 'text-slate-700 hover:text-ocean hover:bg-cream'
                } transition-colors`}
              >
                <Phone className="w-5 h-5" />
                021 720 710
              </a>

              <Link
                href="/portal/login"
                onClick={() => {
                  trackEvent('client_login_click', { location: 'navbar_mobile' });
                  setMobileOpen(false);
                }}
                className={`py-3 px-4 rounded-lg text-lg font-medium ${
                  isDark ? 'text-white/70 hover:text-white hover:bg-white/5' : 'text-slate-600 hover:text-ocean hover:bg-cream'
                } transition-colors`}
              >
                Client Login
              </Link>

              <Link
                href="/contact"
                onClick={() => {
                  trackEvent('cta_click', { label: 'get_started', location: 'navbar_mobile' });
                  setMobileOpen(false);
                }}
                className={`mt-2 px-6 py-3 rounded-lg font-semibold text-center text-lg hover:shadow-xl transition-all ${
                  isDark ? 'bg-moss text-ocean hover:bg-white' : 'bg-ocean text-white hover:bg-ocean-light'
                }`}
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
