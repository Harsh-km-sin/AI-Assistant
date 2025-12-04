import { useEffect, useRef, useCallback, useState, useMemo } from 'react';

export interface AudioManagerOptions {
  enabled?: boolean;
  transitionVolume?: number; // -25dB default
}

export function useAudioManager(options: AudioManagerOptions = {}) {
  const {
    enabled = true,
    transitionVolume = 0.056, // Approximately -25dB
  } = options;

  const audioContextRef = useRef<AudioContext | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Initialize Audio Context
  const initAudioContext = useCallback(() => {
    if (!enabled || audioContextRef.current) return;

    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      audioContextRef.current = new AudioContext();
      setIsInitialized(true);
    } catch (error) {
      console.warn('Web Audio API not supported:', error);
    }
  }, [enabled]);

  // Play Whoosh Transition (400-2000 Hz sweep)
  const playWhoosh = useCallback((type: 'up' | 'down' = 'up') => {
    if (!audioContextRef.current || !enabled || isMuted) return;

    const context = audioContextRef.current;
    const now = context.currentTime;
    const duration = 0.3;

    // Corporate-style smooth transition using filtered noise
    const bufferSize = context.sampleRate * duration;
    const noiseBuffer = context.createBuffer(1, bufferSize, context.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize); // Fade out
    }

    const noise = context.createBufferSource();
    noise.buffer = noiseBuffer;

    // Professional bandpass filter sweep
    const filter = context.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 8; // Narrow, focused sound

    const startFreq = type === 'up' ? 600 : 1400;
    const endFreq = type === 'up' ? 1400 : 600;

    filter.frequency.setValueAtTime(startFreq, now);
    filter.frequency.exponentialRampToValueAtTime(endFreq, now + duration);

    const gain = context.createGain();
    gain.gain.value = 0;
    gain.gain.setTargetAtTime(transitionVolume * 0.6, now, 0.015);
    gain.gain.setTargetAtTime(0, now + duration * 0.5, 0.08);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(context.destination);

    noise.start(now);
    noise.stop(now + duration);
  }, [transitionVolume, enabled, isMuted]);

  // Play Subtle Click (for button interactions)
  const playClick = useCallback(() => {
    if (!audioContextRef.current || !enabled || isMuted) return;

    const context = audioContextRef.current;
    const now = context.currentTime;

    // Corporate click: Deep, muted, professional
    const osc = context.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(280, now); // Deep tone
    osc.frequency.exponentialRampToValueAtTime(180, now + 0.04);

    // Add subtle harmonic
    const osc2 = context.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(560, now); // One octave higher
    osc2.frequency.exponentialRampToValueAtTime(360, now + 0.04);

    const gain = context.createGain();
    gain.gain.value = transitionVolume * 0.7;
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

    const gain2 = context.createGain();
    gain2.gain.value = transitionVolume * 0.3;
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

    // Subtle lowpass for warmth
    const filter = context.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 800;
    filter.Q.value = 0.5;

    osc.connect(gain);
    osc2.connect(gain2);
    gain.connect(filter);
    gain2.connect(filter);
    filter.connect(context.destination);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + 0.04);
    osc2.stop(now + 0.04);
  }, [transitionVolume, enabled, isMuted]);

  // Play Soft Chime (for voice assistant activation)
  const playChime = useCallback((type: 'start' | 'stop' = 'start') => {
    if (!audioContextRef.current || !enabled || isMuted) return;

    const context = audioContextRef.current;
    const now = context.currentTime;

    // Corporate notification tone - professional and understated
    if (type === 'start') {
      // Ascending professional tone (G4 -> B4)
      [392, 494].forEach((freq, index) => {
        const osc = context.createOscillator();
        osc.type = 'sine';
        osc.frequency.value = freq;

        const gain = context.createGain();
        gain.gain.value = 0;
        const startTime = now + index * 0.06;
        gain.gain.setTargetAtTime(transitionVolume * 1.2, startTime, 0.008);
        gain.gain.setTargetAtTime(0, startTime + 0.15, 0.06);

        // Professional lowpass filter
        const filter = context.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 2500;
        filter.Q.value = 1;

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(context.destination);

        osc.start(startTime);
        osc.stop(startTime + 0.3);
      });
    } else {
      // Descending professional tone (B4 -> G4)
      [494, 392].forEach((freq, index) => {
        const osc = context.createOscillator();
        osc.type = 'sine';
        osc.frequency.value = freq;

        const gain = context.createGain();
        gain.gain.value = 0;
        const startTime = now + index * 0.06;
        gain.gain.setTargetAtTime(transitionVolume * 1.2, startTime, 0.008);
        gain.gain.setTargetAtTime(0, startTime + 0.15, 0.06);

        // Professional lowpass filter
        const filter = context.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 2500;
        filter.Q.value = 1;

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(context.destination);

        osc.start(startTime);
        osc.stop(startTime + 0.3);
      });
    }
  }, [transitionVolume, enabled, isMuted]);

  // Play Ambient Swell (for screen transitions)
  const playSwell = useCallback(() => {
    if (!audioContextRef.current || !enabled || isMuted) return;

    const context = audioContextRef.current;
    const now = context.currentTime;
    const duration = 0.6;

    // Corporate swell: Deep, smooth, professional
    const osc = context.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = 220; // Deep A3

    // Add subtle harmonic richness
    const osc2 = context.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.value = 330; // E4

    const gain = context.createGain();
    gain.gain.value = 0;
    gain.gain.setTargetAtTime(transitionVolume * 0.5, now, 0.15);
    gain.gain.setTargetAtTime(0, now + duration * 0.4, 0.2);

    const gain2 = context.createGain();
    gain2.gain.value = 0;
    gain2.gain.setTargetAtTime(transitionVolume * 0.3, now + 0.05, 0.15);
    gain2.gain.setTargetAtTime(0, now + duration * 0.4, 0.2);

    // Professional filter sweep - subtle movement
    const filter = context.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(300, now);
    filter.frequency.exponentialRampToValueAtTime(900, now + duration);
    filter.Q.value = 2;

    osc.connect(gain);
    osc2.connect(gain2);
    gain.connect(filter);
    gain2.connect(filter);
    filter.connect(context.destination);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + duration);
    osc2.stop(now + duration);
  }, [transitionVolume, enabled, isMuted]);

  // Play Hover Sound (for menu item hovers)
  const playHover = useCallback(() => {
    if (!audioContextRef.current || !enabled || isMuted) return;

    const context = audioContextRef.current;
    const now = context.currentTime;

    // Subtle corporate hover: Very brief, soft tone
    const osc = context.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = 440; // A4

    const gain = context.createGain();
    gain.gain.value = 0;
    gain.gain.setTargetAtTime(transitionVolume * 0.4, now, 0.005);
    gain.gain.setTargetAtTime(0, now + 0.02, 0.01);

    // Soft lowpass filter
    const filter = context.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1200;
    filter.Q.value = 0.5;

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(context.destination);

    osc.start(now);
    osc.stop(now + 0.03);
  }, [transitionVolume, enabled, isMuted]);

  // Toggle mute state
  const toggleMute = useCallback(() => {
    setIsMuted(prev => !prev);
  }, []);

  // Initialize on first user interaction
  useEffect(() => {
    const handleFirstInteraction = () => {
      if (!isInitialized) {
        initAudioContext();
      }
    };

    document.addEventListener('click', handleFirstInteraction, { once: true });
    document.addEventListener('touchstart', handleFirstInteraction, { once: true });
    document.addEventListener('keydown', handleFirstInteraction, { once: true });

    return () => {
      document.removeEventListener('click', handleFirstInteraction);
      document.removeEventListener('touchstart', handleFirstInteraction);
      document.removeEventListener('keydown', handleFirstInteraction);
    };
  }, [initAudioContext, isInitialized]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close();
        audioContextRef.current = null;
      }
    };
  }, []);

  return useMemo(() => ({
    playWhoosh,
    playClick,
    playChime,
    playSwell,
    playHover,
    isInitialized,
    isMuted,
    toggleMute,
  }), [
    playWhoosh,
    playClick,
    playChime,
    playSwell,
    playHover,
    isInitialized,
    isMuted,
    toggleMute,
  ]);
}