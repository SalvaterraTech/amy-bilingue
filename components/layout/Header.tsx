import styles from './Header.module.css';

interface HeaderProps {
  phaseNumber: number;
  phaseTitle: string;
  ageRange: string;
  emoji?: string;
  gradient?: string;
  accentColor?: string;
}

export default function Header({ phaseNumber, phaseTitle, ageRange, emoji = '🍼', gradient, accentColor = 'rgba(255,255,255,0.9)' }: HeaderProps) {
  return (
    <header className={styles.header} style={gradient ? { background: gradient } : undefined}>
      <div className={styles.stars}>
        <span>⭐</span>
        <span>🌙</span>
        <span>⭐</span>
        <span>☀️</span>
        <span>⭐</span>
      </div>
      <h1 className={styles.title}>
        Amy <span style={accentColor ? { color: accentColor } : undefined}>Bilingue</span> <span className={styles.bottle}>{emoji}</span>
      </h1>
      <p className={styles.subtitle}>Guia de Frases em Inglês para os Papais</p>
      <div className={styles.badge}>🇺🇸 FASE {phaseNumber} · {phaseTitle.toUpperCase()} · {ageRange}</div>
    </header>
  );
}
