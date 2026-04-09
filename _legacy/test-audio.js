#!/usr/bin/env node
/**
 * test-audio.js
 * Extrai todas as frases inglesas do guia e gera MP3s para comparação
 * entre as vozes nova e sage (gpt-4o-mini-tts).
 *
 * Resultado:
 *   voice-tests/nova/001.mp3 ... NNN.mp3
 *   voice-tests/sage/001.mp3 ... NNN.mp3
 *
 * Uso: OPENAI_API_KEY=sk-... node test-audio.js
 */

'use strict';

const https = require('https');
const fs    = require('fs');
const path  = require('path');

// ── Config ────────────────────────────────────────────────────────────────────
const API_KEY      = process.env.OPENAI_API_KEY;
const HTML_FILE    = path.join(__dirname, 'guia-amy-fase1.html');
const OUT_ROOT     = path.join(__dirname, 'voice-tests');
const MODEL        = 'gpt-4o-mini-tts';
const SPEED        = 1.0;
const INSTRUCTIONS = 'Speak warmly and gently — like a loving parent softly talking to their newborn baby girl. Use a caring, nurturing tone with natural pauses between phrases.';
const VOICES       = ['nova', 'sage'];
const DELAY_MS     = 350;

if (!API_KEY) {
  console.error('\n❌  OPENAI_API_KEY não encontrada.');
  console.error('    Use: OPENAI_API_KEY=sk-... node test-audio.js\n');
  process.exit(1);
}

// ── Parsing do HTML — apenas seção #manha ────────────────────────────────────
const fullHtml   = fs.readFileSync(HTML_FILE, 'utf-8');
const secStart   = fullHtml.indexOf('id="manha"');
const secEnd     = fullHtml.indexOf('</section>', secStart) + '</section>'.length;
const html       = fullHtml.slice(secStart, secEnd);

function decodeEntities(str) {
  return str
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
}
function extractByClass(chunk, cls) {
  const re = new RegExp(`class="${cls}"[^>]*>([\\s\\S]*?)<\\/p>`);
  const m  = chunk.match(re);
  if (!m) return null;
  return decodeEntities(m[1].replace(/<[^>]+>/g, '')) || null;
}
function stripQuotes(str) {
  return str.replace(/^[\u201c\u201d\u2018\u2019"']+|[\u201c\u201d\u2018\u2019"']+$/g, '').trim();
}

const cardPattern = /<div class="(card|pv-card|obj-card|song-card)([^>]*)>/g;
const allMatches  = [...html.matchAll(cardPattern)];

const seen    = new Map(); // clean text → numeric key
const phrases = [];        // [{ key, clean }]
let   idx     = 1;

allMatches.forEach((match, i) => {
  const start = match.index + match[0].length;
  const end   = i + 1 < allMatches.length ? allMatches[i + 1].index : html.length;
  const chunk = html.slice(start, end);

  let raw = extractByClass(chunk, 'phrase')
         || extractByClass(chunk, 'example')
         || extractByClass(chunk, 'obj-phrase')
         || extractByClass(chunk, 'en')
         || extractByClass(chunk, 'obj-en');

  if (!raw) {
    const pm = chunk.match(/<p[^>]*>([\s\S]*?)<\/p>/);
    if (pm) raw = decodeEntities(pm[1].replace(/<[^>]+>/g, ''));
  }

  const clean = raw ? stripQuotes(raw) : null;
  if (!clean || seen.has(clean)) return;

  const key = String(idx).padStart(3, '0');
  seen.set(clean, key);
  phrases.push({ key, clean });
  idx++;
});

console.log(`\n🔍 ${phrases.length} frases únicas encontradas.\n`);

// ── Criar pastas ──────────────────────────────────────────────────────────────
if (!fs.existsSync(OUT_ROOT)) fs.mkdirSync(OUT_ROOT);
for (const voice of VOICES) {
  const dir = path.join(OUT_ROOT, voice);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir);
    console.log(`📁 Pasta criada: voice-tests/${voice}/`);
  }
}

// ── OpenAI TTS ────────────────────────────────────────────────────────────────
function generateAudio(text, voice, filePath) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify({ model: MODEL, input: text, voice, speed: SPEED, instructions: INSTRUCTIONS });
    const opts  = {
      hostname: 'api.openai.com',
      path:     '/v1/audio/speech',
      method:   'POST',
      headers: {
        'Authorization':  `Bearer ${API_KEY}`,
        'Content-Type':   'application/json',
        'Content-Length': Buffer.byteLength(body),
      },
    };
    const req = https.request(opts, (res) => {
      if (res.statusCode !== 200) {
        let err = '';
        res.on('data', d => err += d.toString());
        res.on('end', () => reject(new Error(`HTTP ${res.statusCode}: ${err}`)));
        return;
      }
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => { fs.writeFileSync(filePath, Buffer.concat(chunks)); resolve(); });
    });
    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

// ── Geração ───────────────────────────────────────────────────────────────────
async function main() {
  for (const voice of VOICES) {
    let generated = 0, skipped = 0, errors = 0;
    console.log(`\n${'─'.repeat(50)}`);
    console.log(`🎙️  Gerando voz: ${voice.toUpperCase()} (${phrases.length} frases)`);
    console.log('─'.repeat(50));

    for (let i = 0; i < phrases.length; i++) {
      const { key, clean } = phrases[i];
      const filePath = path.join(OUT_ROOT, voice, `${key}.mp3`);
      const preview  = clean.length > 55 ? clean.substring(0, 55) + '…' : clean;

      if (fs.existsSync(filePath)) {
        console.log(`⏭️  [${i+1}/${phrases.length}] Já existe — ${voice}/${key}.mp3`);
        skipped++;
        continue;
      }

      console.log(`   [${i+1}/${phrases.length}] "${preview}"`);
      try {
        await generateAudio(clean, voice, filePath);
        console.log(`   ✅  → voice-tests/${voice}/${key}.mp3`);
        generated++;
        if (i < phrases.length - 1) await sleep(DELAY_MS);
      } catch (err) {
        console.log(`   ❌  ERRO: ${err.message}`);
        errors++;
      }
    }

    console.log(`\n   ✅ ${voice}: ${generated} gerados · ${skipped} já existiam · ${errors} erros`);
  }

  console.log('\n' + '═'.repeat(50));
  console.log('🎧  Pronto para comparar!');
  console.log('   📁  voice-tests/nova/   ← abra no Finder e ouça');
  console.log('   📁  voice-tests/sage/   ← compare lado a lado');
  console.log('═'.repeat(50) + '\n');
}

main().catch(err => {
  console.error('\n❌ Erro fatal:', err.message);
  process.exit(1);
});
