import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAVIGATION_SECTIONS } from '../data/portfolioData';

interface TopNavProps {
  activeSection: string;
}

export function TopNav({ activeSection }: TopNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile drawer on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-[#111614]/95 backdrop-blur-md border-b border-[#778568]/30">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#black-box"
          className="font-mono text-xs tracking-[0.16em] text-[#E7E6D9] hover:text-[#C38A42] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C38A42] focus-visible:outline-offset-4"
        >
          RISHIT PATHANIA · FLIGHT RECORDER
        </a>

        {/* Zone 2: Concise single-line desktop navigation links in Manrope */}
        <nav
          aria-label="Primary Portfolio Navigation"
          className="hidden lg:flex items-center gap-7 text-[13px] font-sans font-medium"
        >
          {NAVIGATION_SECTIONS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b focus-visible:outline-2 focus-visible:outline-[#C38A42] focus-visible:outline-offset-4 ${
                  isActive
                    ? 'text-[#E7E6D9] border-[#C38A42]'
                    : 'text-[#A9AA9D] border-transparent hover:text-[#E7E6D9]'
                }`}
              >
                <span className="font-mono text-[11px] text-[#C38A42] mr-1.5">
                  {item.index}
                </span>
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#next-mission"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-sans font-semibold tracking-wide bg-[#252F28] text-[#E7E6D9] border border-[#778568]/50 hover:border-[#C38A42] hover:text-[#C38A42] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C38A42] focus-visible:outline-offset-2"
          >
            Contact Recorder
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/40 focus-visible:outline-2 focus-visible:outline-[#C38A42]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile Portfolio Navigation"
          className="lg:hidden bg-[#111614] border-b border-[#778568]/40 px-5 pt-3 pb-6"
        >
          <ul className="flex flex-col divide-y divide-[#778568]/20">
            {NAVIGATION_SECTIONS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={handleNavClick}
                    className={`flex items-center justify-between py-3 px-2 font-sans text-sm transition-colors ${
                      isActive
                        ? 'text-[#C38A42] font-semibold'
                        : 'text-[#E7E6D9] hover:text-[#C38A42]'
                    }`}
                  >
                    <span>
                      <span className="font-mono text-xs text-[#C38A42] mr-2">
                        {item.index}.
                      </span>
                      {item.label}
                    </span>
                    <span className="font-mono text-[11px] text-[#A9AA9D]">
                      SECTION
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 pt-4 border-t border-[#778568]/30">
            <a
              href="#next-mission"
              onClick={handleNavClick}
              className="w-full inline-flex items-center justify-center px-4 py-2.5 text-xs font-sans font-semibold tracking-wide bg-[#C38A42] text-[#111614]"
            >
              Contact Recorder
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
