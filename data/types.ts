// ── Amy Bilingue — Type Definitions ──────────────────────────────────────────
import type { ReactNode } from 'react';

export type Color =
  | 'pink'
  | 'orange'
  | 'blue'
  | 'teal'
  | 'green'
  | 'purple'
  | 'red'
  | 'yellow';

// ── Card Item Types (Discriminated Union) ─────────────────────────────────────
// Each item has a `type` field so TypeScript can narrow the type automatically.
// This enables type-safe rendering and audio generation without special-casing.

/** Simple bilingual phrase — the most common card type (daily routines) */
export interface PhraseItem {
  type: 'phrase';
  en: string;
  pt: string;
  /** Full path to the audio file served from /public, e.g. '/sounds/phase-one/manha-001.mp3' */
  audioFile: string;
}

/** Vocabulary item: name in both languages + contextual example sentence */
export interface VocabItem {
  type: 'vocab';
  en: string;        // item name in English
  pt: string;        // item name in Portuguese
  phrase: string;    // example sentence (English) — also used as TTS input
  phrasePt: string;  // example sentence (Portuguese)
  audioFile: string;
}

/** Phrasal verb with Portuguese meaning and bilingual example */
export interface PhrasalVerbItem {
  type: 'phrasal-verb';
  verb: string;       // e.g. "pick up"
  meaning: string;    // Portuguese meaning
  example: string;    // English example sentence — also used as TTS input
  examplePt: string;  // Portuguese translation
  audioFile: string;
}

/** Room/environment object: emoji icon + vocabulary + example sentence */
export interface ObjectItem {
  type: 'object';
  icon: ReactNode;
  en: string;        // object name in English
  pt: string;        // object name in Portuguese
  phrase: string;    // example sentence (English) — also used as TTS input
  phrasePt: string;  // example sentence (Portuguese)
  audioFile: string;
}

/** Song card — can link to a YouTube video or a local audio file */
export interface SongItem {
  type: 'song';
  icon: ReactNode;
  title: string;
  youtubeUrl?: string;   // YouTube URL for the song
  audioFile?: string;    // Local audio file (optional, fallback to speech synthesis)
}

/** Grammar tip — informational, rendered in the grammar box. No audio. */
export interface GrammarItem {
  type: 'grammar';
  tag: string;       // Label pill, e.g. "Narração Contínua"
  content: string;
  example: string;
}

/** Golden rule tip — rendered in the tips box. No audio. */
export interface TipItem {
  type: 'tip';
  number: number;
  text: string;      // HTML allowed (e.g. <strong>)
}

/** Union of all card item types — use this as the type for section items */
export type CardItem =
  | PhraseItem
  | VocabItem
  | PhrasalVerbItem
  | ObjectItem
  | SongItem
  | GrammarItem
  | TipItem;

/** Items that have associated audio files */
export type AudioableItem = PhraseItem | VocabItem | PhrasalVerbItem | ObjectItem;

// ── Section Layout ────────────────────────────────────────────────────────────
// Determines which grid/container the section renderer uses.
// Being explicit here avoids inferring layout from item types at render time.

export type SectionLayout =
  | 'phrase-grid'     // PhraseCard — responsive 2-3 col grid
  | 'vocab-grid'      // VocabItem (ItemCard) — same grid as phrase
  | 'phrasal-grid'    // PhrasalVerbCard — wider cards
  | 'object-grid'     // ObjectItem (ObjCard) — compact grid with emoji
  | 'songs-grid'      // SongCard — compact grid
  | 'grammar-box'     // GrammarItem — single decorated box
  | 'tips-box';       // TipItem — single decorated box with numbered list

// ── Section ───────────────────────────────────────────────────────────────────

export interface Section {
  id: string;
  /** Short label shown in the SectionNav pill button */
  navTag: string;
  /** Full descriptive title shown in the SectionTitle header */
  title: string;
  /** Inner heading for grammar/tips boxes (optional) */
  boxTitle?: string;
  icon: ReactNode;
  color: Color;
  layout: SectionLayout;
  items: CardItem[];
}

// ── Phase ─────────────────────────────────────────────────────────────────────

export interface PhaseData {
  id: string;        // e.g. 'phase-one'
  number: number;    // e.g. 1
  label: string;     // e.g. 'Fase 1'
  title: string;     // e.g. 'Recém-Nascida'
  ageRange: string;  // e.g. '0–6 meses'
  sections: Section[];
}
