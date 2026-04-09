'use client';

import { useRef, useState, useCallback } from 'react';

interface UseAudioReturn {
  play: (audioKey: string | undefined, fallbackText: string) => void;
  stop: () => void;
  isPlaying: boolean;
  currentKey: string | null;
}

export function useAudio(): UseAudioReturn {
  const audioRef   = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentKey, setCurrentKey] = useState<string | null>(null);

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    if (typeof window !== 'undefined') {
      window.speechSynthesis?.cancel();
    }
    setIsPlaying(false);
    setCurrentKey(null);
  }, []);

  const speakSynthesis = useCallback((text: string) => {
    if (typeof window === 'undefined') return;
    window.speechSynthesis?.cancel();
    const clean = text.replace(/[\u201c\u201d\u2018\u2019"']/g, '').trim();
    const utter  = new SpeechSynthesisUtterance(clean);
    utter.lang   = 'en-US';
    utter.rate   = 0.88;
    utter.pitch  = 1.05;
    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find(v => v.lang === 'en-US' && /female|woman|samantha|karen|moira|victoria|zira/i.test(v.name)) ||
      voices.find(v => v.lang === 'en-US') ||
      voices.find(v => v.lang.startsWith('en'));
    if (preferred) utter.voice = preferred;
    utter.onend  = () => { setIsPlaying(false); setCurrentKey(null); };
    window.speechSynthesis.speak(utter);
    setIsPlaying(true);
  }, []);

  const play = useCallback((audioKey: string | undefined, fallbackText: string) => {
    stop();

    if (audioKey) {
      const src   = `/sounds/sage-${audioKey}.mp3`;
      const audio = new Audio(src);
      audioRef.current = audio;

      audio.onplay  = () => { setIsPlaying(true); setCurrentKey(audioKey); };
      audio.onended = () => { audioRef.current = null; setIsPlaying(false); setCurrentKey(null); };
      audio.onerror = () => {
        audioRef.current = null;
        setIsPlaying(false);
        setCurrentKey(null);
        speakSynthesis(fallbackText);
      };

      audio.play().catch(() => speakSynthesis(fallbackText));
    } else {
      speakSynthesis(fallbackText);
    }
  }, [stop, speakSynthesis]);

  return { play, stop, isPlaying, currentKey };
}
