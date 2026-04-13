import fs from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';

import { phaseOne } from '../data/phase-one';
import type { AudioableItem } from '../data/types';

// ── Config ────────────────────────────────────────────────────────────────────
const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);
const PUBLIC_DIR = path.join(__dirname, '../public');
const MODEL      = 'gpt-4o-mini-tts';
const VOICE      = 'sage';
const SPEED      = 1.0;
const INSTRUCTIONS = 'Speak warmly, gently and playfully — like a loving parent tenderly talking to their sweet newborn baby girl. Use a cozy, nurturing and slightly childlike tone, with good volume, clear articulation, and natural warmth. Make every phrase feel like a soft hug.';

// ── Resolve TTS text per item type ────────────────────────────────────────────
// Returns the English text to synthesize, or null if the item has no audio.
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
  text:      string;
  audioFile: string;  // e.g. '/sounds/phase-one/manha-001.mp3'
}

function collectTasks(): AudioTask[] {
  const tasks: AudioTask[] = [];

  for (const section of phaseOne.sections) {
    for (const item of section.items) {
      // Skip grammar, tip, and song items — they have no audioFile or handle it separately
      if (item.type === 'grammar' || item.type === 'tip' || item.type === 'song') continue;

      const audioItem = item as AudioableItem;
      tasks.push({
        text:      getTtsText(audioItem),
        audioFile: audioItem.audioFile,
      });
    }
  }

  return tasks;
}

// ── OpenAI TTS API call ───────────────────────────────────────────────────────
function generateAudio(text: string, filePath: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const API_KEY = process.env.OPENAI_API_KEY;
    if (!API_KEY) return reject(new Error('OPENAI_API_KEY is not defined'));

    const body = JSON.stringify({ model: MODEL, input: text, voice: VOICE, speed: SPEED, instructions: INSTRUCTIONS });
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
  const tasks = collectTasks();
  console.log(`\n🔍 Found ${tasks.length} audio files to generate.\n`);

  let generated = 0;
  let skipped   = 0;
  let errors    = 0;

  for (let i = 0; i < tasks.length; i++) {
    const { text, audioFile } = tasks[i];
    // audioFile = '/sounds/phase-one/manha-001.mp3'
    // filePath  = '<project>/public/sounds/phase-one/manha-001.mp3'
    const filePath = path.join(PUBLIC_DIR, audioFile);
    const dir      = path.dirname(filePath);
    const preview  = text.length > 55 ? text.substring(0, 55) + '…' : text;

    if (fs.existsSync(filePath)) {
      console.log(`⏭️  [${i + 1}/${tasks.length}] Already exists — ${audioFile}`);
      skipped++;
      continue;
    }

    fs.mkdirSync(dir, { recursive: true });
    console.log(`   [${i + 1}/${tasks.length}] "${preview}"`);
    console.log(`              → ${audioFile}`);

    try {
      await generateAudio(text, filePath);
      console.log(`   ✅  Created\n`);
      generated++;
      if (i < tasks.length - 1) await sleepMs(400);
    } catch (err: any) {
      console.log(`   ❌  ERROR: ${err.message}\n`);
      errors++;
    }
  }

  console.log(`\n✅ Done: ${generated} generated, ${skipped} skipped, ${errors} errors.\n`);
}

main().catch(err => {
  console.error('\n❌ Fatal:', err.message);
  process.exit(1);
});
