import Link from 'next/link';

export default function Home() {
  return (
    <div style={{ padding: '40px 20px', textAlign: 'center', fontFamily: 'var(--font-body)' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', color: 'var(--pink)', marginBottom: '20px' }}>
        Bem-vindo ao Amy Bilingue 🍼
      </h1>
      <p style={{ marginBottom: '30px', fontSize: '1.2rem', color: 'var(--text)' }}>
        Escolha uma fase para começar:
      </p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', alignItems: 'center' }}>
        <Link href="/phase-one" style={{
          display: 'inline-block', background: 'var(--pink)', color: '#fff', 
          padding: '15px 30px', borderRadius: '50px', textDecoration: 'none', 
          fontWeight: 700, fontSize: '1.1rem', boxShadow: '0 4px 14px rgba(0,0,0,0.1)',
          transition: 'transform 0.2s'
        }}>
          🇺🇸 Fase 1: Recém-Nascida (0–6 meses)
        </Link>
        
        <Link href="/phase-two" style={{
          display: 'inline-block', background: '#FF9A3C', color: '#fff',
          padding: '15px 30px', borderRadius: '50px', textDecoration: 'none',
          fontWeight: 700, fontSize: '1.1rem', boxShadow: '0 4px 14px rgba(0,0,0,0.1)',
          transition: 'transform 0.2s'
        }}>
          🌱 Fase 2: Bebê Exploradora (6–12 meses)
        </Link>

        <Link href="/phase-three" style={{
          display: 'inline-block', background: '#4ECDC4', color: '#fff',
          padding: '15px 30px', borderRadius: '50px', textDecoration: 'none',
          fontWeight: 700, fontSize: '1.1rem', boxShadow: '0 4px 14px rgba(0,0,0,0.1)',
          transition: 'transform 0.2s'
        }}>
          🐣 Fase 3: Primeiras Palavras (12–18 meses)
        </Link>
      </div>
    </div>
  );
}
