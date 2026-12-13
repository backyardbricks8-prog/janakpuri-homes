'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

const NAV_LINKS = [
  { href: '/properties', label: 'Properties' },
  { href: '/#showcase', label: 'Showcase' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const useDarkHeader = !isHome || scrolled || mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          useDarkHeader
            ? 'bg-[#111111]/95 text-[#FFFFFF] border-b border-white/10'
            : 'bg-gradient-to-b from-[#111111]/75 to-transparent text-[#FFFFFF]'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="font-serif text-xl sm:text-2xl tracking-[0.14em] font-medium uppercase text-[#FFFFFF] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A77B]"
          >
            Janakpuri Homes
          </Link>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8 text-[13px] tracking-[0.06em] font-medium"
          >
            {NAV_LINKS.map((item) => {
              const active =
                item.href === pathname ||
                (item.href === '/properties' && pathname.startsWith('/properties'));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A77B] ${
                    active ? 'text-[#C6A77B]' : 'text-[#F5F2EC]/85 hover:text-[#FFFFFF]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#C6A77B]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/contact?intent=site-visit"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs tracking-[0.08em] uppercase font-medium bg-[#C6A77B] text-[#111111] hover:bg-[#D5B88D] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
            >
              Book Site Visit
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#FFFFFF] hover:text-[#C6A77B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A77B]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-[72px] z-40 bg-[#111111] text-[#F5F2EC] lg:hidden overflow-y-auto px-6 py-10 flex flex-col justify-between"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-white/10">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-5 font-serif text-3xl tracking-wide text-[#F5F2EC] hover:text-[#C6A77B] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="pt-8 border-t border-white/10 space-y-5">
              <Link
                href="/contact?intent=site-visit"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center px-6 py-4 text-xs tracking-[0.1em] uppercase font-medium bg-[#C6A77B] text-[#111111]"
              >
                Book a Site Visit
              </Link>
              <div className="text-xs text-[#F5F2EC]/70 space-y-1">
                <p>C5-B/13A, Street Number 3a, Janakpuri, New Delhi 110058</p>
                <p className="tabular-nums">+91 95990 99209 · janakpurihomes@gmail.com</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
