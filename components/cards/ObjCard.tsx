'use client';

import { useAudio } from '@/hooks/useAudio';
import PlayButton from '@/components/ui/PlayButton';
import type { Color, ObjCardData } from '@/data/types';
import styles from './ObjCard.module.css';

interface Props extends ObjCardData {
  color: Color;
}

export default function ObjCard({ emoji, en, pt, phrase, phrasePt, audioKey, color }: Props) {
  const { play, currentKey } = useAudio();
  const isPlaying = currentKey === (audioKey ?? phrase);

  return (
    <div
      className={`obj-card c-${color} ${styles.card}`}
      onClick={() => play(audioKey, phrase)}
      role="button"
      tabIndex={0}
      aria-label={`Play: ${phrase}`}
      onKeyDown={e => e.key === 'Enter' && play(audioKey, phrase)}
    >
      <div className={styles.emoji}>{emoji}</div>
      <p className={styles.name}>{en}</p>
      <p className={styles.namePt}>{pt}</p>
      <p className={styles.phrase}>&ldquo;{phrase}&rdquo;</p>
      <p className={styles.phrasePt}>&ldquo;{phrasePt}&rdquo;</p>
      <PlayButton isPlaying={isPlaying} />
    </div>
  );
}
