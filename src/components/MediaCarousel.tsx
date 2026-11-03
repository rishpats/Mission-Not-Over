import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { MediaAssetItem } from '../data/portfolioData';
import { useAudioCoordinator } from '../context/AudioCoordinatorContext';

interface MediaCarouselProps {
  title: string;
  subtitle: string;
  slides: MediaAssetItem[];
}

export function MediaCarousel({ title, subtitle, slides }: MediaCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const { isSimulatingProd } = useAudioCoordinator();

  const isDevMode = import.meta.env.DEV && !isSimulatingProd;

  if (!slides.length) return null;

  const activeSlide = slides[currentIndex];
  const isImageMissing = failedImages[activeSlide.id];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="bg-[#252F28]/45 border border-[#778568]/35 p-6 sm:p-8">
      {/* Carousel Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 pb-5 border-b border-[#778568]/25">
        <div>
          <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em] mb-1.5">
            INTERACTIVE CAROUSEL · SLIDE {String(currentIndex + 1).padStart(2, '0')} OF{' '}
            {String(slides.length).padStart(2, '0')}
          </div>
          <h4 className="font-serif text-2xl sm:text-3xl text-[#E7E6D9]">
            {title}
          </h4>
          <p className="font-sans text-xs sm:text-sm text-[#A9AA9D] mt-1">
            {subtitle}
          </p>
        </div>

        {/* Prev / Next Controls in Manrope */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous slide"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-sans font-semibold tracking-wide bg-[#111614] text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/45 transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42]"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Prev</span>
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next slide"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-sans font-semibold tracking-wide bg-[#111614] text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/45 transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42]"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Slide Frame */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 bg-[#111614] border border-[#778568]/30 overflow-hidden aspect-[4/3] flex items-center justify-center relative">
          {!isImageMissing ? (
            <img
              src={activeSlide.src}
              alt={activeSlide.title}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() =>
                setFailedImages((prev) => ({ ...prev, [activeSlide.id]: true }))
              }
              className="w-full h-full object-contain"
            />
          ) : (
            <div className="p-6 text-center max-w-md">
              <ImageIcon className="w-8 h-8 text-[#778568] mx-auto mb-3" />
              <div className="font-mono text-xs text-[#C38A42] mb-1">
                SLIDE {String(currentIndex + 1).padStart(2, '0')} · {activeSlide.title}
              </div>
              {isDevMode ? (
                <p className="font-sans text-xs text-[#A9AA9D] leading-relaxed">
                  Development Placeholder: Place slide image at{' '}
                  <code className="font-mono text-[#E7E6D9]">public{activeSlide.src}</code>
                </p>
              ) : (
                <p className="font-sans text-xs text-[#A9AA9D] leading-relaxed">
                  {activeSlide.caption}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Slide Annotation & Step Selector */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div>
            <div className="font-mono text-[11px] text-[#A9AA9D] tracking-[0.14em] mb-1.5">
              FRAME {String(currentIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
            </div>
            <h5 className="font-serif text-3xl text-[#E7E6D9] mb-2">
              {activeSlide.title}
            </h5>
            <p className="font-sans text-sm text-[#A9AA9D] leading-relaxed">
              {activeSlide.caption}
            </p>
          </div>

          {/* Direct Slide Jump List */}
          <div className="space-y-2 pt-5 border-t border-[#778568]/25">
            <div className="font-mono text-[11px] text-[#A9AA9D] tracking-[0.14em]">
              SELECT CAROUSEL SLIDE
            </div>
            <div className="flex flex-wrap gap-2">
              {slides.map((slide, idx) => {
                const isSelected = idx === currentIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Go to slide ${idx + 1}: ${slide.title}`}
                    aria-current={isSelected ? 'true' : undefined}
                    className={`px-3.5 py-1.5 font-sans text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C38A42] ${
                      isSelected
                        ? 'bg-[#C38A42] text-[#111614] border-[#C38A42]'
                        : 'bg-[#111614] text-[#A9AA9D] border-[#778568]/35 hover:text-[#E7E6D9]'
                    }`}
                  >
                    Slide 0{idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
