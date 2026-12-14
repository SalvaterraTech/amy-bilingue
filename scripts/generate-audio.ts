import fs from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';

import { phaseOne } from '../data/phase-one';
import { phaseTwo } from '../data/phase-two';
import { phaseThree } from '../data/phase-three';
import type { PhaseData, AudioableItem } from '../data/types';

// ── Config ────────────────────────────────────────────────────────────────────
const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);
const MODEL      = 'gpt-4o-mini-tts';
const SPEED      = 1.0;
const INSTRUCTIONS = 'Speak warmly, gently and playfully — like a loving parent tenderly talking to their sweet newborn baby girl. Use a cozy, nurturing and slightly childlike tone, with good volume, clear articulation, and natural warmth. Make every phrase feel like a soft hug.';

// ── Phase selection (--phase phase-one | phase-two, default: phase-one) ───────
const phaseArg = process.argv.indexOf('--phase');
const phaseId  = phaseArg !== -1 ? process.argv[phaseArg + 1] : 'phase-one';

const PHASE_MAP: Record<string, PhaseData> = {
  'phase-one':   phaseOne,
  'phase-two':   phaseTwo,
  'phase-three': phaseThree,
};

if (!PHASE_MAP[phaseId]) {
  console.error(`\n❌ Unknown phase "${phaseId}". Available: ${Object.keys(PHASE_MAP).join(', ')}\n`);
  process.exit(1);
}

const phaseData = PHASE_MAP[phaseId];

const PUBLIC_DIR      = path.join(__dirname, '../public');
const DATA_FILE       = path.join(__dirname, `../data/${phaseId}.ts`);
// If running from a worktree, also sync the main project's data and public files
const MAIN_PUBLIC_DIR = path.resolve(__dirname, '../../../../public');
const MAIN_DATA_FILE  = path.resolve(__dirname, `../../../../data/${phaseId}.ts`);

// ── Voice cycle (approved voices, no repeats until full cycle) ─────────────
// Approved voices: alloy | ash | coral | nova | sage | shimmer
const VOICE_CYCLE = ['sage', 'alloy', 'ash', 'coral', 'nova', 'shimmer'];

// Build section → voice map (only sections that generate audio get a slot)
const SECTION_VOICE_MAP: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  let idx = 0;
  for (const section of phaseData.sections) {
    const hasAudio = section.items.some(
      item => item.type !== 'grammar' && item.type !== 'tip' && item.type !== 'song'
    );
    if (hasAudio) {
      map[section.id] = VOICE_CYCLE[idx % VOICE_CYCLE.length];
      idx++;
    }
  }
  return map;
})();

// ── Resolve TTS text per item type ────────────────────────────────────────────
function getTtsText(item: AudioableItem): string {
  switch (item.type) {
    case 'phrase':       return item.en;
    case 'vocab':        return item.phrase;
    case 'phrasal-verb': return item.example;
    case 'object':       return item.phrase;
  }
}

// ── Collect all items that need audio ────────────────────────────────────────
interface AudioTask {
  text:       string;
  baseFile:   string;   // e.g. '/sounds/phase-one/manha-001.mp3'
  voicedFile: string;   // e.g. '/sounds/phase-one/manha-001-sage.mp3'
  voice:      string;   // e.g. 'sage'
  sectionId:  string;
}

function collectTasks(): AudioTask[] {
  const tasks: AudioTask[] = [];

  for (const section of phaseData.sections) {
    const voice = SECTION_VOICE_MAP[section.id];
    if (!voice) continue; // section has no audio (grammar, tips, songs)

    for (const item of section.items) {
      if (item.type === 'grammar' || item.type === 'tip' || item.type === 'song') continue;

      const audioItem = item as AudioableItem;
      const baseFile  = audioItem.audioFile.replace(/-[a-z]+\.mp3$/, '.mp3'); // normalise to base
      const voicedFile = baseFile.replace(/\.mp3$/, `-${voice}.mp3`);

      tasks.push({
        text:       getTtsText(audioItem),
        baseFile,
        voicedFile,
        voice,
        sectionId:  section.id,
      });
    }
  }

  return tasks;
}

// ── Update data/{phase}.ts with voiced paths ──────────────────────────────────
function syncDataFile(tasks: AudioTask[]) {
  let content = fs.readFileSync(DATA_FILE, 'utf-8');

  for (const { baseFile, voicedFile } of tasks) {
    // Normalise any existing voiced variant back to base first (e.g. manha-001-alloy.mp3 → manha-001.mp3)
    const stem = baseFile.replace(/\.mp3$/, '');
    content = content.replace(new RegExp(`${stem}-[a-z]+\\.mp3`, 'g'), baseFile);
    // Then replace base with the correct voiced path
    content = content.replaceAll(baseFile, voicedFile);
  }

  fs.writeFileSync(DATA_FILE, content, 'utf-8');
}

// ── OpenAI TTS API call ───────────────────────────────────────────────────────
function generateAudio(text: string, voice: string, filePath: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const API_KEY = process.env.OPENAI_API_KEY;
    if (!API_KEY) return reject(new Error('OPENAI_API_KEY is not defined'));

    const body = JSON.stringify({ model: MODEL, input: text, voice, speed: SPEED, instructions: INSTRUCTIONS });
    const opts = {
      hostname: 'api.openai.com',
      path:     '/v1/audio/speech',
      method:   'POST',
      headers: {
        'Authorization':  `Bearer ${API_KEY}`,
        'Content-Type':   'application/json',
        'Content-Length': Buffer.byteLength(body),
      },
    };

    const req = https.request(opts, res => {
      if (res.statusCode !== 200) {
        let err = '';
        res.on('data', d => err += d.toString());
        res.on('end', () => reject(new Error(`HTTP ${res.statusCode}: ${err}`)));
        return;
      }
      const chunks: Buffer[] = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => { fs.writeFileSync(filePath, Buffer.concat(chunks)); resolve(); });
    });

    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

const sleepMs = (ms: number) => new Promise(r => setTimeout(r, ms));

// ── Main ──────────────────────────────────────────────────────────────────────
async function main() {
  // Optional: --section <id> to filter by section id (e.g. --section manha)
  const sectionArg = process.argv.indexOf('--section');
  const sectionFilter = sectionArg !== -1 ? process.argv[sectionArg + 1] : null;

  console.log(`\n📦 Phase: ${phaseId}`);

  // Print voice cycle map
  console.log('\n🎙️  Voice cycle:');
  for (const [sid, v] of Object.entries(SECTION_VOICE_MAP)) {
    console.log(`   ${sid.padEnd(14)} → ${v}`);
  }

  let tasks = collectTasks();

  if (sectionFilter) {
    if (!SECTION_VOICE_MAP[sectionFilter]) {
      console.error(`\n❌ Section "${sectionFilter}" not found or has no audio. Available: ${Object.keys(SECTION_VOICE_MAP).join(', ')}\n`);
      process.exit(1);
    }
    tasks = tasks.filter(t => t.sectionId === sectionFilter);
    console.log(`\n🎯 Filtering by section: "${sectionFilter}" (voice: ${SECTION_VOICE_MAP[sectionFilter]})`);
  }

  console.log(`\n🔍 Found ${tasks.length} audio files to generate.\n`);

  let generated = 0;
  let skipped   = 0;
  let errors    = 0;

  for (let i = 0; i < tasks.length; i++) {
    const { text, voicedFile, voice } = tasks[i];
    const filePath     = path.join(PUBLIC_DIR, voicedFile);
    const mainFilePath = path.join(MAIN_PUBLIC_DIR, voicedFile);
    const dir          = path.dirname(filePath);
    const mainDir      = path.dirname(mainFilePath);
    const preview      = text.length > 55 ? text.substring(0, 55) + '…' : text;

    if (fs.existsSync(filePath)) {
      // Keep main project in sync even if worktree file already exists
      if (fs.existsSync(MAIN_PUBLIC_DIR) && !fs.existsSync(mainFilePath)) {
        fs.mkdirSync(mainDir, { recursive: true });
        fs.copyFileSync(filePath, mainFilePath);
      }
      console.log(`⏭️  [${i + 1}/${tasks.length}] Already exists — ${voicedFile}`);
      skipped++;
      continue;
    }

    fs.mkdirSync(dir, { recursive: true });
    console.log(`   [${i + 1}/${tasks.length}] "${preview}" [${voice}]`);
    console.log(`              → ${voicedFile}`);

    try {
      await generateAudio(text, voice, filePath);
      // Mirror to main project if running from a worktree
      if (fs.existsSync(MAIN_PUBLIC_DIR)) {
        fs.mkdirSync(mainDir, { recursive: true });
        fs.copyFileSync(filePath, mainFilePath);
      }
      console.log(`   ✅  Created\n`);
      generated++;
      if (i < tasks.length - 1) await sleepMs(400);
    } catch (err: any) {
      console.log(`   ❌  ERROR: ${err.message}\n`);
      errors++;
    }
  }

  // Sync data file with voiced paths (always, to ensure paths are up to date)
  if (tasks.length > 0) {
    console.log(`\n📝 Syncing audioFile paths in data/${phaseId}.ts...`);
    syncDataFile(tasks);
    // Mirror data file to main project if running from a worktree
    if (fs.existsSync(MAIN_DATA_FILE)) {
      fs.copyFileSync(DATA_FILE, MAIN_DATA_FILE);
      console.log(`   ✅  Done (synced to main project)\n`);
    } else {
      console.log(`   ✅  Done\n`);
    }
  }

  console.log(`\n✅ Done: ${generated} generated, ${skipped} skipped, ${errors} errors.\n`);
}

main().catch(err => {
  console.error('\n❌ Fatal:', err.message);
  process.exit(1);
});
