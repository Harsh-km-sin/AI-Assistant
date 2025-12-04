import React, { createContext, useContext, ReactNode } from 'react';

interface AudioContextType {
  playClick: () => void;
  playHover: () => void;
  playWhoosh: (type?: 'up' | 'down') => void;
  playChime: (type?: 'start' | 'stop') => void;
  playSwell: () => void;
  isInitialized: boolean;
  isMuted: boolean;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export function AudioProvider({ children, value }: { children: ReactNode; value: AudioContextType }) {
  return <AudioContext.Provider value={value}>{children}</AudioContext.Provider>;
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
}
