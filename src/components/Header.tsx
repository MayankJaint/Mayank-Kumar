/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { PERSONAL_DETAILS } from '../data';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 32);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        id="app-header"
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
          isScrolled
            ? 'bg-noir/95 border-b hairline'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 h-16 md:h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top-anchor"
            className="serif text-xl md:text-2xl font-medium tracking-tight text-ivory whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne"
            id="nav-logo"
          >
            {PERSONAL_DETAILS.name}
          </a>

          {/* Zone 2: 4 concise single-line navigation links */}
          <nav
            className="hidden md:flex items-center gap-8 text-sm text-stone"
            id="desktop-nav"
            aria-label="Primary Navigation"
          >
            <a
              href="#work"
              className="link-underline hover:text-ivory transition-colors whitespace-nowrap shrink-0"
            >
              Work
            </a>
            <a
              href="#experience"
              className="link-underline hover:text-ivory transition-colors whitespace-nowrap shrink-0"
            >
              Experience
            </a>
            <a
              href="#credentials"
              className="link-underline hover:text-ivory transition-colors whitespace-nowrap shrink-0"
            >
              Credentials
            </a>
            <a
              href={PERSONAL_DETAILS.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-champagne hover:text-ivory transition-colors whitespace-nowrap shrink-0"
            >
              Resume
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="hidden md:flex items-center shrink-0">
            <a
              href="#contact"
              id="nav-contact-cta"
              className="px-4 py-2 text-xs font-semibold text-noir bg-ivory hover:bg-champagne rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne"
            >
              Contact
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            id="mobile-menu-toggle"
            className="md:hidden flex items-center justify-center w-11 h-11 text-ivory hover:text-champagne transition-colors"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-30 bg-noir flex flex-col justify-center px-8 transition-transform duration-300 md:hidden ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        <nav className="flex flex-col gap-6 serif text-4xl font-light">
          <a
            href="#work"
            className="py-2 text-ivory hover:text-champagne transition-colors"
            onClick={() => setMobileMenuOpen(false)}
          >
            Work
          </a>
          <a
            href="#experience"
            className="py-2 text-ivory hover:text-champagne transition-colors"
            onClick={() => setMobileMenuOpen(false)}
          >
            Experience
          </a>
          <a
            href="#credentials"
            className="py-2 text-ivory hover:text-champagne transition-colors"
            onClick={() => setMobileMenuOpen(false)}
          >
            Credentials
          </a>
          <a
            href={PERSONAL_DETAILS.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2 text-champagne hover:text-ivory transition-colors"
            onClick={() => setMobileMenuOpen(false)}
          >
            Resume
          </a>
          <a
            href="#contact"
            className="mt-4 inline-flex items-center justify-center px-6 py-3 text-base font-sans font-semibold bg-ivory text-noir hover:bg-champagne rounded-lg"
            onClick={() => setMobileMenuOpen(false)}
          >
            Contact
          </a>
        </nav>
      </div>
    </>
  );
}
