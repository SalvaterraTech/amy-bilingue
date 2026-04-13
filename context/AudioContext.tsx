'use client';

import { createContext, useContext, useRef, useState, useCallback, ReactNode } from 'react';

interface AudioContextValue {
  play: (audioFile: string | undefined, fallbackText: string) => void;
  stop: () => void;
  isPlaying: boolean;
  currentFile: string | null;
}

const AudioCtx = createContext<AudioContextValue | null>(null);

export function AudioProvider({ children }: { children: ReactNode }) {
  const audioRef    = useRef<HTMLAudioElement | null>(null);
  const [isPlaying,   setIsPlaying]   = useState(false);
  const [currentFile, setCurrentFile] = useState<string | null>(null);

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
    setCurrentFile(null);
  }, []);

  const speakSynthesis = useCallback((text: string) => {
    if (typeof window === 'undefined') return;
    window.speechSynthesis?.cancel();
    const clean  = text.replace(/[\u201c\u201d\u2018\u2019"']/g, '').trim();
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
    utter.onend = () => { setIsPlaying(false); setCurrentFile(null); };
    window.speechSynthesis.speak(utter);
    setIsPlaying(true);
  }, []);

  const play = useCallback((audioFile: string | undefined, fallbackText: string) => {
    // Toggle off if same file is playing
    if (currentFile === audioFile) { stop(); return; }

    // Block if something else is already playing
    if (isPlaying) return;

    stop();

    if (audioFile) {
      const audio = new Audio(audioFile);
      audioRef.current = audio;

      audio.onplay  = () => { setIsPlaying(true);  setCurrentFile(audioFile); };
      audio.onended = () => { audioRef.current = null; setIsPlaying(false); setCurrentFile(null); };
      audio.onerror = () => {
        audioRef.current = null;
        setIsPlaying(false);
        setCurrentFile(null);
        speakSynthesis(fallbackText);
      };

      audio.play().catch(() => speakSynthesis(fallbackText));
    } else {
      speakSynthesis(fallbackText);
    }
  }, [currentFile, isPlaying, stop, speakSynthesis]);

  return (
    <AudioCtx.Provider value={{ play, stop, isPlaying, currentFile }}>
      {children}
    </AudioCtx.Provider>
  );
}

export function useAudio(): AudioContextValue {
  const ctx = useContext(AudioCtx);
  if (!ctx) throw new Error('useAudio must be used inside <AudioProvider>');
  return ctx;
}
