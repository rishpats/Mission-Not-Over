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
    <div className="bg-[#252F28]/60 border border-[#778568]/35 rounded-sm p-5 sm:p-6">
      {/* Carousel Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-4 border-b border-[#778568]/25">
        <div>
          <div className="font-mono text-xs text-[#C38A42] tracking-wider mb-1">
            INTERACTIVE CAROUSEL · SLIDE {String(currentIndex + 1).padStart(2, '0')} OF{' '}
            {String(slides.length).padStart(2, '0')}
          </div>
          <h4 className="font-serif text-xl text-[#E7E6D9]">{title}</h4>
          <p className="text-xs text-[#A9AA9D] mt-0.5">{subtitle}</p>
        </div>

        {/* Prev / Next Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous slide"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono bg-[#111614] text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/40 rounded-sm transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42]"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Prev</span>
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next slide"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono bg-[#111614] text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/40 rounded-sm transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42]"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Slide Frame */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 bg-[#111614] border border-[#778568]/30 rounded-sm overflow-hidden aspect-[4/3] flex items-center justify-center relative">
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
                <p className="text-xs text-[#A9AA9D] leading-relaxed">
                  Development Placeholder: Place slide image at{' '}
                  <code className="font-mono text-[#E7E6D9]">public{activeSlide.src}</code>
                </p>
              ) : (
                <p className="text-xs text-[#A9AA9D] leading-relaxed">
                  {activeSlide.caption}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Slide Annotation & Step Selector */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
          <div>
            <div className="font-mono text-xs text-[#A9AA9D] mb-1">
              FRAME {String(currentIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
            </div>
            <h5 className="font-serif text-2xl text-[#E7E6D9] mb-2">
              {activeSlide.title}
            </h5>
            <p className="text-sm text-[#A9AA9D] leading-relaxed">
              {activeSlide.caption}
            </p>
          </div>

          {/* Direct Slide Jump List */}
          <div className="space-y-1.5 pt-4 border-t border-[#778568]/25">
            <div className="font-mono text-xs text-[#A9AA9D] mb-2">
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
                    className={`px-3 py-1.5 font-mono text-xs rounded-sm border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C38A42] ${
                      isSelected
                        ? 'bg-[#C38A42] text-[#111614] border-[#C38A42] font-medium'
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
