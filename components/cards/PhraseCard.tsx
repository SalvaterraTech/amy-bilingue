'use client';

import { useAudio } from '@/hooks/useAudio';
import PlayButton from '@/components/ui/PlayButton';
import type { Color, PhraseCardData } from '@/data/types';
import styles from './PhraseCard.module.css';

interface Props extends PhraseCardData {
  color: Color;
}

export default function PhraseCard({ en, pt, audioKey, color }: Props) {
  const { play, currentKey } = useAudio();
  const isPlaying = currentKey === (audioKey ?? en);

  return (
    <div
      className={`card c-${color} ${styles.card}`}
      onClick={() => play(audioKey, en)}
      role="button"
      tabIndex={0}
      aria-label={`Play: ${en}`}
      onKeyDown={e => e.key === 'Enter' && play(audioKey, en)}
    >
      <p className="en">{en}</p>
      <p className="pt">{pt}</p>
      <PlayButton isPlaying={isPlaying} />
    </div>
  );
}
