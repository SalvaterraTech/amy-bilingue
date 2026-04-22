// ── Amy Bilingue — Phase One Data ────────────────────────────────────────────
// Audio files live at /public/sounds/phase-one/{sectionId}-{001}.mp3
// Each section has its own independent numbering (not a global counter).
// To regenerate audio: npm run generate:audio

import type { PhaseData } from './types';
import { Icons, ObjIcons, SongIcons } from './icons';

export const phaseOne: PhaseData = {
  id: 'phase-one',
  number: 1,
  label: 'Fase 1',
  title: 'Recém-Nascida',
  ageRange: '0–6 meses',

  sections: [

    // ── 1. MANHÃ ───────────────────────────────────────────────────────────────
    {
      id: 'manha',
      navTag: 'Manhã',
      title: 'Bom dia / Acordando',
      icon: Icons.manha,
      color: 'pink',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: 'Good morning, Amy!',             pt: 'Bom dia, Amy!',                          audioFile: '/sounds/phase-one/manha-001-sage.mp3' },
        { type: 'phrase', en: 'Good morning, sunshine!',        pt: 'Bom dia, meu sol!',                      audioFile: '/sounds/phase-one/manha-002-sage.mp3' },
        { type: 'phrase', en: 'Rise and shine!',                pt: 'Acorda e brilha!',                       audioFile: '/sounds/phase-one/manha-003-sage.mp3' },
        { type: 'phrase', en: 'Wakey wakey!',                   pt: 'Acordaaaa!',                             audioFile: '/sounds/phase-one/manha-004-sage.mp3' },
        { type: 'phrase', en: "Look who's awake!",              pt: 'Olha quem acordou!',                     audioFile: '/sounds/phase-one/manha-005-sage.mp3' },
        { type: 'phrase', en: 'Good morning, sleepyhead!',      pt: 'Bom dia, dorminhoca!',                   audioFile: '/sounds/phase-one/manha-006-sage.mp3' },
        { type: 'phrase', en: "There's my girl!",               pt: 'Aí está minha menina!',                  audioFile: '/sounds/phase-one/manha-007-sage.mp3' },
        { type: 'phrase', en: 'Did you sleep well?',            pt: 'Você dormiu bem?',                       audioFile: '/sounds/phase-one/manha-008-sage.mp3' },
        { type: 'phrase', en: 'How are you feeling today?',     pt: 'Como você está se sentindo hoje?',       audioFile: '/sounds/phase-one/manha-009-sage.mp3' },
        { type: 'phrase', en: 'Look at that beautiful smile!',  pt: 'Olha esse sorriso lindo!',               audioFile: '/sounds/phase-one/manha-010-sage.mp3' },
        { type: 'phrase', en: 'Did you have good dreams?',      pt: 'Você teve bons sonhos?',                 audioFile: '/sounds/phase-one/manha-011-sage.mp3' },
        { type: 'phrase', en: "It's a brand new day!",          pt: 'É um dia novo e lindo!',                 audioFile: '/sounds/phase-one/manha-012-sage.mp3' },
      ],
    },

    // ── 2. ALIMENTAÇÃO ────────────────────────────────────────────────────────
    {
      id: 'alimentacao',
      navTag: 'Alimentação',
      title: 'Alimentação',
      icon: Icons.alimentacao,
      color: 'teal',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: 'Are you hungry?',              pt: 'Você está com fome?',              audioFile: '/sounds/phase-one/alimentacao-001-alloy.mp3' },
        { type: 'phrase', en: "It's feeding time!",           pt: 'É hora de comer!',                 audioFile: '/sounds/phase-one/alimentacao-002-alloy.mp3' },
        { type: 'phrase', en: 'Here comes the milk!',         pt: 'Aí vem o leite!',                  audioFile: '/sounds/phase-one/alimentacao-003-alloy.mp3' },
        { type: 'phrase', en: 'Is that yummy?',               pt: 'Está gostoso?',                    audioFile: '/sounds/phase-one/alimentacao-004-alloy.mp3' },
        { type: 'phrase', en: 'Good girl! You ate so well!',  pt: 'Boa menina! Você comeu muito bem!', audioFile: '/sounds/phase-one/alimentacao-005-alloy.mp3' },
        { type: 'phrase', en: 'You must be so full now!',     pt: 'Você deve estar tão cheia agora!', audioFile: '/sounds/phase-one/alimentacao-006-alloy.mp3' },
        { type: 'phrase', en: "Let's burp!",                  pt: 'Vamos arrotar!',                   audioFile: '/sounds/phase-one/alimentacao-007-alloy.mp3' },
        { type: 'phrase', en: 'Pat, pat, pat on your back.',  pt: 'Tapinha, tapinha, tapinha nas costas.', audioFile: '/sounds/phase-one/alimentacao-008-alloy.mp3' },
      ],
    },

    // ── 3. FRALDA ─────────────────────────────────────────────────────────────
    {
      id: 'fralda',
      navTag: 'Fralda',
      title: 'Troca de Fralda',
      icon: Icons.fralda,
      color: 'yellow',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: "Let's change your diaper!",  pt: 'Vamos trocar sua fralda!',        audioFile: '/sounds/phase-one/fralda-001-ash.mp3' },
        { type: 'phrase', en: 'You have a dirty diaper!',   pt: 'Você está com a fralda suja!',    audioFile: '/sounds/phase-one/fralda-002-ash.mp3' },
        { type: 'phrase', en: 'Let me clean you up.',       pt: 'Deixa eu te limpar.',             audioFile: '/sounds/phase-one/fralda-003-ash.mp3' },
        { type: 'phrase', en: 'There we go! All clean!',    pt: 'Pronto! Toda limpinha!',          audioFile: '/sounds/phase-one/fralda-004-ash.mp3' },
        { type: 'phrase', en: "Doesn't that feel better?",  pt: 'Não está melhor assim?',          audioFile: '/sounds/phase-one/fralda-005-ash.mp3' },
        { type: 'phrase', en: "You're all fresh now!",      pt: 'Você está toda fresquinha agora!', audioFile: '/sounds/phase-one/fralda-006-ash.mp3' },
      ],
    },

    // ── 4. BANHO ──────────────────────────────────────────────────────────────
    {
      id: 'banho',
      navTag: 'Banho',
      title: 'Banho',
      icon: Icons.banho,
      color: 'green',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: 'Bath time!',                      pt: 'Hora do banho!',                      audioFile: '/sounds/phase-one/banho-001-coral.mp3' },
        { type: 'phrase', en: 'Is the water warm enough?',       pt: 'A água está quentinha?',              audioFile: '/sounds/phase-one/banho-002-coral.mp3' },
        { type: 'phrase', en: "Let's wash your hair.",           pt: 'Vamos lavar seu cabelo.',             audioFile: '/sounds/phase-one/banho-003-coral.mp3' },
        { type: 'phrase', en: "Let's wash your little hands.",   pt: 'Vamos lavar suas mãozinhas.',        audioFile: '/sounds/phase-one/banho-004-coral.mp3' },
        { type: 'phrase', en: 'Almost done!',                    pt: 'Quase acabou!',                       audioFile: '/sounds/phase-one/banho-005-coral.mp3' },
        { type: 'phrase', en: 'All done! You smell so good!',    pt: 'Acabou! Você cheira tão bem!',        audioFile: '/sounds/phase-one/banho-006-coral.mp3' },
        { type: 'phrase', en: 'Let me dry you off!',             pt: 'Deixa eu te secar!',                  audioFile: '/sounds/phase-one/banho-007-coral.mp3' },
        { type: 'phrase', en: "Let's pat you dry!",              pt: 'Vamos dar tapinhas pra secar!',       audioFile: '/sounds/phase-one/banho-008-coral.mp3' },
        { type: 'phrase', en: 'Nice and dry!',                   pt: 'Sequinha!',                           audioFile: '/sounds/phase-one/banho-009-coral.mp3' },
        { type: 'phrase', en: 'Let me wrap you up!',             pt: 'Deixa eu te enrolar!',                audioFile: '/sounds/phase-one/banho-010-coral.mp3' },
      ],
    },

    // ── 5. DORMIR ─────────────────────────────────────────────────────────────
    {
      id: 'dormir',
      navTag: 'Dormir',
      title: 'Hora de Dormir',
      icon: Icons.dormir,
      color: 'orange',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: "It's nap time!",                        pt: 'É hora da soneca!',                        audioFile: '/sounds/phase-one/dormir-001-nova.mp3' },
        { type: 'phrase', en: "It's bedtime, Amy.",                    pt: 'É hora de dormir, Amy.',                   audioFile: '/sounds/phase-one/dormir-002-nova.mp3' },
        { type: 'phrase', en: 'Time to sleep, my love.',               pt: 'Hora de dormir, meu amor.',                audioFile: '/sounds/phase-one/dormir-003-nova.mp3' },
        { type: 'phrase', en: 'Daddy loves you so much.',              pt: 'O papai te ama muito.',                    audioFile: '/sounds/phase-one/dormir-004-nova.mp3' },
        { type: 'phrase', en: 'Close your little eyes.',               pt: 'Fecha os olhinhos.',                       audioFile: '/sounds/phase-one/dormir-005-nova.mp3' },
        { type: 'phrase', en: 'Sweet dreams, baby girl.',              pt: 'Sonhos doces, meu bebê.',                  audioFile: '/sounds/phase-one/dormir-006-nova.mp3' },
        { type: 'phrase', en: 'Sleep tight.',                          pt: 'Durma bem.',                               audioFile: '/sounds/phase-one/dormir-007-nova.mp3' },
        { type: 'phrase', en: "I'll be right here when you wake up.",  pt: 'Vou estar aqui quando você acordar.',      audioFile: '/sounds/phase-one/dormir-008-nova.mp3' },
      ],
    },

    // ── 6. CONSOLAR ───────────────────────────────────────────────────────────
    {
      id: 'consolar',
      navTag: 'Consolar',
      title: 'Quando Ela Está Chorando',
      icon: Icons.consolar,
      color: 'red',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: "What's wrong, baby?",             pt: 'O que foi, bebê?',                     audioFile: '/sounds/phase-one/consolar-001-shimmer.mp3' },
        { type: 'phrase', en: "It's okay, I'm here.",            pt: 'Está tudo bem, estou aqui.',           audioFile: '/sounds/phase-one/consolar-002-shimmer.mp3' },
        { type: 'phrase', en: "Don't cry, don't cry.",           pt: 'Não chora, não chora.',                audioFile: '/sounds/phase-one/consolar-003-shimmer.mp3' },
        { type: 'phrase', en: "Daddy's got you.",                pt: 'O papai está com você.',               audioFile: '/sounds/phase-one/consolar-004-shimmer.mp3' },
        { type: 'phrase', en: 'Are you cold? Are you hot?',      pt: 'Você está com frio? Com calor?',       audioFile: '/sounds/phase-one/consolar-005-shimmer.mp3' },
        { type: 'phrase', en: 'Everything is going to be okay.', pt: 'Vai ficar tudo bem.',                  audioFile: '/sounds/phase-one/consolar-006-shimmer.mp3' },
      ],
    },

    // ── 7. BRINCAR ────────────────────────────────────────────────────────────
    {
      id: 'brincar',
      navTag: 'Brincar',
      title: 'Brincando e Estimulando',
      icon: Icons.brincar,
      color: 'purple',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: 'Look at this!',              pt: 'Olha isso!',                      audioFile: '/sounds/phase-one/brincar-001-sage.mp3' },
        { type: 'phrase', en: 'Can you see the colors?',    pt: 'Você consegue ver as cores?',     audioFile: '/sounds/phase-one/brincar-002-sage.mp3' },
        { type: 'phrase', en: 'Red! Blue! Yellow!',         pt: 'Vermelho! Azul! Amarelo!',        audioFile: '/sounds/phase-one/brincar-003-sage.mp3' },
        { type: 'phrase', en: 'Look at daddy!',             pt: 'Olha pro papai!',                 audioFile: '/sounds/phase-one/brincar-004-sage.mp3' },
        { type: 'phrase', en: 'Peek-a-boo!',                pt: 'Achou! / Cu-cu!',                 audioFile: '/sounds/phase-one/brincar-005-sage.mp3' },
        { type: 'phrase', en: "Where's Amy? There she is!", pt: 'Cadê a Amy? Achei!',              audioFile: '/sounds/phase-one/brincar-006-sage.mp3' },
        { type: 'phrase', en: "You're so smart!",           pt: 'Você é tão esperta!',             audioFile: '/sounds/phase-one/brincar-007-sage.mp3' },
        { type: 'phrase', en: 'High five!',                 pt: 'Dá um toco!',                     audioFile: '/sounds/phase-one/brincar-008-sage.mp3' },
        { type: 'phrase', en: 'Shake, shake, shake!',       pt: 'Mexe, mexe, mexe!',               audioFile: '/sounds/phase-one/brincar-009-sage.mp3' },
      ],
    },

    // ── 8. CARINHO ────────────────────────────────────────────────────────────
    {
      id: 'carinho',
      navTag: 'Carinho',
      title: 'Carinho e Afeto',
      icon: Icons.carinho,
      color: 'blue',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: 'I love you so much, Amy.',        pt: 'Eu te amo muito, Amy.',                  audioFile: '/sounds/phase-one/carinho-001-alloy.mp3' },
        { type: 'phrase', en: "You're my favorite girl.",        pt: 'Você é minha garota favorita.',          audioFile: '/sounds/phase-one/carinho-002-alloy.mp3' },
        { type: 'phrase', en: 'Daddy is here.',                  pt: 'O papai está aqui.',                     audioFile: '/sounds/phase-one/carinho-003-alloy.mp3' },
        { type: 'phrase', en: "You're so beautiful.",            pt: 'Você é tão linda.',                      audioFile: '/sounds/phase-one/carinho-004-alloy.mp3' },
        { type: 'phrase', en: "I'm so happy you're here.",       pt: 'Estou tão feliz que você está aqui.',    audioFile: '/sounds/phase-one/carinho-005-alloy.mp3' },
        { type: 'phrase', en: 'You make me so happy.',           pt: 'Você me faz tão feliz.',                 audioFile: '/sounds/phase-one/carinho-006-alloy.mp3' },
        { type: 'phrase', en: 'Give me a hug!',                  pt: 'Me dá um abraço!',                       audioFile: '/sounds/phase-one/carinho-007-alloy.mp3' },
        { type: 'phrase', en: "You're doing so well!",           pt: 'Você está indo tão bem!',                audioFile: '/sounds/phase-one/carinho-008-alloy.mp3' },
      ],
    },

    // ── 9. ITENS DO BEBÊ ──────────────────────────────────────────────────────
    {
      id: 'itens',
      navTag: 'Itens',
      title: 'Itens do Bebê',
      icon: Icons.itens,
      color: 'pink',
      layout: 'vocab-grid',
      items: [
        { type: 'vocab', en: 'Pacifier / Paci / Dummy',      pt: 'Chupeta',                phrase: "Here's your paci, baby. There you go!",            phrasePt: 'Aqui está sua chupeta, bebê. Pronto!',             audioFile: '/sounds/phase-one/itens-001-ash.mp3' },
        { type: 'vocab', en: 'Bib',                          pt: 'Babador',                phrase: "Let me put your bib on — feeding time!",            phrasePt: 'Deixa eu colocar seu babador — hora de comer!',    audioFile: '/sounds/phase-one/itens-002-ash.mp3' },
        { type: 'vocab', en: 'Rattle',                       pt: 'Chocalho',               phrase: 'Shake your rattle! Shake, shake, shake!',           phrasePt: 'Balança seu chocalho! Mexe, mexe, mexe!',          audioFile: '/sounds/phase-one/itens-003-ash.mp3' },
        { type: 'vocab', en: 'Stroller',                     pt: 'Carrinho de bebê',       phrase: "Time to go in the stroller! Let's go outside!",    phrasePt: 'Hora de ir no carrinho! Vamos lá fora!',           audioFile: '/sounds/phase-one/itens-004-ash.mp3' },
        { type: 'vocab', en: 'Car seat',                     pt: 'Cadeirinha do carro',    phrase: "Let's buckle you into your car seat. Click!",      phrasePt: 'Vamos te colocar na cadeirinha. Clique!',          audioFile: '/sounds/phase-one/itens-005-ash.mp3' },
        { type: 'vocab', en: 'Teething ring',                pt: 'Mordedor',               phrase: "Here's your teething ring — chew on that!",        phrasePt: 'Aqui está seu mordedor — morde bem!',              audioFile: '/sounds/phase-one/itens-006-ash.mp3' },
        { type: 'vocab', en: 'Wipes',                        pt: 'Lenços umedecidos',      phrase: 'Let me wipe your little hands. So clean!',         phrasePt: 'Deixa eu limpar suas mãozinhas. Limpinha!',        audioFile: '/sounds/phase-one/itens-007-ash.mp3' },
        { type: 'vocab', en: 'Ointment / Diaper cream',      pt: 'Pomada / Creme p/ fralda', phrase: 'A little cream to keep you comfy, okay?',        phrasePt: 'Um pouco de pomada pra ficar confortável, tá?',    audioFile: '/sounds/phase-one/itens-008-ash.mp3' },
        { type: 'vocab', en: 'Cotton balls',                 pt: 'Bolas de algodão',       phrase: 'Gentle, gentle with the cotton ball. So soft!',    phrasePt: 'Suave, suave com o algodão. Tão macio!',           audioFile: '/sounds/phase-one/itens-009-ash.mp3' },
        { type: 'vocab', en: 'Soft toy',                     pt: 'Bichinho de pelúcia',    phrase: "Here's your soft toy — give it a big squeeze!",    phrasePt: 'Aqui está seu bichinho — dá um abraço forte!',     audioFile: '/sounds/phase-one/itens-010-ash.mp3' },
        { type: 'vocab', en: 'Swaddle / Wrap',               pt: 'Manta de enrolar',       phrase: 'Let me swaddle you up nice and cozy!',             phrasePt: 'Deixa eu te enrolar bem confortável!',             audioFile: '/sounds/phase-one/itens-011-ash.mp3' },
        { type: 'vocab', en: 'Baby carrier',                 pt: 'Sling / Canguru',        phrase: "Daddy's going to carry you in the carrier!",       phrasePt: 'O papai vai te carregar no canguru!',              audioFile: '/sounds/phase-one/itens-012-ash.mp3' },
      ],
    },

    // ── 10. MÚSICAS ───────────────────────────────────────────────────────────
    {
      id: 'musicas',
      navTag: 'Músicas',
      title: 'Músicas Essenciais para Cantar',
      icon: Icons.musicas,
      color: 'teal',
      layout: 'songs-grid',
      items: [
        { type: 'song', icon: SongIcons.twinkle,  title: 'Twinkle Twinkle Little Star',     youtubeUrl: 'https://www.youtube.com/watch?v=yCjJyiqpAuU' },
        { type: 'song', icon: SongIcons.rowRow,   title: 'Row, Row, Row Your Boat',         youtubeUrl: 'https://www.youtube.com/watch?v=7oAaf1GNSOY' },
        { type: 'song', icon: SongIcons.sunshine, title: 'You Are My Sunshine',             youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
        { type: 'song', icon: SongIcons.hush,     title: 'Hush Little Baby',                youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
        { type: 'song', icon: SongIcons.wheels,   title: 'The Wheels on the Bus',           youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
        { type: 'song', icon: SongIcons.happy,    title: "If You're Happy and You Know It", youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
      ],
    },

    // ── 11. PHRASAL VERBS ─────────────────────────────────────────────────────
    {
      id: 'phrasal',
      navTag: 'Phrasal Verbs',
      title: 'Phrasal Verbs do Dia a Dia',
      icon: Icons.phrasal,
      color: 'yellow',
      layout: 'phrasal-grid',
      items: [
        { type: 'phrasal-verb', verb: 'pick up',   meaning: 'pegar no colo',             example: 'Daddy is going to pick you up!',       examplePt: 'O papai vai te pegar no colo!',                     audioFile: '/sounds/phase-one/phrasal-001-coral.mp3' },
        { type: 'phrasal-verb', verb: 'put down',  meaning: 'colocar (no berço, etc.)',  example: 'Let me put you down gently.',           examplePt: 'Deixa eu te colocar com cuidado.',                  audioFile: '/sounds/phase-one/phrasal-002-coral.mp3' },
        { type: 'phrasal-verb', verb: 'wake up',   meaning: 'acordar',                   example: 'Time to wake up, sleepy girl!',         examplePt: 'Hora de acordar, dorminhoca!',                      audioFile: '/sounds/phase-one/phrasal-003-coral.mp3' },
        { type: 'phrasal-verb', verb: 'calm down', meaning: 'acalmar',                   example: "Calm down, baby, it's okay.",           examplePt: 'Acalma, bebê, está tudo bem.',                      audioFile: '/sounds/phase-one/phrasal-004-coral.mp3' },
        { type: 'phrasal-verb', verb: 'wrap up',   meaning: 'enrolar',                   example: 'Let me wrap you up in your blanket.',   examplePt: 'Deixa eu te enrolar no cobertor.',                  audioFile: '/sounds/phase-one/phrasal-005-coral.mp3' },
        { type: 'phrasal-verb', verb: 'hold on',   meaning: 'espera / segura',           example: 'Hold on, daddy is coming!',             examplePt: 'Espera, o papai está vindo!',                       audioFile: '/sounds/phase-one/phrasal-006-coral.mp3' },
        { type: 'phrasal-verb', verb: 'look up',   meaning: 'olhar pra cima',            example: 'Look up! Can you see the mobile?',      examplePt: 'Olha pra cima! Você consegue ver o móbile?',        audioFile: '/sounds/phase-one/phrasal-007-coral.mp3' },
      ],
    },

    // ── 12. QUARTO DO BEBÊ ────────────────────────────────────────────────────
    {
      id: 'objetos',
      navTag: 'Quarto',
      title: 'Quarto do Bebê',
      icon: Icons.objetos,
      color: 'green',
      layout: 'object-grid',
      items: [
        { type: 'object', icon: ObjIcons.crib, en: 'Crib',               pt: 'Berço',                   phrase: 'Time to go to your crib, Amy!',                  phrasePt: 'Hora de ir para o seu berço, Amy!',                audioFile: '/sounds/phase-one/objetos-001-nova.mp3' },
        { type: 'object', icon: ObjIcons.mobile, en: 'Mobile',             pt: 'Móbile',                  phrase: 'Look at the mobile! So pretty!',                  phrasePt: 'Olha o móbile! Tão bonito!',                       audioFile: '/sounds/phase-one/objetos-002-nova.mp3' },
        { type: 'object', icon: ObjIcons.changingTable, en: 'Changing table',     pt: 'Fraldário',               phrase: "Let's go to the changing table!",                 phrasePt: 'Vamos pro fraldário!',                             audioFile: '/sounds/phase-one/objetos-003-nova.mp3' },
        { type: 'object', icon: ObjIcons.nightLight, en: 'Night light',        pt: 'Luminária noturna',       phrase: "See the night light? It's soft and warm.",        phrasePt: 'Viu a luminária? É suave e quentinha.',            audioFile: '/sounds/phase-one/objetos-004-nova.mp3' },
        { type: 'object', icon: ObjIcons.teddyBear, en: 'Teddy bear',         pt: 'Ursinho de pelúcia',      phrase: "Here's your teddy bear, give him a hug!",         phrasePt: 'Aqui está seu ursinho, dá um abraço!',             audioFile: '/sounds/phase-one/objetos-005-nova.mp3' },
        { type: 'object', icon: ObjIcons.rockingChair, en: 'Rocking chair',     pt: 'Cadeira de balanço',      phrase: "Let's sit in the rocking chair together.",        phrasePt: 'Vamos sentar na cadeira de balanço juntos.',       audioFile: '/sounds/phase-one/objetos-006-nova.mp3' },
        { type: 'object', icon: ObjIcons.mirror, en: 'Mirror',             pt: 'Espelho',                 phrase: 'Look in the mirror! Who is that cute baby?',      phrasePt: 'Olha no espelho! Quem é esse bebê lindo?',         audioFile: '/sounds/phase-one/objetos-007-nova.mp3' },
        { type: 'object', icon: ObjIcons.window, en: 'Window',             pt: 'Janela',                  phrase: 'Look at the window! Can you see outside?',        phrasePt: 'Olha a janela! Você consegue ver lá fora?',        audioFile: '/sounds/phase-one/objetos-008-nova.mp3' },
        { type: 'object', icon: ObjIcons.babyMonitor, en: 'Baby monitor',       pt: 'Monitor de bebê',         phrase: 'Daddy can always hear you on the monitor.',       phrasePt: 'O papai sempre consegue te ouvir pelo monitor.',   audioFile: '/sounds/phase-one/objetos-009-nova.mp3' },
        { type: 'object', icon: ObjIcons.blanket, en: 'Blanket',           pt: 'Cobertor',                phrase: "Let me tuck you in with your blanket!",           phrasePt: 'Deixa eu te aconchegar no cobertor!',              audioFile: '/sounds/phase-one/objetos-010-nova.mp3' },
        { type: 'object', icon: ObjIcons.wardrobe, en: 'Wardrobe / Closet',  pt: 'Guarda-roupa / Armário',  phrase: "Let's pick a cute outfit from the wardrobe!",     phrasePt: 'Vamos escolher uma roupinha no guarda-roupa!',     audioFile: '/sounds/phase-one/objetos-011-nova.mp3' },
        { type: 'object', icon: ObjIcons.dresser, en: 'Dresser',           pt: 'Cômoda',                  phrase: 'Your little clothes are in the dresser.',         phrasePt: 'Suas roupinhas estão na cômoda.',                  audioFile: '/sounds/phase-one/objetos-012-nova.mp3' },
        { type: 'object', icon: ObjIcons.rug, en: 'Rug',               pt: 'Tapete',                  phrase: 'Look at the colorful rug! So soft!',              phrasePt: 'Olha o tapete colorido! Tão macio!',               audioFile: '/sounds/phase-one/objetos-013-nova.mp3' },
        { type: 'object', icon: ObjIcons.shelf, en: 'Shelf',             pt: 'Prateleira',              phrase: 'All your books are on the shelf!',                phrasePt: 'Todos os seus livros estão na prateleira!',        audioFile: '/sounds/phase-one/objetos-014-nova.mp3' },
      ],
    },

    // ── 13. SAÚDE & CONFORTO ──────────────────────────────────────────────────
    {
      id: 'saude',
      navTag: 'Saúde',
      title: 'Saúde e Conforto',
      icon: Icons.saude,
      color: 'teal',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: 'Does your tummy hurt?',                  pt: 'Está doendo a barriguinha?',                       audioFile: '/sounds/phase-one/saude-001-shimmer.mp3' },
        { type: 'phrase', en: 'Are you uncomfortable, my love?',        pt: 'Você está desconfortável, meu amor?',               audioFile: '/sounds/phase-one/saude-002-shimmer.mp3' },
        { type: 'phrase', en: "Something's bothering you, isn't it?",   pt: 'Alguma coisa está te incomodando, né?',             audioFile: '/sounds/phase-one/saude-003-shimmer.mp3' },
        { type: 'phrase', en: 'Let me rub your belly.',                 pt: 'Deixa eu massagear sua barriguinha.',               audioFile: '/sounds/phase-one/saude-004-shimmer.mp3' },
        { type: 'phrase', en: 'Is something hurting you?',              pt: 'Alguma coisa está te doendo?',                      audioFile: '/sounds/phase-one/saude-005-shimmer.mp3' },
        { type: 'phrase', en: 'Let me check your temperature.',         pt: 'Deixa eu medir sua temperatura.',                   audioFile: '/sounds/phase-one/saude-006-shimmer.mp3' },
        { type: 'phrase', en: 'You feel a little warm, sweetheart.',    pt: 'Você está um pouquinho quentinha, meu amor.',       audioFile: '/sounds/phase-one/saude-007-shimmer.mp3' },
        { type: 'phrase', en: "You're safe. I'm right here with you.",  pt: 'Você está segura. Estou aqui do seu lado.',         audioFile: '/sounds/phase-one/saude-008-shimmer.mp3' },
      ],
    },

    // ── 14. ROUPA ────────────────────────────────────────────────────────────
    {
      id: 'roupa',
      navTag: 'Roupa',
      title: 'Vestindo a Bebê',
      icon: Icons.roupa,
      color: 'yellow',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: "Let's get dressed!",              pt: 'Vamos se vestir!',                          audioFile: '/sounds/phase-one/roupa-001-sage.mp3' },
        { type: 'phrase', en: 'Time to put on your onesie.',     pt: 'Hora de colocar o body.',                  audioFile: '/sounds/phase-one/roupa-002-sage.mp3' },
        { type: 'phrase', en: 'Here comes your little sock!',    pt: 'Lá vem a meiinha!',                        audioFile: '/sounds/phase-one/roupa-003-sage.mp3' },
        { type: 'phrase', en: "Let's zip up your jacket.",       pt: 'Vamos fechar o zíper da jaqueta.',         audioFile: '/sounds/phase-one/roupa-004-sage.mp3' },
        { type: 'phrase', en: 'Your hat goes on your head.',     pt: 'O gorrinho vai na cabeça.',                audioFile: '/sounds/phase-one/roupa-005-sage.mp3' },
        { type: 'phrase', en: "Let's snap your buttons.",        pt: 'Vamos fechar os botõezinhos.',             audioFile: '/sounds/phase-one/roupa-006-sage.mp3' },
        { type: 'phrase', en: 'Cozy and warm!',                  pt: 'Quentinho e aconchegante!',                audioFile: '/sounds/phase-one/roupa-007-sage.mp3' },
        { type: 'phrase', en: 'You look so cute!',               pt: 'Você está tão linda!',                     audioFile: '/sounds/phase-one/roupa-008-sage.mp3' },
        { type: 'phrase', en: "Let's take off your shirt.",      pt: 'Vamos tirar a camisetinha.',               audioFile: '/sounds/phase-one/roupa-009-sage.mp3' },
        { type: 'phrase', en: 'Arms up, please!',                pt: 'Bracinhos pra cima, por favor!',           audioFile: '/sounds/phase-one/roupa-010-sage.mp3' },
      ],
    },

    // ── 15. PASSEIO ───────────────────────────────────────────────────────────
    {
      id: 'passeio',
      navTag: 'Passeio',
      title: 'Passeio & Mundo Exterior',
      icon: Icons.passeio,
      color: 'blue',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: "Let's go for a walk!",            pt: 'Vamos dar um passeio!',                    audioFile: '/sounds/phase-one/passeio-001-alloy.mp3' },
        { type: 'phrase', en: 'Look at the trees!',              pt: 'Olha as árvores!',                         audioFile: '/sounds/phase-one/passeio-002-alloy.mp3' },
        { type: 'phrase', en: 'Feel the breeze?',                pt: 'Sentiu a brisa?',                          audioFile: '/sounds/phase-one/passeio-003-alloy.mp3' },
        { type: 'phrase', en: 'Look at that bird!',              pt: 'Olha aquele passarinho!',                  audioFile: '/sounds/phase-one/passeio-004-alloy.mp3' },
        { type: 'phrase', en: "Let's wave to the neighbor.",     pt: 'Vamos acenar para o vizinho.',             audioFile: '/sounds/phase-one/passeio-005-alloy.mp3' },
        { type: 'phrase', en: 'Hear those cars?',                pt: 'Ouviu os carros?',                         audioFile: '/sounds/phase-one/passeio-006-alloy.mp3' },
        { type: 'phrase', en: "It's sunny today!",               pt: 'Está ensolarado hoje!',                    audioFile: '/sounds/phase-one/passeio-007-alloy.mp3' },
        { type: 'phrase', en: 'There are clouds in the sky.',    pt: 'Tem nuvens no céu.',                       audioFile: '/sounds/phase-one/passeio-008-alloy.mp3' },
        { type: 'phrase', en: "We're going home now.",           pt: 'Estamos indo para casa agora.',            audioFile: '/sounds/phase-one/passeio-009-alloy.mp3' },
        { type: 'phrase', en: 'Fresh air feels good!',           pt: 'Ar fresco é tão bom!',                     audioFile: '/sounds/phase-one/passeio-010-alloy.mp3' },
      ],
    },

    // ── 16. SENSAÇÕES ────────────────────────────────────────────────────────
    {
      id: 'sensacoes',
      navTag: 'Sensações',
      title: 'Sensações & Texturas',
      icon: Icons.sensacoes,
      color: 'purple',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: 'This is soft.',                   pt: 'Isso é macio.',                            audioFile: '/sounds/phase-one/sensacoes-001-ash.mp3' },
        { type: 'phrase', en: 'Feel how smooth this is.',        pt: 'Sente como isso é lisinho.',               audioFile: '/sounds/phase-one/sensacoes-002-ash.mp3' },
        { type: 'phrase', en: "That's rough!",                   pt: 'Isso é áspero!',                           audioFile: '/sounds/phase-one/sensacoes-003-ash.mp3' },
        { type: 'phrase', en: 'Is it warm or cold?',             pt: 'É quente ou frio?',                        audioFile: '/sounds/phase-one/sensacoes-004-ash.mp3' },
        { type: 'phrase', en: 'This is squishy!',                pt: 'Isso é moleinho!',                         audioFile: '/sounds/phase-one/sensacoes-005-ash.mp3' },
        { type: 'phrase', en: "Feel the water — it's wet.",      pt: 'Sente a água — está molhada.',             audioFile: '/sounds/phase-one/sensacoes-006-ash.mp3' },
        { type: 'phrase', en: 'This is fluffy!',                 pt: 'Isso é fofinho!',                          audioFile: '/sounds/phase-one/sensacoes-007-ash.mp3' },
        { type: 'phrase', en: "That's hard, isn't it?",          pt: 'Isso é duro, né?',                         audioFile: '/sounds/phase-one/sensacoes-008-ash.mp3' },
        { type: 'phrase', en: 'Touch it gently.',                pt: 'Toque com cuidado.',                       audioFile: '/sounds/phase-one/sensacoes-009-ash.mp3' },
        { type: 'phrase', en: 'Is it cold? Brr!',                pt: 'Está frio? Brrr!',                         audioFile: '/sounds/phase-one/sensacoes-010-ash.mp3' },
      ],
    },

    // ── 17. EMOÇÕES ───────────────────────────────────────────────────────────
    {
      id: 'emocoes',
      navTag: 'Emoções',
      title: 'Emoções',
      icon: Icons.emocoes,
      color: 'pink',
      layout: 'vocab-grid',
      items: [
        { type: 'vocab', en: 'Happy',          pt: 'Feliz',          phrase: 'You look so happy! Big happy smile!',        phrasePt: 'Você parece tão feliz! Sorriso feliz grandão!',        audioFile: '/sounds/phase-one/emocoes-001-coral.mp3' },
        { type: 'vocab', en: 'Tired',          pt: 'Cansada',        phrase: 'Are you tired, my love? Come rest.',         phrasePt: 'Você está cansada, meu amor? Vem descansar.',          audioFile: '/sounds/phase-one/emocoes-002-coral.mp3' },
        { type: 'vocab', en: 'Excited',        pt: 'Animada',        phrase: "You're excited! Kick those little legs!",    phrasePt: 'Você está animada! Chuta as perninhas!',               audioFile: '/sounds/phase-one/emocoes-003-coral.mp3' },
        { type: 'vocab', en: 'Fussy',          pt: 'Chorosa',        phrase: "A little fussy? Daddy's here — it's okay.", phrasePt: 'Um pouquinho chorosa? Papai está aqui — tudo bem.',    audioFile: '/sounds/phase-one/emocoes-004-coral.mp3' },
        { type: 'vocab', en: 'Content',        pt: 'Tranquila',      phrase: "You're so content right now.",               phrasePt: 'Você está tão tranquilinha agora.',                    audioFile: '/sounds/phase-one/emocoes-005-coral.mp3' },
        { type: 'vocab', en: 'Cozy',           pt: 'Aconchegada',    phrase: 'Are you feeling cozy? So warm and cozy!',   phrasePt: 'Você está se sentindo aconchegada? Tão quentinha!',    audioFile: '/sounds/phase-one/emocoes-006-coral.mp3' },
        { type: 'vocab', en: 'Surprised',      pt: 'Surpresa',       phrase: "You're surprised! Big eyes!",                phrasePt: 'Você está surpresa! Olhinhos arregalados!',            audioFile: '/sounds/phase-one/emocoes-007-coral.mp3' },
        { type: 'vocab', en: 'Grumpy',         pt: 'Mal-humorada',   phrase: "A little grumpy? That's okay, sweetheart.", phrasePt: 'Um pouquinho mal-humorada? Tudo bem, meu docinho.',    audioFile: '/sounds/phase-one/emocoes-008-coral.mp3' },
        { type: 'vocab', en: 'Joyful',         pt: 'Alegre',         phrase: "You're giggling — what a joyful sound!",    phrasePt: 'Você está rindo à toa — que som adorável!',           audioFile: '/sounds/phase-one/emocoes-009-coral.mp3' },
        { type: 'vocab', en: 'Calm',           pt: 'Calma',          phrase: 'Calm now. Calm and peaceful.',               phrasePt: 'Calma agora. Calma e tranquila.',                      audioFile: '/sounds/phase-one/emocoes-010-coral.mp3' },
      ],
    },

    // ── 18. ESPACIAL ──────────────────────────────────────────────────────────
    {
      id: 'espacial',
      navTag: 'Espacial',
      title: 'Noções Espaciais',
      icon: Icons.espacial,
      color: 'teal',
      layout: 'phrasal-grid',
      items: [
        { type: 'phrasal-verb', verb: 'in',       meaning: 'dentro · em',      example: "You're in Daddy's arms — safe and warm!",   examplePt: 'Você está no colo do Papai — segura e quentinha!',  audioFile: '/sounds/phase-one/espacial-001-nova.mp3' },
        { type: 'phrasal-verb', verb: 'on',       meaning: 'em cima',          example: 'The ball is on the floor.',                 examplePt: 'A bolinha está em cima do chão.',                    audioFile: '/sounds/phase-one/espacial-002-nova.mp3' },
        { type: 'phrasal-verb', verb: 'under',    meaning: 'embaixo',          example: 'Look — your toy is under the chair!',       examplePt: 'Olha — seu brinquedo está embaixo da cadeira!',     audioFile: '/sounds/phase-one/espacial-003-nova.mp3' },
        { type: 'phrasal-verb', verb: 'up',       meaning: 'para cima',        example: 'The bird is up in the sky!',                examplePt: 'O pássaro está lá em cima no céu!',                 audioFile: '/sounds/phase-one/espacial-004-nova.mp3' },
        { type: 'phrasal-verb', verb: 'next to',  meaning: 'do lado',          example: 'Your bottle is right here — next to you.', examplePt: 'Sua mamadeira está bem aqui — do seu lado.',         audioFile: '/sounds/phase-one/espacial-005-nova.mp3' },
        { type: 'phrasal-verb', verb: 'between',  meaning: 'entre',            example: "You're between the cushions — cozy!",       examplePt: 'Você está entre as almofadas — aconchegada!',       audioFile: '/sounds/phase-one/espacial-006-nova.mp3' },
        { type: 'phrasal-verb', verb: 'behind',   meaning: 'atrás',            example: 'Look — the kitty is behind the chair.',     examplePt: 'Olha — o gatinho está atrás da cadeira.',           audioFile: '/sounds/phase-one/espacial-007-nova.mp3' },
        { type: 'phrasal-verb', verb: 'inside',   meaning: 'dentro',           example: 'Your pacifier is inside the cup.',          examplePt: 'Sua chupeta está dentro do copinho.',               audioFile: '/sounds/phase-one/espacial-008-nova.mp3' },
        { type: 'phrasal-verb', verb: 'going up', meaning: 'subindo',          example: "We're going up the stairs!",                examplePt: 'Estamos subindo as escadas!',                        audioFile: '/sounds/phase-one/espacial-009-nova.mp3' },
        { type: 'phrasal-verb', verb: 'down',     meaning: 'para baixo',       example: "Down, down, down — we're going down!",      examplePt: 'Desce, desce, desce — estamos descendo!',           audioFile: '/sounds/phase-one/espacial-010-nova.mp3' },
      ],
    },

    // ── 19. LEITURA ───────────────────────────────────────────────────────────
    {
      id: 'leitura',
      navTag: 'Leitura',
      title: 'Hora do Livro',
      icon: Icons.leitura,
      color: 'yellow',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: 'Look at the colors! So bright and beautiful!', pt: 'Olha as cores! Tão brilhantes e lindas!',               audioFile: '/sounds/phase-one/leitura-001-shimmer.mp3' },
        { type: 'phrase', en: "That's a dog! Woof woof!",                    pt: 'Esse é um cachorro! Au au!',                             audioFile: '/sounds/phase-one/leitura-002-shimmer.mp3' },
        { type: 'phrase', en: 'See the baby? Just like you!',                pt: 'Viu o bebê? Igualzinho você!',                           audioFile: '/sounds/phase-one/leitura-003-shimmer.mp3' },
        { type: 'phrase', en: 'So many pictures to look at!',                pt: 'Tantas figuras para ver!',                               audioFile: '/sounds/phase-one/leitura-004-shimmer.mp3' },
        { type: 'phrase', en: 'What do you see? Point!',                     pt: 'O que você vê? Aponta!',                                 audioFile: '/sounds/phase-one/leitura-005-shimmer.mp3' },
        { type: 'phrase', en: 'The duck is yellow! Yellow duck!',            pt: 'O pato é amarelo! Pato amarelo!',                        audioFile: '/sounds/phase-one/leitura-006-shimmer.mp3' },
        { type: 'phrase', en: "Turn the page — what's next?",                pt: 'Vira a página — o que vem depois?',                      audioFile: '/sounds/phase-one/leitura-007-shimmer.mp3' },
        { type: 'phrase', en: 'Look — a big red apple!',                     pt: 'Olha — uma maçã vermelha grandona!',                     audioFile: '/sounds/phase-one/leitura-008-shimmer.mp3' },
        { type: 'phrase', en: "That's a mommy and a baby — like us!",        pt: 'Essa é uma mamãe e um bebê — igualzinho a gente!',       audioFile: '/sounds/phase-one/leitura-009-shimmer.mp3' },
        { type: 'phrase', en: 'I love reading with you.',                    pt: 'Eu adoro ler com você.',                                 audioFile: '/sounds/phase-one/leitura-010-shimmer.mp3' },
      ],
    },

    // ── 20. NÚMEROS ───────────────────────────────────────────────────────────
    {
      id: 'numeros',
      navTag: 'Números',
      title: 'Primeiros Números',
      icon: Icons.numeros,
      color: 'green',
      layout: 'vocab-grid',
      items: [
        { type: 'vocab', en: 'One · Two · Three', pt: 'Um · Dois · Três',  phrase: 'One, two, three little toes!',               phrasePt: 'Um, dois, três dedinhos do pé!',           audioFile: '/sounds/phase-one/numeros-001-sage.mp3' },
        { type: 'vocab', en: 'One',               pt: 'Um',                phrase: 'One kiss for you — one!',                    phrasePt: 'Um beijo pra você — um!',                   audioFile: '/sounds/phase-one/numeros-002-sage.mp3' },
        { type: 'vocab', en: 'Two',               pt: 'Dois',              phrase: 'Two little hands — one, two!',               phrasePt: 'Duas mãozinhas — um, dois!',               audioFile: '/sounds/phase-one/numeros-003-sage.mp3' },
        { type: 'vocab', en: 'One · Two · Three', pt: 'Um · Dois · Três',  phrase: "Let's count your fingers — one, two, three!", phrasePt: 'Vamos contar seus dedinhos — um, dois, três!', audioFile: '/sounds/phase-one/numeros-004-sage.mp3' },
        { type: 'vocab', en: 'One',               pt: 'Um',                phrase: 'One big yawn! One!',                         phrasePt: 'Um bocejo grande! Um!',                     audioFile: '/sounds/phase-one/numeros-005-sage.mp3' },
        { type: 'vocab', en: 'Two',               pt: 'Dois',              phrase: 'Two little ears — one, two!',                phrasePt: 'Duas orelhinhas — um, dois!',              audioFile: '/sounds/phase-one/numeros-006-sage.mp3' },
        { type: 'vocab', en: 'Three',             pt: 'Três',              phrase: 'Three bounces — one, two, three!',           phrasePt: 'Três pulos — um, dois, três!',             audioFile: '/sounds/phase-one/numeros-007-sage.mp3' },
        { type: 'vocab', en: 'One · Two · Three', pt: 'Um · Dois · Três',  phrase: 'One, two, three — up you go!',               phrasePt: 'Um, dois, três — e voou!',                 audioFile: '/sounds/phase-one/numeros-008-sage.mp3' },
        { type: 'vocab', en: 'Count: One!',       pt: 'Conta: Um!',        phrase: 'Count with Daddy — one!',                    phrasePt: 'Conta com o Papai — um!',                   audioFile: '/sounds/phase-one/numeros-009-sage.mp3' },
        { type: 'vocab', en: 'One · Two · Three', pt: 'Um · Dois · Três',  phrase: 'So many kisses — one, two, three!',          phrasePt: 'Tantos beijinhos — um, dois, três!',       audioFile: '/sounds/phase-one/numeros-010-sage.mp3' },
      ],
    },

    // ── 21. AMAMENTAÇÃO ───────────────────────────────────────────────────────
    {
      id: 'amamentacao',
      navTag: 'Amamentação',
      title: 'Hora de Mamar',
      icon: Icons.amamentacao,
      color: 'orange',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: "You're rooting! I see those hunger cues.",  pt: 'Você está buscando! Estou vendo esses sinais de fome.',  audioFile: '/sounds/phase-one/amamentacao-001-alloy.mp3' },
        { type: 'phrase', en: "Open wide — big mouth for a good latch!", pt: 'Abre bem a boquinha — boa pega!',                        audioFile: '/sounds/phase-one/amamentacao-002-alloy.mp3' },
        { type: 'phrase', en: "Good latch! You've got it, baby.",        pt: 'Boa pega! Você conseguiu, bebê.',                        audioFile: '/sounds/phase-one/amamentacao-003-alloy.mp3' },
        { type: 'phrase', en: "The milk is flowing — drink up, love.",   pt: 'O leite está descendo — bebe, meu amor.',                audioFile: '/sounds/phase-one/amamentacao-004-alloy.mp3' },
        { type: 'phrase', en: "Slow down, sweetheart — there's plenty.", pt: 'Devagar, meu docinho — tem bastante.',                   audioFile: '/sounds/phase-one/amamentacao-005-alloy.mp3' },
        { type: 'phrase', en: "Switch sides now — other side!",          pt: 'Troca de lado agora — o outro lado!',                    audioFile: '/sounds/phase-one/amamentacao-006-alloy.mp3' },
        { type: 'phrase', en: "Comfort nursing — stay as long as you need.", pt: 'Mamando de conforto — fica o tempo que precisar.',    audioFile: '/sounds/phase-one/amamentacao-007-alloy.mp3' },
        { type: 'phrase', en: "Skin to skin — feel how warm and safe.",  pt: 'Pele a pele — sente como está quentinho e seguro.',      audioFile: '/sounds/phase-one/amamentacao-008-alloy.mp3' },
        { type: 'phrase', en: "Let go gently — we'll try again.",        pt: 'Solta devagarinho — vamos tentar de novo.',              audioFile: '/sounds/phase-one/amamentacao-009-alloy.mp3' },
        { type: 'phrase', en: "Our quiet moment — just the two of us.",  pt: 'Nosso momento calmo — só nós dois.',                     audioFile: '/sounds/phase-one/amamentacao-010-alloy.mp3' },
      ],
    },

    // ── 22. GRAMÁTICA ────────────────────────────────────────────────────────
    {
      id: 'gramatica',
      navTag: 'Gramática',
      title: 'Gramática Contextual',
      boxTitle: 'Como o inglês entra no cérebro dela agora',
      icon: Icons.gramatica,
      color: 'orange',
      layout: 'grammar-box',
      items: [
        {
          type: 'grammar',
          tag: 'Narração Contínua',
          content: 'Descreva tudo que você faz em voz alta — como um locutor esportivo. O cérebro dela mapeia sons a contextos antes de entender palavras.',
          example: '"I\'m changing your diaper now." · "Now I\'m putting on your onesie!" · "Daddy is washing your hair."',
        },
        {
          type: 'grammar',
          tag: 'Tom & Ritmo',
          content: 'Não é o significado — é a melodia. Varie o tom: sussurre, exclame, pergunte. Bilíngues reconhecem ritmos diferentes ainda no útero.',
          example: 'Tom suave para dormir · Tom animado para brincar · Tom ascendente para perguntas · "Oh no! Uh oh! Yay!"',
        },
        {
          type: 'grammar',
          tag: 'Frases-Âncora',
          content: 'Mesmas frases, todo dia, nos mesmos momentos. Isso cria "slots" neurais para o inglês — ela vai antecipar as palavras antes de entender.',
          example: '"Good morning, sunshine!" · "All done!" · "Here we go!" · "So cozy!" · "I love you so much!"',
        },
        {
          type: 'grammar',
          tag: 'Presente Contínuo',
          content: "Use sempre o presente contínuo (I'm doing / You're sleeping) para descrever ações em andamento. É a estrutura que ela mais vai absorver primeiro.",
          example: '"I\'m picking you up!" · "You\'re eating so well!" · "Daddy is making your bottle."',
        },
      ],
    },

    // ── 23. DICAS ─────────────────────────────────────────────────────────────
    {
      id: 'dicas',
      navTag: 'Dicas',
      title: 'Dicas',
      boxTitle: 'Regras de Ouro para os Papais',
      icon: Icons.dicas,
      color: 'red',
      layout: 'tips-box',
      items: [
        { type: 'tip', number: 1, text: '<strong>Nunca mude para o português com ela</strong> — mesmo que ela não entenda ou chore. A consistência é tudo.' },
        { type: 'tip', number: 2, text: '<strong>Não precisa ser perfeito</strong> — pronúncia e gramática imperfeitas são infinitamente melhores do que silêncio.' },
        { type: 'tip', number: 3, text: '<strong>Quantidade importa</strong> — quanto mais horas de exposição, melhor. Fale sempre que estiver com ela.' },
        { type: 'tip', number: 4, text: '<strong>Repita o vocabulário</strong> — repetição é como o cérebro dela vai aprender cada palavra.' },
        { type: 'tip', number: 5, text: '<strong>Divirta-se</strong> — seu tom de voz e entusiasmo são tão importantes quanto as palavras. 😄' },
        { type: 'tip', number: 6, text: '<strong>Servir e responder</strong> (<em>serve & return</em>): quando ela fizer qualquer som, olhe e responda com palavras — <em>"Oh! You said ba? Ba-by! Are you talking to me?"</em> Isso ensina que sons têm significado e que conversar é uma troca.' },
      ],
    },

  ],
};
