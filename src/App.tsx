/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Mail,
  ExternalLink,
  Video,
  Maximize2,
  X,
  Image as ImageIcon,
} from 'lucide-react';
import {
  AudioCoordinatorProvider,
  useAudioCoordinator,
} from './context/AudioCoordinatorContext';
import {
  NAVIGATION_SECTIONS,
  BLACK_BOX_DATA,
  UNITED_WAY_DATA,
  ASSAM_GOVT_DATA,
  CASE_STUDY_DECKS,
  WISPR_FLOW_DATA,
  WisprFlowCaseDemo,
  WisprFlowScreenshot,
  NEXT_MISSION_DATA,
} from './data/portfolioData';
import { TopNav } from './components/TopNav';
import { BlackBoxHero } from './components/BlackBoxHero';
import { FlightRecorderSection } from './components/FlightRecorderSection';
import { BrandEngineBlaq } from './components/BrandEngineBlaq';
import { SectionShell } from './components/SectionShell';
import { PhotoGallery } from './components/PhotoGallery';
import { PdfDossierCard } from './components/PdfDossierCard';
import { ThesisOsWalkthrough } from './components/ThesisOsWalkthrough';
import { ProjectWingmanSection } from './components/ProjectWingmanSection';
import { Challenge48Hour } from './components/Challenge48Hour';
import { useModalDialog } from './utils/useModalDialog';

function WisprFlowCaseBlock({
  demo,
  onOpenLightbox,
}: {
  demo: WisprFlowCaseDemo;
  onOpenLightbox: (shot: WisprFlowScreenshot, caseTitle: string) => void;
}) {
  const { activeTrackId, registerAudio, requestPlayback, stopPlayback } =
    useAudioCoordinator();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [videoError, setVideoError] = useState<boolean>(false);
  const [beforeImgError, setBeforeImgError] = useState<boolean>(false);
  const [afterImgError, setAfterImgError] = useState<boolean>(false);

  const setVideoElementRef = useCallback(
    (el: HTMLVideoElement | null) => {
      videoRef.current = el;
      registerAudio(demo.trackId, el);
    },
    [demo.trackId, registerAudio]
  );

  useEffect(() => {
    return () => {
      registerAudio(demo.trackId, null);
    };
  }, [demo.trackId, registerAudio]);

  // Pause this demonstration video if another portfolio audio/video track starts playing
  useEffect(() => {
    if (activeTrackId !== demo.trackId && isPlaying) {
      if (videoRef.current && !videoRef.current.paused) {
        videoRef.current.pause();
      }
      setIsPlaying(false);
    }
  }, [activeTrackId, demo.trackId, isPlaying]);

  return (
    <div className="bg-[#252F28]/45 border border-[#778568]/35 p-4 sm:p-8 space-y-8">
      {/* Case Header & Context */}
      <div className="pb-5 border-b border-[#778568]/25 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-3xl">
          <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em]">
            SPEAKING DEMONSTRATION · CASE {demo.caseNumber}
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl text-[#E7E6D9]">
            {demo.title}
          </h3>
          <p className="font-sans text-sm text-[#A9AA9D] leading-relaxed">
            {demo.context}
          </p>
        </div>

        <div className="font-mono text-[10px] text-[#A9AA9D] tracking-[0.14em] shrink-0">
          STATUS:{' '}
          <span className="text-[#C38A42]">
            {videoError ? 'UNAVAILABLE' : isPlaying ? 'PLAYING' : 'READY'}
          </span>
        </div>
      </div>

      {/* Video Demonstration */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#A9AA9D] tracking-[0.14em]">
          <span>VOICE INPUT DEMONSTRATION VIDEO</span>
          <span>ORIGINAL AUDIO · NO AUTOPLAY</span>
        </div>

        <div className="bg-[#111614] border border-[#778568]/35 overflow-hidden flex items-center justify-center">
          {!videoError ? (
            <video
              ref={setVideoElementRef}
              src={demo.videoSrc}
              controls
              playsInline
              preload="metadata"
              onPlay={() => {
                requestPlayback(demo.trackId);
                setIsPlaying(true);
              }}
              onPause={() => {
                setIsPlaying(false);
                stopPlayback(demo.trackId);
              }}
              onEnded={() => {
                setIsPlaying(false);
                stopPlayback(demo.trackId);
              }}
              onError={() => {
                setVideoError(true);
                setIsPlaying(false);
                stopPlayback(demo.trackId);
              }}
              className="w-full h-auto max-h-[640px] object-contain"
            >
              Your browser does not support HTML5 video playback.
            </video>
          ) : (
            <div className="p-8 text-center">
              <Video className="w-8 h-8 text-[#C38A42] mx-auto mb-2" />
              <p className="font-mono text-xs text-[#A9AA9D]">
                Video unavailable at {demo.videoSrc}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Before-and-After Screenshot Comparison */}
      <div className="space-y-4 pt-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em]">
            BEFORE & AFTER COMPARISON · {demo.title}
          </div>
          <div className="font-mono text-[11px] text-[#A9AA9D]">
            Click either screenshot to inspect in fullscreen
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* BEFORE — INITIAL TEXT */}
          <div className="bg-[#111614] border border-[#778568]/35 flex flex-col">
            <div className="px-4 py-3 border-b border-[#778568]/25 flex items-center justify-between gap-3">
              <span className="font-mono text-xs text-[#A9AA9D] tracking-[0.14em] font-medium">
                {demo.beforeImage.label}
              </span>
              <button
                type="button"
                disabled={beforeImgError}
                onClick={() => onOpenLightbox(demo.beforeImage, demo.title)}
                className="min-h-[40px] px-2.5 inline-flex items-center gap-1.5 font-mono text-[11px] text-[#C38A42] hover:text-[#E7E6D9] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C38A42]"
                aria-label={`Open ${demo.beforeImage.label} for ${demo.title} in fullscreen`}
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>FULLSCREEN</span>
              </button>
            </div>

            {!beforeImgError ? (
              <button
                type="button"
                onClick={() => onOpenLightbox(demo.beforeImage, demo.title)}
                className="group relative w-full bg-[#111614] p-3 sm:p-4 flex items-center justify-center cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#C38A42]"
                aria-label={`View ${demo.beforeImage.alt} in fullscreen`}
              >
                <img
                  src={demo.beforeImage.src}
                  alt={demo.beforeImage.alt}
                  loading="lazy"
                  decoding="async"
                  onError={() => setBeforeImgError(true)}
                  className="w-full h-auto object-contain transition-opacity group-hover:opacity-95"
                />
              </button>
            ) : (
              <div className="p-8 text-center space-y-2">
                <ImageIcon className="w-7 h-7 text-[#778568] mx-auto" />
                <div className="font-mono text-xs text-[#C38A42]">
                  {demo.beforeImage.label}
                </div>
                <p className="font-mono text-[11px] text-[#A9AA9D]">
                  Screenshot unavailable at {demo.beforeImage.src}
                </p>
              </div>
            )}
          </div>

          {/* AFTER — MY EDITED VERSION */}
          <div className="bg-[#111614] border border-[#C38A42]/45 flex flex-col">
            <div className="px-4 py-3 border-b border-[#C38A42]/30 flex items-center justify-between gap-3">
              <span className="font-mono text-xs text-[#C38A42] tracking-[0.14em] font-medium">
                {demo.afterImage.label}
              </span>
              <button
                type="button"
                disabled={afterImgError}
                onClick={() => onOpenLightbox(demo.afterImage, demo.title)}
                className="min-h-[40px] px-2.5 inline-flex items-center gap-1.5 font-mono text-[11px] text-[#C38A42] hover:text-[#E7E6D9] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C38A42]"
                aria-label={`Open ${demo.afterImage.label} for ${demo.title} in fullscreen`}
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>FULLSCREEN</span>
              </button>
            </div>

            {!afterImgError ? (
              <button
                type="button"
                onClick={() => onOpenLightbox(demo.afterImage, demo.title)}
                className="group relative w-full bg-[#111614] p-3 sm:p-4 flex items-center justify-center cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#C38A42]"
                aria-label={`View ${demo.afterImage.alt} in fullscreen`}
              >
                <img
                  src={demo.afterImage.src}
                  alt={demo.afterImage.alt}
                  loading="lazy"
                  decoding="async"
                  onError={() => setAfterImgError(true)}
                  className="w-full h-auto object-contain transition-opacity group-hover:opacity-95"
                />
              </button>
            ) : (
              <div className="p-8 text-center space-y-2">
                <ImageIcon className="w-7 h-7 text-[#778568] mx-auto" />
                <div className="font-mono text-xs text-[#C38A42]">
                  {demo.afterImage.label}
                </div>
                <p className="font-mono text-[11px] text-[#A9AA9D]">
                  Screenshot unavailable at {demo.afterImage.src}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function PortfolioShell() {
  const [activeSection, setActiveSection] = useState<string>('black-box');
  const [wisprLightbox, setWisprLightbox] = useState<{
    screenshot: WisprFlowScreenshot;
    caseTitle: string;
  } | null>(null);

  const { dialogRef, closeButtonRef } = useModalDialog({
    isOpen: Boolean(wisprLightbox),
    onClose: () => setWisprLightbox(null),
  });

  // Track active section while scrolling
  useEffect(() => {
    const sectionElements = NAVIGATION_SECTIONS.map((s) =>
      document.getElementById(s.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#111614] text-[#E7E6D9] flex flex-col font-sans">
      {/* Keyboard Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:px-4 focus:py-2.5 focus:bg-[#C38A42] focus:text-[#111614] focus:font-mono focus:text-xs focus:font-semibold focus:tracking-wider"
      >
        Skip to main content
      </a>

      {/* Fixed Telemetry Navigation Header */}
      <TopNav activeSection={activeSection} />

      {/* Main Content Container (padded for fixed top header) */}
      <main id="main-content" className="flex-1 pt-16">
        {/* ================================================================
            01. THE BLACK BOX (Hero, Verbatim Copy & Shared intro.mp3 Player)
        ================================================================= */}
        <BlackBoxHero />

        {/* ================================================================
            02. THE FLIGHT RECORDER (Five Archival Personal Logs Timeline)
        ================================================================= */}
        <FlightRecorderSection />

        {/* ================================================================
            03. THE OPERATOR (BLAQ Water Brand Engine, United Way, Govt of Assam)
        ================================================================= */}
        <SectionShell
          id="the-operator"
          index="03"
          title="THE OPERATOR"
          subtitle="Field and brand execution across BLAQ Water, United Way, and the Government of Assam."
          technicalAnnotation="VERIFIED CREATIVES · PHOTOGRAPHIC RECORD · CONFIDENTIAL NOTICE"
        >
          <div className="space-y-20">
            {/* 3A. THE BRAND ENGINE — BLAQ WATER */}
            <BrandEngineBlaq />

            {/* 3B. UNITED WAY — BEYOND THE SPREADSHEET */}
            <div className="space-y-6 pb-14 border-b border-[#778568]/25">
              <div className="space-y-2 max-w-3xl">
                <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em]">
                  OPERATOR FILE 03.B · {UNITED_WAY_DATA.roleLabel.toUpperCase()}
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl text-[#E7E6D9]">
                  {UNITED_WAY_DATA.title}
                </h3>
                <p className="font-sans text-sm text-[#A9AA9D] leading-[1.72] editorial-measure">
                  {UNITED_WAY_DATA.contextNote}
                </p>
              </div>

              <PhotoGallery
                items={UNITED_WAY_DATA.photographs}
                columns={5}
              />
            </div>

            {/* 3C. GOVERNMENT OF ASSAM (Discreet Confidential Dossier Record) */}
            <div>
              <div className="font-mono text-[11px] text-[#A9AA9D] tracking-[0.16em] mb-3">
                OPERATOR FILE 03.C · PUBLIC SECTOR RECORD
              </div>
              <div className="border-l-2 border-[#C38A42] bg-[#252F28]/25 pl-6 sm:pl-8 pr-6 py-5 max-w-2xl">
                <h3 className="font-serif text-3xl text-[#E7E6D9] tracking-wide mb-1">
                  {ASSAM_GOVT_DATA.organization}
                </h3>
                <div className="font-mono text-xs text-[#C38A42] mb-3">
                  {ASSAM_GOVT_DATA.subtitle}
                </div>
                <p className="font-sans text-sm text-[#A9AA9D] leading-[1.72] editorial-measure">
                  {ASSAM_GOVT_DATA.statement}
                </p>
              </div>
            </div>
          </div>
        </SectionShell>

        {/* ================================================================
            04. THE MISSION FILES (ThesisOS, EP Biocomposites, FanCode)
        ================================================================= */}
        <SectionShell
          id="mission-files"
          index="04"
          title="THE MISSION FILES"
          subtitle="Active software build status for ThesisOS alongside original presentation decks for EP Biocomposites and FanCode."
          technicalAnnotation="IN-PROGRESS BUILD & ORIGINAL CASE PROPOSALS"
        >
          <div className="space-y-16">
            {/* 4A. ThesisOS — IN PROGRESS Product Walkthrough & Capability Breakdown */}
            <ThesisOsWalkthrough />

            {/* 4B. EP Biocomposites & FanCode Case Competition Showcases */}
            <div className="space-y-8">
              <div>
                <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em] mb-1.5">
                  ORIGINAL CASE COMPETITION PRESENTATIONS · CASE PROPOSALS
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl text-[#E7E6D9]">
                  Case Competition Showcases — EP Biocomposites & FanCode
                </h3>
                <p className="font-sans text-sm text-[#A9AA9D] mt-1 max-w-3xl">
                  Two separate editorial showcases connecting the original competition presentation decks. All analytical figures, market sizing, and recommendations are presented strictly as case competition proposals rather than company implementation.
                </p>
              </div>

              <div className="space-y-10">
                {CASE_STUDY_DECKS.map((deck) => (
                  <PdfDossierCard key={deck.id} deck={deck} />
                ))}
              </div>
            </div>
          </div>
        </SectionShell>

        {/* ================================================================
            05. WISPR FLOW — FROM THOUGHT TO EXECUTION
        ================================================================= */}
        <SectionShell
          id="wispr-flow"
          index="05"
          title="WISPR FLOW — FROM THOUGHT TO EXECUTION"
          subtitle="A product-in-practice case study demonstrating how voice dictation fits into my daily drafting and analytical workflow."
          technicalAnnotation="PRODUCT-IN-PRACTICE CASE STUDY"
        >
          <div className="space-y-14">
            {/* 1. Open Editorial Wispr Flow Introduction Columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              <div className="border-t-2 border-[#C38A42]/65 pt-5">
                <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em] mb-2">
                  01 · THE PROBLEM I WANTED TO SOLVE
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#E7E6D9] mb-3 editorial-heading-balance">
                  Separating First-Draft Capture From Premature Self-Editing
                </h3>
                <p className="font-sans text-sm sm:text-[15px] text-[#A9AA9D] leading-[1.72] editorial-measure">
                  {WISPR_FLOW_DATA.problemToSolve}
                </p>
              </div>

              <div className="border-t-2 border-[#778568]/60 pt-5">
                <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em] mb-2">
                  02 · HOW I USE VOICE INPUT
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#E7E6D9] mb-3 editorial-heading-balance">
                  Structured Dictation Followed by Deliberate Editing
                </h3>
                <p className="font-sans text-sm sm:text-[15px] text-[#A9AA9D] leading-[1.72] editorial-measure">
                  {WISPR_FLOW_DATA.howIUseVoiceInput}
                </p>
              </div>
            </div>

            {/* 2–5. Case 01 (EP Biocomposites) & Case 02 (ThesisOS) Video + Before/After Comparisons */}
            <div className="space-y-12">
              {WISPR_FLOW_DATA.demonstrations.map((demo) => (
                <WisprFlowCaseBlock
                  key={demo.id}
                  demo={demo}
                  onOpenLightbox={(screenshot, caseTitle) =>
                    setWisprLightbox({ screenshot, caseTitle })
                  }
                />
              ))}
            </div>

            {/* 6. Human-in-the-Loop Closing Statement */}
            <div className="border-l-2 border-[#C38A42] bg-[#252F28]/30 pl-6 sm:pl-9 pr-6 py-6 sm:py-8 space-y-5">
              <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em]">
                HUMAN-IN-THE-LOOP EDITORIAL PRINCIPLE
              </div>

              <div className="space-y-4 editorial-measure">
                {WISPR_FLOW_DATA.closingStatement.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="font-sans text-sm sm:text-base text-[#E7E6D9]/90 leading-[1.75]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="pt-3 border-t border-[#778568]/25">
                <p className="font-mono text-xs sm:text-sm text-[#C38A42] tracking-[0.18em] font-semibold">
                  {WISPR_FLOW_DATA.closingStatement.tagline}
                </p>
              </div>
            </div>
          </div>

          {/* Fullscreen Lightbox for Wispr Flow Screenshots */}
          {wisprLightbox && (
            <div
              className="fixed inset-0 z-50 bg-[#111614]/95 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-8"
              onClick={() => setWisprLightbox(null)}
              role="dialog"
              aria-modal="true"
              aria-label={`${wisprLightbox.caseTitle} — ${wisprLightbox.screenshot.label}`}
            >
              <div
                ref={dialogRef}
                tabIndex={-1}
                className="w-full max-w-6xl bg-[#111614] border border-[#778568]/50 flex flex-col max-h-[92vh] overflow-hidden shadow-2xl focus:outline-none"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="px-4 sm:px-5 py-3.5 border-b border-[#778568]/30 flex items-center justify-between gap-4 bg-[#252F28]/40">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                    <span className="text-[#A9AA9D] tracking-[0.14em]">
                      {wisprLightbox.caseTitle}
                    </span>
                    <span className="text-[#778568]">·</span>
                    <span className="text-[#C38A42] tracking-[0.14em] font-medium">
                      {wisprLightbox.screenshot.label}
                    </span>
                  </div>

                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={() => setWisprLightbox(null)}
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#111614] border border-[#778568]/40 font-mono text-xs text-[#E7E6D9] hover:border-[#C38A42] hover:text-[#C38A42] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C38A42]"
                    aria-label="Close fullscreen image"
                  >
                    <X className="w-4 h-4" />
                    <span>CLOSE</span>
                  </button>
                </div>

                <div className="p-4 sm:p-6 overflow-auto flex items-center justify-center bg-[#111614]">
                  <img
                    src={wisprLightbox.screenshot.src}
                    alt={wisprLightbox.screenshot.alt}
                    decoding="async"
                    className="max-w-full max-h-[80vh] w-auto h-auto object-contain"
                  />
                </div>
              </div>
            </div>
          )}
        </SectionShell>

        {/* ================================================================
            06. PROJECT WINGMAN (Personal AI Flight Deck Interactive Blueprint)
        ================================================================= */}
        <ProjectWingmanSection />

        {/* ================================================================
            07. THE NEXT MISSION (48-Hour Execution Challenge, Operating Philosophy & Final Transmission)
        ================================================================= */}
        <SectionShell
          id="next-mission"
          index="07"
          title="THE NEXT MISSION"
          subtitle="Interactive 48-hour operational brief simulation, operating philosophy, and direct transmission."
          technicalAnnotation="INTERACTIVE MODULE · STATIC SIMULATION · CLOSING BRIEFING"
        >
          <div className="space-y-20">
            {/* Part 4–7: Interactive 48-Hour Execution Challenge & Debrief */}
            <Challenge48Hour />

            {/* Part 8: OPERATING PHILOSOPHY */}
            <div className="space-y-8 pt-6 border-t border-[#778568]/30">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                {/* Editorial Quote Instrument Panel */}
                <div className="lg:col-span-5 bg-[#252F28]/50 border border-[#C38A42]/45 p-7 sm:p-9 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.18em]">
                      OPERATING PHILOSOPHY
                    </div>
                    <blockquote className="font-serif italic text-3xl sm:text-4xl text-[#E7E6D9] leading-[1.16]">
                      &ldquo;{NEXT_MISSION_DATA.philosophyQuote}&rdquo;
                    </blockquote>
                  </div>

                  <div className="pt-4 border-t border-[#778568]/30 flex items-center justify-between font-mono text-xs">
                    <span className="text-[#E7E6D9] tracking-[0.16em]">
                      — {NEXT_MISSION_DATA.contact.ownerName.toUpperCase()}
                    </span>
                    <span className="text-[#C38A42] text-[10px] tracking-[0.14em]">
                      DOCTRINE · 03 PRINCIPLES
                    </span>
                  </div>
                </div>

                {/* Three Principles as Hairline-Divided Editorial Rows */}
                <div className="lg:col-span-7 divide-y divide-[#778568]/30 border-y border-[#778568]/30 flex flex-col justify-between">
                  {NEXT_MISSION_DATA.principles.map((p, idx) => (
                    <div
                      key={p.title}
                      className="py-5 sm:py-6 flex flex-col justify-between space-y-2"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="font-mono text-xs text-[#C38A42] tracking-[0.16em] font-semibold">
                          PRINCIPLE 0{idx + 1} — {p.title.toUpperCase()}
                        </div>
                        <span className="font-mono text-[10px] text-[#A9AA9D] tracking-[0.14em]">
                          OPERATING STANDARD 0{idx + 1}
                        </span>
                      </div>

                      <h4 className="font-serif text-2xl sm:text-3xl text-[#E7E6D9]">
                        {p.title}
                      </h4>

                      <p className="font-sans text-sm sm:text-[15px] text-[#A9AA9D] leading-[1.72] editorial-measure">
                        {p.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Part 9: FINAL CLOSING EXPERIENCE & CONTACT */}
            <div className="space-y-8 pt-6 border-t border-[#778568]/30">
              {/* Cinematic Final Transmission */}
              <div className="bg-[#111614] border-2 border-[#778568]/45 p-6 sm:p-12 lg:p-16 relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-[0.04]"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, #E7E6D9 1px, transparent 1px), linear-gradient(to bottom, #E7E6D9 1px, transparent 1px)',
                    backgroundSize: '36px 36px',
                  }}
                />

                <div className="relative space-y-8 max-w-4xl">
                  <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#252F28]/70 border border-[#C38A42]/50 font-mono text-[11px] text-[#C38A42] tracking-[0.18em]">
                    <span className="w-2 h-2 bg-[#C38A42] inline-block" />
                    <span>FINAL TRANSMISSION · CLOSING BRIEFING</span>
                  </div>

                  <div className="space-y-2">
                    <div className="font-serif text-3xl sm:text-5xl lg:text-7xl text-[#E7E6D9] leading-[1.03] tracking-tight">
                      MISSION COMPLETE.
                    </div>
                    <div className="font-serif italic text-3xl sm:text-5xl lg:text-7xl text-[#C38A42] leading-[1.03] tracking-tight">
                      THE NEXT ONE IS YOURS.
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#778568]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="font-mono text-base sm:text-lg text-[#E7E6D9] tracking-[0.2em] font-semibold">
                        RISHIT PATHANIA
                      </div>
                      <div className="font-mono text-xs sm:text-sm text-[#A9AA9D] tracking-[0.18em]">
                        STRATEGY · RESEARCH · OPERATIONS · EXECUTION
                      </div>
                    </div>

                    <div className="sm:text-right font-mono space-y-1">
                      <div className="text-xs text-[#A9AA9D] tracking-[0.18em]">
                        END OF TRANSMISSION
                      </div>
                      <div className="text-sm text-[#C38A42] tracking-[0.2em] font-semibold">
                        MISSION NOT OVER.
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Preserved Direct Contact Panel */}
              <div
                id="direct-contact"
                className="scroll-mt-24 bg-[#252F28] border border-[#C38A42]/50 p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-2">
                  <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em]">
                    TRANSMISSION CHANNEL · OPEN FOR ROLES &amp; COLLABORATION
                  </div>
                  <h3 className="font-serif text-3xl sm:text-4xl text-[#E7E6D9]">
                    Initiate Contact with {NEXT_MISSION_DATA.contact.ownerName}
                  </h3>
                  <p className="font-sans text-sm text-[#A9AA9D] max-w-xl">
                    {NEXT_MISSION_DATA.contact.locationNote}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 shrink-0">
                  <a
                    href={`mailto:${NEXT_MISSION_DATA.contact.email}`}
                    className="min-h-[46px] w-full sm:w-auto justify-center inline-flex items-center gap-2 px-5 py-3 text-xs font-sans font-semibold tracking-wide bg-[#C38A42] text-[#111614] hover:bg-[#d49b52] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#E7E6D9]"
                  >
                    <Mail className="w-4 h-4" />
                    <span>{NEXT_MISSION_DATA.contact.email}</span>
                  </a>

                  <a
                    href={NEXT_MISSION_DATA.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[46px] w-full sm:w-auto justify-center inline-flex items-center gap-2 px-5 py-3 text-xs font-sans font-semibold tracking-wide text-[#E7E6D9] hover:text-[#C38A42] bg-[#111614] border border-[#778568]/45 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C38A42]"
                  >
                    <span>LinkedIn Profile</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </SectionShell>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#111614] border-t border-[#778568]/30 py-8">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#A9AA9D]">
          <div>
            MISSION NOT OVER — THE FLIGHT RECORDER · {BLACK_BOX_DATA.owner.toUpperCase()}
          </div>
          <div className="flex items-center gap-6">
            <a
              href="#black-box"
              className="font-sans text-xs font-medium hover:text-[#E7E6D9] transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42]"
            >
              Return to Top
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AudioCoordinatorProvider>
      <PortfolioShell />
    </AudioCoordinatorProvider>
  );
}
