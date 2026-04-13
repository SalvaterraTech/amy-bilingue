'use client';

import { Play, SpeakerHigh } from '@phosphor-icons/react';
import styles from './PlayButton.module.css';

interface PlayButtonProps {
  isPlaying?: boolean;
}

export default function PlayButton({ isPlaying }: PlayButtonProps) {
  return (
    <span className={`speak-badge ${styles.badge} ${isPlaying ? 'speaking-badge' : ''}`} aria-hidden="true">
      {isPlaying
        ? <SpeakerHigh size={14} weight="fill" />
        : <Play size={14} weight="fill" />
      }
    </span>
  );
}
