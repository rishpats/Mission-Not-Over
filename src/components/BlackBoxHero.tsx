import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  Play,
  Pause,
  ArrowDownRight,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { BLACK_BOX_DATA, NAVIGATION_SECTIONS } from '../data/portfolioData';
import { useAudioCoordinator } from '../context/AudioCoordinatorContext';

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const totalSecs = Math.floor(seconds);
  const mins = Math.floor(totalSecs / 60);
  const secs = totalSecs % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

const CONSOLE_WAVEFORM_BARS = [
  28, 46, 35, 62, 50, 78, 42, 30, 55, 84, 64, 48, 72, 90, 58, 40, 66, 52, 36,
  74, 60, 44, 80, 54, 38, 68, 46, 32, 58, 70, 45, 34, 60, 48, 30, 42,
];

/**
 * 01. THE BLACK BOX — Opening Flight Recorder Experience
 * - Displays the authentic saluting portrait (/assets/photos/personal/saluting-portrait.png)
 *   in an uncropped 550×585 archival frame (PERSONAL ARCHIVE · PORTRAIT 01) on the right side
 *   of a 7/5 editorial split backed by a low-contrast aviation coordinate grid.
 * - Connects to actual /assets/audio/intro.mp3 via a single shared <audio> element controlled
 *   by both PLAY INTRO and the horizontal REC-00 audio briefing section below the hero.
 * - Registers with AudioCoordinatorContext so playing intro.mp3 synchronously pauses
 *   any active flight log, reel, or demonstration video and vice versa.
 */
export function BlackBoxHero() {
  const introAudioRef = useRef<HTMLAudioElement | null>(null);
  const pendingSeekRef = useRef<number | null>(null);
  const {
    activeTrackId,
    registerAudio,
    requestPlayback,
    stopPlayback,
    isSimulatingProd,
    setIsSimulatingProd,
  } = useAudioCoordinator();

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isBuffering, setIsBuffering] = useState(false);
  const [audioUnavailable, setAudioUnavailable] = useState(false);
  const [transcriptVisible, setTranscriptVisible] = useState(false);
  const [heroPhotoMissing, setHeroPhotoMissing] = useState(false);

  const shouldReduceMotion = useReducedMotion();
  const isDevMode = import.meta.env.DEV && !isSimulatingProd;
  const introTrackId = BLACK_BOX_DATA.introAudio.id;
  const introAudioSrc = BLACK_BOX_DATA.introAudio.audioSrc;

  // Register the single shared <audio> element with the global coordinator
  const setAudioElementRef = useCallback(
    (el: HTMLAudioElement | null) => {
      introAudioRef.current = el;
      registerAudio(introTrackId, el);
    },
    [introTrackId, registerAudio]
  );

  // Read cached metadata on mount if already available on the native <audio> element
  useEffect(() => {
    const audio = introAudioRef.current;

    if (
      audio &&
      audio.readyState >= 1 &&
      Number.isFinite(audio.duration) &&
      audio.duration > 0
    ) {
      setDuration(audio.duration);
      setAudioUnavailable(false);
    }
  }, [introAudioSrc]);

  // Keep local state synced if another track takes over
  useEffect(() => {
    if (activeTrackId !== introTrackId && isPlaying) {
      if (introAudioRef.current && !introAudioRef.current.paused) {
        introAudioRef.current.pause();
      }
      setIsPlaying(false);
    }
  }, [activeTrackId, introTrackId, isPlaying]);

  // Shared handler invoked by BOTH "PLAY INTRO" and the horizontal REC-00 audio console
  const handleToggleIntroAudio = async () => {
    const audio = introAudioRef.current;
    if (!audio || audioUnavailable) return;

    if (isPlaying || !audio.paused) {
      audio.pause();
      setIsPlaying(false);
      stopPlayback(introTrackId);
      return;
    }

    if (audio.error) {
      setIsPlaying(false);
      setAudioUnavailable(true);
      stopPlayback(introTrackId);
      return;
    }

    // Synchronously pause any other playing log or video before starting intro.mp3
    requestPlayback(introTrackId);
    setIsBuffering(true);

    try {
      await audio.play();
      setIsPlaying(true);
      setIsBuffering(false);
      setAudioUnavailable(false);
    } catch {
      setIsPlaying(false);
      setIsBuffering(false);
      if (audio.error) {
        setAudioUnavailable(true);
      }
      stopPlayback(introTrackId);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(e.target.value);
    setCurrentTime(nextTime);
    const audio = introAudioRef.current;
    if (!audio || audioUnavailable) return;

    if (audio.readyState >= 1 && Number.isFinite(audio.duration)) {
      audio.currentTime = nextTime;
      pendingSeekRef.current = null;
    } else {
      pendingSeekRef.current = nextTime;
      audio.load();
    }
  };

  const progressRatio = duration > 0 ? Math.min(1, currentTime / duration) : 0;

  return (
    <section
      id="black-box"
      aria-labelledby="black-box-heading"
      className="relative scroll-mt-24 py-12 sm:py-16 lg:py-20 border-b border-[#778568]/30 overflow-hidden bg-[#111614]"
    >
      {/* Low-Contrast Aviation Coordinate & Trajectory Background Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden"
      >
        {/* Fine architectural coordinate grid */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #778568 1px, transparent 1px), linear-gradient(to bottom, #778568 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />

        {/* Restrained vector flight-path, radial compass arcs, and crosshair ticks */}
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full opacity-90"
        >
          {/* Subtle horizontal datum line */}
          <line
            x1="0"
            y1="260"
            x2="1440"
            y2="260"
            stroke="#778568"
            strokeOpacity="0.12"
            strokeWidth="1"
            strokeDasharray="3 6"
          />
          <line
            x1="0"
            y1="640"
            x2="1440"
            y2="640"
            stroke="#778568"
            strokeOpacity="0.1"
            strokeWidth="1"
          />

          {/* Minimal radial instrument rings positioned behind the right column */}
          <circle
            cx="1040"
            cy="350"
            r="290"
            fill="none"
            stroke="#778568"
            strokeOpacity="0.12"
            strokeWidth="1"
          />
          <circle
            cx="1040"
            cy="350"
            r="225"
            fill="none"
            stroke="#778568"
            strokeOpacity="0.09"
            strokeWidth="1"
            strokeDasharray="2 5"
          />
          <circle
            cx="1040"
            cy="350"
            r="355"
            fill="none"
            stroke="#C38A42"
            strokeOpacity="0.07"
            strokeWidth="0.75"
          />

          {/* Restrained flight-path trajectory curve */}
          <path
            d="M 80 610 C 390 580, 620 430, 880 330 C 1060 260, 1210 195, 1380 155"
            fill="none"
            stroke="#C38A42"
            strokeOpacity="0.14"
            strokeWidth="1.25"
            strokeDasharray="5 5"
          />

          {/* Subtle crosshair markings */}
          {[
            [180, 140],
            [540, 140],
            [780, 260],
            [780, 520],
            [1320, 140],
            [1320, 640],
          ].map(([cx, cy], idx) => (
            <g
              key={idx}
              stroke="#A9AA9D"
              strokeOpacity="0.2"
              strokeWidth="1"
            >
              <line x1={cx - 6} y1={cy} x2={cx + 6} y2={cy} />
              <line x1={cx} y1={cy - 6} x2={cx} y2={cy + 6} />
            </g>
          ))}

          {/* Small navigation coordinate callouts */}
          <text
            x="64"
            y="128"
            fill="#778568"
            fillOpacity="0.42"
            fontSize="9.5"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="1.8"
          >
            GRID REF · 042° NE // DATUM 01
          </text>
          <text
            x="794"
            y="252"
            fill="#A9AA9D"
            fillOpacity="0.32"
            fontSize="9"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="1.6"
          >
            ARCHIVAL AXIS · 550×585
          </text>
          <text
            x="1145"
            y="132"
            fill="#C38A42"
            fillOpacity="0.35"
            fontSize="9"
            fontFamily="IBM Plex Mono, monospace"
            letterSpacing="1.6"
          >
            SECTOR 01 · ORIGIN LOG
          </text>
        </svg>
      </div>

      {/* Subtle documentary film grain overlay */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.028]"
      >
        <filter id="blackbox-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#blackbox-grain)" />
      </svg>

      {/* Architectural vertical margin hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 max-w-[1360px] mx-auto border-x border-[#778568]/15"
      />

      {/* Single shared <audio> element for both PLAY INTRO and the horizontal REC-00 console */}
      <audio
        ref={setAudioElementRef}
        src={introAudioSrc}
        preload="metadata"
        playsInline
        onLoadedMetadata={(e) => {
          const el = e.currentTarget;
          if (Number.isFinite(el.duration) && el.duration > 0) {
            setDuration(el.duration);
            setAudioUnavailable(false);
          }
          if (pendingSeekRef.current !== null) {
            el.currentTime = pendingSeekRef.current;
            pendingSeekRef.current = null;
          }
        }}
        onDurationChange={(e) => {
          const el = e.currentTarget;
          if (Number.isFinite(el.duration) && el.duration > 0) {
            setDuration(el.duration);
            setAudioUnavailable(false);
          }
        }}
        onCanPlay={(e) => {
          setIsBuffering(false);
          const el = e.currentTarget;
          if (Number.isFinite(el.duration) && el.duration > 0) {
            setDuration(el.duration);
          }
        }}
        onWaiting={() => {
          setIsBuffering(true);
        }}
        onPlaying={() => {
          setIsBuffering(false);
          setIsPlaying(true);
        }}
        onTimeUpdate={(e) => {
          const el = e.currentTarget;
          setCurrentTime(el.currentTime);
          if (duration === 0 && Number.isFinite(el.duration) && el.duration > 0) {
            setDuration(el.duration);
          }
        }}
        onPlay={() => {
          setIsPlaying(true);
        }}
        onPause={() => {
          setIsPlaying(false);
          setIsBuffering(false);
        }}
        onEnded={() => {
          setIsPlaying(false);
          setIsBuffering(false);
          setCurrentTime(0);
          stopPlayback(introTrackId);
        }}
        onError={() => {
          setIsBuffering(false);
          setAudioUnavailable(true);
          setIsPlaying(false);
          stopPlayback(introTrackId);
        }}
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-10">
        {/* Top Archival Metadata Ribbon */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-10 sm:mb-12 border-b border-[#778568]/25 font-mono text-[11px] tracking-[0.14em] text-[#A9AA9D]">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-[#C38A42]">01 · THE BLACK BOX</span>
            <span aria-hidden="true">·</span>
            <span>ARCHIVE DOSSIER: RISHIT PATHANIA</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#direct-contact"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#111614] hover:bg-[#252F28]/80 text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/40 hover:border-[#C38A42]/60 transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42]"
            >
              <span>DIRECT CONTACT</span>
              <ArrowDownRight className="w-3.5 h-3.5 text-[#C38A42]" />
            </a>

            {import.meta.env.DEV && (
              <button
                type="button"
                onClick={() => setIsSimulatingProd((prev) => !prev)}
                className="px-3 py-1 bg-[#252F28]/80 text-[#E7E6D9] hover:text-[#C38A42] border border-[#778568]/40 transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42]"
              >
                {isSimulatingProd
                  ? 'PREVIEW: PRODUCTION (EMPTY OPTIONAL SLOTS HIDDEN)'
                  : 'PREVIEW: DEVELOPMENT (ASSET GUIDES VISIBLE)'}
              </button>
            )}
          </div>
        </div>

        {/* Asymmetrical 7/5 Editorial Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT COLUMN (7 Cols): Positioning, Verbatim Headline, Narrative & 3 Primary Actions */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
            }
            className="lg:col-span-7 flex flex-col justify-between space-y-8"
          >
            <div className="space-y-6">
              {/* Owner Identity Kicker & Primary/Secondary Domain Positioning */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs tracking-[0.22em] text-[#C38A42]">
                  <span>{BLACK_BOX_DATA.owner}</span>
                  <span aria-hidden="true" className="text-[#778568]">
                    —
                  </span>
                  <span className="text-[#A9AA9D]">PERSONAL FLIGHT RECORDER</span>
                </div>

                <div
                  aria-label="Professional positioning domains"
                  className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] tracking-[0.16em]"
                >
                  <span className="text-[#E7E6D9] font-medium">
                    {BLACK_BOX_DATA.positioningPrimary}
                  </span>
                  <span aria-hidden="true" className="text-[#778568]">
                    ·
                  </span>
                  <span className="text-[#A9AA9D]">
                    {BLACK_BOX_DATA.positioningSecondary}
                  </span>
                </div>
              </div>

              {/* Expressive Instrument Serif Display Headline */}
              <h1
                id="black-box-heading"
                className="font-serif text-[2.35rem] sm:text-6xl lg:text-[4.75rem] leading-[0.98] text-[#E7E6D9] tracking-[-0.015em]"
              >
                <span className="block">{BLACK_BOX_DATA.headlineLine1}</span>
                <span className="block italic text-[#C38A42] mt-1.5">
                  {BLACK_BOX_DATA.headlineLine2}
                </span>
              </h1>

              {/* Intimate, Conversational Introduction in Manrope */}
              <div className="space-y-4 pt-1 max-w-[56ch] font-sans text-base sm:text-[17px] text-[#E7E6D9]/90 leading-[1.75]">
                {BLACK_BOX_DATA.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}

                <p className="font-sans text-xs sm:text-[13px] text-[#A9AA9D] leading-[1.68] pt-3 border-t border-[#778568]/25">
                  {BLACK_BOX_DATA.portfolioScopeSentence}
                </p>

                <p className="font-serif italic text-2xl sm:text-3xl text-[#E7E6D9] pt-1.5 tracking-normal">
                  {BLACK_BOX_DATA.closingLine}
                </p>
              </div>
            </div>

            {/* Three Tactile Recorder Controls */}
            <div className="pt-6 border-t border-[#778568]/30 space-y-3.5">
              <div className="font-mono text-[11px] text-[#A9AA9D] tracking-[0.16em]">
                PRIMARY RECORDER ACTIONS
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 max-w-2xl">
                {/* 1. PLAY INTRO */}
                <button
                  type="button"
                  onClick={handleToggleIntroAudio}
                  disabled={audioUnavailable}
                  aria-label={
                    isPlaying
                      ? 'Pause intro audio briefing'
                      : 'Play intro audio briefing'
                  }
                  className={`group relative flex flex-col justify-between p-4 text-left border transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C38A42] focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${
                    isPlaying
                      ? 'bg-[#C38A42] text-[#111614] border-[#C38A42]'
                      : 'bg-[#252F28]/80 hover:bg-[#252F28] text-[#E7E6D9] border-[#C38A42]/70 hover:border-[#C38A42]'
                  }`}
                >
                  <div className="flex items-center justify-between w-full mb-3">
                    <span
                      className={`font-mono text-[10px] tracking-[0.16em] ${
                        isPlaying ? 'text-[#111614]/80' : 'text-[#C38A42]'
                      }`}
                    >
                      01 · AUDIO
                    </span>
                    {isBuffering ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : isPlaying ? (
                      <Pause className="w-3.5 h-3.5 fill-current" />
                    ) : (
                      <Play className="w-3.5 h-3.5 fill-current text-[#C38A42]" />
                    )}
                  </div>
                  <span className="font-sans text-xs font-semibold tracking-[0.08em] whitespace-nowrap">
                    {isPlaying ? 'PAUSE INTRO' : 'PLAY INTRO'}
                  </span>
                </button>

                {/* 2. EXPLORE THE LOGS */}
                <a
                  href="#flight-recorder"
                  className="group flex flex-col justify-between p-4 text-left bg-[#111614] hover:bg-[#252F28]/60 text-[#E7E6D9] border border-[#778568]/40 hover:border-[#C38A42]/70 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#C38A42] focus-visible:outline-offset-2"
                >
                  <div className="flex items-center justify-between w-full mb-3">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-[#A9AA9D] group-hover:text-[#C38A42] transition-colors">
                      02 · ARCHIVE
                    </span>
                    <ArrowDownRight className="w-3.5 h-3.5 text-[#A9AA9D] group-hover:text-[#C38A42] transition-colors" />
                  </div>
                  <span className="font-sans text-xs font-semibold tracking-[0.08em] whitespace-nowrap">
                    EXPLORE THE LOGS
                  </span>
                </a>

                {/* 3. VIEW THE WORK */}
                <a
                  href="#the-operator"
                  className="group flex flex-col justify-between p-4 text-left bg-[#111614] hover:bg-[#252F28]/60 text-[#E7E6D9] border border-[#778568]/40 hover:border-[#C38A42]/70 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#C38A42] focus-visible:outline-offset-2"
                >
                  <div className="flex items-center justify-between w-full mb-3">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-[#A9AA9D] group-hover:text-[#C38A42] transition-colors">
                      03 · EVIDENCE
                    </span>
                    <ArrowDownRight className="w-3.5 h-3.5 text-[#A9AA9D] group-hover:text-[#C38A42] transition-colors" />
                  </div>
                  <span className="font-sans text-xs font-semibold tracking-[0.08em] whitespace-nowrap">
                    VIEW THE WORK
                  </span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN (5 Cols): Refined Archival Saluting Portrait Frame */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }
            }
            className="lg:col-span-5"
          >
            <div className="relative max-w-[460px] lg:max-w-none mx-auto bg-[#252F28]/45 border border-[#778568]/45 p-3 sm:p-4 shadow-2xl">
              {/* Subtle Corner Registration Ticks */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-1.5 -left-1.5 w-3 h-3 border-t-2 border-l-2 border-[#C38A42]/70"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-1.5 -right-1.5 w-3 h-3 border-t-2 border-r-2 border-[#C38A42]/70"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1.5 -left-1.5 w-3 h-3 border-b-2 border-l-2 border-[#C38A42]/70"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1.5 -right-1.5 w-3 h-3 border-b-2 border-r-2 border-[#C38A42]/70"
              />

              {/* Top Archival Label Bar */}
              <div className="px-3.5 py-2.5 mb-3 bg-[#111614] border border-[#778568]/30 flex items-center justify-between gap-2 font-mono text-[10px] sm:text-[11px] tracking-[0.15em]">
                <span className="text-[#C38A42] font-medium">
                  {BLACK_BOX_DATA.heroFrameLabel}
                </span>
                <span className="text-[#A9AA9D]">REF · 01 // ORIGIN</span>
              </div>

              {/* Uncropped 550×585 Saluting Portrait Container */}
              <div className="relative bg-[#111614] aspect-[550/585] w-full overflow-hidden border border-[#778568]/35 flex items-center justify-center">
                {!heroPhotoMissing ? (
                  <img
                    src={BLACK_BOX_DATA.heroImageSrc}
                    alt={BLACK_BOX_DATA.heroImageAlt}
                    width={550}
                    height={585}
                    loading="eager"
                    decoding="async"
                    onError={() => setHeroPhotoMissing(true)}
                    className="w-full h-full object-contain select-none"
                  />
                ) : (
                  <div className="p-6 text-center space-y-2 font-mono text-xs text-[#A9AA9D]">
                    <div className="text-[#C38A42]">
                      {BLACK_BOX_DATA.heroFrameLabel}
                    </div>
                    <div>
                      Expected at <code>public{BLACK_BOX_DATA.heroImageSrc}</code>
                    </div>
                  </div>
                )}

                {/* Subtle Frame Hairline Overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2 border border-[#E7E6D9]/10"
                />
              </div>

              {/* Bottom Technical Metadata Bar */}
              <div className="mt-3 px-3.5 py-2 bg-[#111614]/85 border border-[#778568]/25 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.14em] text-[#A9AA9D]">
                <span>SUBJECT: RISHIT PATHANIA</span>
                <span className="text-[#C38A42]">THE FIRST MISSION</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Clean Horizontal Opening Audio Briefing Section Below the Hero Split */}
        <div className="mt-10 sm:mt-12 bg-[#252F28]/40 border border-[#778568]/40 p-4 sm:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
            {/* Left 4 Cols: Audio Briefing Identity */}
            <div className="lg:col-span-4 flex flex-col justify-between space-y-1.5 border-b lg:border-b-0 lg:border-r border-[#778568]/25 pb-4 lg:pb-0 lg:pr-6">
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em]">
                <span className="text-[#C38A42]">
                  {BLACK_BOX_DATA.introAudio.code}
                </span>
                <span className="text-[#A9AA9D] tabular-nums">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>
              </div>
              <h2 className="font-serif text-xl sm:text-2xl text-[#E7E6D9] leading-snug">
                {BLACK_BOX_DATA.introAudio.title}
              </h2>
              <div className="font-mono text-[10px] text-[#778568] tracking-[0.12em]">
                {BLACK_BOX_DATA.introAudio.recordedContext}
              </div>
            </div>

            {/* Right 8 Cols: Interactive Recorder Deck + Transcript Toggle */}
            <div className="lg:col-span-8 space-y-3">
              <div className="relative bg-[#111614] border border-[#778568]/40 p-3.5 sm:p-4 overflow-hidden">
                {/* Subtle Waveform Progress Backdrop */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-4 bottom-2 h-7 flex items-end justify-between gap-1 opacity-20"
                >
                  {CONSOLE_WAVEFORM_BARS.map((heightPct, i) => {
                    const barRatio = i / CONSOLE_WAVEFORM_BARS.length;
                    const isPassed = barRatio <= progressRatio && duration > 0;
                    return (
                      <span
                        key={i}
                        className={`flex-1 transition-colors duration-150 ${
                          isPassed ? 'bg-[#C38A42]' : 'bg-[#778568]'
                        }`}
                        style={{ height: `${heightPct}%` }}
                      />
                    );
                  })}
                </div>

                <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
                  <button
                    type="button"
                    onClick={handleToggleIntroAudio}
                    disabled={audioUnavailable}
                    aria-label={
                      isPlaying
                        ? 'Pause intro.mp3 audio briefing'
                        : 'Play intro.mp3 audio briefing'
                    }
                    className={`w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-sans font-semibold tracking-wider border transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C38A42] focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${
                      isPlaying
                        ? 'bg-[#C38A42] text-[#111614] border-[#C38A42]'
                        : 'bg-[#252F28] text-[#E7E6D9] border-[#778568]/50 hover:border-[#C38A42] hover:text-[#C38A42]'
                    }`}
                  >
                    {isBuffering ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>LOADING</span>
                      </>
                    ) : isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5 fill-current" />
                        <span>PAUSE</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>PLAY</span>
                      </>
                    )}
                  </button>

                  <div className="w-full flex-1 min-w-0 flex flex-col gap-1">
                    <label htmlFor="black-box-intro-seek" className="sr-only">
                      Seek intro briefing audio
                    </label>
                    <input
                      id="black-box-intro-seek"
                      type="range"
                      min={0}
                      max={duration > 0 ? duration : 100}
                      step={0.1}
                      value={duration > 0 ? currentTime : 0}
                      onChange={handleSeek}
                      disabled={audioUnavailable}
                      className="w-full flight-scrubber disabled:opacity-50"
                    />
                    <div className="flex items-center justify-between font-mono text-[10px] tabular-nums text-[#A9AA9D]">
                      <span>ELAPSED {formatTime(currentTime)}</span>
                      <span>DURATION {formatTime(duration)}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setTranscriptVisible((prev) => !prev)}
                    aria-expanded={transcriptVisible}
                    aria-controls="black-box-intro-transcript"
                    className="min-h-[40px] px-3 py-1.5 bg-[#111614] border border-[#778568]/35 hover:border-[#C38A42]/60 inline-flex items-center justify-center gap-1.5 font-mono text-[11px] tracking-[0.12em] text-[#C38A42] transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C38A42]"
                  >
                    <span>
                      {transcriptVisible ? 'HIDE TRANSCRIPT' : 'TRANSCRIPT'}
                    </span>
                    {transcriptVisible ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Explicit Missing File Error Reporting */}
              {audioUnavailable && (
                <div
                  role="alert"
                  className="px-3.5 py-2.5 bg-[#111614] border border-[#C38A42]/60 flex items-start gap-2.5 text-xs font-sans text-[#E7E6D9]"
                >
                  <AlertCircle className="w-4 h-4 text-[#C38A42] shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-mono text-[#C38A42]">
                      MISSING AUDIO FILE (intro.mp3):
                    </strong>{' '}
                    Expected at{' '}
                    <code className="font-mono text-[#E7E6D9]">
                      public{introAudioSrc}
                    </code>{' '}
                    (URL: <code className="font-mono">{introAudioSrc}</code>).
                  </div>
                </div>
              )}

              {/* Collapsible Verbatim Transcript Panel */}
              {transcriptVisible && (
                <div
                  id="black-box-intro-transcript"
                  className="bg-[#111614]/90 border border-[#778568]/30 p-4 space-y-2 font-sans text-xs sm:text-[13px] text-[#E7E6D9]/85 leading-relaxed"
                >
                  <div className="font-mono text-[10px] text-[#C38A42] tracking-[0.16em] mb-1">
                    RECORDED TRANSCRIPT · INTRO BRIEFING
                  </div>
                  {BLACK_BOX_DATA.introAudio.transcript.map((line, idx) => (
                    <p key={idx}>{line}</p>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width Chapter Index Strip */}
        <div className="mt-8 sm:mt-10 pt-6 border-t border-[#778568]/25 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {NAVIGATION_SECTIONS.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className="min-h-[64px] p-3.5 bg-[#252F28]/30 hover:bg-[#252F28]/70 border border-[#778568]/30 hover:border-[#C38A42]/50 transition-colors group flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-[#C38A42]"
            >
              <div className="font-mono text-[11px] text-[#C38A42] mb-1">
                {sec.index}
              </div>
              <div className="space-y-0.5">
                <div className="font-sans text-xs font-medium text-[#E7E6D9] group-hover:text-[#C38A42] transition-colors leading-snug break-words">
                  {sec.label}
                </div>
                <div className="font-mono text-[10px] text-[#A9AA9D] leading-tight break-words">
                  {sec.recruiterCue}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
