import Header from '@/components/layout/Header';
import SectionNav from '@/components/layout/SectionNav';
import SectionTitle from '@/components/ui/SectionTitle';

import PhraseCard from '@/components/cards/PhraseCard';
import ItemCard from '@/components/cards/ItemCard';
import PhrasalVerbCard from '@/components/cards/PhrasalVerbCard';
import ObjCard from '@/components/cards/ObjCard';
import SongCard from '@/components/cards/SongCard';

import {
  morning, feeding, diaper, bath, sleep, comfort, play, affection,
  babyItems, songs, phrasalVerbs, babyRoom, grammar, tips
} from '@/data/phase-one';

import styles from './page.module.css';
import Link from 'next/link';

export default function PhaseOne() {
  // A ordem flui exatamente como o arco-íris original (pink, teal, yellow, green, orange, red, purple, blue)
  const sections = [
    { id: 'manha',       icon: '🌅', title: 'Manhã',         color: 'pink' as const },
    { id: 'alimentacao', icon: '🍼', title: 'Alimentação',   color: 'teal' as const },
    { id: 'fralda',      icon: '👶', title: 'Fralda',        color: 'yellow' as const },
    { id: 'banho',       icon: '🛁', title: 'Banho',         color: 'green' as const },
    { id: 'dormir',      icon: '😴', title: 'Dormir',        color: 'orange' as const },
    { id: 'consolar',    icon: '😢', title: 'Consolar',      color: 'red' as const },
    { id: 'brincar',     icon: '🎮', title: 'Brincar',       color: 'purple' as const },
    { id: 'carinho',     icon: '🤗', title: 'Carinho',       color: 'blue' as const },
    { id: 'itens',       icon: '🍼', title: 'Itens do Bebê', color: 'pink' as const },
    { id: 'musicas',     icon: '🎵', title: 'Músicas',       color: 'teal' as const },
    { id: 'phrasal',     icon: '💬', title: 'Phrasal Verbs', color: 'yellow' as const },
    { id: 'objetos',     icon: '🛏️', title: 'Quarto do Bebê',color: 'green' as const },
    { id: 'gramatica',   icon: '🧠', title: 'Gramática',     color: 'orange' as const },
    { id: 'dicas',       icon: '⚙️', title: 'Dicas',         color: 'red' as const },
  ];

  let audioIndex = 1;
  const nextKey = () => String(audioIndex++).padStart(3, '0');

  return (
    <>
      <Header />
      <SectionNav sections={sections} />

      <main className={styles.main}>
        {/* ── MANHÃ ── */}
        <section className={styles.section} id="manha">
          <SectionTitle icon="🌅" title="Bom dia / Acordando" color="pink" />
          <div className={styles.cardsGrid}>
            {morning.map((card, idx) => (
              <PhraseCard key={idx} {...card} color="pink" audioKey={card.audioKey ?? nextKey()} />
            ))}
          </div>
        </section>

        {/* ── ALIMENTAÇÃO ── */}
        <section className={styles.section} id="alimentacao">
          <SectionTitle icon="🍼" title="Alimentação" color="teal" />
          <div className={styles.cardsGrid}>
            {feeding.map((card, idx) => (
              <PhraseCard key={idx} {...card} color="teal" audioKey={card.audioKey ?? nextKey()} />
            ))}
          </div>
        </section>

        {/* ── FRALDA ── */}
        <section className={styles.section} id="fralda">
          <SectionTitle icon="👶" title="Troca de Fralda" color="yellow" />
          <div className={styles.cardsGrid}>
            {diaper.map((card, idx) => (
              <PhraseCard key={idx} {...card} color="yellow" audioKey={card.audioKey ?? nextKey()} />
            ))}
          </div>
        </section>

        {/* ── BANHO ── */}
        <section className={styles.section} id="banho">
          <SectionTitle icon="🛁" title="Banho" color="green" />
          <div className={styles.cardsGrid}>
            {bath.map((card, idx) => (
              <PhraseCard key={idx} {...card} color="green" audioKey={card.audioKey ?? nextKey()} />
            ))}
          </div>
        </section>

        {/* ── DORMIR ── */}
        <section className={styles.section} id="dormir">
          <SectionTitle icon="😴" title="Hora de Dormir" color="orange" />
          <div className={styles.cardsGrid}>
            {sleep.map((card, idx) => (
              <PhraseCard key={idx} {...card} color="orange" audioKey={card.audioKey ?? nextKey()} />
            ))}
          </div>
        </section>

        {/* ── CONSOLAR ── */}
        <section className={styles.section} id="consolar">
          <SectionTitle icon="😢" title="Quando Ela Está Chorando" color="red" />
          <div className={styles.cardsGrid}>
            {comfort.map((card, idx) => (
              <PhraseCard key={idx} {...card} color="red" audioKey={card.audioKey ?? nextKey()} />
            ))}
          </div>
        </section>

        {/* ── BRINCAR ── */}
        <section className={styles.section} id="brincar">
          <SectionTitle icon="🎮" title="Brincando e Estimulando" color="purple" />
          <div className={styles.cardsGrid}>
            {play.map((card, idx) => (
              <PhraseCard key={idx} {...card} color="purple" audioKey={card.audioKey ?? nextKey()} />
            ))}
          </div>
        </section>

        {/* ── CARINHO ── */}
        <section className={styles.section} id="carinho">
          <SectionTitle icon="🤗" title="Carinho e Afeto" color="blue" />
          <div className={styles.cardsGrid}>
            {affection.map((card, idx) => (
              <PhraseCard key={idx} {...card} color="blue" audioKey={card.audioKey ?? nextKey()} />
            ))}
          </div>
        </section>

        {/* ── ITENS DO BEBÊ ── */}
        <section className={styles.section} id="itens">
          <SectionTitle icon="🍼" title="Itens do Bebê" color="pink" />
          <div className={styles.cardsGrid}>
            {babyItems.map((item, idx) => (
              <ItemCard key={idx} {...item} color="pink" audioKey={item.audioKey ?? nextKey()} />
            ))}
          </div>
        </section>

        {/* ── MÚSICAS ── */}
        <section className={styles.section} id="musicas">
          <SectionTitle icon="🎵" title="Músicas Essenciais para Cantar" color="teal" />
          <div className={styles.songsGrid}>
            {songs.map((song, idx) => (
              <SongCard key={idx} {...song} color="teal" />
            ))}
          </div>
        </section>

        {/* ── PHRASAL VERBS ── */}
        <section className={styles.section} id="phrasal">
          <SectionTitle icon="💬" title="Phrasal Verbs do Dia a Dia" color="yellow" />
          <div className={styles.pvGrid}>
            {phrasalVerbs.map((pv, idx) => (
              <PhrasalVerbCard key={idx} {...pv} color="yellow" audioKey={pv.audioKey ?? nextKey()} />
            ))}
          </div>
        </section>

        {/* ── OBJETOS DA CASA ── */}
        <section className={styles.section} id="objetos">
          <SectionTitle icon="🛏️" title="Quarto do Bebê" color="green" />
          <div className={styles.objGrid}>
            {babyRoom.map((obj, idx) => (
              <ObjCard key={idx} {...obj} color="green" audioKey={obj.audioKey ?? nextKey()} />
            ))}
          </div>
        </section>

        {/* ── GRAMÁTICA ── */}
        <section className={styles.section} id="gramatica">
          <SectionTitle icon="🧠" title="Gramática Contextual" color="orange" />
          <div className={styles.grammarBox}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', marginBottom: '18px', color: 'var(--orange)' }}>
              Como o inglês entra no cérebro dela agora
            </h3>
            {grammar.map((item, idx) => (
              <div key={idx} className={styles.grammarItem}>
                <span className={styles.grammarTag}>{item.tag}</span>
                <div className={styles.grammarContent}>
                  {item.content}
                  <em>{item.example}</em>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── DICAS ── */}
        <section className={styles.section} id="dicas">
          <div className={styles.tipsBox}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', marginBottom: '16px', color: 'var(--red)' }}>
              ⚙️ Regras de Ouro para os Papais
            </h3>
            {tips.map((tip, idx) => (
              <div key={idx} className={styles.tipItem}>
                <div className={styles.tipNum}>{tip.number}</div>
                <p dangerouslySetInnerHTML={{ __html: tip.text }} />
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <Link href="/" style={{ color: '#bbb', textDecoration: 'none' }}>🏠 Início</Link>
        &nbsp;·&nbsp;
        Próxima: <Link href="#" style={{ color: '#FF9A3C', textDecoration: 'none' }}>Fase 2 — Bebê Exploradora 🌱 →</Link>
      </footer>
    </>
  );
}
