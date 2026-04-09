import styles from './PlayButton.module.css';

interface PlayButtonProps {
  isPlaying?: boolean;
}

const PLAY_SVG = (
  <svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M0 0 L10 6 L0 12 Z" />
  </svg>
);

export default function PlayButton({ isPlaying }: PlayButtonProps) {
  return (
    <span className={`speak-badge ${styles.badge} ${isPlaying ? 'speaking-badge' : ''}`} aria-hidden="true">
      {PLAY_SVG}
    </span>
  );
}
