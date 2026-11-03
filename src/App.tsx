/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  Mail,
  ExternalLink,
  Video,
  AlertCircle,
  Compass,
} from 'lucide-react';
import {
  AudioCoordinatorProvider,
  useAudioCoordinator,
} from './context/AudioCoordinatorContext';
import {
  NAVIGATION_SECTIONS,
  BLACK_BOX_DATA,
  BLAQ_WATER_DATA,
  UNITED_WAY_DATA,
  ASSAM_GOVT_DATA,
  THESIS_OS_DATA,
  CASE_STUDY_DECKS,
  WISPR_FLOW_DATA,
  PROJECT_WINGMAN_DATA,
  NEXT_MISSION_DATA,
} from './data/portfolioData';
import { TopNav } from './components/TopNav';
import { BlackBoxHero } from './components/BlackBoxHero';
import { FlightRecorderSection } from './components/FlightRecorderSection';
import { BrandEngineBlaq } from './components/BrandEngineBlaq';
import { SectionShell } from './components/SectionShell';
import { PhotoGallery } from './components/PhotoGallery';
import { PdfDossierCard } from './components/PdfDossierCard';
import { Challenge48Hour } from './components/Challenge48Hour';

function PortfolioShell() {
  const [activeSection, setActiveSection] = useState<string>('black-box');
  const [videoMissing, setVideoMissing] = useState<boolean>(false);
  const { isSimulatingProd } = useAudioCoordinator();

  const isDevMode = import.meta.env.DEV && !isSimulatingProd;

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
      {/* Fixed Telemetry Navigation Header */}
      <TopNav activeSection={activeSection} />

      {/* Main Content Container (padded for fixed top header) */}
      <main className="flex-1 pt-16">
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

            {/* 3B. UNITED WAY */}
            <div className="space-y-6 pb-14 border-b border-[#778568]/25">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em] mb-1.5">
                    OPERATOR FILE 03.B · {UNITED_WAY_DATA.roleLabel.toUpperCase()}
                  </div>
                  <h3 className="font-serif text-3xl sm:text-4xl text-[#E7E6D9]">
                    {UNITED_WAY_DATA.title}
                  </h3>
                </div>
                <p className="font-sans text-sm text-[#A9AA9D] max-w-xl leading-relaxed">
                  {UNITED_WAY_DATA.summary}
                </p>
              </div>

              <PhotoGallery
                title="United Way Field Photographs"
                subtitle="Genuine photographs paired with conservative captions describing visible activity and confirmed involvement"
                items={UNITED_WAY_DATA.photographs}
                columns={2}
              />
            </div>

            {/* 3C. GOVERNMENT OF ASSAM (Discreet Confidential Card) */}
            <div>
              <div className="font-mono text-[11px] text-[#A9AA9D] tracking-[0.16em] mb-3">
                OPERATOR FILE 03.C · PUBLIC SECTOR RECORD
              </div>
              <div className="bg-[#252F28]/40 border border-[#778568]/35 p-6 sm:p-8 max-w-2xl">
                <h3 className="font-serif text-3xl text-[#E7E6D9] tracking-wide mb-1">
                  {ASSAM_GOVT_DATA.organization}
                </h3>
                <div className="font-mono text-xs text-[#C38A42] mb-4">
                  {ASSAM_GOVT_DATA.subtitle}
                </div>
                <p className="font-sans text-sm text-[#A9AA9D] leading-relaxed">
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
            {/* 4A. ThesisOS — IN PROGRESS with WORKING / IN DEVELOPMENT / PLANNED */}
            <div className="bg-[#252F28]/45 border border-[#778568]/35 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <span className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em]">
                  SYSTEM BUILD · STATUS: {THESIS_OS_DATA.statusBadge}
                </span>
                <span className="font-mono text-[11px] text-[#A9AA9D]">
                  ACTIVE PERSONAL SOFTWARE PROJECT
                </span>
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl text-[#E7E6D9] mb-2">
                {THESIS_OS_DATA.name} — {THESIS_OS_DATA.statusBadge}
              </h3>
              <p className="font-sans text-sm font-medium text-[#E7E6D9]/90 mb-2 max-w-3xl">
                {THESIS_OS_DATA.tagline}
              </p>
              <p className="font-sans text-sm text-[#A9AA9D] leading-relaxed mb-8 max-w-3xl">
                {THESIS_OS_DATA.description}
              </p>

              {/* 3-Column Feature State Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-[#778568]/25">
                {/* WORKING */}
                <div className="bg-[#111614] border border-[#778568]/30 p-5">
                  <div className="font-mono text-[11px] text-[#E7E6D9] mb-3 pb-2 border-b border-[#778568]/25 flex items-center justify-between">
                    <span>01 · WORKING</span>
                    <span className="text-[#778568]">VERIFIED</span>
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
                    <span>ACTIVE BUILD</span>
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
                    <span>ROADMAP</span>
                  </div>
                  <ul className="space-y-2.5 font-sans text-sm text-[#A9AA9D] leading-relaxed">
                    {THESIS_OS_DATA.columns.planned.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* 4B. EP Biocomposites & FanCode Case Study Presentation Decks */}
            <div className="space-y-6">
              <div>
                <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em] mb-1.5">
                  ORIGINAL PRESENTATION DECKS · CASE PROPOSALS
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl text-[#E7E6D9]">
                  EP Biocomposites & FanCode Case Studies
                </h3>
                <p className="font-sans text-sm text-[#A9AA9D] mt-1">
                  Independent case proposals based on original presentation decks. Mobile and desktop PDF fallbacks included.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
          <div className="space-y-12">
            {/* Problem + How I Use Voice Input */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#252F28]/45 border border-[#778568]/35 p-6 sm:p-7">
                <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em] mb-2">
                  01 · THE PROBLEM I WANTED TO SOLVE
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#E7E6D9] mb-3">
                  Separating First-Draft Capture From Premature Self-Editing
                </h3>
                <p className="font-sans text-sm text-[#A9AA9D] leading-relaxed">
                  {WISPR_FLOW_DATA.problemToSolve}
                </p>
              </div>

              <div className="bg-[#252F28]/45 border border-[#778568]/35 p-6 sm:p-7">
                <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em] mb-2">
                  02 · HOW I USE VOICE INPUT
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#E7E6D9] mb-3">
                  Structured Dictation Followed by Deliberate Editing
                </h3>
                <p className="font-sans text-sm text-[#A9AA9D] leading-relaxed">
                  {WISPR_FLOW_DATA.howIUseVoiceInput}
                </p>
              </div>
            </div>

            {/* Actual Before-and-After Examples (Flow-generated vs. My Corrections & Final) */}
            <div className="space-y-5">
              <div>
                <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em] mb-1">
                  03 · ACTUAL BEFORE-AND-AFTER WORKFLOW EXAMPLES
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#E7E6D9]">
                  Flow-Generated Text vs. Personal Corrections & Final Output
                </h3>
              </div>

              <div className="space-y-6">
                {WISPR_FLOW_DATA.beforeAndAfterExamples.map((example) => (
                  <div
                    key={example.id}
                    className="bg-[#252F28]/45 border border-[#778568]/35 p-6 sm:p-7 space-y-4"
                  >
                    <div className="pb-3 border-b border-[#778568]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <h4 className="font-serif text-2xl text-[#E7E6D9]">
                        {example.contextLabel}
                      </h4>
                      <span className="font-mono text-xs text-[#A9AA9D]">
                        {example.spokenIntentNote}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                      {/* Raw Flow Output */}
                      <div className="bg-[#111614] border border-[#778568]/30 p-4">
                        <div className="font-mono text-[11px] text-[#A9AA9D] tracking-wider mb-2">
                          BEFORE · ACTUAL FLOW-GENERATED TEXT
                        </div>
                        <p className="font-sans text-sm text-[#E7E6D9]/85 leading-relaxed">
                          {example.flowGeneratedText}
                        </p>
                      </div>

                      {/* My Corrections and Final Output */}
                      <div className="bg-[#111614] border border-[#C38A42]/45 p-4">
                        <div className="font-mono text-[11px] text-[#C38A42] tracking-wider mb-2">
                          AFTER · MY OWN CORRECTIONS & FINAL OUTPUT
                        </div>
                        <p className="font-sans text-sm text-[#E7E6D9] leading-relaxed">
                          {example.myCorrectionsAndFinal}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 30–45-Second Screen Recording & Personal Workflow Reflection */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-7 bg-[#252F28]/45 border border-[#778568]/35 p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em] mb-1">
                    04 · 30–45-SECOND SCREEN RECORDING
                  </div>
                  <h4 className="font-serif text-2xl sm:text-3xl text-[#E7E6D9] mb-2">
                    {WISPR_FLOW_DATA.screenRecording.title}
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-[#A9AA9D] mb-4">
                    {WISPR_FLOW_DATA.screenRecording.caption}
                  </p>
                </div>

                <div className="bg-[#111614] border border-[#778568]/30 overflow-hidden aspect-video flex items-center justify-center">
                  {!videoMissing ? (
                    <video
                      src={WISPR_FLOW_DATA.screenRecording.videoSrc}
                      controls
                      preload="metadata"
                      onError={() => setVideoMissing(true)}
                      className="w-full h-full object-contain"
                    >
                      Your browser does not support embedded video playback.
                    </video>
                  ) : (
                    <div className="p-6 text-center max-w-md">
                      <Video className="w-8 h-8 text-[#C38A42] mx-auto mb-2" />
                      <div className="font-sans text-xs font-semibold text-[#E7E6D9] mb-1">
                        30–45s Screen Recording Slot
                      </div>
                      {isDevMode ? (
                        <p className="font-mono text-xs text-[#C38A42]">
                          Place recording at: public{WISPR_FLOW_DATA.screenRecording.videoSrc}
                        </p>
                      ) : (
                        <p className="font-sans text-xs text-[#A9AA9D]">
                          Screen recording preview will appear here once uploaded.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Workflow Reflection */}
              <div className="lg:col-span-5 bg-[#252F28]/45 border border-[#778568]/35 p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em] mb-2">
                    05 · WORKFLOW REFLECTION
                  </div>
                  <h4 className="font-serif text-2xl sm:text-3xl text-[#E7E6D9] mb-4">
                    Where Voice Fits—and Where Human Editing Takes Over
                  </h4>
                  <p className="font-sans text-sm text-[#E7E6D9]/90 leading-relaxed">
                    {WISPR_FLOW_DATA.workflowReflection}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#778568]/25 flex items-start gap-2.5 text-xs font-sans text-[#A9AA9D]">
                  <AlertCircle className="w-4 h-4 text-[#C38A42] shrink-0 mt-0.5" />
                  <span>
                    Documented through personal workflow evidence rather than unverified speed or productivity percentages.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </SectionShell>

        {/* ================================================================
            06. PROJECT WINGMAN (Proposed Personal AI Flight Deck)
        ================================================================= */}
        <SectionShell
          id="project-wingman"
          index="06"
          title="PROJECT WINGMAN"
          subtitle="A conceptual architecture proposal for a personal AI Flight Deck—explicitly framed as a proposed system design rather than an existing software product."
          technicalAnnotation="ARCHITECTURAL PROPOSAL · NOT AN EXISTING PRODUCT"
        >
          <div className="bg-[#252F28]/45 border border-[#778568]/35 p-6 sm:p-8 space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#778568]/25">
              <div>
                <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em] mb-1">
                  {PROJECT_WINGMAN_DATA.statusBadge}
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl text-[#E7E6D9]">
                  {PROJECT_WINGMAN_DATA.subtitle}
                </h3>
              </div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] text-[#A9AA9D]">
                <Compass className="w-4 h-4 text-[#C38A42]" />
                <span>SYSTEM SPECIFICATION BLUEPRINT</span>
              </div>
            </div>

            <p className="font-sans text-sm sm:text-base text-[#E7E6D9]/90 leading-relaxed max-w-3xl">
              {PROJECT_WINGMAN_DATA.summary}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PROJECT_WINGMAN_DATA.pillars.map((pillar) => (
                <div
                  key={pillar.code}
                  className="bg-[#111614] border border-[#778568]/30 p-5 space-y-2.5"
                >
                  <div className="font-mono text-[11px] text-[#C38A42] tracking-wider">
                    {pillar.code}
                  </div>
                  <h4 className="font-serif text-2xl text-[#E7E6D9]">
                    {pillar.title}
                  </h4>
                  <p className="font-sans text-sm text-[#A9AA9D] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </SectionShell>

        {/* ================================================================
            07. THE NEXT MISSION (48-Hour Challenge, Work Philosophy & Contact)
        ================================================================= */}
        <SectionShell
          id="next-mission"
          index="07"
          title="THE NEXT MISSION"
          subtitle="Static 48-Hour problem-solving challenge, operating principles, and direct contact."
          technicalAnnotation="CLOSING BRIEFING & CONTACT"
        >
          <div className="space-y-14">
            {/* Static 48-Hour Challenge with 3 Business Scenarios */}
            <Challenge48Hour />

            {/* Work Philosophy & Operating Principles */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 bg-[#252F28]/45 border border-[#778568]/35 p-6 sm:p-8">
                <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em] mb-3">
                  OPERATING PHILOSOPHY
                </div>
                <blockquote className="font-serif italic text-3xl sm:text-4xl text-[#E7E6D9] leading-[1.18] mb-5">
                  “{NEXT_MISSION_DATA.philosophyQuote}”
                </blockquote>
                <div className="font-mono text-xs text-[#A9AA9D]">
                  — {NEXT_MISSION_DATA.contact.ownerName.toUpperCase()}
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 gap-4">
                {NEXT_MISSION_DATA.principles.map((p, idx) => (
                  <div
                    key={p.title}
                    className="bg-[#252F28]/35 border border-[#778568]/30 p-5"
                  >
                    <div className="font-mono text-[11px] text-[#C38A42] tracking-wider mb-1">
                      PRINCIPLE 0{idx + 1}
                    </div>
                    <h4 className="font-serif text-2xl text-[#E7E6D9] mb-1">
                      {p.title}
                    </h4>
                    <p className="font-sans text-sm text-[#A9AA9D] leading-relaxed">
                      {p.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Contact Panel */}
            <div className="bg-[#252F28] border border-[#C38A42]/50 p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="font-mono text-[11px] text-[#C38A42] tracking-[0.16em]">
                  TRANSMISSION CHANNEL · OPEN FOR ROLES & COLLABORATION
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl text-[#E7E6D9]">
                  Initiate Contact with {NEXT_MISSION_DATA.contact.ownerName}
                </h3>
                <p className="font-sans text-sm text-[#A9AA9D] max-w-xl">
                  {NEXT_MISSION_DATA.contact.locationNote}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <a
                  href={`mailto:${NEXT_MISSION_DATA.contact.email}`}
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-sans font-semibold tracking-wide bg-[#C38A42] text-[#111614] hover:bg-[#d49b52] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#E7E6D9]"
                >
                  <Mail className="w-4 h-4" />
                  <span>{NEXT_MISSION_DATA.contact.email}</span>
                </a>

                <a
                  href={NEXT_MISSION_DATA.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-sans font-semibold tracking-wide text-[#E7E6D9] hover:text-[#C38A42] bg-[#111614] border border-[#778568]/45 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C38A42]"
                >
                  <span>LinkedIn Profile</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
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
