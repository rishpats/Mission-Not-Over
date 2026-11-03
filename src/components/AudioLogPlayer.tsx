import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  Play,
  Pause,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  ArrowUpLeft,
  ArrowDownRight,
  Loader2,
} from 'lucide-react';
import { AudioRecordingItem } from '../data/portfolioData';
import { useAudioCoordinator } from '../context/AudioCoordinatorContext';

interface AudioLogPlayerProps {
  recording: AudioRecordingItem;
  logNumber: string;
  prevLog?: { id: string; code: string; title: string } | null;
  nextLog?: { id: string; code: string; title: string } | null;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const totalSecs = Math.floor(seconds);
  const mins = Math.floor(totalSecs / 60);
  const secs = totalSecs % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

const LOG_WAVEFORM_PATTERN = [
  24, 38, 52, 32, 68, 84, 56, 40, 62, 76, 48, 34, 72, 92, 64, 44, 58, 80, 50,
  36, 66, 74, 46, 30, 54, 70, 42, 60, 82, 52, 38, 64, 48, 32, 50, 40, 28, 44,
];

/**
 * Editorial Vertical Timeline Chapter Entry & Real HTML5 Audio Player.
 * - Connects to actual MP3 files (/assets/audio/log-001.mp3 through /assets/audio/log-005.mp3).
 * - Registers with AudioCoordinatorContext so starting any log synchronously pauses
 *   any previously playing log or intro.mp3.
 * - Supports mobile browser playback (playsInline, mobile-safe seek queueing),
 *   accurate duration display, and explicit missing-file reporting with exact filename and path.
 */
export function AudioLogPlayer({
  recording,
  logNumber,
  prevLog,
  nextLog,
}: AudioLogPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const pendingSeekRef = useRef<number | null>(null);
  const {
    activeTrackId,
    registerAudio,
    requestPlayback,
    stopPlayback,
    isSimulatingProd,
  } = useAudioCoordinator();

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isBuffering, setIsBuffering] = useState(false);
  const [mediaMissingOrError, setMediaMissingOrError] = useState(false);
  // Transcripts are visible by default
  const [transcriptVisible, setTranscriptVisible] = useState(true);
  // Optional personal photograph state
  const [photoLoaded, setPhotoLoaded] = useState(false);
  const [photoMissing, setPhotoMissing] = useState(false);

  const isDevMode = import.meta.env.DEV && !isSimulatingProd;

  // Register this <audio> element with the global single-playback coordinator
  const setAudioElementRef = useCallback(
    (el: HTMLAudioElement | null) => {
      audioRef.current = el;
      registerAudio(recording.id, el);
    },
    [recording.id, registerAudio]
  );

  // Verify actual audio file existence and read cached metadata on mount
  useEffect(() => {
    let isMounted = true;
    const audio = audioRef.current;

    if (
      audio &&
      audio.readyState >= 1 &&
      Number.isFinite(audio.duration) &&
      audio.duration > 0
    ) {
      setDuration(audio.duration);
      setMediaMissingOrError(false);
    }

    fetch(recording.audioSrc, { method: 'HEAD' })
      .then((res) => {
        if (!isMounted) return;
        const contentType = res.headers.get('content-type') || '';
        if (!res.ok || contentType.includes('text/html')) {
          setMediaMissingOrError(true);
          setIsPlaying(false);
        }
      })
      .catch(() => {
        if (!isMounted) return;
        setMediaMissingOrError(true);
        setIsPlaying(false);
      });

    return () => {
      isMounted = false;
    };
  }, [recording.audioSrc]);

  // Keep local state synced if another track starts playing
  useEffect(() => {
    if (activeTrackId !== recording.id && isPlaying) {
      if (audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause();
      }
      setIsPlaying(false);
    }
  }, [activeTrackId, recording.id, isPlaying]);

  const handleTogglePlay = async () => {
    const audio = audioRef.current;
    if (!audio || mediaMissingOrError) return;

    if (isPlaying || !audio.paused) {
      audio.pause();
      setIsPlaying(false);
      stopPlayback(recording.id);
      return;
    }

    if (audio.error) {
      setIsPlaying(false);
      setIsBuffering(false);
      setMediaMissingOrError(true);
      stopPlayback(recording.id);
      return;
    }

    // Synchronously pause any other playing log or intro.mp3 before starting this track
    requestPlayback(recording.id);
    setIsBuffering(true);

    try {
      await audio.play();
      setIsPlaying(true);
      setIsBuffering(false);
      setMediaMissingOrError(false);
    } catch {
      setIsPlaying(false);
      setIsBuffering(false);
      if (audio.error) {
        setMediaMissingOrError(true);
      }
      stopPlayback(recording.id);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = Number(e.target.value);
    setCurrentTime(newTime);
    const audio = audioRef.current;
    if (!audio || mediaMissingOrError) return;

    if (audio.readyState >= 1 && Number.isFinite(audio.duration)) {
      audio.currentTime = newTime;
      pendingSeekRef.current = null;
    } else {
      pendingSeekRef.current = newTime;
      audio.load();
    }
  };

  const progressRatio = duration > 0 ? Math.min(1, currentTime / duration) : 0;
  const exactFilename = recording.audioSrc.split('/').pop() || recording.audioSrc;

  return (
    <article
      id={`chapter-${recording.id}`}
      aria-labelledby={`heading-${recording.id}`}
      className="relative pl-7 sm:pl-12 pb-16 sm:pb-20 last:pb-6 scroll-mt-28 group"
    >
      {/* Editorial Vertical Timeline Spine Line */}
      <div
        aria-hidden="true"
        className="absolute left-[7px] sm:left-[11px] top-2 bottom-0 w-px bg-[#778568]/35 group-last:bg-gradient-to-b group-last:from-[#778568]/35 group-last:to-transparent"
      />

      {/* Timeline Waypoint Marker */}
      <div
        aria-hidden="true"
        className={`absolute left-0 sm:left-1 top-2 w-4 h-4 rounded-full border transition-colors duration-200 flex items-center justify-center ${
          isPlaying
            ? 'bg-[#C38A42] border-[#E7E6D9] shadow-[0_0_12px_rgba(195,138,66,0.5)]'
            : 'bg-[#111614] border-[#C38A42]/80 group-hover:border-[#C38A42]'
        }`}
      >
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            isPlaying ? 'bg-[#111614]' : 'bg-[#C38A42]'
          }`}
        />
      </div>

      {/* Native HTML5 <audio> element — preload metadata, playsInline, no autoplay */}
      <audio
        ref={setAudioElementRef}
        src={recording.audioSrc}
        preload="metadata"
        playsInline
        onLoadedMetadata={(e) => {
          const el = e.currentTarget;
          if (Number.isFinite(el.duration) && el.duration > 0) {
            setDuration(el.duration);
            setMediaMissingOrError(false);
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
            setMediaMissingOrError(false);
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
          stopPlayback(recording.id);
        }}
        onError={() => {
          setIsBuffering(false);
          setMediaMissingOrError(true);
          setIsPlaying(false);
          stopPlayback(recording.id);
        }}
      />

      {/* Chapter Card Container */}
      <div
        className={`border transition-colors duration-200 p-6 sm:p-8 lg:p-10 ${
          isPlaying
            ? 'bg-[#252F28]/60 border-[#C38A42]/65'
            : 'bg-[#252F28]/35 border-[#778568]/35 hover:border-[#778568]/55'
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT COLUMN (4 Cols): Prominent Log Number, Title, Introductory Label & Optional Associated Photograph */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-baseline justify-between lg:justify-start gap-4 pb-3 border-b border-[#778568]/25">
              <span className="font-serif italic text-5xl sm:text-6xl text-[#C38A42] leading-none select-none">
                {logNumber}
              </span>
              <div className="space-y-0.5 text-right lg:text-left">
                <div className="font-mono text-[11px] tracking-[0.16em] text-[#C38A42]">
                  {recording.code}
                </div>
                {recording.timelinePosition && (
                  <div className="font-mono text-[11px] text-[#A9AA9D]">
                    {recording.timelinePosition}
                  </div>
                )}
              </div>
            </div>

            {/* Chapter Title */}
            <h3
              id={`heading-${recording.id}`}
              className="font-serif text-2xl sm:text-3xl text-[#E7E6D9] leading-[1.15]"
            >
              {recording.title}
            </h3>

            {/* Short Introductory Label */}
            <p className="font-sans text-sm text-[#A9AA9D] leading-relaxed">
              {recording.subtitle}
            </p>

            {/* Technical Source Metadata */}
            <div className="pt-2 font-mono text-[11px] text-[#778568] flex flex-wrap items-center gap-2">
              <span>{recording.recordedContext}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums text-[#A9AA9D]">
                {formatTime(duration)}
              </span>
            </div>

            {/* Associated Photograph (Rendered when available; hidden cleanly if not supplied) */}
            {recording.photoSrc && !photoMissing && (
              <figure
                className={`mt-4 bg-[#111614] border border-[#778568]/35 overflow-hidden ${
                  photoLoaded ? 'block' : 'hidden'
                }`}
              >
                <img
                  src={recording.photoSrc}
                  alt={recording.photoCaption || recording.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onLoad={() => setPhotoLoaded(true)}
                  onError={() => {
                    setPhotoMissing(true);
                    setPhotoLoaded(false);
                  }}
                  className="w-full h-auto object-cover"
                />
                {recording.photoCaption && (
                  <figcaption className="px-3.5 py-2.5 font-sans text-xs text-[#A9AA9D] border-t border-[#778568]/25">
                    {recording.photoCaption}
                  </figcaption>
                )}
              </figure>
            )}

            {isDevMode && recording.photoSrc && photoMissing && (
              <div className="pt-2 font-mono text-[10px] text-[#778568]">
                Optional Photo Slot: <code>public{recording.photoSrc}</code>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN (8 Cols): Real HTML Audio Player + Full Verbatim Transcript + Prev/Next Navigation */}
          <div className="lg:col-span-8 space-y-6">
            {/* Physical Audio Console */}
            <div className="relative bg-[#111614] border border-[#778568]/45 p-4 sm:p-5 overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-5 bottom-2.5 h-9 flex items-end justify-between gap-1 opacity-20"
              >
                {LOG_WAVEFORM_PATTERN.map((heightPct, i) => {
                  const barRatio = i / LOG_WAVEFORM_PATTERN.length;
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

              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-4">
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  disabled={mediaMissingOrError}
                  aria-label={
                    isPlaying
                      ? `Pause ${recording.title}`
                      : `Play ${recording.title}`
                  }
                  className={`inline-flex items-center justify-center gap-2.5 px-5 py-2.5 text-xs font-sans font-semibold tracking-wider border transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-[#C38A42] focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${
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
                      <span>PAUSE LOG {logNumber}</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>PLAY LOG {logNumber}</span>
                    </>
                  )}
                </button>

                <div className="flex-1 flex flex-col gap-1">
                  <label htmlFor={`seek-${recording.id}`} className="sr-only">
                    Seek playback position for {recording.title}
                  </label>
                  <input
                    id={`seek-${recording.id}`}
                    type="range"
                    min={0}
                    max={duration > 0 ? duration : 100}
                    step={0.1}
                    value={duration > 0 ? currentTime : 0}
                    onChange={handleSeek}
                    disabled={mediaMissingOrError}
                    className="w-full flight-scrubber disabled:opacity-50"
                  />
                  <div className="flex items-center justify-between font-mono text-[11px] tabular-nums text-[#A9AA9D]">
                    <span>
                      {mediaMissingOrError ? (
                        <span className="text-[#C38A42]">ERROR · FILE MISSING</span>
                      ) : isBuffering ? (
                        <span>BUFFERING...</span>
                      ) : isPlaying ? (
                        <span className="text-[#C38A42]">
                          PLAYING · {formatTime(currentTime)}
                        </span>
                      ) : (
                        <span>ELAPSED · {formatTime(currentTime)}</span>
                      )}
                    </span>
                    <span className="text-[#E7E6D9]">
                      TOTAL {formatTime(duration)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Explicit Missing File Error State (Shows exact filename and expected path) */}
            {mediaMissingOrError && (
              <div
                role="alert"
                className="px-4 py-3 bg-[#111614] border border-[#C38A42]/60 flex items-start gap-2.5 text-xs font-sans text-[#E7E6D9]"
              >
                <AlertCircle className="w-4 h-4 text-[#C38A42] shrink-0 mt-0.5" />
                <div>
                  <strong className="font-mono text-[#C38A42]">
                    MISSING AUDIO FILE ({exactFilename}):
                  </strong>{' '}
                  Could not find <code className="font-mono">{exactFilename}</code> at expected path{' '}
                  <code className="font-mono text-[#C38A42]">
                    public{recording.audioSrc}
                  </code>{' '}
                  (served at <code className="font-mono">{recording.audioSrc}</code>).
                </div>
              </div>
            )}

            {/* Full Written Transcript Panel (Visible by Default) */}
            <div className="bg-[#111614]/65 border border-[#778568]/30 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4 pb-3 mb-4 border-b border-[#778568]/25">
                <span className="font-mono text-[11px] text-[#A9AA9D] tracking-[0.14em]">
                  VERBATIM WRITTEN TRANSCRIPT · LOG {logNumber}
                </span>
                <button
                  type="button"
                  onClick={() => setTranscriptVisible((prev) => !prev)}
                  aria-expanded={transcriptVisible}
                  aria-controls={`transcript-${recording.id}`}
                  className="inline-flex items-center gap-1.5 text-xs font-sans font-medium text-[#C38A42] hover:underline focus-visible:outline-2 focus-visible:outline-[#C38A42] focus-visible:outline-offset-2"
                >
                  <span>
                    {transcriptVisible ? 'Collapse Transcript' : 'Show Transcript'}
                  </span>
                  {transcriptVisible ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {transcriptVisible && (
                <div
                  id={`transcript-${recording.id}`}
                  className="space-y-3.5 font-sans text-sm sm:text-[15px] text-[#E7E6D9]/90 leading-[1.78] max-w-[66ch]"
                >
                  {recording.transcript.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              )}
            </div>

            {/* Previous Log and Next Log Navigation */}
            <div className="pt-4 border-t border-[#778568]/25 flex flex-wrap items-center justify-between gap-3">
              {prevLog ? (
                <a
                  href={`#chapter-${prevLog.id}`}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-sans font-medium text-[#A9AA9D] hover:text-[#C38A42] bg-[#111614]/80 border border-[#778568]/35 hover:border-[#C38A42]/60 transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42]"
                >
                  <ArrowUpLeft className="w-3.5 h-3.5 text-[#C38A42]" />
                  <span>Previous: {prevLog.title.split('—')[0].trim()}</span>
                </a>
              ) : (
                <span className="font-mono text-[11px] text-[#778568]">
                  START OF FLIGHT RECORDER · LOG 001
                </span>
              )}

              {nextLog ? (
                <a
                  href={`#chapter-${nextLog.id}`}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-sans font-medium text-[#E7E6D9] hover:text-[#C38A42] bg-[#111614]/80 border border-[#778568]/35 hover:border-[#C38A42]/60 transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42]"
                >
                  <span>Next: {nextLog.title.split('—')[0].trim()}</span>
                  <ArrowDownRight className="w-3.5 h-3.5 text-[#C38A42]" />
                </a>
              ) : (
                <a
                  href="#the-operator"
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-sans font-medium text-[#C38A42] hover:text-[#E7E6D9] bg-[#111614]/80 border border-[#C38A42]/50 transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42]"
                >
                  <span>Proceed to Section 03 · The Operator</span>
                  <ArrowDownRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
