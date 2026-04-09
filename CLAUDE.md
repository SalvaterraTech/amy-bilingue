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
