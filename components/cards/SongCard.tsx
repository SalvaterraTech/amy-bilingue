'use client';

import { YoutubeLogo } from '@phosphor-icons/react';
import { useAudio } from '@/hooks/useAudio';
import PlayButton from '@/components/ui/PlayButton';
import type { Color, SongItem } from '@/data/types';
import styles from './SongCard.module.css';

interface Props extends SongItem {
  color: Color;
}

export default function SongCard({ icon, title, youtubeUrl, audioFile, color }: Props) {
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
      <div className={styles.note}>{icon}</div>
      <p className={styles.title}>{title}</p>
      {youtubeUrl
        ? <span className={styles.ytBadge}><YoutubeLogo size={14} weight="bold" /> YouTube</span>
        : <PlayButton isPlaying={isPlaying} />
      }
    </div>
  );
}
