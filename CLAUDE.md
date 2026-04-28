# Amy Bilingue - Claude Context

## Commands
* `npm run dev` - Start the Next.js development server
* `npm run build` - Build the production application
* `npm run lint` - Run ESLint checks
* **`npm run generate:audio`** - Generate missing audio files via OpenAI TTS (**CRITICAL**: run if `data/phase-one.ts` changes)

## Core Documentation
Check these files for deeper architectural understanding:
* `.cursorrules` - Global AI rules, project scope, and styling rules.
* `ARCHITECTURE.md` - Folder structure, component breakdown, and audio sequence logic.

## AI Guidelines
* **Framework**: Next.js 15 (App Router with `page.tsx`, `layout.tsx`).
* **Styling**: Vanilla CSS, CSS Modules (`.module.css`), global variables. **NO TAILWIND**.
* **Audio Sequence**: The `audioKey` maps strictly to array order in `data/phase-one.ts`. Never change the data order without re-running the `generate:audio` script.
* **Component Pattern**: Use React Functional Components, proper TypeScript types, and keep business logic separated into the `data/` folder.
* **Dual Language**: Maintain the `en` / `pt` dual structure for all new content additions.

## Section Color Rule (CRITICAL — Rainbow Flow)
Every section in a phase file must follow this **strict 8-color cycle** based on its **zero-indexed position** in the `sections` array:

| Index % 8 | Color |
|---|---|
| 0 | `pink` |
| 1 | `teal` |
| 2 | `yellow` |
| 3 | `green` |
| 4 | `orange` |
| 5 | `red` |
| 6 | `purple` |
| 7 | `blue` |

**Rule**: `color = CYCLE[sectionIndex % 8]`

When adding new sections, count the zero-based position of the new section in the array and apply the formula. The cycle restarts from `pink` after every 8 sections. Never assign colors by intuition (e.g. blue for "spatial", pink for "emotions") — always derive from position.

**PINNED EXCEPTIONS — `gramatica` and `dicas` are always fixed, regardless of position:**
- `gramatica` → always `orange` (layout: `grammar-box`) — **never cascade this**
- `dicas` → always `red` (layout: `tips-box`) — **never cascade this**

The rainbow cycle applies only to card sections (`phrase-grid`, `vocab-grid`, `phrasal-grid`, `object-grid`, `song-grid`). When inserting new sections before `gramatica`/`dicas`, do NOT change their colors.

**Conflict rule**: if a card section's natural cycle color matches a pinned section's color (`orange` or `red`), skip to the next color in the cycle that doesn't conflict.
