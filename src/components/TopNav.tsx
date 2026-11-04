import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAVIGATION_SECTIONS, SOUNDTRACK_DATA } from '../data/portfolioData';
import { useAudioCoordinator } from '../context/AudioCoordinatorContext';
import { MissionSoundtrackControl } from './MissionSoundtrackControl';

interface TopNavProps {
  activeSection: string;
}

export function TopNav({ activeSection }: TopNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { activeTrackId } = useAudioCoordinator();
  const isPrimaryVoiceOrVideoActive =
    Boolean(activeTrackId) && activeTrackId !== SOUNDTRACK_DATA.id;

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
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 xl:px-10 h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#black-box"
          className="font-mono text-[11px] sm:text-xs tracking-[0.14em] sm:tracking-[0.16em] text-[#E7E6D9] hover:text-[#C38A42] tactile-control whitespace-nowrap min-w-0 truncate focus-visible:outline-2 focus-visible:outline-[#C38A42] focus-visible:outline-offset-4"
        >
          <span className="hidden sm:inline">RISHIT PATHANIA · FLIGHT RECORDER</span>
          <span className="sm:hidden">R. PATHANIA · RECORDER</span>
        </a>

        {/* Zone 2: Concise single-line desktop navigation links in Manrope */}
        <nav
          aria-label="Primary Portfolio Navigation"
          className="hidden lg:flex items-center gap-3.5 xl:gap-5 text-[12px] xl:text-[13px] font-sans font-medium shrink-0"
        >
          {NAVIGATION_SECTIONS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`py-1.5 tactile-control whitespace-nowrap shrink-0 border-b-2 focus-visible:outline-2 focus-visible:outline-[#C38A42] focus-visible:outline-offset-4 ${
                  isActive
                    ? 'text-[#E7E6D9] border-[#C38A42]'
                    : 'text-[#A9AA9D] border-transparent hover:text-[#E7E6D9] hover:border-[#778568]/50'
                }`}
              >
                <span className="font-mono text-[10px] xl:text-[11px] text-[#C38A42] mr-1">
                  {item.index}
                </span>
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Global Mission Soundtrack Console + Active Voice/Video Bus Indicator + Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {isPrimaryVoiceOrVideoActive && (
            <div
              role="status"
              aria-live="polite"
              className="hidden md:inline-flex items-center gap-1.5 px-2 py-1 bg-[#252F28]/85 border border-[#C38A42]/60 font-mono text-[10px] text-[#C38A42] tracking-[0.12em]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#C38A42] inline-block shrink-0" />
              <span>LOG ACTIVE</span>
            </div>
          )}

          <MissionSoundtrackControl />

          <a
            href="#next-mission"
            className="hidden sm:inline-flex items-center justify-center min-h-[36px] px-3 xl:px-3.5 py-1.5 text-xs font-sans font-semibold tracking-wide bg-[#252F28] text-[#E7E6D9] border border-[#778568]/50 hover:border-[#C38A42] hover:text-[#C38A42] tactile-control whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C38A42] focus-visible:outline-offset-2"
          >
            Contact Recorder
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/40 tactile-control focus-visible:outline-2 focus-visible:outline-[#C38A42]"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile Portfolio Navigation"
          className="lg:hidden bg-[#111614] border-b border-[#778568]/40 px-5 pt-3 pb-6 max-h-[calc(100vh-4rem)] overflow-y-auto"
        >
          <ul className="flex flex-col divide-y divide-[#778568]/20">
            {NAVIGATION_SECTIONS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={handleNavClick}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex items-center justify-between min-h-[46px] py-3 px-2 font-sans text-sm transition-colors ${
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
                      {isActive ? 'ACTIVE' : 'SECTION'}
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
              className="w-full min-h-[46px] inline-flex items-center justify-center px-4 py-3 text-xs font-sans font-semibold tracking-wide bg-[#C38A42] text-[#111614]"
            >
              Contact Recorder
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
