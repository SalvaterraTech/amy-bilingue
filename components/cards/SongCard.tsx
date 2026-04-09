'use client';

import { useAudio } from '@/hooks/useAudio';
import PlayButton from '@/components/ui/PlayButton';
import type { Color, SongCardData } from '@/data/types';
import styles from './SongCard.module.css';

interface Props extends SongCardData {
  audioKey?: string; // Optional if we generate audio for songs
  color: Color;
}

export default function SongCard({ note, title, audioKey, color }: Props) {
  const { play, currentKey } = useAudio();
  const isPlaying = currentKey === (audioKey ?? title);

  return (
    <div
      className={`song-card c-${color} ${styles.card}`}
      onClick={() => play(audioKey, title)}
      role="button"
      tabIndex={0}
      aria-label={`Play: ${title}`}
      onKeyDown={e => e.key === 'Enter' && play(audioKey, title)}
    >
      <div className={styles.note}>{note}</div>
      <p className={styles.title}>{title}</p>
      <PlayButton isPlaying={isPlaying} />
    </div>
  );
}
