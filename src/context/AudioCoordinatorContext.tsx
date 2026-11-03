import React, { createContext, useContext, useState, useCallback, useRef } from 'react';

interface AudioCoordinatorContextType {
  activeTrackId: string | null;
  registerAudio: (trackId: string, element: HTMLMediaElement | null) => void;
  requestPlayback: (trackId: string) => void;
  stopPlayback: (trackId: string) => void;
  isSimulatingProd: boolean;
  setIsSimulatingProd: React.Dispatch<React.SetStateAction<boolean>>;
}

const AudioCoordinatorContext = createContext<AudioCoordinatorContextType>({
  activeTrackId: null,
  registerAudio: () => {},
  requestPlayback: () => {},
  stopPlayback: () => {},
  isSimulatingProd: false,
  setIsSimulatingProd: () => {},
});

/**
 * Coordinates all HTML5 <audio> and <video> elements across the application:
 * - Intro briefing (/assets/audio/intro.mp3)
 * - Log 001 to Log 005 (/assets/audio/log-001.mp3 .. log-005.mp3)
 * - BLAQ Water Instagram Reel (/assets/blaq-water/instagram-reels/reel-01.mp4)
 *
 * Synchronously pauses every other registered media element during the user click/tap
 * gesture before starting the newly requested recording.
 */
export function AudioCoordinatorProvider({ children }: { children: React.ReactNode }) {
  const [activeTrackId, setActiveTrackId] = useState<string | null>(null);
  const [isSimulatingProd, setIsSimulatingProd] = useState<boolean>(false);
  const audioRegistryRef = useRef<Map<string, HTMLMediaElement>>(new Map());

  const registerAudio = useCallback((trackId: string, element: HTMLMediaElement | null) => {
    if (element) {
      audioRegistryRef.current.set(trackId, element);
    } else {
      audioRegistryRef.current.delete(trackId);
    }
  }, []);

  const requestPlayback = useCallback((trackId: string) => {
    // Synchronously pause all other registered HTMLAudioElements
    audioRegistryRef.current.forEach((audioEl, registeredId) => {
      if (registeredId !== trackId && !audioEl.paused) {
        audioEl.pause();
      }
    });
    setActiveTrackId(trackId);
  }, []);

  const stopPlayback = useCallback((trackId: string) => {
    setActiveTrackId((current) => (current === trackId ? null : current));
  }, []);

  return (
    <AudioCoordinatorContext.Provider
      value={{
        activeTrackId,
        registerAudio,
        requestPlayback,
        stopPlayback,
        isSimulatingProd,
        setIsSimulatingProd,
      }}
    >
      {children}
    </AudioCoordinatorContext.Provider>
  );
}

export function useAudioCoordinator() {
  return useContext(AudioCoordinatorContext);
}
