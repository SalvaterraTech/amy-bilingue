'use client';

import { useAudio } from '@/hooks/useAudio';
import PlayButton from '@/components/ui/PlayButton';
import type { Color, PhrasalVerbItem } from '@/data/types';
import styles from './PhrasalVerbCard.module.css';

interface Props extends PhrasalVerbItem {
  color: Color;
}

export default function PhrasalVerbCard({ verb, meaning, example, examplePt, audioFile, color }: Props) {
  const { play, currentFile } = useAudio();
  const isPlaying = currentFile === audioFile;

  return (
    <div
      className={`pv-card c-${color} ${styles.card}`}
      onClick={() => play(audioFile, example)}
      role="button"
      tabIndex={0}
      aria-label={`Play: ${example}`}
      onKeyDown={e => e.key === 'Enter' && play(audioFile, example)}
    >
      <span className={`${styles.pill} bg-${color}`}>{verb}</span>
      <p className={styles.meaning}>{meaning}</p>
      <p className={styles.example}>&ldquo;{example}&rdquo;</p>
      <p className={styles.examplePt}>&ldquo;{examplePt}&rdquo;</p>
      <PlayButton isPlaying={isPlaying} />
    </div>
  );
}
