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
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#black-box"
          className="font-mono text-xs sm:text-sm font-medium tracking-wider text-[#E7E6D9] hover:text-[#C38A42] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C38A42] focus-visible:outline-offset-4"
        >
          RISHIT PATHANIA · FLIGHT RECORDER
        </a>

        {/* Zone 2: Concise single-line desktop navigation links */}
        <nav
          aria-label="Primary Portfolio Navigation"
          className="hidden lg:flex items-center gap-6 text-xs font-mono"
        >
          {NAVIGATION_SECTIONS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 focus-visible:outline-2 focus-visible:outline-[#C38A42] focus-visible:outline-offset-4 ${
                  isActive
                    ? 'text-[#E7E6D9] border-[#C38A42]'
                    : 'text-[#A9AA9D] border-transparent hover:text-[#E7E6D9]'
                }`}
              >
                {item.index}. {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#next-mission"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-mono font-medium bg-[#C38A42] text-[#111614] hover:bg-[#d49b52] transition-colors rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#E7E6D9] focus-visible:outline-offset-2"
          >
            Contact Recorder
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/40 rounded-sm focus-visible:outline-2 focus-visible:outline-[#C38A42]"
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
          className="lg:hidden bg-[#111614] border-b border-[#778568]/40 px-4 pt-3 pb-6"
        >
          <ul className="flex flex-col space-y-1">
            {NAVIGATION_SECTIONS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={handleNavClick}
                    className={`flex items-center justify-between py-2.5 px-3 font-mono text-xs rounded-sm transition-colors ${
                      isActive
                        ? 'bg-[#252F28] text-[#C38A42] font-medium'
                        : 'text-[#E7E6D9] hover:bg-[#252F28]/60'
                    }`}
                  >
                    <span>
                      {item.index}. {item.label}
                    </span>
                    <span className="text-[#A9AA9D]">Jump</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 pt-4 border-t border-[#778568]/30">
            <a
              href="#next-mission"
              onClick={handleNavClick}
              className="w-full inline-flex items-center justify-center px-4 py-2.5 text-xs font-mono font-medium bg-[#C38A42] text-[#111614] rounded-sm"
            >
              Contact Recorder
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
