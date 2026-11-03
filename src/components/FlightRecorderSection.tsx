import React from 'react';
import { FLIGHT_RECORDER_LOGS } from '../data/portfolioData';
import { SectionShell } from './SectionShell';
import { AudioLogPlayer } from './AudioLogPlayer';
import { useAudioCoordinator } from '../context/AudioCoordinatorContext';

/**
 * 02. THE FLIGHT RECORDER — Editorial Vertical Timeline of Five Personal Chapters
 * - LOG 001 — THE PERSON I GREW UP WATCHING
 * - LOG 002 — THE DREAM
 * - LOG 003 — THE REJECTION
 * - LOG 004 — THE DEBRIEF
 * - LOG 005 — A DIFFERENT MISSION
 */
export function FlightRecorderSection() {
  const { activeTrackId } = useAudioCoordinator();

  return (
    <SectionShell
      id="flight-recorder"
      index="02"
      title="THE FLIGHT RECORDER"
      subtitle="Five sequential personal audio chapters documenting origin, ambition, setback, recalibration, and the mission ahead."
      technicalAnnotation="PERSONAL NARRATIVE · LOGS 001–005"
    >
      {/* Quick Chapter Timeline Index Bar */}
      <nav
        aria-label="Flight Recorder Chapters"
        className="mb-14 bg-[#252F28]/35 border border-[#778568]/35 p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3.5 border-b border-[#778568]/25 font-mono text-[11px] text-[#A9AA9D] tracking-[0.14em]">
          <span>RECORDER CHAPTER INDEX · JUMP TO ENTRY</span>
          <span>SINGLE-CHANNEL AUDIO BUS ACTIVE</span>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {FLIGHT_RECORDER_LOGS.map((log, idx) => {
            const logNum = String(idx + 1).padStart(3, '0');
            const isPlayingThisLog = activeTrackId === log.id;
            const shortTitle =
              log.title.split('—')[1]?.trim() || log.title;

            return (
              <li key={log.id}>
                <a
                  href={`#chapter-${log.id}`}
                  className={`flex flex-col justify-between h-full p-3 border transition-colors focus-visible:outline-2 focus-visible:outline-[#C38A42] ${
                    isPlayingThisLog
                      ? 'bg-[#C38A42] text-[#111614] border-[#C38A42]'
                      : 'bg-[#111614]/80 hover:bg-[#252F28]/80 text-[#E7E6D9] border-[#778568]/30 hover:border-[#C38A42]/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span
                      className={`font-mono text-[10px] tracking-[0.16em] ${
                        isPlayingThisLog ? 'text-[#111614]' : 'text-[#C38A42]'
                      }`}
                    >
                      LOG {logNum}
                    </span>
                    {isPlayingThisLog && (
                      <span className="font-mono text-[9px] tracking-wider uppercase font-semibold">
                        PLAYING
                      </span>
                    )}
                  </div>
                  <span className="font-sans text-xs font-semibold leading-snug line-clamp-1">
                    {shortTitle}
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Editorial Vertical Timeline of Five Chapters */}
      <div className="relative">
        {FLIGHT_RECORDER_LOGS.map((log, idx) => {
          const prevLog = idx > 0 ? FLIGHT_RECORDER_LOGS[idx - 1] : null;
          const nextLog =
            idx < FLIGHT_RECORDER_LOGS.length - 1
              ? FLIGHT_RECORDER_LOGS[idx + 1]
              : null;

          return (
            <AudioLogPlayer
              key={log.id}
              recording={log}
              logNumber={String(idx + 1).padStart(3, '0')}
              prevLog={prevLog}
              nextLog={nextLog}
            />
          );
        })}
      </div>
    </SectionShell>
  );
}
