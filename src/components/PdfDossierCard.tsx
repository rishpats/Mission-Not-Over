import React, { useCallback, useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import type { PDFDocumentProxy, RenderTask } from 'pdfjs-dist';
import {
  FileText,
  ExternalLink,
  Download,
  Eye,
  EyeOff,
  ChevronLeft,
  ChevronRight,
  Users,
  AlertCircle,
  CheckCircle2,
  Loader2,
  RefreshCw,
} from 'lucide-react';
import { CaseStudyPdfItem } from '../data/portfolioData';
import { useAudioCoordinator } from '../context/AudioCoordinatorContext';

// Configure PDF.js worker served from public/assets/pdf.worker.min.mjs
pdfjsLib.GlobalWorkerOptions.workerSrc = '/assets/pdf.worker.min.mjs';

interface PdfDossierCardProps {
  deck: CaseStudyPdfItem;
}

type PdfViewerState = 'loading' | 'verified' | 'error';

/**
 * Performs a lightweight ranged GET check to confirm the URL serves actual
 * %PDF binary content before passing the URL to PDF.js.
 */
async function checkPdfHeaderSignature(url: string, signal: AbortSignal): Promise<void> {
  const res = await fetch(url, {
    method: 'GET',
    headers: { Range: 'bytes=0-1023' },
    cache: 'no-cache',
    signal,
  });

  if (!res.ok) {
    throw new Error(`HTTP ${res.status} (${res.statusText || 'Failed to fetch PDF'})`);
  }

  const contentType = (res.headers.get('content-type') || '').toLowerCase();
  if (contentType.includes('text/html')) {
    throw new Error('URL returned HTML instead of a PDF binary file');
  }

  const buffer = await res.arrayBuffer();
  if (buffer.byteLength < 4) {
    throw new Error('PDF file is empty or truncated');
  }

  const headerBytes = new Uint8Array(buffer.slice(0, 16));
  const headerStr = String.fromCharCode(...headerBytes);
  if (!headerStr.includes('%PDF') && !contentType.includes('application/pdf')) {
    throw new Error('Invalid PDF file header signature');
  }
}

async function destroyPdfDoc(doc: PDFDocumentProxy | null): Promise<void> {
  if (!doc) return;
  const disposable = doc as PDFDocumentProxy & {
    destroy?: () => Promise<void>;
    cleanup?: (keepLoadedFonts?: boolean) => Promise<void>;
  };
  try {
    if (typeof disposable.destroy === 'function') {
      await disposable.destroy();
    } else if (typeof disposable.cleanup === 'function') {
      await disposable.cleanup();
    }
  } catch {
    // Ignore cleanup errors on already-terminated worker/doc
  }
}

/**
 * Independent PDF.js Case-Study Showcase Component for EP Biocomposites and FanCode
 * inside 04. THE MISSION FILES.
 *
 * - Automatically detects page count via PDF.js (`pdfDoc.numPages`).
 * - Only displays `PDF VERIFIED` after confirming the PDF document is parsed
 *   AND its first page is actually rendered onto a canvas without error.
 * - Preserves original slide aspect ratio and renders crisp high-DPI pages.
 */
export function PdfDossierCard({ deck }: PdfDossierCardProps) {
  const [viewerState, setViewerState] = useState<PdfViewerState>('loading');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [detectedPageCount, setDetectedPageCount] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isRenderingSlide, setIsRenderingSlide] = useState<boolean>(false);
  const [showDesktopPreview, setShowDesktopPreview] = useState<boolean>(true);
  const [slideAspectRatio, setSlideAspectRatio] = useState<number>(16 / 9);
  const [containerWidth, setContainerWidth] = useState<number>(960);
  const [reloadTrigger, setReloadTrigger] = useState<number>(0);
  const [shouldLoadPdf, setShouldLoadPdf] = useState<boolean>(false);

  const articleRef = useRef<HTMLElement | null>(null);
  const pdfDocRef = useRef<PDFDocumentProxy | null>(null);
  const activeRenderTaskRef = useRef<RenderTask | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageWrapperRef = useRef<HTMLDivElement | null>(null);
  const previewSectionRef = useRef<HTMLDivElement | null>(null);
  const pendingSlideJumpRef = useRef<number | null>(null);

  const { isSimulatingProd } = useAudioCoordinator();
  const isDevMode = import.meta.env.DEV && !isSimulatingProd;

  // Defer PDF fetching and parsing until the card approaches the viewport
  useEffect(() => {
    if (shouldLoadPdf) return;
    const el = articleRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldLoadPdf(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadPdf(true);
          observer.disconnect();
        }
      },
      { rootMargin: '600px 0px' }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [shouldLoadPdf]);

  // Observe desktop stage width with a 120ms debounce so PDF pages render crisply without concurrent resize churn
  useEffect(() => {
    const el = stageWrapperRef.current;
    if (!el) return;

    let debounceTimer: number | null = null;

    const measureNow = () => {
      if (el.clientWidth > 100) {
        setContainerWidth((prev) =>
          Math.abs(prev - el.clientWidth) >= 2 ? el.clientWidth : prev
        );
      }
    };

    measureNow();

    const observer = new ResizeObserver(() => {
      if (debounceTimer !== null) {
        window.clearTimeout(debounceTimer);
      }
      debounceTimer = window.setTimeout(() => {
        measureNow();
      }, 120);
    });
    observer.observe(el);

    return () => {
      if (debounceTimer !== null) {
        window.clearTimeout(debounceTimer);
      }
      observer.disconnect();
    };
  }, [viewerState, showDesktopPreview]);

  // Step 1: Load PDF via PDF.js once triggered, detect page count automatically, and verify actual page 1 rendering
  useEffect(() => {
    if (!shouldLoadPdf) return;

    let isCancelled = false;
    const abortController = new AbortController();

    setViewerState('loading');
    setErrorMessage(null);
    setDetectedPageCount(0);
    setCurrentPage(1);

    const loadingTaskRef: { current: pdfjsLib.PDFDocumentLoadingTask | null } = {
      current: null,
    };

    async function loadAndVerifyPdf() {
      try {
        // 1. Verify URL returns actual PDF bytes
        await checkPdfHeaderSignature(deck.pdfSrc, abortController.signal);
        if (isCancelled) return;

        // 2. Parse PDF document with PDF.js
        const loadingTask = pdfjsLib.getDocument({
          url: deck.pdfSrc,
        });
        loadingTaskRef.current = loadingTask;

        const pdfDoc = await loadingTask.promise;
        if (isCancelled) {
          await destroyPdfDoc(pdfDoc);
          return;
        }

        const numPages = pdfDoc.numPages;
        if (!numPages || numPages < 1) {
          await destroyPdfDoc(pdfDoc);
          throw new Error('PDF document contains 0 pages');
        }

        // 3. Load Page 1 and perform a real verification render to confirm pages actually render
        const firstPage = await pdfDoc.getPage(1);
        if (isCancelled) {
          await destroyPdfDoc(pdfDoc);
          return;
        }

        const unscaledVp = firstPage.getViewport({ scale: 1 });
        if (unscaledVp.width > 0 && unscaledVp.height > 0) {
          setSlideAspectRatio(unscaledVp.width / unscaledVp.height);
        }

        // Verify actual page rendering on an offscreen canvas before marking verified
        const verifyCanvas = document.createElement('canvas');
        const verifyViewport = firstPage.getViewport({ scale: 0.5 });
        verifyCanvas.width = Math.max(1, Math.floor(verifyViewport.width));
        verifyCanvas.height = Math.max(1, Math.floor(verifyViewport.height));

        const verifyTask = firstPage.render({
          canvas: verifyCanvas,
          viewport: verifyViewport,
        });
        await verifyTask.promise;

        if (isCancelled) {
          await destroyPdfDoc(pdfDoc);
          return;
        }

        // Clean up any previous document instance
        if (pdfDocRef.current) {
          await destroyPdfDoc(pdfDocRef.current);
        }

        pdfDocRef.current = pdfDoc;
        setDetectedPageCount(numPages);
        const initialTarget =
          pendingSlideJumpRef.current !== null
            ? Math.max(1, Math.min(numPages, pendingSlideJumpRef.current))
            : 1;
        pendingSlideJumpRef.current = null;
        setCurrentPage(initialTarget);
        setViewerState('verified');
      } catch (err) {
        if (isCancelled) return;
        const msg =
          err instanceof Error
            ? err.message
            : 'Unable to load or render the presentation PDF.';
        setErrorMessage(msg);
        setViewerState('error');
      }
    }

    loadAndVerifyPdf();

    return () => {
      isCancelled = true;
      abortController.abort();
      if (activeRenderTaskRef.current) {
        activeRenderTaskRef.current.cancel();
        activeRenderTaskRef.current = null;
      }
      if (loadingTaskRef.current) {
        loadingTaskRef.current.destroy().catch(() => {});
      }
    };
  }, [deck.pdfSrc, reloadTrigger, shouldLoadPdf]);

  // Cleanup PDFDocumentProxy on unmount
  useEffect(() => {
    return () => {
      if (pdfDocRef.current) {
        void destroyPdfDoc(pdfDocRef.current);
        pdfDocRef.current = null;
      }
    };
  }, []);

  // Step 2: Render the currently selected page onto the visible desktop <canvas>
  const renderCurrentSlideToCanvas = useCallback(async () => {
    const pdfDoc = pdfDocRef.current;
    const canvas = canvasRef.current;
    if (!pdfDoc || !canvas || viewerState !== 'verified' || !showDesktopPreview) {
      return;
    }

    // Cancel any in-flight render task on this canvas
    if (activeRenderTaskRef.current) {
      try {
        activeRenderTaskRef.current.cancel();
      } catch {
        // Ignore cancellation errors
      }
      activeRenderTaskRef.current = null;
    }

    setIsRenderingSlide(true);

    try {
      const safePageNum = Math.max(1, Math.min(pdfDoc.numPages, currentPage));
      const page = await pdfDoc.getPage(safePageNum);

      const unscaledViewport = page.getViewport({ scale: 1 });
      if (unscaledViewport.width > 0 && unscaledViewport.height > 0) {
        setSlideAspectRatio(unscaledViewport.width / unscaledViewport.height);
      }

      const targetCssWidth = Math.max(320, containerWidth || 960);
      const cssScale = targetCssWidth / unscaledViewport.width;
      // High-DPI multiplier for crisp slide typography and charts
      const dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1.5;
      const renderScale = cssScale * Math.max(dpr, 1.5);

      const viewport = page.getViewport({ scale: renderScale });

      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);

      const renderTask = page.render({
        canvas,
        viewport,
      });
      activeRenderTaskRef.current = renderTask;

      await renderTask.promise;
      if (activeRenderTaskRef.current === renderTask) {
        activeRenderTaskRef.current = null;
        setIsRenderingSlide(false);
      }
    } catch (err: unknown) {
      const errName = (err as { name?: string })?.name;
      if (errName === 'RenderingCancelledException') {
        return;
      }
      setIsRenderingSlide(false);
    }
  }, [viewerState, showDesktopPreview, currentPage, containerWidth]);

  useEffect(() => {
    renderCurrentSlideToCanvas();
  }, [renderCurrentSlideToCanvas]);

  const handleJumpToSlide = (slideNumber: number) => {
    if (!shouldLoadPdf) {
      pendingSlideJumpRef.current = slideNumber;
      setShouldLoadPdf(true);
      return;
    }
    if (viewerState !== 'verified' || detectedPageCount < 1) {
      pendingSlideJumpRef.current = slideNumber;
      return;
    }
    const clamped = Math.max(1, Math.min(detectedPageCount, slideNumber));
    setCurrentPage(clamped);
    if (!showDesktopPreview) {
      setShowDesktopPreview(true);
    }
    if (previewSectionRef.current && typeof window !== 'undefined' && window.innerWidth >= 768) {
      previewSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const renderSlideCitations = (slides?: number[]) => {
    if (!slides || slides.length === 0) return null;
    return (
      <div className="inline-flex flex-wrap items-center gap-1.5">
        {slides.map((slideNum) =>
          viewerState === 'verified' ? (
            <button
              key={slideNum}
              type="button"
              onClick={() => handleJumpToSlide(slideNum)}
              className={`px-2 py-0.5 border font-mono text-[10px] tracking-wider transition-colors cursor-pointer ${
                currentPage === slideNum
                  ? 'bg-[#C38A42] text-[#111614] border-[#C38A42] font-semibold'
                  : 'bg-[#111614] hover:bg-[#C38A42] text-[#A9AA9D] hover:text-[#111614] border-[#778568]/40'
              }`}
              title={`Jump embedded PDF viewer to Slide ${slideNum}`}
            >
              [Slide {slideNum}]
            </button>
          ) : (
            <span
              key={slideNum}
              className="px-2 py-0.5 bg-[#111614] text-[#A9AA9D] border border-[#778568]/30 font-mono text-[10px]"
            >
              [Slide {slideNum}]
            </span>
          )
        )}
      </div>
    );
  };

  return (
    <article
      ref={articleRef}
      id={`case-showcase-${deck.id}`}
      className="bg-[#252F28]/45 border border-[#778568]/40 p-5 sm:p-8 lg:p-10 space-y-6 min-w-0"
    >
      {/* Top Showcase Header: Code, Prominent Competition Disclaimer, Title & One-Line Context */}
      <div className="space-y-4 pb-6 border-b border-[#778568]/30">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em] uppercase">
              {deck.code}
            </span>
            <span className="text-[#778568]">·</span>
            <span className="font-mono text-xs text-[#E7E6D9] tracking-[0.12em] uppercase">
              {deck.organization}
            </span>
            {viewerState === 'verified' && detectedPageCount > 0 && (
              <>
                <span className="text-[#778568]">·</span>
                <span className="font-mono text-[11px] text-[#A9AA9D]">
                  {detectedPageCount} SLIDES
                </span>
              </>
            )}
          </div>

          {/* Required Prominent Disclaimer Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#111614] border border-[#C38A42]/65 font-mono text-[11px] text-[#C38A42] tracking-[0.12em]">
            <span>{deck.statusLabel}</span>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-1.5 max-w-3xl">
            <h4 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#E7E6D9] leading-[1.06]">
              {deck.organization} — {deck.proposalTitle}
            </h4>
            <p className="font-mono text-xs text-[#A9AA9D] tracking-[0.06em]">
              {deck.oneLineContext}
            </p>
          </div>

          {/* Top Action Bar */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={deck.pdfSrc}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] w-full sm:w-auto justify-center inline-flex items-center gap-2 px-4 py-2.5 text-xs font-sans font-semibold tracking-wide bg-[#C38A42] text-[#111614] hover:bg-[#d49b52] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#E7E6D9]"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>OPEN ORIGINAL DECK</span>
            </a>

            <a
              href={deck.pdfSrc}
              download={deck.downloadFilename}
              className="min-h-[44px] w-full sm:w-auto justify-center inline-flex items-center gap-2 px-4 py-2.5 text-xs font-sans font-semibold tracking-wide bg-[#111614] text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/50 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#C38A42]"
            >
              <Download className="w-3.5 h-3.5" />
              <span>DOWNLOAD PDF</span>
            </a>
          </div>
        </div>
      </div>

      {/* Balanced 2x2 Executive Consulting Summary Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 border border-[#778568]/35 bg-[#111614]/80 divide-y lg:divide-y-0 lg:divide-x divide-[#778568]/30">
        {/* LEFT COLUMN: A. THE CHALLENGE + B. KEY ANALYSIS */}
        <div className="divide-y divide-[#778568]/30 flex flex-col justify-between">
          {/* A. THE CHALLENGE */}
          <div className="p-5 sm:p-6 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em] font-semibold">
                A. THE CHALLENGE
              </span>
              {renderSlideCitations(deck.challenge.slides)}
            </div>
            <p className="font-sans text-sm sm:text-[15px] text-[#E7E6D9]/95 leading-[1.68]">
              {deck.challenge.text}
            </p>
          </div>

          {/* B. KEY ANALYSIS */}
          <div className="p-5 sm:p-6 space-y-4 flex-1">
            <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em] font-semibold">
              B. KEY ANALYSIS
            </div>

            <div className="space-y-4">
              {deck.keyAnalysis.map((pt, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-sans text-sm font-semibold text-[#E7E6D9]">
                        {pt.label}
                      </span>
                      {pt.isEstimateOrRecommendation && (
                        <span className="font-mono text-[10px] text-[#C38A42] tracking-wider">
                          · CASE ESTIMATE
                        </span>
                      )}
                    </div>
                    {renderSlideCitations(pt.slides)}
                  </div>
                  <p className="font-sans text-xs sm:text-sm text-[#A9AA9D] leading-relaxed">
                    {pt.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: C. RECOMMENDATION + D. MY APPROACH */}
        <div className="divide-y divide-[#778568]/30 flex flex-col justify-between">
          {/* C. RECOMMENDATION */}
          <div className="p-5 sm:p-6 space-y-4 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em] font-semibold">
                C. RECOMMENDATION
              </span>
              <span className="font-mono text-[10px] text-[#A9AA9D] tracking-[0.12em]">
                PROPOSED DIRECTION
              </span>
            </div>

            <ul className="space-y-4">
              {deck.recommendations.map((rec, idx) => (
                <li key={idx} className="space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-sans text-sm font-semibold text-[#E7E6D9]">
                      • {rec.label}
                    </span>
                    {renderSlideCitations(rec.slides)}
                  </div>
                  <p className="font-sans text-xs sm:text-sm text-[#A9AA9D] leading-relaxed pl-3">
                    {rec.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* D. MY APPROACH */}
          <div className="p-5 sm:p-6 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em] font-semibold">
                D. MY APPROACH
              </span>
              {renderSlideCitations(deck.myApproach.slides)}
            </div>
            <p className="font-sans text-xs sm:text-sm text-[#E7E6D9]/90 leading-[1.68]">
              {deck.myApproach.text}
            </p>
          </div>
        </div>
      </div>

      {/* Compact Single-Block Team Attribution & Analytical Caveat Strip */}
      <div className="bg-[#111614]/85 border border-[#778568]/35 px-4 py-3.5 space-y-2">
        {deck.competitionAttribution && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#E7E6D9]">
              <Users className="w-3.5 h-3.5 text-[#C38A42] shrink-0" />
              <span>{deck.competitionAttribution.attributionNote}</span>
            </div>

            {deck.competitionAttribution.slideNumber && viewerState === 'verified' && (
              <button
                type="button"
                onClick={() =>
                  handleJumpToSlide(deck.competitionAttribution!.slideNumber!)
                }
                className="shrink-0 px-2 py-0.5 bg-[#252F28] hover:bg-[#C38A42] text-[#E7E6D9] hover:text-[#111614] border border-[#778568]/45 font-mono text-[10px] transition-colors cursor-pointer"
                title={`Jump embedded PDF viewer to Slide ${deck.competitionAttribution.slideNumber}`}
              >
                [Slide {deck.competitionAttribution.slideNumber}]
              </button>
            )}
          </div>
        )}

        {deck.estimatesNotice && (
          <div className="pt-2 border-t border-[#778568]/25 flex items-start gap-2 font-mono text-[11px] text-[#A9AA9D]">
            <AlertCircle className="w-3.5 h-3.5 text-[#C38A42] shrink-0 mt-0.5" />
            <span>{deck.estimatesNotice}</span>
          </div>
        )}
      </div>

      {/* Editable Individual Contribution Section — Hidden in Production Until Confirmed */}
      {(deck.individualContribution.isSupplied || isDevMode) && (
        <div className="bg-[#111614] border border-dashed border-[#C38A42]/50 p-4 space-y-1">
          <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#C38A42] tracking-[0.14em]">
            <span>{deck.individualContribution.heading}</span>
            {!deck.individualContribution.isSupplied && (
              <span className="text-[#A9AA9D]">
                DEV PREVIEW ONLY · HIDDEN IN PRODUCTION UNTIL CONFIRMED
              </span>
            )}
          </div>
          <p className="font-sans text-xs text-[#E7E6D9]/90 leading-relaxed">
            {deck.individualContribution.text}
          </p>
        </div>
      )}

      {/* =====================================================================
          DESKTOP PDF.JS CANVAS VIEWER STAGE (≥768px)
          Only displays PDF VERIFIED after PDF.js loads the document and renders Page 1
      ====================================================================== */}
      <div ref={previewSectionRef} className="hidden md:block space-y-4 pt-2">
        <div className="bg-[#111614] border border-[#778568]/45 p-4 sm:p-6 space-y-4">
          {/* Desktop Viewer Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-[#778568]/30">
            <div className="flex flex-wrap items-center gap-2.5">
              <FileText className="w-4 h-4 text-[#C38A42]" />
              <span className="font-mono text-xs text-[#E7E6D9] tracking-wider uppercase">
                ORIGINAL PRESENTATION DECK · {deck.organization} ({deck.proposalTitle})
              </span>

              {/* Strict Verified Badge: shown ONLY after PDF.js loads & renders a page */}
              {viewerState === 'verified' && detectedPageCount > 0 && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#252F28] border border-[#C38A42]/50 font-mono text-[10px] text-[#E7E6D9]">
                  <CheckCircle2 className="w-3 h-3 text-[#C38A42]" />
                  <span>PDF VERIFIED · {detectedPageCount} SLIDES</span>
                </span>
              )}

              {viewerState === 'loading' && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#252F28]/60 border border-[#778568]/40 font-mono text-[10px] text-[#A9AA9D]">
                  <Loader2 className="w-3 h-3 text-[#C38A42] animate-spin" />
                  <span>LOADING & RENDERING PDF...</span>
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {viewerState === 'verified' && detectedPageCount > 0 && showDesktopPreview && (
                <div className="inline-flex items-center bg-[#252F28]/60 border border-[#778568]/45">
                  <button
                    type="button"
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage <= 1}
                    className="min-h-[42px] min-w-[42px] inline-flex items-center justify-center px-2.5 py-1.5 text-xs font-mono text-[#E7E6D9] hover:text-[#C38A42] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                    aria-label="Previous page"
                    title="Previous page"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="px-3 py-1.5 font-mono text-[11px] text-[#E7E6D9] border-x border-[#778568]/35">
                    PAGE {String(currentPage).padStart(2, '0')} /{' '}
                    {String(detectedPageCount).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={() => setCurrentPage((p) => Math.min(detectedPageCount, p + 1))}
                    disabled={currentPage >= detectedPageCount}
                    className="min-h-[42px] min-w-[42px] inline-flex items-center justify-center px-2.5 py-1.5 text-xs font-mono text-[#E7E6D9] hover:text-[#C38A42] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                    aria-label="Next page"
                    title="Next page"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {viewerState === 'verified' && (
                <button
                  type="button"
                  onClick={() => setShowDesktopPreview((prev) => !prev)}
                  className="min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-sans font-semibold bg-[#252F28] text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/45 transition-colors cursor-pointer"
                >
                  {showDesktopPreview ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" />
                      <span>Hide Deck Viewer</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5" />
                      <span>Show Deck Viewer</span>
                    </>
                  )}
                </button>
              )}

              <a
                href={deck.pdfSrc}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-sans font-semibold bg-[#C38A42] text-[#111614] hover:bg-[#d49b52] transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>OPEN ORIGINAL DECK</span>
              </a>

              <a
                href={deck.pdfSrc}
                download={deck.downloadFilename}
                className="min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-sans font-semibold bg-[#111614] text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/45 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>DOWNLOAD PDF</span>
              </a>
            </div>
          </div>

          {/* Direct Page Selector Strip (Automatically Generated from Detected Page Count) */}
          {viewerState === 'verified' && showDesktopPreview && detectedPageCount > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-mono text-[10px] text-[#A9AA9D] tracking-wider mr-1">
                  SELECT PAGE:
                </span>
                {Array.from({ length: detectedPageCount }, (_, idx) => idx + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => setCurrentPage(pageNum)}
                    className={`min-w-[36px] min-h-[36px] px-2 py-1 font-mono text-[11px] border transition-colors cursor-pointer ${
                      currentPage === pageNum
                        ? 'bg-[#C38A42] text-[#111614] border-[#C38A42] font-semibold'
                        : 'bg-[#252F28]/40 text-[#A9AA9D] border-[#778568]/35 hover:text-[#E7E6D9]'
                    }`}
                    aria-label={`Go to page ${pageNum}`}
                  >
                    {String(pageNum).padStart(2, '0')}
                  </button>
                ))}
              </div>

              <span className="font-mono text-[10px] text-[#A9AA9D]">
                USE ARROW KEYS OR SLIDE NUMBERS TO NAVIGATE
              </span>
            </div>
          )}

          {/* Main PDF.js Canvas Stage */}
          <div
            ref={stageWrapperRef}
            tabIndex={0}
            onKeyDown={(e) => {
              if (viewerState !== 'verified' || !showDesktopPreview) return;
              if (e.key === 'ArrowLeft') {
                e.preventDefault();
                setCurrentPage((p) => Math.max(1, p - 1));
              } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                setCurrentPage((p) => Math.min(detectedPageCount, p + 1));
              }
            }}
            className="w-full focus-visible:outline-2 focus-visible:outline-[#C38A42]"
          >
            {viewerState === 'verified' ? (
              showDesktopPreview ? (
                <div className="space-y-3">
                  <div
                    className="relative w-full bg-[#111614] border border-[#778568]/40 overflow-hidden flex items-center justify-center"
                    style={{ aspectRatio: `${slideAspectRatio}` }}
                  >
                    <canvas
                      ref={canvasRef}
                      className="w-full h-auto block select-none"
                      aria-label={`${deck.organization} — ${deck.proposalTitle}, Page ${currentPage} of ${detectedPageCount}`}
                    />

                    {isRenderingSlide && (
                      <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#111614]/90 border border-[#778568]/50 font-mono text-[10px] text-[#E7E6D9]">
                        <Loader2 className="w-3 h-3 text-[#C38A42] animate-spin" />
                        <span>RENDERING PAGE {currentPage}...</span>
                      </div>
                    )}
                  </div>

                  {/* Bottom Page Navigation Bar for Easy Slide Stepping */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      disabled={currentPage <= 1}
                      className="min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono text-[#E7E6D9] bg-[#252F28]/60 hover:bg-[#C38A42] hover:text-[#111614] border border-[#778568]/45 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>PREVIOUS PAGE</span>
                    </button>

                    <div className="font-mono text-xs text-[#A9AA9D]">
                      DISPLAYING SLIDE <span className="text-[#E7E6D9] font-semibold">{currentPage}</span> OF{' '}
                      <span className="text-[#E7E6D9] font-semibold">{detectedPageCount}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setCurrentPage((p) => Math.min(detectedPageCount, p + 1))}
                      disabled={currentPage >= detectedPageCount}
                      className="min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono text-[#E7E6D9] bg-[#252F28]/60 hover:bg-[#C38A42] hover:text-[#111614] border border-[#778568]/45 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                    >
                      <span>NEXT PAGE</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="py-8 text-center font-mono text-xs text-[#A9AA9D]">
                  Embedded PDF preview collapsed. Click “Show Deck Viewer” or “OPEN ORIGINAL DECK” above to inspect the {detectedPageCount} slides.
                </div>
              )
            ) : viewerState === 'loading' ? (
              <div
                className="w-full bg-[#252F28]/20 border border-[#778568]/30 flex flex-col items-center justify-center p-8 text-center"
                style={{ aspectRatio: '16 / 9' }}
              >
                <Loader2 className="w-8 h-8 text-[#C38A42] mb-3 animate-spin" />
                <p className="font-sans text-sm font-semibold text-[#E7E6D9] mb-1">
                  Loading & Rendering Original Presentation PDF...
                </p>
                <p className="font-mono text-xs text-[#A9AA9D]">
                  Source: <code className="text-[#C38A42]">{deck.pdfSrc}</code>
                </p>
              </div>
            ) : (
              <div className="w-full py-12 px-6 flex flex-col items-center justify-center text-center bg-[#252F28]/25 border border-[#778568]/35 space-y-4">
                <AlertCircle className="w-8 h-8 text-[#C38A42]" />
                <div className="space-y-1 max-w-lg">
                  <p className="font-sans text-sm font-semibold text-[#E7E6D9]">
                    Unable to Render Embedded PDF ({deck.organization} — {deck.proposalTitle})
                  </p>
                  <p className="font-sans text-xs text-[#A9AA9D] leading-relaxed">
                    {errorMessage || `The PDF at ${deck.pdfSrc} could not be parsed or rendered inline.`} You can retry rendering or open/download the original PDF file directly below.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setReloadTrigger((n) => n + 1)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-sans font-semibold bg-[#252F28] text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/45 transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Retry PDF Render</span>
                  </button>

                  <a
                    href={deck.pdfSrc}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-sans font-semibold bg-[#C38A42] text-[#111614] hover:bg-[#d49b52] transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>OPEN ORIGINAL DECK</span>
                  </a>

                  <a
                    href={deck.pdfSrc}
                    download={deck.downloadFilename}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-sans font-semibold bg-[#111614] text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/45 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>DOWNLOAD PDF</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* =====================================================================
          MOBILE & TABLET PORTRAIT PDF ACCESS FALLBACK (<1024px)
          Retains reliable Open PDF / Download PDF fallback on mobile & portrait tablet screens
      ====================================================================== */}
      <div className="lg:hidden bg-[#111614] border border-[#778568]/45 p-5 space-y-4">
        <div className="flex items-start gap-3">
          <FileText className="w-5 h-5 text-[#C38A42] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#C38A42] tracking-wider uppercase">
              <span>DIRECT PRESENTATION ACCESS · ORIGINAL PDF DECK</span>
              {viewerState === 'verified' && detectedPageCount > 0 && (
                <span className="text-[#E7E6D9]">({detectedPageCount} SLIDES)</span>
              )}
            </div>
            <p className="font-sans text-xs text-[#A9AA9D] leading-relaxed">
              For full-screen slide legibility on mobile and portrait tablet screens, open or download the untouched original presentation PDF directly:
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <a
            href={deck.pdfSrc}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[46px] w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-sans font-semibold tracking-wide bg-[#C38A42] text-[#111614] hover:bg-[#d49b52] transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            <span>OPEN ORIGINAL DECK</span>
          </a>

          <a
            href={deck.pdfSrc}
            download={deck.downloadFilename}
            className="min-h-[46px] w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-sans font-semibold tracking-wide bg-[#252F28] text-[#E7E6D9] border border-[#778568]/50 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>DOWNLOAD PDF</span>
          </a>
        </div>
      </div>
    </article>
  );
}
