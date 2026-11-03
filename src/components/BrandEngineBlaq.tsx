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
  Download,
  FileText,
  Image as ImageIcon,
  Video,
} from 'lucide-react';
import {
  BLAQ_WATER_DATA,
  MediaAssetItem,
  BlaqLinkedinItem,
  BlaqCarouselCampaignConfig,
  BlaqReelItem,
} from '../data/portfolioData';
import { useAudioCoordinator } from '../context/AudioCoordinatorContext';

interface LightboxState {
  items: {
    id: string;
    title: string;
    caption: string;
    src: string;
    purpose?: string;
  }[];
  index: number;
}

/**
 * Verifies that a local image asset actually loads and decodes as a valid image
 * using an HTMLImageElement onload/onerror check (with a fetch content-type fallback).
 * Never relies on the HTTP Content-Length header.
 */
function verifyImageLoads(src: string): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image();
    let settled = false;

    const finish = (result: boolean) => {
      if (!settled) {
        settled = true;
        resolve(result);
      }
    };

    img.onload = () => {
      finish(img.naturalWidth > 0 && img.naturalHeight > 0);
    };

    img.onerror = async () => {
      try {
        const res = await fetch(src, { method: 'HEAD' });
        const contentType = (res.headers.get('content-type') || '').toLowerCase();
        finish(res.ok && contentType.startsWith('image/'));
      } catch {
        finish(false);
      }
    };

    img.src = src;
  });
}

/**
 * Verifies whether a PDF or video asset exists by checking HTTP status and Content-Type
 * without relying on Content-Length.
 */
async function verifyMediaMime(
  src: string,
  expectedPrefix: 'application/pdf' | 'video/'
): Promise<boolean> {
  try {
    const res = await fetch(src, { method: 'HEAD' });
    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    return res.ok && contentType.includes(expectedPrefix);
  } catch {
    return false;
  }
}

/**
 * Hook that verifies a list of candidate image assets using real Image onload/onerror checks.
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
        const loaded = await verifyImageLoads(item.src);
        return loaded ? item : null;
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
 * Hook that performs sequential slide detection for a carousel campaign folder:
 * Probes slide-01.png upward, stops at the first missing slide, and caps at maxSlides (20).
 * Also verifies whether original.pdf is available in the folder.
 */
function useSequentialCarouselCampaign(campaign: BlaqCarouselCampaignConfig) {
  const [slides, setSlides] = useState<MediaAssetItem[]>([]);
  const [pdfAvailable, setPdfAvailable] = useState(false);
  const [hasChecked, setHasChecked] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function detectCampaignAssets() {
      const detectedSlides: MediaAssetItem[] = [];
      const cap = Math.min(campaign.maxSlides, 20);

      for (let i = 1; i <= cap; i++) {
        const num = String(i).padStart(2, '0');
        const src = `${campaign.folderPath}/slide-${num}.png`;
        const exists = await verifyImageLoads(src);

        if (!isMounted) return;

        if (exists) {
          detectedSlides.push({
            id: `${campaign.id}-slide-${num}`,
            title: `${campaign.title} — Slide ${num}`,
            caption: `Slide ${num} · ${campaign.title}`,
            src,
          });
        } else {
          // Stop immediately at the first missing slide
          break;
        }
      }

      const hasPdf = await verifyMediaMime(campaign.pdfSrc, 'application/pdf');
      if (!isMounted) return;

      setSlides(detectedSlides);
      setPdfAvailable(hasPdf);
      setHasChecked(true);
    }

    detectCampaignAssets();

    return () => {
      isMounted = false;
    };
  }, [campaign]);

  return { slides, pdfAvailable, hasChecked };
}

/**
 * Independent Interactive Carousel Component for a single BLAQ Water Campaign.
 * Never combines campaigns; preserves original aspect ratio with object-fit: contain.
 */
function CampaignCarouselCard({
  campaign,
  isDevMode,
  onOpenLightbox,
}: {
  campaign: BlaqCarouselCampaignConfig;
  isDevMode: boolean;
  onOpenLightbox: (state: LightboxState) => void;
}) {
  const { slides, pdfAvailable, hasChecked } =
    useSequentialCarouselCampaign(campaign);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Keep index valid if slide count changes
  useEffect(() => {
    if (currentIndex >= slides.length && slides.length > 0) {
      setCurrentIndex(0);
    }
  }, [slides.length, currentIndex]);

  const totalSlides = slides.length;
  const activeSlide = totalSlides > 0 ? slides[currentIndex] : null;

  const handlePrev = () => {
    if (totalSlides === 0) return;
    setCurrentIndex((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const handleNext = () => {
    if (totalSlides === 0) return;
    setCurrentIndex((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  return (
    <div className="bg-[#252F28]/40 border border-[#778568]/35 p-6 sm:p-10 space-y-8">
      {/* Header Row: Campaign Title, PDF Controls, and Prev/Next Navigation */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#778568]/25">
        <div className="space-y-2 max-w-2xl">
          <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em]">
            {campaign.code} · INTERACTIVE CAROUSEL
            {totalSlides > 0
              ? ` (${String(currentIndex + 1).padStart(2, '0')}/${String(
                  totalSlides
                ).padStart(2, '0')})`
              : ''}
          </div>
          <h4 className="font-serif text-3xl sm:text-4xl text-[#E7E6D9] tracking-tight">
            {campaign.title}
          </h4>
          <p className="font-sans text-sm text-[#A9AA9D] leading-relaxed">
            {campaign.caption}
          </p>
        </div>

        {/* Original PDF Controls + Previous / Next Buttons */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {pdfAvailable ? (
            <>
              <a
                href={campaign.pdfSrc}
                target="_blank"
                rel="noopener noreferrer"
                title={`${campaign.title} — Original PDF`}
                aria-label={`Open ${campaign.title} Original PDF`}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-sans font-semibold tracking-wide bg-[#252F28] text-[#E7E6D9] hover:text-[#C38A42] border border-[#C38A42]/60 hover:border-[#C38A42] transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42]"
              >
                <FileText className="w-3.5 h-3.5 text-[#C38A42]" />
                <span>Open Original PDF</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={campaign.pdfSrc}
                download={campaign.pdfDownloadName}
                title={`Download ${campaign.title} — Original PDF`}
                aria-label={`Download ${campaign.title} Original PDF`}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-sans font-semibold tracking-wide bg-[#111614] text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/45 hover:border-[#C38A42] transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42]"
              >
                <Download className="w-3.5 h-3.5 text-[#C38A42]" />
                <span>Download PDF</span>
              </a>
            </>
          ) : (
            isDevMode &&
            hasChecked && (
              <span className="px-3 py-2 text-[11px] font-mono text-[#A9AA9D] bg-[#111614] border border-[#778568]/35">
                PDF: public{campaign.pdfSrc}
              </span>
            )
          )}

          <button
            type="button"
            onClick={handlePrev}
            disabled={totalSlides === 0}
            aria-label={`Previous slide in ${campaign.title}`}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-sans font-semibold tracking-wide bg-[#111614] text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/45 hover:border-[#C38A42] transition-colors disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-[#C38A42]"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={totalSlides === 0}
            aria-label={`Next slide in ${campaign.title}`}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-sans font-semibold tracking-wide bg-[#111614] text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/45 hover:border-[#C38A42] transition-colors disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-[#C38A42]"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Carousel Stage & Direct Slide Indicators */}
      {activeSlide ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column (8 Cols): Uncropped Slide Stage (object-fit: contain) */}
          <div className="lg:col-span-8 bg-[#111614] border border-[#778568]/35 relative min-h-[340px] sm:min-h-[480px] flex items-center justify-center p-4 sm:p-6 overflow-hidden">
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  items: slides.map((s, idx) => ({
                    ...s,
                    caption: `Slide ${String(idx + 1).padStart(2, '0')}/${String(
                      totalSlides
                    ).padStart(2, '0')} · ${campaign.title}`,
                  })),
                  index: currentIndex,
                })
              }
              aria-label={`Open ${activeSlide.title} in full-screen view`}
              className="w-full h-full flex items-center justify-center cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#C38A42]"
            >
              <img
                key={activeSlide.src}
                src={activeSlide.src}
                alt={activeSlide.title}
                referrerPolicy="no-referrer"
                className="max-h-[540px] w-auto max-w-full object-contain transition-opacity duration-200"
              />
            </button>

            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  items: slides.map((s, idx) => ({
                    ...s,
                    caption: `Slide ${String(idx + 1).padStart(2, '0')}/${String(
                      totalSlides
                    ).padStart(2, '0')} · ${campaign.title}`,
                  })),
                  index: currentIndex,
                })
              }
              aria-label={`Open ${activeSlide.title} in full-screen view`}
              className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-sans font-semibold bg-[#111614]/90 text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/45 transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42]"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Full-Screen View</span>
            </button>
          </div>

          {/* Right Column (4 Cols): Slide Info & Direct Slide Indicators */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
            <div className="space-y-2">
              <div className="font-mono text-xs text-[#C38A42] tracking-[0.16em]">
                {campaign.code} · SLIDE {String(currentIndex + 1).padStart(2, '0')}/
                {String(totalSlides).padStart(2, '0')}
              </div>
              <h5 className="font-serif text-2xl sm:text-3xl text-[#E7E6D9]">
                {activeSlide.title}
              </h5>
              <p className="font-sans text-sm text-[#A9AA9D] leading-relaxed">
                Slide {String(currentIndex + 1).padStart(2, '0')} of{' '}
                {String(totalSlides).padStart(2, '0')} · {campaign.title}
              </p>
              <p className="font-mono text-[11px] text-[#778568] pt-1">
                Original aspect ratio preserved (object-fit: contain). Click any slide for full-screen view.
              </p>
            </div>

            <div className="pt-5 border-t border-[#778568]/25 space-y-3">
              <div className="font-mono text-[11px] text-[#A9AA9D] tracking-[0.14em]">
                {campaign.title} · SLIDE INDICATORS ({totalSlides} SLIDES)
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                {slides.map((slide, idx) => {
                  const isSelected = idx === currentIndex;
                  const indicatorLabel = `${String(idx + 1).padStart(
                    2,
                    '0'
                  )}/${String(totalSlides).padStart(2, '0')}`;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      aria-label={`Select slide ${indicatorLabel} in ${campaign.title}`}
                      aria-current={isSelected ? 'true' : undefined}
                      className={`py-2 px-1.5 font-mono text-xs tabular-nums border transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42] ${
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
      ) : (
        <div className="bg-[#111614] border border-[#778568]/35 p-8 text-center space-y-3">
          <ImageIcon className="w-8 h-8 text-[#778568] mx-auto" />
          <div className="font-mono text-xs text-[#C38A42] tracking-wider">
            {campaign.code} · {campaign.title}
          </div>
          {isDevMode && hasChecked ? (
            <div className="space-y-1.5 max-w-lg mx-auto font-sans text-xs text-[#A9AA9D] leading-relaxed">
              <p>
                Upload PNG slides sequentially into the AI Studio folder:
              </p>
              <code className="block font-mono text-[#E7E6D9]">
                public{campaign.folderPath}/slide-01.png, slide-02.png, ...
              </code>
              <p className="text-[11px] text-[#778568]">
                Original PDF path:{' '}
                <code className="font-mono text-[#E7E6D9]">
                  public{campaign.pdfSrc}
                </code>
              </p>
            </div>
          ) : (
            <p className="font-sans text-xs text-[#A9AA9D]">
              {campaign.caption}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

/**
 * Individual Vertical 9:16 Reel Player Card inside IN MOTION — INSTAGRAM REEL SHOWCASE.
 * Synchronizes PLAY REEL button with native <video> controls and global AudioCoordinatorContext.
 * Preserves original video proportions (object-contain) and shows a poster or clean fallback if unavailable.
 */
function ReelPlayerCard({ reel }: { reel: BlaqReelItem }) {
  const { activeTrackId, registerAudio, requestPlayback, stopPlayback } =
    useAudioCoordinator();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [posterAvailable, setPosterAvailable] = useState(false);

  // Check if an optional poster image exists
  useEffect(() => {
    let isMounted = true;
    if (reel.posterSrc) {
      verifyImageLoads(reel.posterSrc).then((ok) => {
        if (isMounted) setPosterAvailable(ok);
      });
    }
    return () => {
      isMounted = false;
    };
  }, [reel.posterSrc]);

  const setVideoElementRef = useCallback(
    (el: HTMLVideoElement | null) => {
      videoRef.current = el;
      registerAudio(reel.id, el);
    },
    [reel.id, registerAudio]
  );

  // Pause this reel automatically if any other reel or portfolio audio track starts
  useEffect(() => {
    if (activeTrackId !== reel.id && isPlaying) {
      if (videoRef.current && !videoRef.current.paused) {
        videoRef.current.pause();
      }
      setIsPlaying(false);
    }
  }, [activeTrackId, reel.id, isPlaying]);

  const handleTogglePlay = async () => {
    const video = videoRef.current;
    if (!video || videoError) return;

    if (isPlaying || !video.paused) {
      video.pause();
      setIsPlaying(false);
      stopPlayback(reel.id);
      return;
    }

    // Pause any active flight-log audio, intro audio, or other reel
    requestPlayback(reel.id);

    try {
      await video.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      stopPlayback(reel.id);
    }
  };

  const handleToggleMute = () => {
    const video = videoRef.current;
    if (!video || videoError) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <article className="bg-[#111614] border border-[#778568]/45 flex flex-col justify-between overflow-hidden shadow-xl">
      <div>
        {/* Top Telemetry Bar */}
        <div className="px-4 py-2.5 bg-[#111614] border-b border-[#778568]/30 flex items-center justify-between font-mono text-[10px] text-[#A9AA9D] tracking-[0.14em]">
          <span>{reel.code} · 9:16 VERTICAL</span>
          <span className="text-[#C38A42]">
            {videoError ? 'UNAVAILABLE' : isPlaying ? 'PLAYING' : 'STANDBY'}
          </span>
        </div>

        {/* 9:16 Vertical Video Container */}
        <div className="relative aspect-[9/16] w-full bg-[#111614] flex items-center justify-center overflow-hidden border-b border-[#778568]/30">
          {!videoError ? (
            <video
              ref={setVideoElementRef}
              src={reel.videoSrc}
              poster={posterAvailable ? reel.posterSrc : undefined}
              controls
              playsInline
              preload="metadata"
              onPlay={() => {
                requestPlayback(reel.id);
                setIsPlaying(true);
              }}
              onPause={() => {
                setIsPlaying(false);
                stopPlayback(reel.id);
              }}
              onEnded={() => {
                setIsPlaying(false);
                stopPlayback(reel.id);
              }}
              onVolumeChange={(e) => {
                setIsMuted(e.currentTarget.muted);
              }}
              onError={() => {
                setVideoError(true);
                setIsPlaying(false);
                stopPlayback(reel.id);
              }}
              className="w-full h-full object-contain"
            >
              Your browser does not support HTML5 video playback.
            </video>
          ) : posterAvailable ? (
            <img
              src={reel.posterSrc}
              alt={reel.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          ) : (
            <div className="p-6 text-center space-y-2.5">
              <Video className="w-8 h-8 text-[#C38A42] mx-auto" />
              <div className="font-serif text-xl text-[#E7E6D9]">
                {reel.title}
              </div>
              <p className="font-sans text-xs text-[#A9AA9D] leading-relaxed">
                Video file unavailable at {reel.videoSrc}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Footer Controls & Editable Caption Metadata */}
      <div className="p-4 sm:p-5 space-y-4 bg-[#252F28]/30">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleTogglePlay}
            disabled={videoError}
            aria-label={isPlaying ? `Pause ${reel.title}` : `Play ${reel.title}`}
            className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-sans font-semibold tracking-wider border transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42] disabled:opacity-40 disabled:cursor-not-allowed ${
              isPlaying
                ? 'bg-[#C38A42] text-[#111614] border-[#C38A42]'
                : 'bg-[#252F28] text-[#E7E6D9] border-[#C38A42]/70 hover:border-[#C38A42] hover:text-[#C38A42]'
            }`}
          >
            {isPlaying ? (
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

          <button
            type="button"
            onClick={handleToggleMute}
            disabled={videoError}
            aria-label={isMuted ? `Unmute ${reel.title}` : `Mute ${reel.title}`}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-sans font-semibold bg-[#111614] text-[#A9AA9D] hover:text-[#E7E6D9] border border-[#778568]/40 transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42] disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 text-[#C38A42]" />
            ) : (
              <Volume2 className="w-4 h-4 text-[#C38A42]" />
            )}
          </button>
        </div>

        <div className="space-y-1">
          <div className="font-sans font-semibold text-sm text-[#E7E6D9]">
            {reel.title}
          </div>
          <p className="font-sans text-xs text-[#A9AA9D] leading-relaxed">
            {reel.caption}
          </p>
          <div className="font-mono text-[10px] text-[#778568] pt-1">
            {reel.roleNote}
          </div>
        </div>
      </div>
    </article>
  );
}

/**
 * THE BRAND ENGINE — BLAQ Water | Brand Growth & Content Operations
 * Standalone agency-grade portfolio experience inside THE OPERATOR section.
 */
export function BrandEngineBlaq() {
  const { isSimulatingProd } = useAudioCoordinator();
  const isDevMode = import.meta.env.DEV && !isSimulatingProd;

  // =========================================================================
  // 3, 4, 5. STATIC PNG GALLERIES (INSTAGRAM, LINKEDIN, CONTENT CALENDAR)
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

  const [calendarAvailable, setCalendarAvailable] = useState(false);
  const [checkedCalendar, setCheckedCalendar] = useState(false);

  useEffect(() => {
    let isMounted = true;
    verifyImageLoads(BLAQ_WATER_DATA.contentCalendarAsset.src).then((ok) => {
      if (!isMounted) return;
      setCalendarAvailable(ok);
      setCheckedCalendar(true);
    });
    return () => {
      isMounted = false;
    };
  }, []);

  // =========================================================================
  // FULL-SCREEN LIGHTBOX VIEWER (Shared across Carousels, Instagram, LinkedIn, Calendar)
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
          2. TWO SEPARATE CAROUSEL CAMPAIGNS (Stacked Full-Width)
          - Campaign 01: HOT TAKE
          - Campaign 02: MYTH-BUSTING SERIES
      =================================================================== */}
      <div className="space-y-12">
        {BLAQ_WATER_DATA.carouselCampaigns.map((campaign) => (
          <CampaignCarouselCard
            key={campaign.id}
            campaign={campaign}
            isDevMode={isDevMode}
            onOpenLightbox={setLightbox}
          />
        ))}
      </div>

      {/* ===================================================================
          3. IN MOTION — INSTAGRAM REEL SHOWCASE (Three Vertical 9:16 Reels)
      =================================================================== */}
      <div className="bg-[#252F28]/40 border border-[#778568]/35 p-6 sm:p-10 space-y-8">
        <div className="pb-5 border-b border-[#778568]/25 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em] mb-1.5">
              DEDICATED VIDEO GALLERY · 9:16 VERTICAL FORMAT
            </div>
            <h4 className="font-serif text-3xl sm:text-4xl text-[#E7E6D9]">
              {BLAQ_WATER_DATA.reelShowcase.title}
            </h4>
          </div>
          <span className="font-mono text-[11px] text-[#A9AA9D] tracking-wider">
            NO AUTOPLAY · PAUSES ACTIVE AUDIO LOGS
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {BLAQ_WATER_DATA.reelShowcase.reels.map((reel) => (
            <ReelPlayerCard key={reel.id} reel={reel} />
          ))}
        </div>
      </div>

      {/* ===================================================================
          4. INSTAGRAM STATIC CREATIVES (ig-01.png through ig-04.png)
      =================================================================== */}
      {(verifiedInstagramCreatives.length > 0 || isDevMode) && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[#778568]/25">
            <div>
              <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em] mb-1">
                STATIC VISUAL ARCHIVE · INSTAGRAM CREATIVES
              </div>
              <h4 className="font-serif text-3xl sm:text-4xl text-[#E7E6D9]">
                Instagram Static Creatives
              </h4>
            </div>
            <span className="font-mono text-[11px] text-[#A9AA9D] tracking-[0.14em]">
              {verifiedInstagramCreatives.length > 0
                ? `${verifiedInstagramCreatives.length} PNG CREATIVES · FULL ASPECT RATIO`
                : 'SUPPORTS ig-01.png THROUGH ig-04.png'}
            </span>
          </div>

          {verifiedInstagramCreatives.length > 0 ? (
            <div
              className={`grid grid-cols-1 sm:grid-cols-2 ${
                verifiedInstagramCreatives.length >= 4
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
                  DEVELOPMENT ASSET GUIDE · INSTAGRAM STATIC CREATIVES
                </div>
                <p>
                  Upload your PNG creatives to{' '}
                  <code className="font-mono text-[#E7E6D9]">
                    public/assets/blaq-water/instagram-creatives/ig-01.png
                  </code>{' '}
                  through{' '}
                  <code className="font-mono text-[#E7E6D9]">ig-04.png</code>.
                </p>
              </div>
            )
          )}
        </div>
      )}

      {/* ===================================================================
          5. LINKEDIN CONTENT (li-01.png & li-02.png · Hidden in Production if Missing)
      =================================================================== */}
      {(verifiedLinkedinItems.length > 0 || isDevMode) && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[#778568]/25">
            <div>
              <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em] mb-1">
                PROFESSIONAL CHANNEL EXECUTION · LINKEDIN
              </div>
              <h4 className="font-serif text-3xl sm:text-4xl text-[#E7E6D9]">
                LinkedIn Content
              </h4>
            </div>
            <span className="font-mono text-[11px] text-[#A9AA9D] tracking-[0.14em]">
              {verifiedLinkedinItems.length > 0
                ? `${verifiedLinkedinItems.length} SUPPLIED PNG SAMPLES`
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
                        className="max-h-[380px] w-auto max-w-full object-contain"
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
                  DEVELOPMENT ASSET GUIDE · LINKEDIN CONTENT (AUTO-HIDDEN IN PRODUCTION IF MISSING)
                </div>
                <p>
                  Upload your LinkedIn PNG files to{' '}
                  <code className="font-mono text-[#E7E6D9]">
                    public/assets/blaq-water/linkedin/li-01.png
                  </code>{' '}
                  and{' '}
                  <code className="font-mono text-[#E7E6D9]">li-02.png</code>.
                </p>
              </div>
            )
          )}
        </div>
      )}

      {/* ===================================================================
          6. THE CONTENT PROCESS (Content Calendar Supporting Screenshot)
          - Hidden in production if /assets/blaq-water/process/content-calendar.png is missing.
          - No publishing tracker is created.
      =================================================================== */}
      {(calendarAvailable || isDevMode) && (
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
              IDEATION · DRAFTING · DESIGN · REVIEW · PUBLISHING
            </span>
          </div>

          {calendarAvailable ? (
            <figure className="bg-[#252F28]/35 border border-[#778568]/35 p-6 space-y-5">
              <div className="relative bg-[#111614] p-4 sm:p-6 min-h-[320px] flex items-center justify-center border border-[#778568]/30">
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      items: [BLAQ_WATER_DATA.contentCalendarAsset],
                      index: 0,
                    })
                  }
                  aria-label="Open Content Calendar in full-screen view"
                  className="w-full h-full flex items-center justify-center cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#C38A42]"
                >
                  <img
                    src={BLAQ_WATER_DATA.contentCalendarAsset.src}
                    alt={BLAQ_WATER_DATA.contentCalendarAsset.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="max-h-[520px] w-auto max-w-full object-contain"
                  />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      items: [BLAQ_WATER_DATA.contentCalendarAsset],
                      index: 0,
                    })
                  }
                  className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-sans font-semibold bg-[#111614]/90 text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/45"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Full-Screen View</span>
                </button>
              </div>

              <figcaption className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="font-sans font-semibold text-base text-[#E7E6D9]">
                    {BLAQ_WATER_DATA.contentCalendarAsset.title}
                  </div>
                  <p className="font-sans text-xs text-[#A9AA9D] leading-relaxed">
                    {BLAQ_WATER_DATA.contentCalendarAsset.caption}
                  </p>
                </div>
                <span className="font-mono text-[11px] text-[#778568]">
                  SOURCE: {BLAQ_WATER_DATA.contentCalendarAsset.src}
                </span>
              </figcaption>
            </figure>
          ) : (
            isDevMode &&
            checkedCalendar && (
              <div className="bg-[#111614] border border-[#778568]/35 p-6 font-sans text-xs text-[#A9AA9D] space-y-2">
                <div className="font-mono text-[#C38A42] tracking-wider">
                  DEVELOPMENT ASSET GUIDE · THE CONTENT PROCESS (HIDDEN IN PRODUCTION IF MISSING)
                </div>
                <p>
                  Upload your content calendar screenshot to{' '}
                  <code className="font-mono text-[#E7E6D9]">
                    public/assets/blaq-water/process/content-calendar.png
                  </code>
                  . Hidden automatically in production if missing.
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
