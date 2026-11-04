import React, { useState, useCallback } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Image as ImageIcon,
} from 'lucide-react';
import { THESIS_OS_DATA } from '../data/portfolioData';
import { useModalDialog } from '../utils/useModalDialog';

/**
 * 04.A ThesisOS — IN PROGRESS Product Walkthrough & Build Status Component
 * Connects the five actual ThesisOS screenshots in logical workflow order (01 -> 02 -> 04 -> 05 -> 03),
 * preserves original widescreen proportions (object-fit: contain), provides fullscreen inspection,
 * includes the 5-part product-development narrative, and conservatively separates
 * WORKING, IN DEVELOPMENT, and PLANNED capabilities.
 */
export function ThesisOsWalkthrough() {
  const screenshots = THESIS_OS_DATA.screenshots;
  const totalSteps = screenshots.length;

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [failedScreens, setFailedScreens] = useState<Record<string, boolean>>(
    {}
  );

  const activeScreen = screenshots[currentIndex];
  const isCurrentMissing = Boolean(failedScreens[activeScreen.id]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? totalSteps - 1 : prev - 1));
  }, [totalSteps]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === totalSteps - 1 ? 0 : prev + 1));
  }, [totalSteps]);

  const { dialogRef, closeButtonRef } = useModalDialog({
    isOpen: lightboxOpen,
    onClose: () => setLightboxOpen(false),
    onPrev: handlePrev,
    onNext: handleNext,
  });

  return (
    <div className="bg-[#252F28]/40 border border-[#778568]/35 p-4 sm:p-10 space-y-12">
      {/* ===================================================================
          1. HEADER, IN PROGRESS STATUS & PROTOTYPE FINANCIAL DISCLAIMER
      =================================================================== */}
      <div className="space-y-4 pb-7 border-b border-[#778568]/25">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em]">
            SYSTEM BUILD · PERSONAL VALUATION WORKBENCH
          </span>
          <span className="px-3.5 py-1 bg-[#111614] border border-[#C38A42]/70 font-mono text-[11px] text-[#C38A42] tracking-[0.14em]">
            {THESIS_OS_DATA.statusBadge} · PERSONAL SOFTWARE PROTOTYPE
          </span>
        </div>

        <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#E7E6D9] tracking-tight">
          {THESIS_OS_DATA.name} — {THESIS_OS_DATA.statusBadge}
        </h3>

        <p className="font-sans text-base font-medium text-[#E7E6D9]/90 editorial-measure leading-relaxed">
          {THESIS_OS_DATA.tagline}
        </p>

        <p className="font-sans text-sm text-[#A9AA9D] leading-[1.72] editorial-measure">
          {THESIS_OS_DATA.description}
        </p>

        <div className="bg-[#111614] border-l-2 border-[#C38A42] p-4 font-mono text-xs text-[#A9AA9D] leading-relaxed">
          {THESIS_OS_DATA.prototypeDisclaimer}
        </div>
      </div>

      {/* ===================================================================
          2. CONCISE 5-PART PRODUCT-DEVELOPMENT NARRATIVE (Open Editorial Strip)
      =================================================================== */}
      <div className="space-y-5">
        <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em]">
          PRODUCT DEVELOPMENT NARRATIVE · THESISOS ({THESIS_OS_DATA.statusBadge})
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {THESIS_OS_DATA.narrative.map((item) => (
            <div
              key={item.code}
              className="border-t-2 border-[#778568]/40 hover:border-[#C38A42]/75 pt-4 pr-2 flex flex-col justify-between space-y-2.5 tactile-control"
            >
              <div className="space-y-1.5">
                <div className="font-mono text-[10px] text-[#C38A42] tracking-[0.14em]">
                  {item.code}
                </div>
                <h4 className="font-serif text-xl sm:text-2xl text-[#E7E6D9] leading-snug">
                  {item.title}
                </h4>
              </div>
              <p className="font-sans text-xs sm:text-[13px] text-[#A9AA9D] leading-relaxed">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ===================================================================
          3. FIVE-SCREENSHOT EDITORIAL PRODUCT WALKTHROUGH (01 -> 02 -> 04 -> 05 -> 03)
      =================================================================== */}
      <div className="bg-[#111614]/65 border border-[#778568]/35 p-4 sm:p-8 space-y-6">
        {/* Walkthrough Top Controls Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-[#778568]/25">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.14em]">
              <span className="text-[#C38A42]">{activeScreen.stepCode}</span>
              <span className="text-[#778568]">·</span>
              <span className="text-[#E7E6D9]">{activeScreen.moduleLabel}</span>
              <span className="text-[#778568]">·</span>
              <span className="text-[#C38A42]">{activeScreen.buildStatus}</span>
            </div>
            <h4 className="font-serif text-2xl sm:text-3xl text-[#E7E6D9]">
              {activeScreen.title}
            </h4>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous ThesisOS screenshot"
              className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-sans font-semibold tracking-wide bg-[#111614] text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/45 hover:border-[#C38A42] transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42]"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next ThesisOS screenshot"
              className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-sans font-semibold tracking-wide bg-[#111614] text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/45 hover:border-[#C38A42] transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42]"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Open ${activeScreen.title} in fullscreen view`}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-sans font-semibold tracking-wide bg-[#252F28] text-[#E7E6D9] hover:text-[#C38A42] border border-[#C38A42]/60 hover:border-[#C38A42] transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42]"
            >
              <Maximize2 className="w-3.5 h-3.5 text-[#C38A42]" />
              <span>Fullscreen View</span>
            </button>
          </div>
        </div>

        {/* Uncropped Widescreen Screenshot Stage (1535x730 native ratio preserved via object-contain) */}
        <div className="bg-[#111614] border border-[#778568]/35 relative min-h-[240px] sm:min-h-[440px] flex items-center justify-center p-3 sm:p-5 overflow-hidden">
          {!isCurrentMissing ? (
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Inspect ${activeScreen.title} in fullscreen view`}
              className="w-full h-full flex items-center justify-center cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#C38A42]"
            >
              <img
                key={activeScreen.src}
                src={activeScreen.src}
                alt={activeScreen.title}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedScreens((prev) => ({
                    ...prev,
                    [activeScreen.id]: true,
                  }))
                }
                className="w-full h-auto max-h-[560px] object-contain transition-opacity duration-200"
              />
            </button>
          ) : (
            <div className="p-8 text-center space-y-2">
              <ImageIcon className="w-8 h-8 text-[#778568] mx-auto" />
              <div className="font-mono text-xs text-[#C38A42]">
                {activeScreen.title}
              </div>
              <p className="font-mono text-[11px] text-[#A9AA9D]">
                public{activeScreen.src}
              </p>
            </div>
          )}
        </div>

        {/* Active Screenshot Editable Caption & Prototype Output Attribution */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-2 items-start">
          <div className="lg:col-span-8 space-y-1.5">
            <div className="font-mono text-[10px] text-[#C38A42] tracking-[0.14em]">
              INTERFACE WALKTHROUGH NOTE
            </div>
            <p className="font-sans text-sm text-[#E7E6D9]/90 leading-relaxed">
              {activeScreen.caption}
            </p>
          </div>
          <div className="lg:col-span-4 bg-[#252F28]/40 border border-[#778568]/30 p-3.5 space-y-1">
            <div className="font-mono text-[10px] text-[#C38A42] tracking-[0.14em]">
              PROTOTYPE DATA ATTRIBUTION
            </div>
            <p className="font-sans text-xs text-[#A9AA9D] leading-relaxed">
              {activeScreen.prototypeNote}
            </p>
          </div>
        </div>

        {/* Five-Screen Selector Strip (Uncropped Thumbnails) */}
        <div className="pt-4 border-t border-[#778568]/25 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] text-[#A9AA9D] tracking-[0.14em]">
              WALKTHROUGH SEQUENCE (5 SCREENS · CLICK TO SELECT)
            </span>
            <span className="font-mono text-[11px] text-[#778568]">
              NATIVE 1535×730 ASPECT RATIO PRESERVED
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {screenshots.map((screen, idx) => {
              const isSelected = idx === currentIndex;
              const isMissing = Boolean(failedScreens[screen.id]);

              return (
                <button
                  key={screen.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Select ${screen.stepCode}: ${screen.title}`}
                  aria-current={isSelected ? 'true' : undefined}
                  className={`text-left bg-[#111614] border p-2.5 flex flex-col justify-between gap-2.5 transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42] ${
                    isSelected
                      ? 'border-[#C38A42] bg-[#252F28]/50'
                      : 'border-[#778568]/35 hover:border-[#778568]/75'
                  }`}
                >
                  <div className="w-full aspect-[16/8] bg-[#111614] flex items-center justify-center overflow-hidden border border-[#778568]/20">
                    {!isMissing ? (
                      <img
                        src={screen.src}
                        alt={screen.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedScreens((prev) => ({
                            ...prev,
                            [screen.id]: true,
                          }))
                        }
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <span className="font-mono text-[10px] text-[#778568]">
                        {screen.stepCode}
                      </span>
                    )}
                  </div>

                  <div className="space-y-0.5">
                    <div
                      className={`font-mono text-[10px] tracking-[0.12em] ${
                        isSelected ? 'text-[#C38A42]' : 'text-[#A9AA9D]'
                      }`}
                    >
                      {screen.stepCode}
                    </div>
                    <div className="font-sans text-xs font-medium text-[#E7E6D9] line-clamp-2 leading-snug">
                      {screen.title}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ===================================================================
          4. CONSERVATIVE 3-COLUMN FEATURE STATE BREAKDOWN
             (01 · WORKING / 02 · IN DEVELOPMENT / 03 · PLANNED)
      =================================================================== */}
      <div className="space-y-4 pt-2">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em]">
            VERIFIED CAPABILITY BREAKDOWN · THESISOS ({THESIS_OS_DATA.statusBadge})
          </div>
          <span className="font-mono text-[11px] text-[#A9AA9D]">
            PROTOTYPE SCREENS CLASSIFIED CONSERVATIVELY
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* WORKING */}
          <div className="bg-[#111614] border border-[#778568]/30 p-5">
            <div className="font-mono text-[11px] text-[#E7E6D9] mb-3 pb-2 border-b border-[#778568]/25 flex items-center justify-between">
              <span>01 · WORKING</span>
              <span className="text-[#778568]">IMPLEMENTED BASELINE</span>
            </div>
            <ul className="space-y-2.5 font-sans text-sm text-[#A9AA9D] leading-relaxed">
              {THESIS_OS_DATA.columns.working.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          {/* IN DEVELOPMENT */}
          <div className="bg-[#111614] border border-[#C38A42]/45 p-5">
            <div className="font-mono text-[11px] text-[#C38A42] mb-3 pb-2 border-b border-[#778568]/25 flex items-center justify-between">
              <span>02 · IN DEVELOPMENT</span>
              <span>PROTOTYPE WORKFLOWS</span>
            </div>
            <ul className="space-y-2.5 font-sans text-sm text-[#E7E6D9]/90 leading-relaxed">
              {THESIS_OS_DATA.columns.inDevelopment.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          {/* PLANNED */}
          <div className="bg-[#111614] border border-[#778568]/30 p-5">
            <div className="font-mono text-[11px] text-[#A9AA9D] mb-3 pb-2 border-b border-[#778568]/25 flex items-center justify-between">
              <span>03 · PLANNED</span>
              <span>NEXT STEPS</span>
            </div>
            <ul className="space-y-2.5 font-sans text-sm text-[#A9AA9D] leading-relaxed">
              {THESIS_OS_DATA.columns.planned.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* ===================================================================
          5. FULLSCREEN IMAGE VIEWER MODAL (Preserves Native Aspect Ratio)
      =================================================================== */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`ThesisOS Fullscreen View — ${activeScreen.title}`}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-[#111614]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <div
            ref={dialogRef}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            className="max-w-6xl w-full bg-[#252F28] border border-[#778568]/50 overflow-hidden shadow-2xl focus:outline-none"
          >
            {/* Top Bar */}
            <div className="px-4 sm:px-5 py-3.5 bg-[#111614] border-b border-[#778568]/30 flex flex-wrap items-center justify-between gap-4">
              <div className="font-mono text-xs text-[#C38A42]">
                {activeScreen.stepCode} · THESISOS ({THESIS_OS_DATA.statusBadge}) ·{' '}
                {activeScreen.title}
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close fullscreen view"
                className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-sans font-semibold bg-[#252F28] text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/40 focus-visible:outline-2 focus-visible:outline-[#C38A42]"
              >
                <span>Close</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Uncropped Widescreen Image Area */}
            <div className="bg-[#111614] min-h-[260px] sm:min-h-[320px] max-h-[72vh] flex items-center justify-center p-4 sm:p-6 overflow-auto">
              <img
                src={activeScreen.src}
                alt={activeScreen.title}
                decoding="async"
                referrerPolicy="no-referrer"
                className="max-h-[66vh] w-auto max-w-full object-contain"
              />
            </div>

            {/* Modal Footer: Caption, Prototype Disclaimer & Prev/Next Controls */}
            <div className="p-4 sm:p-5 bg-[#252F28] border-t border-[#778568]/30 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1 max-w-3xl">
                <p className="font-sans text-sm text-[#E7E6D9] leading-relaxed">
                  {activeScreen.caption}
                </p>
                <p className="font-mono text-[11px] text-[#C38A42]">
                  {activeScreen.prototypeNote}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous ThesisOS screenshot"
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 text-xs font-sans font-semibold bg-[#111614] text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/45 focus-visible:outline-2 focus-visible:outline-[#C38A42]"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next ThesisOS screenshot"
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 text-xs font-sans font-semibold bg-[#111614] text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/45 focus-visible:outline-2 focus-visible:outline-[#C38A42]"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
