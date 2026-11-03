import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Play,
  Pause,
  Volume2,
  VolumeX,
  ExternalLink,
  Image as ImageIcon,
  Video,
} from 'lucide-react';
import {
  BLAQ_WATER_DATA,
  MediaAssetItem,
  BlaqLinkedinItem,
} from '../data/portfolioData';
import { useAudioCoordinator } from '../context/AudioCoordinatorContext';

interface LightboxState {
  items: { id: string; title: string; caption: string; src: string; purpose?: string }[];
  index: number;
}

/**
 * Helper hook that probes a list of candidate local image assets via HEAD requests
 * and returns only the assets that actually exist as valid image files on disk.
 * Ensures dynamic 3–5 Instagram creatives, LinkedIn samples, and Process screenshots
 * render with zero empty slots.
 */
function useVerifiedImageAssets<T extends { id: string; src: string }>(
  candidates: T[]
) {
  const [verifiedItems, setVerifiedItems] = useState<T[]>([]);
  const [hasChecked, setHasChecked] = useState(false);

  useEffect(() => {
    let isMounted = true;

    Promise.all(
      candidates.map(async (item) => {
        try {
          const res = await fetch(item.src, { method: 'HEAD' });
          const contentType = res.headers.get('content-type') || '';
          const contentLength = Number(res.headers.get('content-length') || '0');
          if (
            res.ok &&
            contentType.startsWith('image/') &&
            contentLength > 0
          ) {
            return item;
          }
          return null;
        } catch {
          return null;
        }
      })
    ).then((results) => {
      if (!isMounted) return;
      setVerifiedItems(results.filter((r): r is T => r !== null));
      setHasChecked(true);
    });

    return () => {
      isMounted = false;
    };
  }, [candidates]);

  return { verifiedItems, hasChecked };
}

/**
 * THE BRAND ENGINE — BLAQ Water | Brand Growth & Content Operations
 * Standalone agency-grade portfolio experience inside THE OPERATOR section.
 */
export function BrandEngineBlaq() {
  const {
    activeTrackId,
    registerAudio,
    requestPlayback,
    stopPlayback,
    isSimulatingProd,
  } = useAudioCoordinator();

  const isDevMode = import.meta.env.DEV && !isSimulatingProd;

  // =========================================================================
  // 2. FEATURED CAMPAIGN — MYTH-BUSTING CAROUSEL STATE
  // =========================================================================
  const slides = BLAQ_WATER_DATA.featuredCampaign.slides;
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [missingCarouselSlides, setMissingCarouselSlides] = useState<
    Record<string, boolean>
  >({});

  const activeSlide = slides[currentSlideIndex];
  const isCurrentSlideMissing = Boolean(missingCarouselSlides[activeSlide.id]);

  const handlePrevSlide = () => {
    setCurrentSlideIndex((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  const handleNextSlide = () => {
    setCurrentSlideIndex((prev) =>
      prev === slides.length - 1 ? 0 : prev + 1
    );
  };

  // =========================================================================
  // 3. INSTAGRAM REEL SHOWCASE — VIDEO IN MOTION STATE
  // =========================================================================
  const reelData = BLAQ_WATER_DATA.reelShowcase;
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isReelPlaying, setIsReelPlaying] = useState(false);
  const [isReelMuted, setIsReelMuted] = useState(false);
  const [reelVideoAvailable, setReelVideoAvailable] = useState<boolean | null>(
    null
  );
  const [reelPosterAvailable, setReelPosterAvailable] = useState(false);

  // Register the <video> element with the global audio/media coordinator
  const setVideoElementRef = useCallback(
    (el: HTMLVideoElement | null) => {
      videoRef.current = el;
      registerAudio(reelData.id, el);
    },
    [reelData.id, registerAudio]
  );

  // Check if the MP4 and optional poster image exist at /assets/blaq-water/instagram-reels/
  useEffect(() => {
    let isMounted = true;

    fetch(reelData.videoSrc, { method: 'HEAD' })
      .then((res) => {
        if (!isMounted) return;
        const contentType = res.headers.get('content-type') || '';
        const contentLength = Number(res.headers.get('content-length') || '0');
        setReelVideoAvailable(
          res.ok && contentType.startsWith('video/') && contentLength > 0
        );
      })
      .catch(() => {
        if (!isMounted) return;
        setReelVideoAvailable(false);
      });

    if (reelData.posterSrc) {
      fetch(reelData.posterSrc, { method: 'HEAD' })
        .then((res) => {
          if (!isMounted) return;
          const contentType = res.headers.get('content-type') || '';
          const contentLength = Number(
            res.headers.get('content-length') || '0'
          );
          setReelPosterAvailable(
            res.ok && contentType.startsWith('image/') && contentLength > 0
          );
        })
        .catch(() => {
          if (!isMounted) return;
          setReelPosterAvailable(false);
        });
    }

    return () => {
      isMounted = false;
    };
  }, [reelData.videoSrc, reelData.posterSrc]);

  // Pause the reel if any audio track (intro.mp3 or LOG 001..005) starts playing
  useEffect(() => {
    if (activeTrackId !== reelData.id && isReelPlaying) {
      if (videoRef.current && !videoRef.current.paused) {
        videoRef.current.pause();
      }
      setIsReelPlaying(false);
    }
  }, [activeTrackId, reelData.id, isReelPlaying]);

  // Shared handler for PLAY REEL button (operates the exact same <video> element as native controls)
  const handleTogglePlayReel = async () => {
    const video = videoRef.current;
    if (!video || !reelVideoAvailable) return;

    if (isReelPlaying || !video.paused) {
      video.pause();
      setIsReelPlaying(false);
      stopPlayback(reelData.id);
      return;
    }

    // Synchronously pause any active audio recording before playing the reel
    requestPlayback(reelData.id);

    try {
      await video.play();
      setIsReelPlaying(true);
    } catch {
      setIsReelPlaying(false);
      stopPlayback(reelData.id);
    }
  };

  const handleToggleMuteReel = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsReelMuted(video.muted);
  };

  // =========================================================================
  // 4, 5, 6. DYNAMIC GALLERIES (INSTAGRAM CREATIVES, LINKEDIN, PROCESS)
  // =========================================================================
  const {
    verifiedItems: verifiedInstagramCreatives,
    hasChecked: checkedInstagram,
  } = useVerifiedImageAssets<MediaAssetItem>(
    BLAQ_WATER_DATA.instagramCreativesCandidates
  );

  const { verifiedItems: verifiedLinkedinItems, hasChecked: checkedLinkedin } =
    useVerifiedImageAssets<BlaqLinkedinItem>(
      BLAQ_WATER_DATA.linkedinSamplesCandidates
    );

  const { verifiedItems: verifiedProcessItems, hasChecked: checkedProcess } =
    useVerifiedImageAssets<MediaAssetItem>(
      BLAQ_WATER_DATA.processScreenshotsCandidates
    );

  // =========================================================================
  // FULL-SCREEN LIGHTBOX VIEWER (Shared across Carousel, Instagram & LinkedIn)
  // =========================================================================
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightbox(null);
      } else if (e.key === 'ArrowLeft') {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index:
                  prev.index === 0 ? prev.items.length - 1 : prev.index - 1,
              }
            : null
        );
      } else if (e.key === 'ArrowRight') {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index:
                  prev.index === prev.items.length - 1 ? 0 : prev.index + 1,
              }
            : null
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightbox]);

  const activeLightboxItem = lightbox
    ? lightbox.items[lightbox.index]
    : null;

  return (
    <div className="space-y-20 pb-16 border-b border-[#778568]/30">
      {/* ===================================================================
          1. INTRODUCTION — THE BRAND ENGINE (BLAQ Water)
      =================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 space-y-3">
          <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.18em]">
            OPERATOR FILE 03.A · CREATIVE & CONTENT OPERATIONS
          </div>
          <h3 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.02] text-[#E7E6D9] tracking-tight">
            {BLAQ_WATER_DATA.sectionTitle}
          </h3>
          <div className="font-sans text-sm sm:text-base font-medium text-[#C38A42] pt-1">
            {BLAQ_WATER_DATA.subtitle}
          </div>
        </div>

        <div className="lg:col-span-7 space-y-4 font-sans text-base sm:text-[16px] text-[#E7E6D9]/90 leading-[1.78] max-w-[64ch]">
          {BLAQ_WATER_DATA.introParagraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>

      {/* ===================================================================
          2. FEATURED CAMPAIGN — BEYOND THE BOTTLE (MYTH-BUSTING CAROUSEL)
      =================================================================== */}
      <div className="bg-[#252F28]/40 border border-[#778568]/35 p-6 sm:p-10 space-y-8">
        {/* Campaign Header & Navigation Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#778568]/25">
          <div className="space-y-2 max-w-2xl">
            <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em]">
              FEATURED CAMPAIGN · FIVE-SLIDE CAROUSEL ({String(currentSlideIndex + 1).padStart(2, '0')}/
              {String(slides.length).padStart(2, '0')})
            </div>
            <h4 className="font-serif text-3xl sm:text-4xl text-[#E7E6D9] tracking-tight">
              {BLAQ_WATER_DATA.featuredCampaign.title}
            </h4>
            <p className="font-sans text-sm text-[#A9AA9D] leading-relaxed">
              {BLAQ_WATER_DATA.featuredCampaign.caption}
            </p>
          </div>

          {/* Previous / Next Controls */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handlePrevSlide}
              aria-label="Previous carousel slide"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-sans font-semibold tracking-wide bg-[#111614] text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/45 hover:border-[#C38A42] transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42]"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={handleNextSlide}
              aria-label="Next carousel slide"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-sans font-semibold tracking-wide bg-[#111614] text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/45 hover:border-[#C38A42] transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42]"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Large Uncropped Carousel Stage (object-fit: contain) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 bg-[#111614] border border-[#778568]/35 relative min-h-[340px] sm:min-h-[460px] flex items-center justify-center p-4 sm:p-6 overflow-hidden group">
            {!isCurrentSlideMissing ? (
              <button
                type="button"
                onClick={() =>
                  setLightbox({ items: slides, index: currentSlideIndex })
                }
                aria-label={`Open ${activeSlide.title} in full-screen view`}
                className="w-full h-full flex items-center justify-center cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#C38A42]"
              >
                <img
                  key={activeSlide.src}
                  src={activeSlide.src}
                  alt={activeSlide.title}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setMissingCarouselSlides((prev) => ({
                      ...prev,
                      [activeSlide.id]: true,
                    }))
                  }
                  className="max-h-[520px] w-auto max-w-full object-contain transition-opacity duration-200"
                />
              </button>
            ) : (
              <div className="text-center max-w-md p-6">
                <ImageIcon className="w-9 h-9 text-[#778568] mx-auto mb-3" />
                <div className="font-mono text-xs text-[#C38A42] tracking-wider mb-1">
                  SLIDE {String(currentSlideIndex + 1).padStart(2, '0')}/
                  {String(slides.length).padStart(2, '0')} · {activeSlide.title}
                </div>
                {isDevMode ? (
                  <p className="font-sans text-xs text-[#A9AA9D] leading-relaxed">
                    Supply your original slide image at{' '}
                    <code className="font-mono text-[#E7E6D9]">
                      public{activeSlide.src}
                    </code>
                  </p>
                ) : (
                  <p className="font-sans text-xs text-[#A9AA9D] leading-relaxed">
                    {activeSlide.caption}
                  </p>
                )}
              </div>
            )}

            {/* Full-Screen Trigger Button */}
            <button
              type="button"
              onClick={() =>
                setLightbox({ items: slides, index: currentSlideIndex })
              }
              aria-label={`Open ${activeSlide.title} in full-screen view`}
              className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-sans font-semibold bg-[#111614]/90 text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/45 transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42]"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Full-Screen View</span>
            </button>
          </div>

          {/* Right Column: Slide Indicators (01/05 .. 05/05) & Slide Details */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
            <div className="space-y-2">
              <div className="font-mono text-xs text-[#C38A42] tracking-[0.16em]">
                SLIDE {String(currentSlideIndex + 1).padStart(2, '0')}/
                {String(slides.length).padStart(2, '0')}
              </div>
              <h5 className="font-serif text-2xl sm:text-3xl text-[#E7E6D9]">
                {activeSlide.title}
              </h5>
              <p className="font-sans text-sm text-[#A9AA9D] leading-relaxed">
                {activeSlide.caption}
              </p>
              <p className="font-mono text-[11px] text-[#778568] pt-1">
                Click any slide to inspect at full resolution.
              </p>
            </div>

            {/* Direct Slide Indicators (01/05, 02/05, etc.) */}
            <div className="pt-5 border-t border-[#778568]/25 space-y-3">
              <div className="font-mono text-[11px] text-[#A9AA9D] tracking-[0.14em]">
                DIRECT SLIDE INDICATORS
              </div>
              <div className="grid grid-cols-5 gap-2">
                {slides.map((slide, idx) => {
                  const isSelected = idx === currentSlideIndex;
                  const indicatorLabel = `${String(idx + 1).padStart(2, '0')}/${String(
                    slides.length
                  ).padStart(2, '0')}`;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setCurrentSlideIndex(idx)}
                      aria-label={`Select slide ${indicatorLabel}`}
                      aria-current={isSelected ? 'true' : undefined}
                      className={`py-2.5 px-2 font-mono text-xs tabular-nums border transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42] ${
                        isSelected
                          ? 'bg-[#C38A42] text-[#111614] border-[#C38A42] font-medium'
                          : 'bg-[#111614] text-[#A9AA9D] border-[#778568]/35 hover:text-[#E7E6D9] hover:border-[#778568]/70'
                      }`}
                    >
                      {indicatorLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===================================================================
          3. IN MOTION — INSTAGRAM REEL SHOWCASE (9:16 Vertical Video)
      =================================================================== */}
      <div className="bg-[#252F28]/40 border border-[#778568]/35 p-6 sm:p-10">
        <div className="mb-8 pb-5 border-b border-[#778568]/25 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em] mb-1.5">
              DEDICATED VIDEO SHOWCASE · 9:16 VERTICAL FORMAT
            </div>
            <h4 className="font-serif text-3xl sm:text-4xl text-[#E7E6D9]">
              {reelData.title}
            </h4>
          </div>
          <span className="font-mono text-[11px] text-[#A9AA9D] tracking-wider">
            {reelData.subtitle.toUpperCase()}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column (5 Cols): Prominent 9:16 Vertical Video Frame */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full max-w-[340px] bg-[#111614] border border-[#778568]/45 overflow-hidden shadow-2xl">
              <div className="px-4 py-2.5 bg-[#111614] border-b border-[#778568]/30 flex items-center justify-between font-mono text-[10px] text-[#A9AA9D] tracking-[0.14em]">
                <span>9:16 VERTICAL REEL</span>
                <span className="text-[#C38A42]">
                  {isReelPlaying ? 'PLAYING' : 'STANDBY'}
                </span>
              </div>

              <div className="relative aspect-[9/16] w-full bg-[#111614] flex items-center justify-center overflow-hidden">
                {reelVideoAvailable ? (
                  <video
                    ref={setVideoElementRef}
                    src={reelData.videoSrc}
                    poster={
                      reelPosterAvailable ? reelData.posterSrc : undefined
                    }
                    controls
                    playsInline
                    preload="metadata"
                    onPlay={() => {
                      requestPlayback(reelData.id);
                      setIsReelPlaying(true);
                    }}
                    onPause={() => {
                      setIsReelPlaying(false);
                      stopPlayback(reelData.id);
                    }}
                    onEnded={() => {
                      setIsReelPlaying(false);
                      stopPlayback(reelData.id);
                    }}
                    onVolumeChange={(e) => {
                      setIsReelMuted(e.currentTarget.muted);
                    }}
                    onError={() => {
                      setReelVideoAvailable(false);
                      setIsReelPlaying(false);
                      stopPlayback(reelData.id);
                    }}
                    className="w-full h-full object-contain"
                  >
                    Your browser does not support HTML5 video playback.
                  </video>
                ) : (
                  <div className="p-6 text-center space-y-3">
                    <Video className="w-9 h-9 text-[#C38A42] mx-auto" />
                    <div className="font-serif text-2xl text-[#E7E6D9]">
                      Instagram Reel Slot
                    </div>
                    {reelData.instagramUrl ? (
                      <div className="space-y-3">
                        <p className="font-sans text-xs text-[#A9AA9D] leading-relaxed">
                          View the published Instagram Reel directly via the external link below.
                        </p>
                        <a
                          href={reelData.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-sans font-semibold bg-[#C38A42] text-[#111614] hover:bg-[#d49b52] transition-colors"
                        >
                          <span>Watch Reel on Instagram</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    ) : isDevMode ? (
                      <div className="space-y-2 text-xs font-sans text-[#A9AA9D] leading-relaxed">
                        <p>
                          Place your actual vertical reel MP4 at:
                        </p>
                        <code className="block font-mono text-[11px] text-[#C38A42] break-all">
                          public{reelData.videoSrc}
                        </code>
                        <p className="text-[11px] text-[#778568]">
                          Optional cover poster:{' '}
                          <code className="font-mono">
                            public{reelData.posterSrc}
                          </code>
                        </p>
                      </div>
                    ) : (
                      <p className="font-sans text-xs text-[#A9AA9D] leading-relaxed">
                        Vertical reel video archive slot.
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column (7 Cols): PLAY REEL Control & Editable Confirmed Context */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            {/* Primary PLAY REEL Control Bar (Controls the exact same <video> element) */}
            <div className="bg-[#111614] border border-[#778568]/40 p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleTogglePlayReel}
                  disabled={!reelVideoAvailable}
                  aria-label={
                    isReelPlaying ? 'Pause Instagram Reel' : 'Play Instagram Reel'
                  }
                  className={`inline-flex items-center justify-center gap-2.5 px-5 py-3 text-xs font-sans font-semibold tracking-wider border transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42] focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${
                    isReelPlaying
                      ? 'bg-[#C38A42] text-[#111614] border-[#C38A42]'
                      : 'bg-[#252F28] text-[#E7E6D9] border-[#C38A42]/70 hover:border-[#C38A42] hover:text-[#C38A42]'
                  }`}
                >
                  {isReelPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5 fill-current" />
                      <span>PAUSE REEL</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>PLAY REEL</span>
                    </>
                  )}
                </button>

                {reelVideoAvailable && (
                  <button
                    type="button"
                    onClick={handleToggleMuteReel}
                    aria-label={isReelMuted ? 'Unmute Reel' : 'Mute Reel'}
                    className="inline-flex items-center gap-2 px-4 py-3 text-xs font-sans font-semibold bg-[#111614] text-[#A9AA9D] hover:text-[#E7E6D9] border border-[#778568]/40 transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42]"
                  >
                    {isReelMuted ? (
                      <>
                        <VolumeX className="w-4 h-4 text-[#C38A42]" />
                        <span>Unmute</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-4 h-4 text-[#C38A42]" />
                        <span>Audio On</span>
                      </>
                    )}
                  </button>
                )}

                {reelData.instagramUrl && (
                  <a
                    href={reelData.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-sans font-semibold bg-[#111614] text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/40 transition-colors"
                  >
                    <span>Instagram Link</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              <span className="font-mono text-[11px] text-[#A9AA9D]">
                NO AUTOPLAY · PAUSES ACTIVE AUDIO LOGS
              </span>
            </div>

            {/* Editable Confirmed Reel Context */}
            <div className="space-y-5">
              <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em]">
                CONFIRMED EXECUTION CONTEXT
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {reelData.details.contentObjective && (
                  <div className="bg-[#111614]/70 border border-[#778568]/30 p-5 space-y-1.5">
                    <div className="font-mono text-[10px] text-[#A9AA9D] tracking-[0.16em]">
                      CONTENT OBJECTIVE
                    </div>
                    <p className="font-sans text-sm text-[#E7E6D9]/90 leading-relaxed">
                      {reelData.details.contentObjective}
                    </p>
                  </div>
                )}

                {reelData.details.myRole && (
                  <div className="bg-[#111614]/70 border border-[#778568]/30 p-5 space-y-1.5">
                    <div className="font-mono text-[10px] text-[#A9AA9D] tracking-[0.16em]">
                      MY ROLE IN THE REEL
                    </div>
                    <p className="font-sans text-sm text-[#E7E6D9]/90 leading-relaxed">
                      {reelData.details.myRole}
                    </p>
                  </div>
                )}

                {reelData.details.editingOrCreativeContribution && (
                  <div className="bg-[#111614]/70 border border-[#778568]/30 p-5 space-y-1.5">
                    <div className="font-mono text-[10px] text-[#A9AA9D] tracking-[0.16em]">
                      EDITING & CREATIVE CONTRIBUTION
                    </div>
                    <p className="font-sans text-sm text-[#E7E6D9]/90 leading-relaxed">
                      {reelData.details.editingOrCreativeContribution}
                    </p>
                  </div>
                )}

                {reelData.details.intendedAudience && (
                  <div className="bg-[#111614]/70 border border-[#778568]/30 p-5 space-y-1.5">
                    <div className="font-mono text-[10px] text-[#A9AA9D] tracking-[0.16em]">
                      INTENDED AUDIENCE
                    </div>
                    <p className="font-sans text-sm text-[#E7E6D9]/90 leading-relaxed">
                      {reelData.details.intendedAudience}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===================================================================
          4. INSTAGRAM CREATIVE ARCHIVE (Dynamic 3–5 Actual Static Creatives)
      =================================================================== */}
      {(verifiedInstagramCreatives.length > 0 || isDevMode) && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[#778568]/25">
            <div>
              <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em] mb-1">
                STATIC VISUAL ARCHIVE · INSTAGRAM
              </div>
              <h4 className="font-serif text-3xl sm:text-4xl text-[#E7E6D9]">
                Instagram Creative Archive
              </h4>
            </div>
            <span className="font-mono text-[11px] text-[#A9AA9D] tracking-[0.14em]">
              {verifiedInstagramCreatives.length > 0
                ? `${verifiedInstagramCreatives.length} SUPPLIED CREATIVES · FULL ASPECT RATIO`
                : 'SUPPORTS 3–5 ACTUAL CREATIVES DYNAMICALLY'}
            </span>
          </div>

          {verifiedInstagramCreatives.length > 0 ? (
            <div
              className={`grid grid-cols-1 sm:grid-cols-2 ${
                verifiedInstagramCreatives.length === 4
                  ? 'lg:grid-cols-4'
                  : 'lg:grid-cols-3'
              } gap-6`}
            >
              {verifiedInstagramCreatives.map((item, idx) => (
                <figure
                  key={item.id}
                  className="bg-[#252F28]/35 border border-[#778568]/35 flex flex-col justify-between group"
                >
                  <div className="relative bg-[#111614] p-4 min-h-[260px] flex items-center justify-center border-b border-[#778568]/25 overflow-hidden">
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({
                          items: verifiedInstagramCreatives,
                          index: idx,
                        })
                      }
                      aria-label={`Open ${item.title} in full-screen view`}
                      className="w-full h-full flex items-center justify-center cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#C38A42]"
                    >
                      <img
                        src={item.src}
                        alt={item.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="max-h-[320px] w-auto max-w-full object-contain transition-transform duration-200 group-hover:scale-[1.01]"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({
                          items: verifiedInstagramCreatives,
                          index: idx,
                        })
                      }
                      aria-label={`Inspect ${item.title} in full-screen`}
                      className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-sans font-semibold bg-[#111614]/90 text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/40 transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42]"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Inspect</span>
                    </button>
                  </div>

                  <figcaption className="p-4 space-y-1">
                    <div className="font-sans font-semibold text-sm text-[#E7E6D9]">
                      {item.title}
                    </div>
                    <p className="font-sans text-xs text-[#A9AA9D] leading-relaxed">
                      {item.caption}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            isDevMode &&
            checkedInstagram && (
              <div className="bg-[#111614] border border-[#778568]/35 p-6 font-sans text-xs text-[#A9AA9D] space-y-2">
                <div className="font-mono text-[#C38A42] tracking-wider">
                  DEVELOPMENT ASSET GUIDE · INSTAGRAM CREATIVE ARCHIVE
                </div>
                <p>
                  Drop 3 to 5 actual Instagram static creatives into{' '}
                  <code className="font-mono text-[#E7E6D9]">
                    public/assets/blaq-water/instagram-creatives/
                  </code>{' '}
                  (e.g., <code className="font-mono">ig-01.jpg</code> through{' '}
                  <code className="font-mono">ig-05.jpg</code>). The gallery dynamically renders only the files you supply without empty slots.
                </p>
              </div>
            )
          )}
        </div>
      )}

      {/* ===================================================================
          5. LINKEDIN WORK (Distinct Editorial Layout · Hidden if None Supplied)
      =================================================================== */}
      {(verifiedLinkedinItems.length > 0 || isDevMode) && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[#778568]/25">
            <div>
              <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em] mb-1">
                PROFESSIONAL CHANNEL EXECUTION · LINKEDIN
              </div>
              <h4 className="font-serif text-3xl sm:text-4xl text-[#E7E6D9]">
                LinkedIn Work
              </h4>
            </div>
            <span className="font-mono text-[11px] text-[#A9AA9D] tracking-[0.14em]">
              {verifiedLinkedinItems.length > 0
                ? `${verifiedLinkedinItems.length} SUPPLIED SAMPLES`
                : 'AUTO-HIDDEN IN PRODUCTION WHEN EMPTY'}
            </span>
          </div>

          {verifiedLinkedinItems.length > 0 ? (
            <div className="space-y-6">
              {verifiedLinkedinItems.map((item, idx) => (
                <article
                  key={item.id}
                  className="bg-[#252F28]/35 border border-[#778568]/35 p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                >
                  <div className="lg:col-span-7 bg-[#111614] border border-[#778568]/30 p-4 flex items-center justify-center relative min-h-[260px]">
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({
                          items: verifiedLinkedinItems,
                          index: idx,
                        })
                      }
                      aria-label={`Open ${item.title} in full-screen view`}
                      className="w-full h-full flex items-center justify-center cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#C38A42]"
                    >
                      <img
                        src={item.src}
                        alt={item.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="max-h-[360px] w-auto max-w-full object-contain"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({
                          items: verifiedLinkedinItems,
                          index: idx,
                        })
                      }
                      className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-sans font-semibold bg-[#111614]/90 text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/40"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Full-Screen View</span>
                    </button>
                  </div>

                  <div className="lg:col-span-5 space-y-4">
                    <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em]">
                      LINKEDIN SAMPLE {String(idx + 1).padStart(2, '0')}
                    </div>
                    <h5 className="font-serif text-2xl sm:text-3xl text-[#E7E6D9]">
                      {item.title}
                    </h5>
                    <p className="font-sans text-sm text-[#E7E6D9]/90 leading-relaxed">
                      {item.caption}
                    </p>
                    {item.purpose && (
                      <div className="pt-3 border-t border-[#778568]/25">
                        <div className="font-mono text-[10px] text-[#A9AA9D] tracking-[0.14em] mb-1">
                          PURPOSE OF CONTENT
                        </div>
                        <p className="font-sans text-xs text-[#A9AA9D] leading-relaxed">
                          {item.purpose}
                        </p>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            isDevMode &&
            checkedLinkedin && (
              <div className="bg-[#111614] border border-[#778568]/35 p-6 font-sans text-xs text-[#A9AA9D] space-y-2">
                <div className="font-mono text-[#C38A42] tracking-wider">
                  DEVELOPMENT ASSET GUIDE · LINKEDIN WORK (AUTO-HIDDEN IN PRODUCTION IF EMPTY)
                </div>
                <p>
                  Place your genuine LinkedIn content images or screenshots in{' '}
                  <code className="font-mono text-[#E7E6D9]">
                    public/assets/blaq-water/linkedin/
                  </code>{' '}
                  (e.g., <code className="font-mono">li-01.jpg</code>,{' '}
                  <code className="font-mono">li-02.jpg</code>). If none are supplied, this section hides automatically in production.
                </p>
              </div>
            )
          )}
        </div>
      )}

      {/* ===================================================================
          6. THE CONTENT PROCESS (Optional · Hidden in Production Unless Supplied)
      =================================================================== */}
      {(verifiedProcessItems.length > 0 || isDevMode) && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[#778568]/25">
            <div>
              <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em] mb-1">
                PROCESS EVIDENCE · CONTENT OPERATIONS
              </div>
              <h4 className="font-serif text-3xl sm:text-4xl text-[#E7E6D9]">
                The Content Process
              </h4>
            </div>
            <span className="font-mono text-[11px] text-[#A9AA9D] tracking-[0.14em]">
              OPTIONAL WORKFLOW SCREENSHOTS
            </span>
          </div>

          {verifiedProcessItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {verifiedProcessItems.map((item, idx) => (
                <figure
                  key={item.id}
                  className="bg-[#252F28]/35 border border-[#778568]/35 flex flex-col justify-between"
                >
                  <div className="relative bg-[#111614] p-4 min-h-[260px] flex items-center justify-center border-b border-[#778568]/25">
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({
                          items: verifiedProcessItems,
                          index: idx,
                        })
                      }
                      className="w-full h-full flex items-center justify-center cursor-zoom-in"
                    >
                      <img
                        src={item.src}
                        alt={item.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="max-h-[340px] w-auto max-w-full object-contain"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({
                          items: verifiedProcessItems,
                          index: idx,
                        })
                      }
                      className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-sans font-semibold bg-[#111614]/90 text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/40"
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
              ))}
            </div>
          ) : (
            isDevMode &&
            checkedProcess && (
              <div className="bg-[#111614] border border-[#778568]/35 p-6 font-sans text-xs text-[#A9AA9D] space-y-2">
                <div className="font-mono text-[#C38A42] tracking-wider">
                  DEVELOPMENT ASSET GUIDE · THE CONTENT PROCESS (HIDDEN IN PRODUCTION IF EMPTY)
                </div>
                <p>
                  Optional screenshots: place{' '}
                  <code className="font-mono text-[#E7E6D9]">
                    public/assets/blaq-water/process/content-calendar.jpg
                  </code>{' '}
                  and/or{' '}
                  <code className="font-mono text-[#E7E6D9]">
                    public/assets/blaq-water/process/publishing-tracker.jpg
                  </code>
                  . Hidden automatically in production if not supplied.
                </p>
              </div>
            )
          )}
        </div>
      )}

      {/* ===================================================================
          7. THE CREATIVE DECISION (Hidden in Production Until Supplied)
      =================================================================== */}
      {(BLAQ_WATER_DATA.creativeDecision.isSupplied || isDevMode) && (
        <div className="bg-[#252F28]/40 border border-[#778568]/35 p-6 sm:p-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#778568]/25">
            <div>
              <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em] mb-1">
                EDITORIAL CASE-STUDY PANEL · BLAQ WATER
              </div>
              <h4 className="font-serif text-3xl sm:text-4xl text-[#E7E6D9]">
                {BLAQ_WATER_DATA.creativeDecision.heading}
              </h4>
            </div>
            {!BLAQ_WATER_DATA.creativeDecision.isSupplied && isDevMode && (
              <span className="px-3 py-1 bg-[#111614] border border-[#C38A42]/50 font-mono text-[10px] text-[#C38A42]">
                DEV TEMPLATE · HIDDEN IN PRODUCTION UNTIL SUPPLIED
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#111614]/80 border border-[#778568]/30 p-5 space-y-2">
              <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.14em]">
                01 · CONTEXT
              </div>
              <p className="font-sans text-sm text-[#E7E6D9]/90 leading-relaxed">
                {BLAQ_WATER_DATA.creativeDecision.context}
              </p>
            </div>

            <div className="bg-[#111614]/80 border border-[#778568]/30 p-5 space-y-2">
              <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.14em]">
                02 · THE DECISION
              </div>
              <p className="font-sans text-sm text-[#E7E6D9]/90 leading-relaxed">
                {BLAQ_WATER_DATA.creativeDecision.theDecision}
              </p>
            </div>

            <div className="bg-[#111614]/80 border border-[#778568]/30 p-5 space-y-2">
              <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.14em]">
                03 · THE REASON
              </div>
              <p className="font-sans text-sm text-[#E7E6D9]/90 leading-relaxed">
                {BLAQ_WATER_DATA.creativeDecision.theReason}
              </p>
            </div>

            <div className="bg-[#111614]/80 border border-[#778568]/30 p-5 space-y-2">
              <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.14em]">
                04 · INTENDED RESPONSE
              </div>
              <p className="font-sans text-sm text-[#E7E6D9]/90 leading-relaxed">
                {BLAQ_WATER_DATA.creativeDecision.intendedResponse}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================
          FULL-SCREEN LIGHTBOX MODAL (Preserves Full Aspect Ratio via object-contain)
      =================================================================== */}
      {lightbox && activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 bg-[#111614]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <div className="max-w-5xl w-full bg-[#252F28] border border-[#778568]/50 overflow-hidden shadow-2xl">
            <div className="px-5 py-3.5 bg-[#111614] border-b border-[#778568]/30 flex items-center justify-between gap-4">
              <div className="font-mono text-xs text-[#C38A42]">
                {String(lightbox.index + 1).padStart(2, '0')}/
                {String(lightbox.items.length).padStart(2, '0')} ·{' '}
                {activeLightboxItem.title}
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close full-screen view"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-sans font-semibold bg-[#252F28] text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/40 focus-visible:outline-2 focus-visible:outline-[#C38A42]"
              >
                <span>Close</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#111614] min-h-[340px] max-h-[70vh] flex items-center justify-center p-6 overflow-auto">
              <img
                src={activeLightboxItem.src}
                alt={activeLightboxItem.title}
                referrerPolicy="no-referrer"
                className="max-h-[62vh] w-auto max-w-full object-contain"
              />
            </div>

            <div className="p-5 bg-[#252F28] border-t border-[#778568]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1 max-w-2xl">
                <p className="font-sans text-sm text-[#E7E6D9] leading-relaxed">
                  {activeLightboxItem.caption}
                </p>
                {activeLightboxItem.purpose && (
                  <p className="font-mono text-xs text-[#A9AA9D]">
                    PURPOSE: {activeLightboxItem.purpose}
                  </p>
                )}
              </div>

              {lightbox.items.length > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              index:
                                prev.index === 0
                                  ? prev.items.length - 1
                                  : prev.index - 1,
                            }
                          : null
                      )
                    }
                    className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-sans font-semibold bg-[#111614] text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/40"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              index:
                                prev.index === prev.items.length - 1
                                  ? 0
                                  : prev.index + 1,
                            }
                          : null
                      )
                    }
                    className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-sans font-semibold bg-[#111614] text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/40"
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
