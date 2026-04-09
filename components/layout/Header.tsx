import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.stars}>⭐ 🌙 ⭐ 🌟 ⭐</div>
      <h1 className={styles.title}>
        Amy <span>Bilingue</span> <span className={styles.bottle}>🍼</span>
      </h1>
      <p className={styles.subtitle}>Guia de Frases em Inglês para os Papais</p>
      <div className={styles.badge}>🇺🇸 Fase 1 · Recém-Nascida · 0–6 meses</div>
    </header>
  );
}
