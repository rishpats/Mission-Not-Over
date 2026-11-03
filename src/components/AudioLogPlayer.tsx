import React, { useRef, useState, useEffect } from 'react';
import { Play, Pause, Volume2, ChevronDown, ChevronUp, AlertCircle } from 'lucide-react';
import { AudioRecordingItem } from '../data/portfolioData';
import { useAudioCoordinator } from '../context/AudioCoordinatorContext';

interface AudioLogPlayerProps {
  recording: AudioRecordingItem;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Reusable Audio Player with Default-Visible Transcript.
 * Rules enforced:
 * - Only one recording plays at a time across the entire portfolio.
 * - Never autoplays.
 * - Play/Pause, seeking, duration, and missing-file/error states work cleanly.
 * - Transcripts are visible by default.
 */
export function AudioLogPlayer({ recording }: AudioLogPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { activeTrackId, requestPlayback, stopPlayback, isSimulatingProd } = useAudioCoordinator();

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [mediaMissingOrError, setMediaMissingOrError] = useState(false);
  // Transcripts MUST be visible by default per user specification
  const [transcriptVisible, setTranscriptVisible] = useState(true);

  const isDevMode = import.meta.env.DEV && !isSimulatingProd;

  // Pause this player if another player becomes active
  useEffect(() => {
    if (activeTrackId !== recording.id && isPlaying) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      setIsPlaying(false);
    }
  }, [activeTrackId, recording.id, isPlaying]);

  const handleTogglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      stopPlayback(recording.id);
      return;
    }

    // Coordinate single active playback before playing
    requestPlayback(recording.id);

    try {
      await audio.play();
      setIsPlaying(true);
      setMediaMissingOrError(false);
    } catch {
      setIsPlaying(false);
      setMediaMissingOrError(true);
      stopPlayback(recording.id);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = Number(e.target.value);
    setCurrentTime(newTime);
    if (audioRef.current && Number.isFinite(audioRef.current.duration)) {
      audioRef.current.currentTime = newTime;
    }
  };

  return (
    <article className="bg-[#252F28]/60 border border-[#778568]/35 rounded-sm p-5 sm:p-6">
      {/* Hidden native audio element — preload metadata, no autoplay */}
      <audio
        ref={audioRef}
        src={recording.audioSrc}
        preload="metadata"
        onLoadedMetadata={(e) => {
          const el = e.currentTarget;
          if (Number.isFinite(el.duration)) {
            setDuration(el.duration);
            setMediaMissingOrError(false);
          }
        }}
        onTimeUpdate={(e) => {
          setCurrentTime(e.currentTarget.currentTime);
        }}
        onEnded={() => {
          setIsPlaying(false);
          setCurrentTime(0);
          stopPlayback(recording.id);
        }}
        onError={() => {
          setMediaMissingOrError(true);
          setIsPlaying(false);
        }}
      />

      {/* Header Metadata */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="font-mono text-xs text-[#C38A42] tracking-wider">
          {recording.code}
        </div>
        <div className="font-mono text-xs text-[#A9AA9D]">
          {recording.recordedContext}
        </div>
      </div>

      <h3 className="font-serif text-xl sm:text-2xl text-[#E7E6D9] mb-1">
        {recording.title}
      </h3>
      <p className="text-sm text-[#A9AA9D] mb-5">{recording.subtitle}</p>

      {/* Audio Controls Bar */}
      <div className="bg-[#111614] border border-[#778568]/30 rounded-sm p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center gap-4">
        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={isPlaying ? `Pause ${recording.title}` : `Play ${recording.title}`}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-mono font-medium bg-[#C38A42] text-[#111614] hover:bg-[#d49b52] transition-colors rounded-sm shrink-0 focus-visible:outline-2 focus-visible:outline-[#E7E6D9] focus-visible:outline-offset-2"
        >
          {isPlaying ? (
            <>
              <Pause className="w-3.5 h-3.5 fill-current" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Play Audio</span>
            </>
          )}
        </button>

        {/* Seek Bar & Time Readout */}
        <div className="flex-1 flex items-center gap-3">
          <Volume2 className="w-4 h-4 text-[#A9AA9D] shrink-0 hidden sm:block" />
          <label htmlFor={`seek-${recording.id}`} className="sr-only">
            Seek time for {recording.title}
          </label>
          <input
            id={`seek-${recording.id}`}
            type="range"
            min={0}
            max={duration > 0 ? duration : 100}
            step={0.1}
            value={duration > 0 ? currentTime : 0}
            onChange={handleSeek}
            disabled={duration === 0}
            className="w-full flight-scrubber disabled:opacity-50"
          />
          <div className="font-mono text-xs tabular-nums text-[#E7E6D9] shrink-0">
            {formatTime(currentTime)} / {formatTime(duration)}
          </div>
        </div>
      </div>

      {/* Graceful Missing Asset Notice (never breaks layout) */}
      {mediaMissingOrError && (
        <div
          role="status"
          className="mt-3 px-3.5 py-2.5 bg-[#111614]/90 border border-[#778568]/40 rounded-sm flex items-start gap-2.5 text-xs text-[#A9AA9D]"
        >
          <AlertCircle className="w-4 h-4 text-[#C38A42] shrink-0 mt-0.5" />
          <div>
            {isDevMode ? (
              <span>
                <strong className="text-[#E7E6D9] font-mono">DEV PLACEHOLDER:</strong> Local audio file not detected yet. Place your MP3 at{' '}
                <code className="text-[#C38A42] font-mono">public{recording.audioSrc}</code> to enable playback.
              </span>
            ) : (
              <span>
                Audio stream currently offline. Full verbatim transcript is available below.
              </span>
            )}
          </div>
        </div>
      )}

      {/* Transcript Header + Toggle (Visible by default) */}
      <div className="mt-5 pt-4 border-t border-[#778568]/25">
        <div className="flex items-center justify-between gap-4 mb-3">
          <span className="font-mono text-xs text-[#A9AA9D] tracking-wider">
            VERBATIM TRANSCRIPT · VISIBLE BY DEFAULT
          </span>
          <button
            type="button"
            onClick={() => setTranscriptVisible((prev) => !prev)}
            aria-expanded={transcriptVisible}
            aria-controls={`transcript-${recording.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#C38A42] hover:underline focus-visible:outline-2 focus-visible:outline-[#C38A42] focus-visible:outline-offset-2"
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
            id={`transcript-${recording.id}`}
            className="bg-[#111614]/70 border border-[#778568]/20 rounded-sm p-4 space-y-3 text-sm text-[#E7E6D9]/90 leading-relaxed max-w-[68ch]"
          >
            {recording.transcript.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
