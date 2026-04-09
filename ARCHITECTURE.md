# Amy Bilingue Project Architecture

This document provides a high-level overview of the Amy Bilingue web application to help developers and AI agents understand its structure.

## Overview
A Next.js 15 application designed as a bilingual guide (EN/PT) for parents. It features categorized vocabulary, daily routine phrases, grammar notes, and integrated audio playback.

## Directory Structure

```text
amy-bilingue/
├── app/                  # Next.js App Router
│   ├── globals.css       # Global CSS Variables and reset
│   ├── layout.tsx        # Root layout, fonts injection
│   ├── page.tsx          # Homepage with Phase selection
│   └── phase-one/        # Phase One Route
│       ├── page.tsx      # Orchestrates all sections and UI rendering
│       └── page.module.css
├── components/           # UI Components
│   ├── cards/            # Content cards (PhraseCard, ItemCard, SongCard, etc.)
│   ├── layout/           # Shared layout wrappers (Header, SectionNav)
│   └── ui/               # Base UI elements (SectionTitle)
├── data/                 # Content Data Layer
│   ├── types.ts          # TypeScript interfaces for data
│   └── phase-one.ts      # Arrays matching the UI categories (morning, feeding, etc.)
├── public/
│   └── sounds/           # Audio assets generated via TTS
└── scripts/
    └── generate-audio.ts # Generates .mp3 files using OpenAI TTS API 
```

## How It Works

### The Data Layer
The content is hardcoded in TypeScript arrays in `data/phase-one.ts`. Each array represents a category in the UI (e.g., `morning`, `bath`). Items carry `en` (English), `pt` (Portuguese), and sometimes example sentences.

### The UI Flow
`app/phase-one/page.tsx` imports these arrays and maps them to specific Card components (like `<PhraseCard />`).
It renders them in semantic `<section>` blocks.

### The Audio System (Important!)
Audio is played dynamically via the `sage-[audioKey].mp3` files in `/public/sounds/`.
Because the application is statically defined, the `audioKey` is assigned strictly by order of appearance.

1. `page.tsx` defines a local counter:
   ```typescript
   let audioIndex = 1;
   const nextKey = () => String(audioIndex++).padStart(3, '0');
   ```
2. When mapping arrays to cards, `nextKey()` is called, giving the first item `001`, the second `002`, and so on.
3. The generation script (`scripts/generate-audio.ts`) mimics this exact order by aggregating the arrays in the exact same sequence to know which phrase gets which `001`, `002` etc.
4. This means **order matters**. Re-ordering items requires re-running generating scripts.

### Styling System
- Uses Vanilla CSS and CSS Modules. No Tailwind.
- Uses semantic `--font-display` and `--font-body` variables for typography.
- Employs a strict color-coded navigation matching Next.js colors (`--pink`, `--teal`, `--yellow`, etc.). Each category is assigned a persistent color to ease cognitive load.
