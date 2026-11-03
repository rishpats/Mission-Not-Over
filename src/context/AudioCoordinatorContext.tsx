import React, { createContext, useContext, useState, useCallback } from 'react';

interface AudioCoordinatorContextType {
  activeTrackId: string | null;
  requestPlayback: (trackId: string) => void;
  stopPlayback: (trackId: string) => void;
  isSimulatingProd: boolean;
  setIsSimulatingProd: React.Dispatch<React.SetStateAction<boolean>>;
}

const AudioCoordinatorContext = createContext<AudioCoordinatorContextType>({
  activeTrackId: null,
  requestPlayback: () => {},
  stopPlayback: () => {},
  isSimulatingProd: false,
  setIsSimulatingProd: () => {},
});

/**
 * Ensures only one audio player (`intro.mp3` or any of the 5 personal logs)
 * can play at any given time across the entire application.
 * Also provides a preview toggle so the owner can test how empty optional
 * media slots behave in Development vs. Production builds.
 */
export function AudioCoordinatorProvider({ children }: { children: React.ReactNode }) {
  const [activeTrackId, setActiveTrackId] = useState<string | null>(null);
  const [isSimulatingProd, setIsSimulatingProd] = useState<boolean>(false);

  const requestPlayback = useCallback((trackId: string) => {
    setActiveTrackId(trackId);
  }, []);

  const stopPlayback = useCallback((trackId: string) => {
    setActiveTrackId((current) => (current === trackId ? null : current));
  }, []);

  return (
    <AudioCoordinatorContext.Provider
      value={{
        activeTrackId,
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
