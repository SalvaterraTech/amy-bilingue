// ── Amy Bilingue — Type Definitions ──────────────────────────────────────────

export type Color =
  | 'pink'
  | 'orange'
  | 'blue'
  | 'teal'
  | 'green'
  | 'purple'
  | 'red'
  | 'yellow';

// Simple phrase card (most common)
export interface PhraseCardData {
  en: string;
  pt: string;
  audioKey?: string;
}

// Item card with name + example phrase
export interface ItemCardData {
  en: string;        // item name in English
  pt: string;        // item name in Portuguese
  phrase: string;    // example sentence (English)
  phrasePt: string;  // example sentence (Portuguese)
  audioKey?: string;
}

// Phrasal verb card
export interface PhrasalVerbCardData {
  verb: string;      // e.g. "pick up"
  meaning: string;   // Portuguese meaning
  example: string;   // English sentence
  examplePt: string; // Portuguese translation
  audioKey?: string;
}

// Baby room object card
export interface ObjCardData {
  emoji: string;
  en: string;        // object name in English
  pt: string;        // object name in Portuguese
  phrase: string;    // example sentence (English)
  phrasePt: string;  // example sentence (Portuguese)
  audioKey?: string;
}

// Song card
export interface SongCardData {
  note: string;   // emoji
  title: string;  // song name
}

// Grammar section item
export interface GrammarItemData {
  tag: string;
  content: string;
  example: string;
}

// Tips section item
export interface TipItemData {
  number: number;
  text: string; // HTML allowed (bold)
}

// Section definition
export interface SectionData {
  id: string;
  icon: string;
  title: string;
  color: Color;
}
