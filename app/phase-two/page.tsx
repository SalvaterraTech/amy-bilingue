import Link from 'next/link';
import Header from '@/components/layout/Header';
import SectionNav from '@/components/layout/SectionNav';
import SectionTitle from '@/components/ui/SectionTitle';

import PhraseCard from '@/components/cards/PhraseCard';
import ItemCard from '@/components/cards/ItemCard';
import PhrasalVerbCard from '@/components/cards/PhrasalVerbCard';
import ObjCard from '@/components/cards/ObjCard';
import SongCard from '@/components/cards/SongCard';

import { phaseTwo } from '@/data/phase-two';
import type {
  Section,
  PhraseItem,
  VocabItem,
  PhrasalVerbItem,
  ObjectItem,
  SongItem,
  GrammarItem,
  TipItem,
} from '@/data/types';

import styles from './page.module.css';

// ── Section content renderer — dispatches on section.layout ──────────────────

function renderSectionContent(section: Section) {
  switch (section.layout) {

    case 'phrase-grid':
      return (
        <div className={styles.cardsGrid}>
          {(section.items as PhraseItem[]).map((item, i) => (
            <PhraseCard key={i} {...item} color={section.color} />
          ))}
        </div>
      );

    case 'vocab-grid':
      return (
        <div className={styles.cardsGrid}>
          {(section.items as VocabItem[]).map((item, i) => (
            <ItemCard key={i} {...item} color={section.color} />
          ))}
        </div>
      );

    case 'phrasal-grid':
      return (
        <div className={styles.pvGrid}>
          {(section.items as PhrasalVerbItem[]).map((item, i) => (
            <PhrasalVerbCard key={i} {...item} color={section.color} />
          ))}
        </div>
      );

    case 'object-grid':
      return (
        <div className={styles.objGrid}>
          {(section.items as ObjectItem[]).map((item, i) => (
            <ObjCard key={i} {...item} color={section.color} />
          ))}
        </div>
      );

    case 'songs-grid':
      return (
        <div className={styles.songsGrid}>
          {(section.items as SongItem[]).map((item, i) => (
            <SongCard key={i} {...item} color={section.color} />
          ))}
        </div>
      );

    case 'grammar-box':
      return (
        <div className={styles.grammarBox}>
          {section.boxTitle && (
            <h3 className={styles.boxTitleHeader} style={{ color: `var(--${section.color})` }}>
              {section.icon}
              {section.boxTitle}
            </h3>
          )}
          {(section.items as GrammarItem[]).map((item, i) => (
            <div key={i} className={styles.grammarItem}>
              <span className={styles.grammarTag}>{item.tag}</span>
              <div className={styles.grammarContent}>
                {item.content}
                <em>{item.example}</em>
              </div>
            </div>
          ))}
        </div>
      );

    case 'tips-box':
      return (
        <div className={styles.tipsBox}>
          {section.boxTitle && (
            <h3 className={styles.boxTitleHeader} style={{ color: `var(--${section.color})` }}>
              {section.icon}
              {section.boxTitle}
            </h3>
          )}
          {(section.items as TipItem[]).map((item, i) => (
            <div key={i} className={styles.tipItem}>
              <div className={styles.tipNum}>{item.number}</div>
              <p dangerouslySetInnerHTML={{ __html: item.text }} />
            </div>
          ))}
        </div>
      );
  }
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default function PhaseTwo() {
  return (
    <>
      <Header
        phaseNumber={phaseTwo.number}
        phaseTitle={phaseTwo.title}
        ageRange={phaseTwo.ageRange}
        emoji="🌱"
        gradient="linear-gradient(135deg, #FF9A3C 0%, #FFD93D 50%, #69D98C 100%)"
        accentColor="rgba(255,255,255,0.9)"
      />
      <SectionNav sections={phaseTwo.sections} />

      <main className={styles.main}>
        {phaseTwo.sections.map(section => (
          <section key={section.id} className={styles.section} id={section.id}>
            {section.layout !== 'grammar-box' && section.layout !== 'tips-box' && (
              <SectionTitle icon={section.icon} title={section.title} color={section.color} />
            )}
            {renderSectionContent(section)}
          </section>
        ))}
      </main>

      <footer className={styles.footer}>
        <Link href="/phase-one" style={{ color: '#bbb', textDecoration: 'none' }}>← Fase 1 — Recém-Nascida</Link>
        &nbsp;·&nbsp;
        <Link href="/" style={{ color: '#bbb', textDecoration: 'none' }}>🏠 Início</Link>
        &nbsp;·&nbsp;
        Próxima: <Link href="/phase-three" style={{ color: '#4ECDC4', textDecoration: 'none' }}>Fase 3 — Primeiras Palavras 🐣 →</Link>
      </footer>
    </>
  );
}
