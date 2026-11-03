import React, { useState, useEffect } from 'react';
import { Maximize2, X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { MediaAssetItem } from '../data/portfolioData';
import { useAudioCoordinator } from '../context/AudioCoordinatorContext';

interface PhotoGalleryProps {
  title: string;
  subtitle?: string;
  items: MediaAssetItem[];
  columns?: 2 | 3 | 4;
}

/**
 * Reusable Image Gallery with Lightbox and Environment-Aware Media Handling.
 * Uses Instrument Serif for gallery headings, Manrope for captions and UI buttons,
 * and IBM Plex Mono for technical metadata and local path annotations.
 */
export function PhotoGallery({
  title,
  subtitle,
  items,
  columns = 3,
}: PhotoGalleryProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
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

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : prev === 0 ? visibleItems.length - 1 : prev - 1
        );
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : prev === visibleItems.length - 1 ? 0 : prev + 1
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  if (visibleItems.length === 0) {
    return null;
  }

  const gridColsClass =
    columns === 2
      ? 'grid-cols-1 md:grid-cols-2'
      : columns === 4
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  const activeLightboxItem =
    lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-[#778568]/25">
        <div>
          <h4 className="font-serif text-2xl sm:text-3xl text-[#E7E6D9]">
            {title}
          </h4>
          {subtitle && (
            <p className="font-sans text-xs sm:text-sm text-[#A9AA9D] mt-1">
              {subtitle}
            </p>
          )}
        </div>
        <span className="font-mono text-[11px] tracking-[0.14em] text-[#A9AA9D]">
          {visibleItems.length} {visibleItems.length === 1 ? 'ITEM' : 'ITEMS'} · CLICK TO INSPECT
        </span>
      </div>

      <div className={`grid ${gridColsClass} gap-5`}>
        {visibleItems.map((item, idx) => {
          const isMissing = failedImages[item.id];
          const aspectClass =
            item.aspectRatio === 'square'
              ? 'aspect-square'
              : item.aspectRatio === 'portrait'
              ? 'aspect-[3/4]'
              : 'aspect-[4/3]';

          return (
            <figure
              key={item.id}
              className="bg-[#252F28]/40 border border-[#778568]/35 overflow-hidden flex flex-col justify-between group"
            >
              <div
                className={`relative bg-[#111614] ${aspectClass} flex items-center justify-center overflow-hidden border-b border-[#778568]/25`}
              >
                {!isMissing ? (
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="p-5 text-center">
                    <ImageIcon className="w-6 h-6 text-[#778568] mx-auto mb-2" />
                    <div className="font-sans text-xs font-semibold text-[#E7E6D9] mb-1">
                      {item.title}
                    </div>
                    {isDevMode ? (
                      <p className="font-mono text-[11px] text-[#C38A42] break-all">
                        Place file: public{item.src}
                      </p>
                    ) : (
                      <p className="font-sans text-xs text-[#A9AA9D]">
                        Archived visual record
                      </p>
                    )}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Inspect ${item.title} in full view`}
                  className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-sans font-semibold bg-[#111614]/90 text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/40 transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42]"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Inspect</span>
                </button>
              </div>

              <figcaption className="p-4">
                <div className="font-sans font-semibold text-sm text-[#E7E6D9] mb-1">
                  {item.title}
                </div>
                <p className="font-sans text-xs text-[#A9AA9D] leading-relaxed">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {/* Accessible Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 bg-[#111614]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <div className="max-w-4xl w-full bg-[#252F28] border border-[#778568]/50 overflow-hidden shadow-2xl">
            {/* Modal Top Bar */}
            <div className="px-5 py-3.5 bg-[#111614] border-b border-[#778568]/30 flex items-center justify-between gap-4">
              <div className="font-mono text-xs text-[#C38A42]">
                FRAME {String(lightboxIndex + 1).padStart(2, '0')} OF{' '}
                {String(visibleItems.length).padStart(2, '0')} · {activeLightboxItem.title}
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox viewer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-sans font-semibold bg-[#252F28] text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/40 focus-visible:outline-2 focus-visible:outline-[#C38A42]"
              >
                <span>Close</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Media Area */}
            <div className="bg-[#111614] min-h-[320px] max-h-[65vh] flex items-center justify-center p-6 overflow-auto">
              {!failedImages[activeLightboxItem.id] ? (
                <img
                  src={activeLightboxItem.src}
                  alt={activeLightboxItem.title}
                  className="max-h-[58vh] w-auto object-contain"
                />
              ) : (
                <div className="text-center max-w-md py-12">
                  <ImageIcon className="w-10 h-10 text-[#778568] mx-auto mb-3" />
                  <div className="font-serif text-2xl text-[#E7E6D9] mb-2">
                    {activeLightboxItem.title}
                  </div>
                  {isDevMode && (
                    <p className="font-mono text-xs text-[#C38A42] mb-2">
                      Expected file path: public{activeLightboxItem.src}
                    </p>
                  )}
                  <p className="font-sans text-xs text-[#A9AA9D]">
                    {activeLightboxItem.caption}
                  </p>
                </div>
              )}
            </div>

            {/* Modal Caption & Prev/Next Bar */}
            <div className="p-5 bg-[#252F28] border-t border-[#778568]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="font-sans text-sm text-[#E7E6D9] leading-relaxed max-w-2xl">
                {activeLightboxItem.caption}
              </p>
              {visibleItems.length > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null
                          ? null
                          : prev === 0
                          ? visibleItems.length - 1
                          : prev - 1
                      )
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-sans font-semibold bg-[#111614] text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/40"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null
                          ? null
                          : prev === visibleItems.length - 1
                          ? 0
                          : prev + 1
                      )
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-sans font-semibold bg-[#111614] text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/40"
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
