'use client';

import { useAudio } from '@/hooks/useAudio';
import PlayButton from '@/components/ui/PlayButton';
import type { Color, PhraseItem } from '@/data/types';
import styles from './PhraseCard.module.css';

interface Props extends PhraseItem {
  color: Color;
}

export default function PhraseCard({ en, pt, audioFile, color }: Props) {
  const { play, currentFile } = useAudio();
  const isPlaying = currentFile === audioFile;

  return (
    <div
      className={`card c-${color} ${styles.card}`}
      onClick={() => play(audioFile, en)}
      role="button"
      tabIndex={0}
      aria-label={`Play: ${en}`}
      onKeyDown={e => e.key === 'Enter' && play(audioFile, en)}
    >
      <p className="en">{en}</p>
      <p className="pt">{pt}</p>
      <PlayButton isPlaying={isPlaying} />
    </div>
  );
}
