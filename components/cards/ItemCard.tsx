'use client';

import { useAudio } from '@/hooks/useAudio';
import PlayButton from '@/components/ui/PlayButton';
import type { Color, VocabItem } from '@/data/types';
import styles from './ItemCard.module.css';

interface Props extends VocabItem {
  color: Color;
}

export default function ItemCard({ en, pt, phrase, phrasePt, audioFile, color }: Props) {
  const { play, currentFile } = useAudio();
  const isPlaying = currentFile === audioFile;

  return (
    <div
      className={`card c-${color} ${styles.card}`}
      onClick={() => play(audioFile, phrase)}
      role="button"
      tabIndex={0}
      aria-label={`Play: ${phrase}`}
      onKeyDown={e => e.key === 'Enter' && play(audioFile, phrase)}
    >
      <p className="en">{en}</p>
      <p className="pt">{pt}</p>
      <p className={styles.phrase}>&ldquo;{phrase}&rdquo;</p>
      <p className={styles.phrasePt}>&ldquo;{phrasePt}&rdquo;</p>
      <PlayButton isPlaying={isPlaying} />
    </div>
  );
}
