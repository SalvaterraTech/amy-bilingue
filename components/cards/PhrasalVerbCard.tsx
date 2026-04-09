'use client';

import { useAudio } from '@/hooks/useAudio';
import PlayButton from '@/components/ui/PlayButton';
import type { Color, PhrasalVerbCardData } from '@/data/types';
import styles from './PhrasalVerbCard.module.css';

interface Props extends PhrasalVerbCardData {
  color: Color;
}

export default function PhrasalVerbCard({ verb, meaning, example, examplePt, audioKey, color }: Props) {
  const { play, currentKey } = useAudio();
  const isPlaying = currentKey === (audioKey ?? example);

  return (
    <div
      className={`pv-card c-${color} ${styles.card}`}
      onClick={() => play(audioKey, example)}
      role="button"
      tabIndex={0}
      aria-label={`Play: ${example}`}
      onKeyDown={e => e.key === 'Enter' && play(audioKey, example)}
    >
      <span className={`${styles.pill} bg-${color}`}>{verb}</span>
      <p className={styles.meaning}>{meaning}</p>
      <p className={styles.example}>&ldquo;{example}&rdquo;</p>
      <p className={styles.examplePt}>&ldquo;{examplePt}&rdquo;</p>
      <PlayButton isPlaying={isPlaying} />
    </div>
  );
}
