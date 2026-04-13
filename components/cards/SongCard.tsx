'use client';

import { useAudio } from '@/hooks/useAudio';
import PlayButton from '@/components/ui/PlayButton';
import type { Color, SongItem } from '@/data/types';
import styles from './SongCard.module.css';

interface Props extends SongItem {
  color: Color;
}

export default function SongCard({ emoji, title, youtubeUrl, audioFile, color }: Props) {
  const { play, currentFile } = useAudio();
  const isPlaying = currentFile === audioFile;

  const handleClick = () => {
    if (youtubeUrl) {
      window.open(youtubeUrl, '_blank', 'noopener,noreferrer');
    } else {
      play(audioFile, title);
    }
  };

  return (
    <div
      className={`song-card c-${color} ${styles.card}`}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      aria-label={youtubeUrl ? `Open on YouTube: ${title}` : `Play: ${title}`}
      onKeyDown={e => e.key === 'Enter' && handleClick()}
    >
      <div className={styles.note}>{emoji}</div>
      <p className={styles.title}>{title}</p>
      {youtubeUrl
        ? <span className={styles.ytBadge}>▶ YouTube</span>
        : <PlayButton isPlaying={isPlaying} />
      }
    </div>
  );
}
