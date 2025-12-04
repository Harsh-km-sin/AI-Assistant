import { useEffect, useRef, useState } from 'react';

export function useTextToSpeech() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const [voicesLoaded, setVoicesLoaded] = useState(false);
  const synthRef = useRef<SpeechSynthesis | null>(null);

  useEffect(() => {
    if ('speechSynthesis' in window) {
      setIsSupported(true);
      synthRef.current = window.speechSynthesis;

      // Load voices
      const loadVoices = () => {
        const voices = window.speechSynthesis.getVoices();
        if (voices.length > 0) {
          setVoicesLoaded(true);
        }
      };

      loadVoices();

      // Some browsers load voices asynchronously
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = loadVoices;
      }
    }

    return () => {
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, []);

  const speak = (text: string, onEnd?: () => void) => {
    if (!synthRef.current || !text || !isSupported) {
      if (onEnd) onEnd();
      return;
    }

    try {
      // Cancel any ongoing speech
      synthRef.current.cancel();

      // Clean the text to remove tables and complex content
      const cleanText = text.replace(/\[.*?\]/g, '').replace(/\|/g, ' ').trim();
      if (!cleanText) {
        if (onEnd) onEnd();
        return;
      }

      const utterance = new SpeechSynthesisUtterance(cleanText);

      // Get available voices
      const voices = synthRef.current.getVoices();
      if (voices.length > 0) {
        // Prefer English voice
        const englishVoice = voices.find(voice => voice.lang.startsWith('en'));
        if (englishVoice) {
          utterance.voice = englishVoice;
        }
      }

      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      utterance.volume = 1.0;
      utterance.lang = 'en-US';

      utterance.onstart = () => {
        setIsSpeaking(true);
      };

      utterance.onend = () => {
        setIsSpeaking(false);
        if (onEnd) onEnd();
      };

      utterance.onerror = (event) => {
        // Only log meaningful errors, ignore 'interrupted' and 'cancelled'
        if (event.error !== 'interrupted' && event.error !== 'canceled') {
          console.error('Speech synthesis error:', event.error);
        }
        setIsSpeaking(false);
        // Don't block - continue silently
        if (onEnd) onEnd();
      };

      // Small delay to ensure synthesis is ready
      setTimeout(() => {
        synthRef.current?.speak(utterance);
      }, 100);

    } catch (error) {
      console.error('TTS error:', error);
      setIsSpeaking(false);
      if (onEnd) onEnd();
    }
  };

  const stop = () => {
    if (synthRef.current) {
      synthRef.current.cancel();
      setIsSpeaking(false);
    }
  };

  return {
    speak,
    stop,
    isSpeaking,
    isSupported
  };
}