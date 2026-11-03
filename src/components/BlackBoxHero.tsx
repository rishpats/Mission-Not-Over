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
import { motion } from 'motion/react';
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
 * - Connects to actual /assets/audio/intro.mp3 via a single shared <audio> element.
 * - Registers with AudioCoordinatorContext so playing intro.mp3 synchronously pauses
 *   any active flight log (LOG 001–LOG 005) and vice versa.
 * - Supports mobile browser playback, seeking before/during playback, accurate duration
 *   display, and explicit missing-file reporting showing the exact filename and expected path.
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
  const [transcriptVisible, setTranscriptVisible] = useState(true);
  const [heroPhotoMissing, setHeroPhotoMissing] = useState(false);

  const isDevMode = import.meta.env.DEV && !isSimulatingProd;
  const introTrackId = BLACK_BOX_DATA.introAudio.id;
  const introAudioSrc = BLACK_BOX_DATA.introAudio.audioSrc;

  // Register the shared <audio> element with the global coordinator
  const setAudioElementRef = useCallback(
    (el: HTMLAudioElement | null) => {
      introAudioRef.current = el;
      registerAudio(introTrackId, el);
    },
    [introTrackId, registerAudio]
  );

  // Verify file existence and read cached metadata on mount
  useEffect(() => {
    let isMounted = true;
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

    // Verify the actual audio file exists on the server and is an audio file
    fetch(introAudioSrc, { method: 'HEAD' })
      .then((res) => {
        if (!isMounted) return;
        const contentType = res.headers.get('content-type') || '';
        if (!res.ok || contentType.includes('text/html')) {
          setAudioUnavailable(true);
          setIsPlaying(false);
        }
      })
      .catch(() => {
        if (!isMounted) return;
        setAudioUnavailable(true);
        setIsPlaying(false);
      });

    return () => {
      isMounted = false;
    };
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

  // Shared handler invoked by BOTH "PLAY INTRO" and the integrated recorder console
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

    // Synchronously pause any other playing log before starting intro.mp3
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
      // On mobile browsers where metadata loads on demand, queue the seek position
      pendingSeekRef.current = nextTime;
      audio.load();
    }
  };

  const progressRatio = duration > 0 ? Math.min(1, currentTime / duration) : 0;

  return (
    <section
      id="black-box"
      aria-labelledby="black-box-heading"
      className="relative scroll-mt-24 py-16 sm:py-24 lg:py-28 border-b border-[#778568]/30 overflow-hidden bg-[#111614]"
    >
      {/* Subtle documentary film grain overlay */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.032]"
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

      {/* Single shared <audio> element for both PLAY INTRO and the integrated console */}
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
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-12 sm:mb-16 border-b border-[#778568]/25 font-mono text-[11px] tracking-[0.14em] text-[#A9AA9D]">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-[#C38A42]">01 · THE BLACK BOX</span>
            <span aria-hidden="true">·</span>
            <span>ARCHIVE DOSSIER: RISHIT PATHANIA</span>
          </div>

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

        {/* Asymmetrical 12-Column Editorial Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* LEFT COLUMN (7 Cols): Large Editorial Headline, Intimate Narrative & Tactile Recorder Triggers */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between space-y-10"
          >
            <div className="space-y-8">
              {/* Owner Identity Kicker */}
              <div className="flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-[#C38A42]">
                <span>{BLACK_BOX_DATA.owner}</span>
                <span aria-hidden="true" className="text-[#778568]">
                  —
                </span>
                <span className="text-[#A9AA9D]">PERSONAL FLIGHT RECORDER</span>
              </div>

              {/* Expressive Instrument Serif Display Headline */}
              <h1
                id="black-box-heading"
                className="font-serif text-5xl sm:text-6xl lg:text-[4.75rem] leading-[0.98] text-[#E7E6D9] tracking-[-0.015em]"
              >
                <span className="block">{BLACK_BOX_DATA.headlineLine1}</span>
                <span className="block italic text-[#C38A42] mt-1.5">
                  {BLACK_BOX_DATA.headlineLine2}
                </span>
              </h1>

              {/* Intimate, Conversational Introduction in Manrope */}
              <div className="space-y-5 pt-2 max-w-[56ch] font-sans text-base sm:text-[17px] text-[#E7E6D9]/90 leading-[1.75]">
                {BLACK_BOX_DATA.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}

                <p className="font-serif italic text-2xl sm:text-3xl text-[#E7E6D9] pt-3 tracking-normal">
                  {BLACK_BOX_DATA.closingLine}
                </p>
              </div>
            </div>

            {/* Three Tactile Recorder Controls */}
            <div className="pt-8 border-t border-[#778568]/30 space-y-4">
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
                  className={`group relative flex flex-col justify-between p-4 text-left border transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#C38A42] focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${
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

          {/* RIGHT COLUMN (5 Cols): Prominent Photograph / Sophisticated Instrument Visual + Physical Audio Console */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 bg-[#252F28]/45 border border-[#778568]/40 flex flex-col justify-between"
          >
            {/* Instrument Frame Header */}
            <div className="px-5 py-3 bg-[#111614] border-b border-[#778568]/30 flex items-center justify-between gap-2 font-mono text-[11px] tracking-[0.14em] text-[#A9AA9D]">
              <span>FLIGHT RECORDER VISUAL</span>
              <span className="text-[#C38A42]">
                {heroPhotoMissing ? 'INSTRUMENT CALIBRATION' : 'PORTRAIT ARCHIVE'}
              </span>
            </div>

            {/* Canonical Personal Hero Photograph OR Sophisticated Aviation Instrument SVG */}
            <div className="relative bg-[#111614] aspect-[5/4] w-full overflow-hidden border-b border-[#778568]/30 flex items-center justify-center">
              {!heroPhotoMissing ? (
                <img
                  src={BLACK_BOX_DATA.heroImageSrc}
                  alt={BLACK_BOX_DATA.heroImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setHeroPhotoMissing(true)}
                  className="w-full h-full object-cover transition-opacity duration-300"
                />
              ) : (
                <div className="w-full h-full relative flex flex-col justify-between p-4 sm:p-6 select-none bg-gradient-to-b from-[#111614] via-[#171F1B] to-[#111614]">
                  <svg
                    viewBox="0 0 500 360"
                    className="w-full h-full"
                    role="img"
                    aria-label="Restrained aviation-inspired artificial horizon and trajectory graphic"
                  >
                    <defs>
                      <radialGradient id="instrument-surface" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#252F28" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="#111614" stopOpacity="0.95" />
                      </radialGradient>
                    </defs>

                    <circle
                      cx="250"
                      cy="180"
                      r="138"
                      fill="url(#instrument-surface)"
                      stroke="#778568"
                      strokeOpacity="0.3"
                      strokeWidth="1"
                    />

                    <circle
                      cx="250"
                      cy="180"
                      r="126"
                      fill="none"
                      stroke="#778568"
                      strokeOpacity="0.2"
                      strokeWidth="0.75"
                    />

                    {Array.from({ length: 36 }).map((_, idx) => {
                      const angle = idx * 10;
                      const isMajor = angle % 30 === 0;
                      const r1 = isMajor ? 116 : 121;
                      const r2 = 126;
                      const rad = (angle * Math.PI) / 180;
                      const x1 = 250 + r1 * Math.cos(rad);
                      const y1 = 180 + r1 * Math.sin(rad);
                      const x2 = 250 + r2 * Math.cos(rad);
                      const y2 = 180 + r2 * Math.sin(rad);
                      return (
                        <line
                          key={angle}
                          x1={x1}
                          y1={y1}
                          x2={x2}
                          y2={y2}
                          stroke={isMajor ? '#A9AA9D' : '#778568'}
                          strokeOpacity={isMajor ? '0.45' : '0.28'}
                          strokeWidth={isMajor ? '1' : '0.75'}
                        />
                      );
                    })}

                    <circle
                      cx="250"
                      cy="180"
                      r="74"
                      fill="none"
                      stroke="#778568"
                      strokeOpacity="0.22"
                      strokeWidth="0.75"
                      strokeDasharray="2 4"
                    />

                    <line
                      x1="44"
                      y1="180"
                      x2="456"
                      y2="180"
                      stroke="#778568"
                      strokeOpacity="0.38"
                      strokeWidth="0.85"
                    />

                    <line
                      x1="250"
                      y1="34"
                      x2="250"
                      y2="326"
                      stroke="#778568"
                      strokeOpacity="0.2"
                      strokeWidth="0.75"
                    />

                    <line x1="226" y1="142" x2="274" y2="142" stroke="#A9AA9D" strokeOpacity="0.32" strokeWidth="0.85" />
                    <line x1="236" y1="161" x2="264" y2="161" stroke="#A9AA9D" strokeOpacity="0.32" strokeWidth="0.85" />
                    <line x1="236" y1="199" x2="264" y2="199" stroke="#A9AA9D" strokeOpacity="0.32" strokeWidth="0.85" />
                    <line x1="226" y1="218" x2="274" y2="218" stroke="#A9AA9D" strokeOpacity="0.32" strokeWidth="0.85" />

                    <path
                      d="M 88 258 C 155 246, 198 205, 250 180 C 302 155, 348 112, 414 96"
                      fill="none"
                      stroke="#C38A42"
                      strokeWidth="1.5"
                      strokeOpacity="0.9"
                    />

                    <path
                      d="M 88 258 C 155 246, 198 205, 250 180 C 302 155, 348 112, 414 96"
                      fill="none"
                      stroke="#C38A42"
                      strokeWidth="5"
                      strokeOpacity="0.1"
                    />

                    <circle cx="88" cy="258" r="2.5" fill="#A9AA9D" />
                    <circle
                      cx="250"
                      cy="180"
                      r="4"
                      fill="#111614"
                      stroke="#C38A42"
                      strokeWidth="1.75"
                    />
                    <circle cx="414" cy="96" r="3" fill="#C38A42" />

                    <text
                      x="28"
                      y="28"
                      fill="#A9AA9D"
                      fillOpacity="0.65"
                      fontSize="8.5"
                      fontFamily="IBM Plex Mono, monospace"
                      letterSpacing="1.4"
                    >
                      REF GRID · 042° DESIGN AXIS
                    </text>
                    <text
                      x="348"
                      y="82"
                      fill="#C38A42"
                      fillOpacity="0.85"
                      fontSize="8.5"
                      fontFamily="IBM Plex Mono, monospace"
                      letterSpacing="1.2"
                    >
                      RECALIBRATED VECTOR
                    </text>
                    <text
                      x="28"
                      y="342"
                      fill="#778568"
                      fillOpacity="0.8"
                      fontSize="8.5"
                      fontFamily="IBM Plex Mono, monospace"
                      letterSpacing="1.4"
                    >
                      EDITORIAL INSTRUMENT GRAPHIC
                    </text>
                  </svg>

                  {isDevMode && (
                    <div className="mt-1 px-3 py-1.5 bg-[#111614]/90 border border-[#778568]/35 font-mono text-[10px] text-[#A9AA9D] flex items-center justify-between gap-2">
                      <span>PHOTO SLOT:</span>
                      <code className="text-[#C38A42]">
                        public{BLACK_BOX_DATA.heroImageSrc}
                      </code>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Physical Recording Console for /assets/audio/intro.mp3 */}
            <div className="p-5 sm:p-6 bg-[#111614]/65 space-y-5">
              {/* Console Header */}
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#778568]/25">
                <div>
                  <div className="font-mono text-[10px] text-[#C38A42] tracking-[0.16em]">
                    {BLACK_BOX_DATA.introAudio.code}
                  </div>
                  <h2 className="font-serif text-2xl text-[#E7E6D9] mt-0.5">
                    {BLACK_BOX_DATA.introAudio.title}
                  </h2>
                </div>
                <div className="font-mono text-[11px] tabular-nums text-[#A9AA9D] text-right">
                  <div>{BLACK_BOX_DATA.introAudio.recordedContext}</div>
                  <div className="text-[#E7E6D9]">
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </div>
                </div>
              </div>

              {/* Recessed Physical Recorder Deck with Subtle Waveform Detail */}
              <div className="relative bg-[#111614] border border-[#778568]/40 p-4 overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-4 bottom-2 h-8 flex items-end justify-between gap-1 opacity-20"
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

                <div className="relative z-10 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={handleToggleIntroAudio}
                    disabled={audioUnavailable}
                    aria-label={
                      isPlaying
                        ? 'Pause intro.mp3 audio briefing'
                        : 'Play intro.mp3 audio briefing'
                    }
                    className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-sans font-semibold tracking-wider border transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-[#C38A42] focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${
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

                  <div className="flex-1 flex flex-col gap-1">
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

              {/* Clear Transcript Panel in Manrope */}
              <div className="pt-2 border-t border-[#778568]/25">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="font-mono text-[10px] text-[#A9AA9D] tracking-[0.16em]">
                    RECORDED TRANSCRIPT · INTRO BRIEFING
                  </span>
                  <button
                    type="button"
                    onClick={() => setTranscriptVisible((prev) => !prev)}
                    aria-expanded={transcriptVisible}
                    aria-controls="black-box-intro-transcript"
                    className="inline-flex items-center gap-1 font-sans text-xs font-medium text-[#C38A42] hover:underline focus-visible:outline-2 focus-visible:outline-[#C38A42]"
                  >
                    <span>{transcriptVisible ? 'Hide Transcript' : 'Show Transcript'}</span>
                    {transcriptVisible ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {transcriptVisible && (
                  <div
                    id="black-box-intro-transcript"
                    className="bg-[#111614]/85 border border-[#778568]/25 p-4 space-y-2.5 font-sans text-xs sm:text-[13px] text-[#E7E6D9]/85 leading-relaxed"
                  >
                    {BLACK_BOX_DATA.introAudio.transcript.map((line, idx) => (
                      <p key={idx}>{line}</p>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Chapter Index Below Hero Split */}
        <div className="mt-16 pt-8 border-t border-[#778568]/25 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {NAVIGATION_SECTIONS.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className="p-3.5 bg-[#252F28]/30 hover:bg-[#252F28]/70 border border-[#778568]/30 hover:border-[#C38A42]/50 transition-colors group focus-visible:outline-2 focus-visible:outline-[#C38A42]"
            >
              <div className="font-mono text-[11px] text-[#C38A42] mb-1">
                {sec.index}
              </div>
              <div className="font-sans text-xs font-medium text-[#E7E6D9] group-hover:text-[#C38A42] transition-colors truncate">
                {sec.label}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
