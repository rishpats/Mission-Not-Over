import React, { useState, useEffect, useCallback } from 'react';
import {
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
} from 'lucide-react';
import { MediaAssetItem } from '../data/portfolioData';
import { useAudioCoordinator } from '../context/AudioCoordinatorContext';
import { useModalDialog } from '../utils/useModalDialog';

interface PhotoGalleryProps {
  title?: string;
  subtitle?: string;
  items: MediaAssetItem[];
  columns?: 2 | 3 | 4 | 5;
}

/**
 * Editorial Photograph Gallery with Uncropped Proportions (object-fit: contain),
 * Inline Previous/Next Navigation, Responsive 5-Photo Grid, and Fullscreen Lightbox.
 */
export function PhotoGallery({
  title,
  subtitle,
  items,
  columns = 5,
}: PhotoGalleryProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { isSimulatingProd } = useAudioCoordinator();

  const isDevMode = import.meta.env.DEV && !isSimulatingProd;

  // Filter out optional items that failed to load when in Production mode
  const visibleItems = items.filter((item) => {
    if (!isDevMode && item.isOptional && failedImages[item.id]) {
      return false;
    }
    return true;
  });

  const totalItems = visibleItems.length;

  useEffect(() => {
    if (currentIndex >= totalItems && totalItems > 0) {
      setCurrentIndex(0);
    }
  }, [currentIndex, totalItems]);

  const handlePrev = () => {
    if (totalItems === 0) return;
    setCurrentIndex((prev) => (prev === 0 ? totalItems - 1 : prev - 1));
  };

  const handleNext = () => {
    if (totalItems === 0) return;
    setCurrentIndex((prev) => (prev === totalItems - 1 ? 0 : prev + 1));
  };

  const handleLightboxPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || totalItems === 0) return prev;
      const nextIdx = prev === 0 ? totalItems - 1 : prev - 1;
      setCurrentIndex(nextIdx);
      return nextIdx;
    });
  }, [totalItems]);

  const handleLightboxNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || totalItems === 0) return prev;
      const nextIdx = prev === totalItems - 1 ? 0 : prev + 1;
      setCurrentIndex(nextIdx);
      return nextIdx;
    });
  }, [totalItems]);

  const { dialogRef, closeButtonRef } = useModalDialog({
    isOpen: lightboxIndex !== null,
    onClose: () => setLightboxIndex(null),
    onPrev: totalItems > 1 ? handleLightboxPrev : undefined,
    onNext: totalItems > 1 ? handleLightboxNext : undefined,
  });

  if (totalItems === 0) {
    return null;
  }

  const activeStageItem = visibleItems[currentIndex];
  const isStageMissing = Boolean(failedImages[activeStageItem.id]);

  const gridColsClass =
    columns === 2
      ? 'grid-cols-1 md:grid-cols-2'
      : columns === 4
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
      : columns === 5
      ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  const activeLightboxItem =
    lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <div className="bg-[#252F28]/40 border border-[#778568]/35 p-4 sm:p-10 space-y-8">
      {/* Gallery Header & Inline Previous / Next Navigation Controls */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#778568]/25">
        <div className="space-y-1">
          <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em]">
            PHOTOGRAPH {String(currentIndex + 1).padStart(2, '0')} /{' '}
            {String(totalItems).padStart(2, '0')} · ORIGINAL PROPORTIONS PRESERVED
          </div>
          {title && (
            <h4 className="font-serif text-2xl sm:text-3xl text-[#E7E6D9]">
              {title}
            </h4>
          )}
          {subtitle && (
            <p className="font-sans text-xs sm:text-sm text-[#A9AA9D]">
              {subtitle}
            </p>
          )}
        </div>

        {/* Inline Previous / Next & Fullscreen Controls */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous photograph"
            className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-sans font-semibold tracking-wide bg-[#111614] text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/45 hover:border-[#C38A42] transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42]"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next photograph"
            className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-sans font-semibold tracking-wide bg-[#111614] text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/45 hover:border-[#C38A42] transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42]"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setLightboxIndex(currentIndex)}
            aria-label={`Open ${activeStageItem.title} in fullscreen view`}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-sans font-semibold tracking-wide bg-[#252F28] text-[#E7E6D9] hover:text-[#C38A42] border border-[#C38A42]/60 hover:border-[#C38A42] transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42]"
          >
            <Maximize2 className="w-3.5 h-3.5 text-[#C38A42]" />
            <span>Fullscreen View</span>
          </button>
        </div>
      </div>

      {/* Featured Uncropped Stage (object-fit: contain) */}
      <div className="bg-[#111614] border border-[#778568]/35 relative min-h-[260px] sm:min-h-[460px] flex items-center justify-center p-3 sm:p-6 overflow-hidden">
        {!isStageMissing ? (
          <button
            type="button"
            onClick={() => setLightboxIndex(currentIndex)}
            aria-label={`Open ${activeStageItem.title} in fullscreen view`}
            className="w-full h-full flex items-center justify-center cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#C38A42]"
          >
            <img
              key={activeStageItem.src}
              src={activeStageItem.src}
              alt={activeStageItem.title}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() =>
                setFailedImages((prev) => ({
                  ...prev,
                  [activeStageItem.id]: true,
                }))
              }
              className="max-h-[540px] w-auto max-w-full object-contain transition-opacity duration-200"
            />
          </button>
        ) : (
          <div className="p-6 text-center">
            <ImageIcon className="w-8 h-8 text-[#778568] mx-auto mb-2" />
            <div className="font-mono text-xs text-[#C38A42]">
              {activeStageItem.title}
            </div>
            {isDevMode && (
              <p className="font-mono text-[11px] text-[#A9AA9D] mt-1">
                public{activeStageItem.src}
              </p>
            )}
          </div>
        )}
      </div>

      {/* All 5 Photographs Editorial Contact Sheet (Uncropped object-contain) */}
      <div className={`grid ${gridColsClass} gap-4 sm:gap-5`}>
        {visibleItems.map((item, idx) => {
          const isMissing = failedImages[item.id];
          const isSelected = idx === currentIndex;
          const frameLabel = `${String(idx + 1).padStart(2, '0')} / ${String(
            totalItems
          ).padStart(2, '0')}`;

          return (
            <figure
              key={item.id}
              className={`bg-[#111614] border transition-colors flex flex-col justify-between overflow-hidden group ${
                isSelected
                  ? 'border-[#C38A42]'
                  : 'border-[#778568]/35 hover:border-[#778568]/75'
              }`}
            >
              <div className="relative bg-[#111614] h-[220px] sm:h-[210px] p-3 flex items-center justify-center overflow-hidden border-b border-[#778568]/25">
                {!isMissing ? (
                  <button
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Select ${item.title} (${frameLabel})`}
                    className="w-full h-full flex items-center justify-center focus-visible:outline-2 focus-visible:outline-[#C38A42]"
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [item.id]: true,
                        }))
                      }
                      className="max-h-full w-auto max-w-full object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                  </button>
                ) : (
                  <div className="p-4 text-center">
                    <ImageIcon className="w-6 h-6 text-[#778568] mx-auto mb-1.5" />
                    <div className="font-mono text-[11px] text-[#E7E6D9]">
                      {frameLabel}
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setCurrentIndex(idx);
                    setLightboxIndex(idx);
                  }}
                  aria-label={`Open ${item.title} in fullscreen view`}
                  className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-1 text-[11px] font-sans font-semibold bg-[#111614]/90 text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/40 transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42]"
                >
                  <Maximize2 className="w-3 h-3" />
                  <span>Fullscreen</span>
                </button>
              </div>

              <figcaption className="px-3.5 py-2.5 bg-[#252F28]/35 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`font-mono text-[11px] tracking-[0.14em] tabular-nums transition-colors ${
                    isSelected
                      ? 'text-[#C38A42] font-medium'
                      : 'text-[#A9AA9D] hover:text-[#E7E6D9]'
                  }`}
                >
                  {frameLabel}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCurrentIndex(idx);
                    setLightboxIndex(idx);
                  }}
                  className="font-mono text-[10px] text-[#A9AA9D] hover:text-[#C38A42] tracking-wider"
                >
                  VIEW
                </button>
              </figcaption>

              {item.caption && (
                <div className="px-3.5 pb-3 pt-1 bg-[#252F28]/35">
                  <p className="font-sans text-xs text-[#A9AA9D] leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              )}
            </figure>
          );
        })}
      </div>

      {/* Accessible Fullscreen Lightbox Modal (object-fit: contain) */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-[#111614]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <div
            ref={dialogRef}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full bg-[#252F28] border border-[#778568]/50 overflow-hidden shadow-2xl focus:outline-none"
          >
            {/* Modal Top Bar */}
            <div className="px-4 sm:px-5 py-3.5 bg-[#111614] border-b border-[#778568]/30 flex items-center justify-between gap-4">
              <div className="font-mono text-xs text-[#C38A42]">
                PHOTOGRAPH {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                {String(totalItems).padStart(2, '0')}
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close fullscreen view"
                className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-sans font-semibold bg-[#252F28] text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/40 focus-visible:outline-2 focus-visible:outline-[#C38A42]"
              >
                <span>Close</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Media Area (Uncropped object-contain) */}
            <div className="bg-[#111614] min-h-[280px] sm:min-h-[320px] max-h-[72vh] flex items-center justify-center p-4 sm:p-6 overflow-auto">
              {!failedImages[activeLightboxItem.id] ? (
                <img
                  src={activeLightboxItem.src}
                  alt={activeLightboxItem.title}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="max-h-[65vh] w-auto max-w-full object-contain"
                />
              ) : (
                <div className="text-center max-w-md py-12">
                  <ImageIcon className="w-10 h-10 text-[#778568] mx-auto mb-3" />
                  <div className="font-serif text-2xl text-[#E7E6D9] mb-2">
                    {activeLightboxItem.title}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer & Previous/Next Navigation Bar */}
            <div className="p-4 sm:p-5 bg-[#252F28] border-t border-[#778568]/30 flex flex-wrap items-center justify-between gap-4">
              <div className="font-mono text-xs text-[#A9AA9D]">
                {activeLightboxItem.caption ||
                  `PHOTOGRAPH ${String(lightboxIndex + 1).padStart(
                    2,
                    '0'
                  )} OF ${String(totalItems).padStart(2, '0')}`}
              </div>

              {totalItems > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleLightboxPrev}
                    aria-label="Previous photograph in fullscreen"
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 text-xs font-sans font-semibold bg-[#111614] text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/45 focus-visible:outline-2 focus-visible:outline-[#C38A42]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleLightboxNext}
                    aria-label="Next photograph in fullscreen"
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 text-xs font-sans font-semibold bg-[#111614] text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/45 focus-visible:outline-2 focus-visible:outline-[#C38A42]"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
