#!/usr/bin/env node
/**
 * generate-audio.js
 * Extrai todas as frases em inglês do guia e gera MP3s com OpenAI TTS (voz nova).
 * Depois adiciona data-audio="sounds/XXX.mp3" em cada card do HTML.
 *
 * Uso:
 *   OPENAI_API_KEY=sk-... node generate-audio.js
 *
 * Modelos disponíveis:  tts-1 (rápido/barato)  |  tts-1-hd (mais qualidade)
 * Vozes disponíveis:    nova · shimmer · alloy · echo · fable · onyx
 */

'use strict';

const https = require('https');
const fs    = require('fs');
const path  = require('path');

// ── Configuração ─────────────────────────────────────────────────────────────
const API_KEY       = process.env.OPENAI_API_KEY;
const HTML_FILE     = path.join(__dirname, 'guia-amy-fase1.html');
const SOUNDS_DIR    = path.join(__dirname, 'sounds');
const MODEL         = 'gpt-4o-mini-tts';
const VOICE         = 'sage';
const SPEED         = 1.0;
const INSTRUCTIONS  = 'Speak warmly, gently and playfully — like a loving parent tenderly talking to their sweet newborn baby girl. Use a cozy, nurturing and slightly childlike tone, with good volume, clear articulation, and natural warmth. Make every phrase feel like a soft hug.';
const FILE_PREFIX   = 'sage-';  // prefixo dos arquivos MP3
const DELAY_MS      = 400;      // delay entre chamadas API

if (!API_KEY) {
  console.error('\n❌  OPENAI_API_KEY não encontrada.');
  console.error('    Use: OPENAI_API_KEY=sk-... node generate-audio.js\n');
  process.exit(1);
}

if (!fs.existsSync(SOUNDS_DIR)) {
  fs.mkdirSync(SOUNDS_DIR, { recursive: true });
  console.log(`📁 Pasta criada: ./sounds/`);
}

// ── Leitura do HTML ───────────────────────────────────────────────────────────
const html = fs.readFileSync(HTML_FILE, 'utf-8');

function decodeEntities(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\u00a0/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Extrai textContent de um elemento com a classe especificada
function extractByClass(chunk, className) {
  const re = new RegExp(`class="${className}"[^>]*>([\\s\\S]*?)<\\/p>`);
  const m  = chunk.match(re);
  if (!m) return null;
  const text = decodeEntities(m[1].replace(/<[^>]+>/g, ''));
  return text || null;
}

// Remove aspas tipográficas ao redor da frase
function stripSurroundingQuotes(str) {
  return str.replace(/^[\u201c\u201d\u2018\u2019"']+|[\u201c\u201d\u2018\u2019"']+$/g, '').trim();
}

// ── Extração de cards ─────────────────────────────────────────────────────────
// Usa matchAll para obter posição exata de cada card no HTML
const cardPattern = /<div class="(card|pv-card|obj-card|song-card)([^>]*)>/g;
const allMatches  = [...html.matchAll(cardPattern)];

console.log(`\n🔍 ${allMatches.length} cards encontrados no HTML...\n`);

const seen     = new Map(); // clean → filename (deduplicação)
const cardData = [];        // entry por card (em ordem de aparição)
let   fileIdx  = 1;

allMatches.forEach((match, i) => {
  const contentStart = match.index + match[0].length;
  // conteúdo até o início do próximo card (evita problema com divs aninhados)
  const contentEnd   = i + 1 < allMatches.length
    ? allMatches[i + 1].index
    : html.length;
  const chunk = html.slice(contentStart, contentEnd);

  // Prioridade: frase longa embaixo > palavra/nome principal
  let rawText = extractByClass(chunk, 'phrase')
             || extractByClass(chunk, 'example')
             || extractByClass(chunk, 'obj-phrase')
             || extractByClass(chunk, 'en')
             || extractByClass(chunk, 'obj-en');

  // song-card: fallback para o primeiro <p>
  if (!rawText) {
    const pm = chunk.match(/<p[^>]*>([\s\S]*?)<\/p>/);
    if (pm) rawText = decodeEntities(pm[1].replace(/<[^>]+>/g, ''));
  }

  const clean = rawText ? stripSurroundingQuotes(rawText) : null;

  let file = null;
  if (clean) {
    if (seen.has(clean)) {
      file = seen.get(clean); // reutiliza MP3 para texto duplicado
    } else {
      file = `${FILE_PREFIX}${String(fileIdx).padStart(3, '0')}.mp3`;
      seen.set(clean, file);
      fileIdx++;
    }
  }

  cardData.push({ openTag: match[0], index: match.index, rawText, clean, file });
});

console.log(`🎯 ${seen.size} frases únicas para gerar.\n`);

// ── OpenAI TTS (HTTPS nativo, sem dependências) ───────────────────────────────
function generateAudio(text, filePath) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify({ model: MODEL, input: text, voice: VOICE, speed: SPEED, instructions: INSTRUCTIONS });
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
        let errBody = '';
        res.on('data', d => errBody += d.toString());
        res.on('end', () => reject(new Error(`HTTP ${res.statusCode}: ${errBody}`)));
        return;
      }
      const chunks = [];
      res.on('data', chunk => chunks.push(chunk));
      res.on('end', () => {
        fs.writeFileSync(filePath, Buffer.concat(chunks));
        resolve();
      });
    });

    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

// ── Geração de todos os áudios ────────────────────────────────────────────────
async function main() {
  const unique    = [...seen.entries()]; // [clean, filename]
  let generated = 0, skipped = 0, errors = 0;

  for (let i = 0; i < unique.length; i++) {
    const [clean, file] = unique[i];
    const filePath      = path.join(SOUNDS_DIR, file);
    const preview       = clean.length > 60 ? clean.substring(0, 60) + '…' : clean;

    if (fs.existsSync(filePath)) {
      console.log(`⏭️  [${i+1}/${unique.length}] Já existe — ${file}`);
      skipped++;
      continue;
    }

    console.log(`🎙️  [${i+1}/${unique.length}] "${preview}"`);

    try {
      await generateAudio(clean, filePath);
      console.log(`    ✅  → sounds/${file}`);
      generated++;
      if (i < unique.length - 1) await new Promise(r => setTimeout(r, DELAY_MS));
    } catch (err) {
      console.log(`    ❌  ERRO: ${err.message}`);
      errors++;
    }
  }

  // ── Atualiza o HTML com atributos data-audio ──────────────────────────────
  console.log('\n📝 Atualizando HTML com data-audio...');

  let updatedHtml = '';
  let lastIdx = 0;

  cardData.forEach(({ openTag, index, file }) => {
    updatedHtml += html.slice(lastIdx, index);
    if (file) {
      // insere data-audio antes do > de fechamento da tag
      updatedHtml += openTag.replace(/>$/, ` data-audio="sounds/${file}">`); // ${MODEL}/${VOICE}
    } else {
      updatedHtml += openTag;
    }
    lastIdx = index + openTag.length;
  });

  updatedHtml += html.slice(lastIdx);
  fs.writeFileSync(HTML_FILE, updatedHtml, 'utf-8');

  console.log('\n' + '─'.repeat(52));
  console.log(`✅  Concluído!`);
  console.log(`   🎵  Gerados:       ${generated}`);
  console.log(`   ⏭️   Já existiam:   ${skipped}`);
  if (errors > 0)
  console.log(`   ❌  Erros:         ${errors}`);
  console.log(`   📁  Pasta:        ./sounds/`);
  console.log(`   📄  HTML:         data-audio adicionado em cada card`);
  console.log('─'.repeat(52) + '\n');
}

main().catch(err => {
  console.error('\n❌ Erro fatal:', err.message);
  process.exit(1);
});
