import fs from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';

// ── Data Imports ──────────────────────────────────────────────────────────────
// Import the actual phrase data to generate audios
import {
  morning, feeding, diaper, bath, sleep, comfort, play, affection,
  babyItems, phrasalVerbs, babyRoom
} from '../data/phase-one';

// ── Variables & Config ───────────────────────────────────────────────────────
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUT_DIR = path.join(__dirname, '../public/sounds');
const MODEL = 'gpt-4o-mini-tts';
const SPEED = 1.0;
const VOICE = 'sage';
const INSTRUCTIONS = 'Speak warmly, gently and playfully — like a loving parent tenderly talking to their sweet newborn baby girl. Use a cozy, nurturing and slightly childlike tone, with good volume, clear articulation, and natural warmth. Make every phrase feel like a soft hug.';

// ── Aggregating Data ─────────────────────────────────────────────────────────
interface ExtractData {
  text: string;
  audioKey: string;
}

const phrasesToGenerate: ExtractData[] = [];

// Helper to reliably extract the audio key we set up (001, 002, etc.)
// In a real scenario, we loop exactly the same way the React component does,
// or we just look up the default text and guess its sequence if audioKey isn't strictly defined.
// Actually, in `data/phase-one.ts` we didn't hardcode audioKey, the UI maps it dynamically!
// Since it's dynamic, we must replicate the sequence here.

let idx = 1;
const nextKey = () => String(idx++).padStart(3, '0');

function addPhrases(arr: { en: string; phrase?: string }[]) {
  for (const item of arr) {
    const text = item.phrase || item.en; // ItemCard / ObjCard use 'phrase', PhraseCard uses 'en'
    phrasesToGenerate.push({ text, audioKey: nextKey() });
  }
}

function extractAll() {
  addPhrases(morning);
  addPhrases(feeding);
  addPhrases(diaper);
  addPhrases(bath);
  addPhrases(sleep);
  addPhrases(comfort);
  addPhrases(play);
  addPhrases(affection);
  addPhrases(babyItems);
  // songs don't have audio generation yet
  addPhrases(phrasalVerbs.map(pv => ({ en: pv.example }))); // Phrasal verbs use example
  addPhrases(babyRoom); // ObjCard uses phrase
}

// ── Generation Logic ─────────────────────────────────────────────────────────
function generateAudio(text: string, voice: string, filePath: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const API_KEY = process.env.OPENAI_API_KEY;
    if (!API_KEY) {
      return reject(new Error('OPENAI_API_KEY is not defined'));
    }

    const body = JSON.stringify({ model: MODEL, input: text, voice, speed: SPEED, instructions: INSTRUCTIONS });
    const opts = {
      hostname: 'api.openai.com',
      path: '/v1/audio/speech',
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(body),
      },
    };
    
    const req = https.request(opts, (res) => {
      if (res.statusCode !== 200) {
        let errStr = '';
        res.on('data', d => errStr += d.toString());
        res.on('end', () => reject(new Error(`HTTP ${res.statusCode}: ${errStr}`)));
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

async function main() {
  extractAll();
  console.log(`\n🔍 Found ${phrasesToGenerate.length} phrases to generate audio for phase-one.`);

  if (!fs.existsSync(OUT_DIR)) {
    fs.mkdirSync(OUT_DIR, { recursive: true });
  }

  let generated = 0;
  let skipped = 0;
  let errors = 0;

  for (let i = 0; i < phrasesToGenerate.length; i++) {
    const { text, audioKey } = phrasesToGenerate[i];
    const fileName = `${VOICE}-${audioKey}.mp3`;
    const filePath = path.join(OUT_DIR, fileName);
    const preview = text.length > 55 ? text.substring(0, 55) + '…' : text;

    if (fs.existsSync(filePath)) {
      console.log(`⏭️  [${i + 1}/${phrasesToGenerate.length}] Already exists — ${fileName}`);
      skipped++;
      continue;
    }

    console.log(`   [${i + 1}/${phrasesToGenerate.length}] "${preview}" -> ${fileName}`);
    try {
      await generateAudio(text, VOICE, filePath);
      console.log(`   ✅  Created ${fileName}`);
      generated++;
      if (i < phrasesToGenerate.length - 1) await sleepMs(400); 
    } catch (err: any) {
      console.log(`   ❌  ERROR: ${err.message}`);
      errors++;
    }
  }

  console.log(`\n✅ Finished: ${generated} generated, ${skipped} skipped, ${errors} errors.\n`);
}

main().catch(err => {
  console.error('\n❌ Fatal error:', err.message);
  process.exit(1);
});
