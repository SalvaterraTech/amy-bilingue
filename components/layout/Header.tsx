import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.stars}>
        <span>⭐</span>
        <span>🌙</span>
        <span>⭐</span>
        <span>☀️</span>
        <span>⭐</span>
      </div>
      <h1 className={styles.title}>
        Amy <span>Bilingue</span> <span className={styles.bottle}>🍼</span>
      </h1>
      <p className={styles.subtitle}>Guia de Frases em Inglês para os Papais</p>
      <div className={styles.badge}>🇺🇸 FASE 1 · RECÉM-NASCIDA · 0–6 MESES</div>
    </header>
  );
}
