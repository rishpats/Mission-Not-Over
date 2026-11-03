import React, { useState } from 'react';
import { FileText, ExternalLink, Download, Eye, EyeOff } from 'lucide-react';
import { CaseStudyPdfItem } from '../data/portfolioData';
import { useAudioCoordinator } from '../context/AudioCoordinatorContext';

interface PdfDossierCardProps {
  deck: CaseStudyPdfItem;
}

/**
 * Reusable PDF Case Study Component for EP Biocomposites and FanCode.
 * Uses Instrument Serif for case titles, Manrope for descriptions and buttons,
 * and IBM Plex Mono for file paths and dossier indices.
 */
export function PdfDossierCard({ deck }: PdfDossierCardProps) {
  const [showInlinePreview, setShowInlinePreview] = useState(false);
  const { isSimulatingProd } = useAudioCoordinator();
  const isDevMode = import.meta.env.DEV && !isSimulatingProd;

  return (
    <article className="bg-[#252F28]/45 border border-[#778568]/35 p-6 sm:p-8 flex flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em]">
            {deck.code}
          </span>
          <span className="font-mono text-[11px] text-[#A9AA9D]">
            {deck.statusLabel}
          </span>
        </div>

        <h4 className="font-serif text-3xl text-[#E7E6D9] mb-1">
          {deck.organization}
        </h4>
        <div className="font-sans text-sm font-semibold text-[#E7E6D9]/90 mb-3">
          {deck.proposalTitle}
        </div>

        <p className="font-sans text-sm text-[#A9AA9D] leading-relaxed mb-6">
          {deck.summary}
        </p>

        <ul className="space-y-1.5 mb-6 pt-4 border-t border-[#778568]/25 text-[11px] font-mono text-[#A9AA9D]">
          {deck.scopeNotes.map((note, idx) => (
            <li key={idx}>{note}</li>
          ))}
        </ul>
      </div>

      {/* Action Controls + Mobile Browser Fallbacks */}
      <div className="space-y-3 pt-5 border-t border-[#778568]/25">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setShowInlinePreview((prev) => !prev)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-sans font-semibold tracking-wide bg-[#C38A42] text-[#111614] hover:bg-[#d49b52] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#E7E6D9]"
          >
            {showInlinePreview ? (
              <>
                <EyeOff className="w-3.5 h-3.5" />
                <span>Hide Deck Preview</span>
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5" />
                <span>Preview Presentation Deck</span>
              </>
            )}
          </button>

          {/* Direct Open Fallback for Mobile / Tablet Browsers */}
          <a
            href={deck.pdfSrc}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-sans font-semibold bg-[#111614] text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/45 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C38A42]"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Open PDF</span>
          </a>

          {/* Direct Download Fallback */}
          <a
            href={deck.pdfSrc}
            download
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-sans font-semibold bg-[#111614] text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/45 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C38A42]"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </a>
        </div>

        {isDevMode && (
          <div className="font-mono text-[11px] text-[#A9AA9D]">
            Local PDF Slot: <code className="text-[#C38A42]">public{deck.pdfSrc}</code>
          </div>
        )}

        {/* Inline PDF Reader with Mobile Fallback Notice */}
        {showInlinePreview && (
          <div className="mt-4 bg-[#111614] border border-[#778568]/40 p-4 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-[#A9AA9D]">
              <span className="inline-flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-[#C38A42]" />
                <span>INLINE DECK VIEWER · {deck.organization.toUpperCase()}</span>
              </span>
              <span>Mobile browsers: use Open / Download buttons above</span>
            </div>

            <div className="w-full h-[380px] bg-[#111614] border border-[#778568]/25 overflow-hidden">
              <object
                data={deck.pdfSrc}
                type="application/pdf"
                className="w-full h-full"
                aria-label={`${deck.organization} Case Proposal PDF`}
              >
                <div className="h-full flex flex-col items-center justify-center p-6 text-center">
                  <FileText className="w-8 h-8 text-[#C38A42] mb-2" />
                  <p className="font-sans text-sm text-[#E7E6D9] mb-1">
                    Inline PDF preview is not available or the PDF file has not been placed yet.
                  </p>
                  <p className="font-sans text-xs text-[#A9AA9D] mb-4 max-w-md">
                    {isDevMode
                      ? `Place your original presentation file at public${deck.pdfSrc} or use the fallback links below.`
                      : 'Use the direct links below to open or download the presentation deck on your device.'}
                  </p>
                  <div className="flex items-center gap-3">
                    <a
                      href={deck.pdfSrc}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 text-xs font-sans font-semibold bg-[#C38A42] text-[#111614]"
                    >
                      Open PDF in New Tab
                    </a>
                    <a
                      href={deck.pdfSrc}
                      download
                      className="px-3.5 py-2 text-xs font-sans font-semibold bg-[#252F28] text-[#E7E6D9] border border-[#778568]/40"
                    >
                      Download PDF
                    </a>
                  </div>
                </div>
              </object>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
