import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Play, Pause, Volume2, VolumeX, Power, SlidersHorizontal, X } from 'lucide-react';
import { SOUNDTRACK_DATA } from '../data/portfolioData';
import { useAudioCoordinator } from '../context/AudioCoordinatorContext';

const SESSION_STORAGE_KEY = 'flight_recorder_soundtrack_prefs_v1';

interface StoredSoundtrackPrefs {
  volume: number;
  isMuted: boolean;
}

function loadSessionPrefs(): StoredSoundtrackPrefs {
  try {
    const raw = sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) {
      return { volume: SOUNDTRACK_DATA.defaultVolume, isMuted: false };
    }
    const parsed = JSON.parse(raw) as Partial<StoredSoundtrackPrefs>;
    const volume =
      typeof parsed.volume === 'number' && parsed.volume >= 0 && parsed.volume <= 1
        ? parsed.volume
        : SOUNDTRACK_DATA.defaultVolume;
    const isMuted = Boolean(parsed.isMuted);
    return { volume, isMuted };
  } catch {
    return { volume: SOUNDTRACK_DATA.defaultVolume, isMuted: false };
  }
}

function saveSessionPrefs(prefs: StoredSoundtrackPrefs) {
  try {
    sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota or private mode errors
  }
}

export function MissionSoundtrackControl() {
  const { activeTrackId, registerAudio, requestPlayback, stopPlayback } = useAudioCoordinator();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Starts OFF on initial website load (never autoplays)
  const [isEnabled, setIsEnabled] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(() => loadSessionPrefs().volume);
  const [isMuted, setIsMuted] = useState<boolean>(() => loadSessionPrefs().isMuted);
  const [consoleOpen, setConsoleOpen] = useState<boolean>(false);
  const [loadError, setLoadError] = useState<boolean>(false);

  // Register soundtrack audio element with global coordinator
  useEffect(() => {
    const el = audioRef.current;
    registerAudio(SOUNDTRACK_DATA.id, el);
    if (el) {
      el.volume = volume;
      el.muted = isMuted;
    }
    return () => {
      registerAudio(SOUNDTRACK_DATA.id, null);
    };
  }, [registerAudio]);

  // Sync volume & mute state to <audio> element and sessionStorage
  useEffect(() => {
    const el = audioRef.current;
    if (el) {
      el.volume = volume;
      el.muted = isMuted;
    }
    saveSessionPrefs({ volume, isMuted });
  }, [volume, isMuted]);

  // If another audio log or video takes priority in AudioCoordinatorContext,
  // ensure our local state reflects PAUSED and never auto-resumes when the other clip ends.
  useEffect(() => {
    if (activeTrackId !== null && activeTrackId !== SOUNDTRACK_DATA.id && isPlaying) {
      const el = audioRef.current;
      if (el && !el.paused) {
        el.pause();
      }
      setIsPlaying(false);
    }
  }, [activeTrackId, isPlaying]);

  // Close console popover on outside click or Escape key
  useEffect(() => {
    if (!consoleOpen) return;

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setConsoleOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setConsoleOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [consoleOpen]);

  const startSoundtrackPlayback = useCallback(async () => {
    const el = audioRef.current;
    if (!el || loadError) return;

    try {
      requestPlayback(SOUNDTRACK_DATA.id);
      el.volume = volume;
      el.muted = isMuted;
      await el.play();
      setIsEnabled(true);
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      stopPlayback(SOUNDTRACK_DATA.id);
    }
  }, [isMuted, loadError, requestPlayback, stopPlayback, volume]);

  const pauseSoundtrackPlayback = useCallback(() => {
    const el = audioRef.current;
    if (el && !el.paused) {
      el.pause();
    }
    setIsPlaying(false);
    stopPlayback(SOUNDTRACK_DATA.id);
  }, [stopPlayback]);

  const handleToggleEnable = useCallback(() => {
    if (isEnabled) {
      // Disable channel completely
      const el = audioRef.current;
      if (el) {
        el.pause();
        el.currentTime = 0;
      }
      setIsEnabled(false);
      setIsPlaying(false);
      stopPlayback(SOUNDTRACK_DATA.id);
    } else {
      // Enable channel and begin ambient playback at configured volume
      void startSoundtrackPlayback();
    }
  }, [isEnabled, startSoundtrackPlayback, stopPlayback]);

  const handleTogglePlayPause = useCallback(() => {
    if (isPlaying) {
      pauseSoundtrackPlayback();
    } else {
      void startSoundtrackPlayback();
    }
  }, [isPlaying, pauseSoundtrackPlayback, startSoundtrackPlayback]);

  const handleToggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const handleVolumeChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const nextPercent = Number(e.target.value);
      const nextVol = Math.max(0, Math.min(1, nextPercent / 100));
      setVolume(nextVol);
      if (nextVol > 0 && isMuted) {
        setIsMuted(false);
      }
    },
    [isMuted]
  );

  // Derive exact status text required by specification
  const channelStatusText = !isEnabled
    ? 'AMBIENT CHANNEL · OFF'
    : isPlaying
    ? 'AMBIENT CHANNEL · PLAYING'
    : 'AMBIENT CHANNEL · PAUSED';

  const shortStatusText = !isEnabled ? 'OFF' : isPlaying ? 'PLAYING' : 'PAUSED';
  const volumePercentage = Math.round(volume * 100);

  return (
    <div ref={containerRef} className="relative flex items-center">
      {/* Hidden HTML5 Audio Element — loop enabled, no standalone download */}
      <audio
        ref={audioRef}
        src={SOUNDTRACK_DATA.audioSrc}
        loop
        preload="metadata"
        playsInline
        controlsList="nodownload"
        onPlay={() => setIsPlaying(true)}
        onPause={() => {
          setIsPlaying(false);
          stopPlayback(SOUNDTRACK_DATA.id);
        }}
        onError={() => {
          setLoadError(true);
          setIsPlaying(false);
          stopPlayback(SOUNDTRACK_DATA.id);
        }}
      />

      {/* Compact Top-Bar Aircraft Console Control Group */}
      <div className="inline-flex items-center bg-[#121614] border border-[#2A312C] hover:border-[#778568]/60 transition-colors">
        {/* Quick Play / Pause button directly on the header strip */}
        <button
          type="button"
          onClick={handleTogglePlayPause}
          disabled={loadError}
          aria-label={
            isPlaying
              ? 'Pause Mission Soundtrack'
              : 'Play Mission Soundtrack (Conquest of Eternity)'
          }
          title={
            isPlaying
              ? 'Pause Mission Soundtrack'
              : 'Play Mission Soundtrack (14% default ambient volume)'
          }
          className={`inline-flex items-center justify-center w-8 h-9 border-r border-[#2A312C] tactile-control focus-visible:outline-2 focus-visible:outline-[#C38A42] focus-visible:outline-offset-2 ${
            isPlaying
              ? 'bg-[#C38A42]/15 text-[#C38A42]'
              : 'text-[#9E9A90] hover:text-[#ECE8DE] hover:bg-[#181D1A]'
          }`}
        >
          {isPlaying ? (
            <Pause className="w-3.5 h-3.5 fill-current" />
          ) : (
            <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
          )}
        </button>

        {/* Main Console Popover Trigger */}
        <button
          type="button"
          onClick={() => setConsoleOpen((prev) => !prev)}
          aria-expanded={consoleOpen}
          aria-controls="mission-soundtrack-popover"
          aria-label={`Mission Soundtrack console — ${channelStatusText}`}
          className="inline-flex items-center gap-2 px-2.5 sm:px-3 h-9 text-left tactile-control focus-visible:outline-2 focus-visible:outline-[#C38A42] focus-visible:outline-offset-2"
        >
          {/* Status Indicator Dot */}
          <span
            aria-hidden="true"
            className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors ${
              isPlaying
                ? 'bg-[#C38A42] shadow-[0_0_6px_rgba(195,138,66,0.8)]'
                : isEnabled
                ? 'bg-[#778568]'
                : 'bg-[#5E5B53]'
            }`}
          />

          {/* Label & Status Readout */}
          <div className="flex flex-col justify-center leading-none">
            <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.14em] text-[#ECE8DE] font-medium whitespace-nowrap">
              <span className="hidden sm:inline">{SOUNDTRACK_DATA.label}</span>
              <span className="sm:hidden">SOUNDTRACK</span>
            </span>
            <span
              className={`font-mono text-[8px] sm:text-[9px] tracking-[0.12em] whitespace-nowrap mt-0.5 ${
                isPlaying
                  ? 'text-[#C38A42]'
                  : isEnabled
                  ? 'text-[#9E9A90]'
                  : 'text-[#5E5B53]'
              }`}
            >
              <span className="hidden xl:inline">{channelStatusText}</span>
              <span className="xl:hidden">CH · {shortStatusText}</span>
            </span>
          </div>

          <SlidersHorizontal
            className={`w-3 h-3 shrink-0 transition-colors ${
              consoleOpen ? 'text-[#C38A42]' : 'text-[#5E5B53]'
            }`}
          />
        </button>
      </div>

      {/* Expandable Aircraft Console Popover */}
      {consoleOpen && (
        <div
          id="mission-soundtrack-popover"
          role="dialog"
          aria-label="Mission Soundtrack Audio Console"
          className="absolute right-0 top-[calc(100%+0.5rem)] w-[300px] sm:w-[336px] bg-[#121614] border border-[#2A312C] shadow-[0_16px_40px_rgba(0,0,0,0.75)] p-4 z-50"
        >
          {/* Console Header */}
          <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#2A312C]">
            <div>
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className={`w-2 h-2 rounded-full ${
                    isPlaying
                      ? 'bg-[#C38A42]'
                      : isEnabled
                      ? 'bg-[#778568]'
                      : 'bg-[#5E5B53]'
                  }`}
                />
                <span className="font-mono text-[11px] tracking-[0.16em] text-[#ECE8DE] font-semibold">
                  {SOUNDTRACK_DATA.label}
                </span>
              </div>
              <p
                role="status"
                aria-live="polite"
                className={`font-mono text-[10px] tracking-[0.14em] mt-1 ${
                  isPlaying
                    ? 'text-[#C38A42]'
                    : isEnabled
                    ? 'text-[#9E9A90]'
                    : 'text-[#5E5B53]'
                }`}
              >
                {channelStatusText}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setConsoleOpen(false)}
              aria-label="Close Mission Soundtrack console"
              className="p-1 text-[#9E9A90] hover:text-[#ECE8DE] tactile-control focus-visible:outline-2 focus-visible:outline-[#C38A42]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Primary Controls: Enable/Disable + Play/Pause + Mute */}
          <div className="grid grid-cols-3 gap-2 my-3.5">
            {/* Enable / Disable */}
            <button
              type="button"
              onClick={handleToggleEnable}
              disabled={loadError}
              aria-pressed={isEnabled}
              className={`flex flex-col items-center justify-center gap-1 py-2.5 px-2 border font-mono text-[10px] tracking-[0.12em] tactile-control focus-visible:outline-2 focus-visible:outline-[#C38A42] ${
                isEnabled
                  ? 'bg-[#181D1A] border-[#C38A42]/70 text-[#ECE8DE]'
                  : 'bg-[#181D1A]/60 border-[#2A312C] text-[#9E9A90] hover:text-[#ECE8DE] hover:border-[#778568]/60'
              }`}
            >
              <Power
                className={`w-3.5 h-3.5 ${
                  isEnabled ? 'text-[#C38A42]' : 'text-[#5E5B53]'
                }`}
              />
              <span>{isEnabled ? 'ENABLED' : 'ENABLE'}</span>
            </button>

            {/* Play / Pause */}
            <button
              type="button"
              onClick={handleTogglePlayPause}
              disabled={loadError}
              className={`flex flex-col items-center justify-center gap-1 py-2.5 px-2 border font-mono text-[10px] tracking-[0.12em] tactile-control focus-visible:outline-2 focus-visible:outline-[#C38A42] ${
                isPlaying
                  ? 'bg-[#C38A42] border-[#C38A42] text-[#121614] font-semibold'
                  : 'bg-[#181D1A] border-[#2A312C] text-[#ECE8DE] hover:border-[#C38A42]'
              }`}
            >
              {isPlaying ? (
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

            {/* Mute / Unmute */}
            <button
              type="button"
              onClick={handleToggleMute}
              disabled={loadError}
              aria-pressed={isMuted}
              className={`flex flex-col items-center justify-center gap-1 py-2.5 px-2 border font-mono text-[10px] tracking-[0.12em] tactile-control focus-visible:outline-2 focus-visible:outline-[#C38A42] ${
                isMuted
                  ? 'bg-[#181D1A] border-[#C38A42]/70 text-[#C38A42]'
                  : 'bg-[#181D1A] border-[#2A312C] text-[#9E9A90] hover:text-[#ECE8DE] hover:border-[#778568]/60'
              }`}
            >
              {isMuted ? (
                <>
                  <VolumeX className="w-3.5 h-3.5" />
                  <span>MUTED</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>MUTE</span>
                </>
              )}
            </button>
          </div>

          {/* Volume Adjustment Slider */}
          <div className="bg-[#181D1A] border border-[#2A312C] p-3 mb-3">
            <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.12em] mb-2">
              <label htmlFor="mission-soundtrack-volume" className="text-[#9E9A90]">
                GAIN LEVEL
              </label>
              <div className="flex items-center gap-2">
                <span className="text-[#ECE8DE]">
                  {isMuted ? '0% (MUTED)' : `${volumePercentage}%`}
                </span>
                {volumePercentage !== 14 && (
                  <button
                    type="button"
                    onClick={() => {
                      setVolume(SOUNDTRACK_DATA.defaultVolume);
                      setIsMuted(false);
                    }}
                    className="text-[9px] text-[#C38A42] hover:underline focus-visible:outline-1 focus-visible:outline-[#C38A42]"
                  >
                    RESET 14%
                  </button>
                )}
              </div>
            </div>

            <input
              id="mission-soundtrack-volume"
              type="range"
              min={0}
              max={100}
              step={1}
              value={isMuted ? 0 : volumePercentage}
              onChange={handleVolumeChange}
              aria-label="Mission Soundtrack volume percentage"
              className="w-full h-1.5 bg-[#121614] accent-[#C38A42] cursor-pointer"
            />

            <div className="flex items-center justify-between font-mono text-[9px] text-[#5E5B53] tracking-[0.1em] mt-1.5">
              <span>0%</span>
              <span>14% NOMINAL</span>
              <span>100%</span>
            </div>
          </div>

          {/* Priority Rules & Track Attribution */}
          <div className="space-y-1.5 pt-2.5 border-t border-[#2A312C] font-mono text-[9px] tracking-[0.08em] text-[#9E9A90]">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#5E5B53]">TRACK</span>
              <span className="text-[#ECE8DE] text-right truncate">
                {SOUNDTRACK_DATA.trackTitle} · {SOUNDTRACK_DATA.creator}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#5E5B53]">LICENCE</span>
              <span className="text-[#9E9A90] text-right">
                {SOUNDTRACK_DATA.licenseName}
              </span>
            </div>
            <p className="text-[9px] text-[#5E5B53] leading-relaxed pt-1">
              Voice briefings, Flight Recorder logs, and video demos automatically pause this ambient channel.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
