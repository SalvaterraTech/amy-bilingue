// ── Amy Bilingue — Phase Two Data ─────────────────────────────────────────────
// Audio files live at /public/sounds/phase-two/{sectionId}-{001}.mp3
// Each section has its own independent numbering (not a global counter).
// To regenerate audio: npm run generate:audio --phase phase-two

import type { PhaseData } from './types';
import { Icons, ObjIcons, SongIcons } from './icons';

export const phaseTwo: PhaseData = {
  id: 'phase-two',
  number: 2,
  label: 'Fase 2',
  title: 'Bebê Exploradora',
  ageRange: '6–12 meses',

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
        { type: 'phrase', en: 'Good morning, little explorer!',      pt: 'Bom dia, pequena exploradora!',               audioFile: '/sounds/phase-two/manha-001-sage.mp3' },
        { type: 'phrase', en: 'Can you wave good morning? Wave, wave, wave!', pt: 'Consegue dar bom dia com a mãozinha? Acena, acena, acena!', audioFile: '/sounds/phase-two/manha-002-sage.mp3' },
        { type: 'phrase', en: 'Stretch those arms up high! Good morning stretch!', pt: 'Estica os bracinhos bem alto! Espreguiça de bom dia!',   audioFile: '/sounds/phase-two/manha-003-sage.mp3' },
        { type: 'phrase', en: "Look who's awake and ready to play!", pt: 'Olha quem acordou e quer brincar!',           audioFile: '/sounds/phase-two/manha-004-sage.mp3' },
        { type: 'phrase', en: 'Did you sleep well, my big girl?',    pt: 'Você dormiu bem, minha menina grande?',       audioFile: '/sounds/phase-two/manha-005-sage.mp3' },
        { type: 'phrase', en: "There's my curious baby!",            pt: 'Aí está minha bebê curiosinha!',              audioFile: '/sounds/phase-two/manha-006-sage.mp3' },
        { type: 'phrase', en: "It's morning! Time to explore!",      pt: 'É de manhã! Hora de explorar!',               audioFile: '/sounds/phase-two/manha-007-sage.mp3' },
        { type: 'phrase', en: 'How are you feeling this morning?',   pt: 'Como você está se sentindo essa manhã?',      audioFile: '/sounds/phase-two/manha-008-sage.mp3' },
        { type: 'phrase', en: "Look at that beautiful smile!",       pt: 'Olha esse sorriso lindo!',                    audioFile: '/sounds/phase-two/manha-009-sage.mp3' },
        { type: 'phrase', en: "Let's start our day together!",       pt: 'Vamos começar nosso dia juntos!',             audioFile: '/sounds/phase-two/manha-010-sage.mp3' },
      ],
    },

    // ── 2. ANIMAIS ────────────────────────────────────────────────────────────
    {
      id: 'animais',
      navTag: 'Animais',
      title: 'Primeiros Animais',
      icon: Icons.animais,
      color: 'teal',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: 'Look! A dog! The dog says woof woof!',         pt: 'Olha! Um cachorro! O cachorro faz au au!',         audioFile: '/sounds/phase-two/animais-001-alloy.mp3' },
        { type: 'phrase', en: 'What does the cat say? Meow! Meow!',           pt: 'O que o gato faz? Miau! Miau!',                   audioFile: '/sounds/phase-two/animais-002-alloy.mp3' },
        { type: 'phrase', en: 'The cow says moo! Mooooo!',                    pt: 'A vaca faz muuu! Muuuuu!',                        audioFile: '/sounds/phase-two/animais-003-alloy.mp3' },
        { type: 'phrase', en: 'Look at the duck! Quack quack quack!',         pt: 'Olha o pato! Quá quá quá!',                      audioFile: '/sounds/phase-two/animais-004-alloy.mp3' },
        { type: 'phrase', en: 'The horse says neigh! Neigh!',                 pt: 'O cavalo faz iiiii! Iiiiii!',                    audioFile: '/sounds/phase-two/animais-005-alloy.mp3' },
        { type: 'phrase', en: 'What does the sheep say? Baa baa baa!',        pt: 'O que a ovelha faz? Béé béé béé!',               audioFile: '/sounds/phase-two/animais-006-alloy.mp3' },
        { type: 'phrase', en: 'The pig says oink oink!',                      pt: 'O porquinho faz óinc óinc!',                     audioFile: '/sounds/phase-two/animais-007-alloy.mp3' },
        { type: 'phrase', en: 'Look at the bird! Tweet tweet tweet!',         pt: 'Olha o passarinho! Piu piu piu!',                audioFile: '/sounds/phase-two/animais-008-alloy.mp3' },
        { type: 'phrase', en: 'The lion says roar! ROAR!',                    pt: 'O leão faz rooar! ROOAR!',                       audioFile: '/sounds/phase-two/animais-009-alloy.mp3' },
        { type: 'phrase', en: 'Can you say dog? Dog! Woof woof!',             pt: 'Você consegue falar cachorro? Cachorro! Au au!',  audioFile: '/sounds/phase-two/animais-010-alloy.mp3' },
        { type: 'phrase', en: 'What does the fish do? Swim swim swim!',       pt: 'O que o peixe faz? Nada nada nada!',             audioFile: '/sounds/phase-two/animais-011-alloy.mp3' },
        { type: 'phrase', en: 'So many animals! Which one do you like best?', pt: 'Tantos animais! Qual você gosta mais?',          audioFile: '/sounds/phase-two/animais-012-alloy.mp3' },
      ],
    },

    // ── 3. CORPO ──────────────────────────────────────────────────────────────
    {
      id: 'corpo',
      navTag: 'Corpo',
      title: 'Partes do Corpo',
      icon: Icons.corpo,
      color: 'yellow',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: "Where's your nose? There it is!",       pt: 'Cadê seu narizinho? Aqui está!',              audioFile: '/sounds/phase-two/corpo-001-ash.mp3' },
        { type: 'phrase', en: 'Touch your head! Good girl!',           pt: 'Toca a cabeça! Boa menina!',                  audioFile: '/sounds/phase-two/corpo-002-ash.mp3' },
        { type: 'phrase', en: 'Where are your eyes? Open, close!',     pt: 'Cadê seus olhos? Abre, fecha!',               audioFile: '/sounds/phase-two/corpo-003-ash.mp3' },
        { type: 'phrase', en: 'Can you show me your mouth?',           pt: 'Você consegue me mostrar sua boquinha?',      audioFile: '/sounds/phase-two/corpo-004-ash.mp3' },
        { type: 'phrase', en: 'Touch your tummy! Round and round!',    pt: 'Toca a barriguinha! Rodinha rodinha!',        audioFile: '/sounds/phase-two/corpo-005-ash.mp3' },
        { type: 'phrase', en: "Where are your little feet?",           pt: 'Cadê seus pezinhos?',                         audioFile: '/sounds/phase-two/corpo-006-ash.mp3' },
        { type: 'phrase', en: 'Show me your hands! Clap clap clap!',   pt: 'Me mostra as mãozinhas! Bate palma!',        audioFile: '/sounds/phase-two/corpo-007-ash.mp3' },
        { type: 'phrase', en: 'Where are your ears? Can you hear me?', pt: 'Cadê suas orelhinhas? Você me ouve?',        audioFile: '/sounds/phase-two/corpo-008-ash.mp3' },
        { type: 'phrase', en: 'Touch your belly button! Boop!',        pt: 'Toca o umbiguinho! Bup!',                    audioFile: '/sounds/phase-two/corpo-009-ash.mp3' },
        { type: 'phrase', en: "Where are your toes? One, two, three!", pt: 'Cadê os dedinhos do pé? Um, dois, três!',   audioFile: '/sounds/phase-two/corpo-010-ash.mp3' },
        { type: 'phrase', en: 'You have the cutest little nose!',      pt: 'Você tem o narizinho mais fofo do mundo!',   audioFile: '/sounds/phase-two/corpo-011-ash.mp3' },
        { type: 'phrase', en: 'Your legs are getting so strong!',      pt: 'Suas perninhas estão ficando tão fortes!',   audioFile: '/sounds/phase-two/corpo-012-ash.mp3' },
      ],
    },

    // ── 4. ALIMENTAÇÃO ────────────────────────────────────────────────────────
    {
      id: 'alimentacao',
      navTag: 'Alimentação',
      title: 'Primeiros Alimentos Sólidos',
      icon: Icons.alimentacao,
      color: 'green',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: "Time for solid foods! Let's try something yummy!", pt: 'Hora dos sólidos! Vamos experimentar algo gostoso!', audioFile: '/sounds/phase-two/alimentacao-001-coral.mp3' },
        { type: 'phrase', en: 'Open wide! Here comes the spoon!',                 pt: 'Abre a boquinha! Aí vem a colherinha!',              audioFile: '/sounds/phase-two/alimentacao-002-coral.mp3' },
        { type: 'phrase', en: 'Mmm, is that yummy? Do you like it?',             pt: 'Mmm, está gostoso? Você gostou?',                    audioFile: '/sounds/phase-two/alimentacao-003-coral.mp3' },
        { type: 'phrase', en: 'All gone! You ate it all up!',                    pt: 'Acabou! Você comeu tudo!',                           audioFile: '/sounds/phase-two/alimentacao-004-coral.mp3' },
        { type: 'phrase', en: 'Do you want more?',                               pt: 'Você quer mais?',                                     audioFile: '/sounds/phase-two/alimentacao-005-coral.mp3' },
        { type: 'phrase', en: "Let me put your bib on — time to eat!",           pt: 'Deixa eu colocar seu babador — hora de comer!',      audioFile: '/sounds/phase-two/alimentacao-006-coral.mp3' },
        { type: 'phrase', en: "You're such a good eater!",                       pt: 'Você come tão bem!',                                  audioFile: '/sounds/phase-two/alimentacao-007-coral.mp3' },
        { type: 'phrase', en: "Let's try a new flavor today!",                   pt: 'Vamos experimentar um sabor novo hoje!',              audioFile: '/sounds/phase-two/alimentacao-008-coral.mp3' },
        { type: 'phrase', en: 'Yummy yummy in your tummy!',                      pt: 'Delicioso delicioso na barriguinha!',                 audioFile: '/sounds/phase-two/alimentacao-009-coral.mp3' },
        { type: 'phrase', en: 'Time to sit in your high chair!',                 pt: 'Hora de sentar na cadeirinha!',                       audioFile: '/sounds/phase-two/alimentacao-010-coral.mp3' },
      ],
    },

    // ── 5. BANHO ──────────────────────────────────────────────────────────────
    {
      id: 'banho',
      navTag: 'Banho',
      title: 'Hora do Banho',
      icon: Icons.banho,
      color: 'orange',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: "Bath time! Let's splash and play!",         pt: 'Hora do banho! Vamos espirrar e brincar!',    audioFile: '/sounds/phase-two/banho-001-nova.mp3' },
        { type: 'phrase', en: 'Is the water warm? Let me check!',          pt: 'A água está quentinha? Deixa eu verificar!',   audioFile: '/sounds/phase-two/banho-002-nova.mp3' },
        { type: 'phrase', en: 'Splash splash splash! You love the water!', pt: 'Espirra espirra! Você ama a água!',           audioFile: '/sounds/phase-two/banho-003-nova.mp3' },
        { type: 'phrase', en: "Shampoo time! Let's wash your hair.",       pt: 'Hora do xampu! Vamos lavar seu cabelo.',       audioFile: '/sounds/phase-two/banho-004-nova.mp3' },
        { type: 'phrase', en: 'Look at the rubber duck! Quack quack!',     pt: 'Olha o patinho de borracha! Quá quá!',        audioFile: '/sounds/phase-two/banho-005-nova.mp3' },
        { type: 'phrase', en: "Let me wash your tummy. Round and round!",  pt: 'Deixa eu lavar sua barriguinha. Rodinha!',    audioFile: '/sounds/phase-two/banho-006-nova.mp3' },
        { type: 'phrase', en: 'Rinse time! Close your eyes!',              pt: 'Hora de enxaguar! Fecha os olhinhos!',        audioFile: '/sounds/phase-two/banho-007-nova.mp3' },
        { type: 'phrase', en: 'All clean! You smell amazing!',             pt: 'Toda limpinha! Você cheira muito bem!',        audioFile: '/sounds/phase-two/banho-008-nova.mp3' },
        { type: 'phrase', en: "Let me wrap you in your towel. So cozy!",   pt: 'Deixa eu te enrolar na toalha. Aconchegante!', audioFile: '/sounds/phase-two/banho-009-nova.mp3' },
        { type: 'phrase', en: "Time to brush your first little teeth!",    pt: 'Hora de escovar os primeiros dentinhos!',     audioFile: '/sounds/phase-two/banho-010-nova.mp3' },
      ],
    },

    // ── 6. AÇÕES ──────────────────────────────────────────────────────────────
    {
      id: 'acoes',
      navTag: 'Ações',
      title: 'Ações e Gestos',
      icon: Icons.acoes,
      color: 'red',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: 'Clap your hands! Clap clap clap!',    pt: 'Bate palminhas! Bate bate bate!',               audioFile: '/sounds/phase-two/acoes-001-shimmer.mp3' },
        { type: 'phrase', en: 'Wave bye-bye! Bye-bye!',               pt: 'Faz tchau! Tchau tchau!',                       audioFile: '/sounds/phase-two/acoes-002-shimmer.mp3' },
        { type: 'phrase', en: 'Can you shake shake shake?',           pt: 'Você consegue sacudir sacudir?',                audioFile: '/sounds/phase-two/acoes-003-shimmer.mp3' },
        { type: 'phrase', en: 'Look up! What do you see?',            pt: 'Olha pra cima! O que você vê?',                audioFile: '/sounds/phase-two/acoes-004-shimmer.mp3' },
        { type: 'phrase', en: 'Crawl, crawl, crawl! So fast!',        pt: 'Engatinha, engatinha! Tão rápido!',            audioFile: '/sounds/phase-two/acoes-005-shimmer.mp3' },
        { type: 'phrase', en: 'Can you sit up? Good girl!',           pt: 'Você consegue sentar? Boa menina!',             audioFile: '/sounds/phase-two/acoes-006-shimmer.mp3' },
        { type: 'phrase', en: 'Point to the doggy! Where is it?',     pt: 'Aponta pro cachorrinho! Onde está?',           audioFile: '/sounds/phase-two/acoes-007-shimmer.mp3' },
        { type: 'phrase', en: 'Give me five! High five!',             pt: 'Me dá um toco! High five!',                    audioFile: '/sounds/phase-two/acoes-008-shimmer.mp3' },
        { type: 'phrase', en: 'Can you stand up? Hold on tight!',     pt: 'Você consegue se levantar? Segura firme!',     audioFile: '/sounds/phase-two/acoes-009-shimmer.mp3' },
        { type: 'phrase', en: 'Give it to Daddy, please!',            pt: 'Dá pro papai, por favor!',                     audioFile: '/sounds/phase-two/acoes-010-shimmer.mp3' },
        { type: 'phrase', en: 'Reach for it! You can do it!',         pt: 'Pega! Você consegue!',                         audioFile: '/sounds/phase-two/acoes-011-shimmer.mp3' },
        { type: 'phrase', en: 'Dance! Move your little body!',        pt: 'Dança! Mexe seu corpinho!',                    audioFile: '/sounds/phase-two/acoes-012-shimmer.mp3' },
      ],
    },

    // ── 7. CORES ──────────────────────────────────────────────────────────────
    {
      id: 'cores',
      navTag: 'Cores',
      title: 'Primeiras Cores',
      icon: Icons.cores,
      color: 'purple',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: 'Look at the red ball! Red!',                   pt: 'Olha a bola vermelha! Vermelho!',                      audioFile: '/sounds/phase-two/cores-001-sage.mp3' },
        { type: 'phrase', en: "Here's your blue cup! Blue!",                  pt: 'Aqui está sua xícara azul! Azul!',                    audioFile: '/sounds/phase-two/cores-002-sage.mp3' },
        { type: 'phrase', en: 'The banana is yellow! Yellow!',                pt: 'A banana é amarela! Amarelo!',                        audioFile: '/sounds/phase-two/cores-003-sage.mp3' },
        { type: 'phrase', en: 'Look at the green grass! Green!',              pt: 'Olha a grama verde! Verde!',                          audioFile: '/sounds/phase-two/cores-004-sage.mp3' },
        { type: 'phrase', en: 'What color is the apple? Red!',                pt: 'Que cor é a maçã? Vermelha!',                         audioFile: '/sounds/phase-two/cores-005-sage.mp3' },
        { type: 'phrase', en: 'The sun is yellow, just like your hat!',       pt: 'O sol é amarelo, igual ao seu chapéu!',               audioFile: '/sounds/phase-two/cores-006-sage.mp3' },
        { type: 'phrase', en: 'Point to the red one! Good girl!',             pt: 'Aponta para o vermelho! Boa menina!',                 audioFile: '/sounds/phase-two/cores-007-sage.mp3' },
        { type: 'phrase', en: 'Red, blue, yellow, green — so many colors!',   pt: 'Vermelho, azul, amarelo, verde — tantas cores!',      audioFile: '/sounds/phase-two/cores-008-sage.mp3' },
        { type: 'phrase', en: "Here's a white bunny and a black cat!",        pt: 'Aqui está um coelho branco e um gato preto!',        audioFile: '/sounds/phase-two/cores-009-sage.mp3' },
        { type: 'phrase', en: 'Colors are everywhere! Look around you!',      pt: 'Cores estão em todo lugar! Olha ao redor!',           audioFile: '/sounds/phase-two/cores-010-sage.mp3' },
      ],
    },

    // ── 8. SAÚDE ──────────────────────────────────────────────────────────────
    {
      id: 'saude',
      navTag: 'Saúde',
      title: 'Saúde & Primeiros Machucados',
      icon: Icons.saude,
      color: 'blue',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: 'Ouch! Did you bump your head?',       pt: 'Ai! Você bateu a cabeça?',                      audioFile: '/sounds/phase-two/saude-001-alloy.mp3' },
        { type: 'phrase', en: 'Oh no! Let me kiss it better!',       pt: 'Ai não! Deixa eu dar um beijo pra sarar!',      audioFile: '/sounds/phase-two/saude-002-alloy.mp3' },
        { type: 'phrase', en: 'Does it hurt here? Let me check.',    pt: 'Está doendo aqui? Deixa eu ver.',               audioFile: '/sounds/phase-two/saude-003-alloy.mp3' },
        { type: 'phrase', en: "You're okay! You're so brave!",       pt: 'Você está bem! Você é tão corajosa!',           audioFile: '/sounds/phase-two/saude-004-alloy.mp3' },
        { type: 'phrase', en: 'Let me put a bandage on it.',         pt: 'Deixa eu colocar um curativo.',                 audioFile: '/sounds/phase-two/saude-005-alloy.mp3' },
        { type: 'phrase', en: "Shh, it's okay. You're safe.",        pt: 'Sshh, está tudo bem. Você está segura.',        audioFile: '/sounds/phase-two/saude-006-alloy.mp3' },
        { type: 'phrase', en: 'Are you feeling sick, my love?',      pt: 'Você está se sentindo mal, meu amor?',          audioFile: '/sounds/phase-two/saude-007-alloy.mp3' },
        { type: 'phrase', en: "You feel warm. Let's rest together.", pt: 'Você está quentinha. Vamos descansar juntos.',  audioFile: '/sounds/phase-two/saude-008-alloy.mp3' },
      ],
    },

    // ── 9. MÚSICAS ────────────────────────────────────────────────────────────
    {
      id: 'musicas',
      navTag: 'Músicas',
      title: 'Músicas Essenciais para Cantar',
      icon: Icons.musicas,
      color: 'pink',
      layout: 'songs-grid',
      items: [
        { type: 'song', icon: SongIcons.headShoulders, title: 'Head, Shoulders, Knees and Toes', youtubeUrl: 'https://www.youtube.com/watch?v=h4eueDYPTIg' },
        { type: 'song', icon: SongIcons.oldMacdonald,  title: 'Old MacDonald Had a Farm',        youtubeUrl: 'https://www.youtube.com/watch?v=5_oVWZYBHgA' },
        { type: 'song', icon: SongIcons.happy,         title: "If You're Happy and You Know It", youtubeUrl: 'https://www.youtube.com/watch?v=71hqRT9U0wg' },
        { type: 'song', icon: SongIcons.animalSounds,  title: 'The Animal Sounds Song',          youtubeUrl: 'https://www.youtube.com/watch?v=hZDa7OuDmAA' },
        { type: 'song', icon: SongIcons.clapHands,     title: 'Clap Your Hands',                 youtubeUrl: 'https://www.youtube.com/watch?v=4aM37ioYZ7Q' },
        { type: 'song', icon: SongIcons.openShut,      title: 'Open Shut Them',                  youtubeUrl: 'https://www.youtube.com/watch?v=m7XZMPlG3rA' },
      ],
    },

    // ── 10. PHRASAL VERBS ─────────────────────────────────────────────────────
    {
      id: 'phrasal',
      navTag: 'Phrasal Verbs',
      title: 'Phrasal Verbs do Dia a Dia',
      icon: Icons.phrasal,
      color: 'teal',
      layout: 'phrasal-grid',
      items: [
        { type: 'phrasal-verb', verb: 'sit up',          meaning: 'sentar (ereto)',          example: 'Can you sit up? Good girl!',             examplePt: 'Você consegue sentar? Boa menina!',                  audioFile: '/sounds/phase-two/phrasal-001-ash.mp3' },
        { type: 'phrasal-verb', verb: 'lie down',        meaning: 'deitar',                  example: 'Time to lie down for your nap.',          examplePt: 'Hora de deitar para a soneca.',                      audioFile: '/sounds/phase-two/phrasal-002-ash.mp3' },
        { type: 'phrasal-verb', verb: 'come here',       meaning: 'vir aqui',                example: 'Come here, baby! Come to Daddy!',         examplePt: 'Vem aqui, bebê! Vem pro papai!',                    audioFile: '/sounds/phase-two/phrasal-003-ash.mp3' },
        { type: 'phrasal-verb', verb: 'look at',         meaning: 'olhar para',              example: 'Look at the doggy! Look at it!',          examplePt: 'Olha pro cachorrinho! Olha!',                        audioFile: '/sounds/phase-two/phrasal-004-ash.mp3' },
        { type: 'phrasal-verb', verb: 'point to',        meaning: 'apontar para',            example: 'Point to your nose! Where is it?',        examplePt: 'Aponta pro nariz! Onde está?',                       audioFile: '/sounds/phase-two/phrasal-005-ash.mp3' },
        { type: 'phrasal-verb', verb: 'put in / take out', meaning: 'colocar / tirar',       example: 'Put it in the box! Now take it out!',     examplePt: 'Coloca na caixa! Agora tira!',                       audioFile: '/sounds/phase-two/phrasal-006-ash.mp3' },
        { type: 'phrasal-verb', verb: 'hold on',         meaning: 'se segurar / esperar',    example: 'Hold on tight! You can do it!',           examplePt: 'Segura firme! Você consegue!',                       audioFile: '/sounds/phase-two/phrasal-007-ash.mp3' },
      ],
    },

    // ── 11. BANHEIRO ──────────────────────────────────────────────────────────
    {
      id: 'objetos',
      navTag: 'Banheiro',
      title: 'Banheiro',
      icon: Icons.objetos,
      color: 'yellow',
      layout: 'object-grid',
      items: [
        { type: 'object', icon: ObjIcons.bathtub,    en: 'Bathtub',      pt: 'Banheira',            phrase: 'Time for your bath! Into the bathtub!',           phrasePt: 'Hora do banho! Pra dentro da banheira!',          audioFile: '/sounds/phase-two/objetos-001-coral.mp3' },
        { type: 'object', icon: ObjIcons.soap,       en: 'Soap',         pt: 'Sabonete',            phrase: 'Soap makes bubbles! Scrub scrub scrub!',          phrasePt: 'Sabonete faz bolinha! Esfrica esfrica!',          audioFile: '/sounds/phase-two/objetos-002-coral.mp3' },
        { type: 'object', icon: ObjIcons.shampoo,    en: 'Shampoo',      pt: 'Xampu',               phrase: 'Shampoo time! Let me wash your hair.',            phrasePt: 'Hora do xampu! Deixa eu lavar seu cabelo.',       audioFile: '/sounds/phase-two/objetos-003-coral.mp3' },
        { type: 'object', icon: ObjIcons.towel,      en: 'Towel',        pt: 'Toalha',              phrase: "Here's your towel — let me dry you off!",         phrasePt: 'Aqui está sua toalha — deixa eu te secar!',       audioFile: '/sounds/phase-two/objetos-004-coral.mp3' },
        { type: 'object', icon: ObjIcons.bathMirror, en: 'Mirror',       pt: 'Espelho',             phrase: 'Look in the mirror! Who is that cute baby?',      phrasePt: 'Olha no espelho! Quem é esse bebê lindo?',        audioFile: '/sounds/phase-two/objetos-005-coral.mp3' },
        { type: 'object', icon: ObjIcons.sink,       en: 'Sink',         pt: 'Pia',                 phrase: "Let's wash your hands at the sink!",              phrasePt: 'Vamos lavar as mãozinhas na pia!',                audioFile: '/sounds/phase-two/objetos-006-coral.mp3' },
        { type: 'object', icon: ObjIcons.toothbrush, en: 'Toothbrush',   pt: 'Escova de dentes',    phrase: 'Time to brush your first little teeth!',          phrasePt: 'Hora de escovar os primeiros dentinhos!',         audioFile: '/sounds/phase-two/objetos-007-coral.mp3' },
        { type: 'object', icon: ObjIcons.hairbrush,  en: 'Hairbrush',    pt: 'Escova de cabelo',    phrase: 'Let me brush your beautiful hair!',               phrasePt: 'Deixa eu escovar seu cabelo lindo!',              audioFile: '/sounds/phase-two/objetos-008-coral.mp3' },
        { type: 'object', icon: ObjIcons.toilet,     en: 'Toilet',       pt: 'Vaso sanitário',      phrase: 'The toilet is for big kids!',                     phrasePt: 'O vaso sanitário é para crianças grandes!',       audioFile: '/sounds/phase-two/objetos-009-coral.mp3' },
        { type: 'object', icon: ObjIcons.potty,      en: 'Potty',        pt: 'Penico',              phrase: "This is your little potty — it's just your size!", phrasePt: 'Esse é seu penicinho — é do seu tamanho!',       audioFile: '/sounds/phase-two/objetos-010-coral.mp3' },
      ],
    },

    // ── 12. ROUPA ────────────────────────────────────────────────────────────
    {
      id: 'roupa',
      navTag: 'Roupa',
      title: 'Vestindo a Bebê',
      icon: Icons.roupa,
      color: 'green',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: "Let's get dressed!",              pt: 'Vamos se vestir!',                          audioFile: '/sounds/phase-two/roupa-001-nova.mp3' },
        { type: 'phrase', en: 'Can you find your shoe?',         pt: 'Você consegue achar seu sapatinho?',       audioFile: '/sounds/phase-two/roupa-002-nova.mp3' },
        { type: 'phrase', en: "Let's put on your pants.",        pt: 'Vamos colocar a calça.',                   audioFile: '/sounds/phase-two/roupa-003-nova.mp3' },
        { type: 'phrase', en: 'Arms through the sleeves!',       pt: 'Bracinhos pelas mangas!',                  audioFile: '/sounds/phase-two/roupa-004-nova.mp3' },
        { type: 'phrase', en: "Where's your other sock?",        pt: 'Cadê a outra meia?',                       audioFile: '/sounds/phase-two/roupa-005-nova.mp3' },
        { type: 'phrase', en: "Let's button this up.",           pt: 'Vamos abotoar isso.',                      audioFile: '/sounds/phase-two/roupa-006-nova.mp3' },
        { type: 'phrase', en: 'Time to take off your shoes.',    pt: 'Hora de tirar os sapatinhos.',             audioFile: '/sounds/phase-two/roupa-007-nova.mp3' },
        { type: 'phrase', en: 'Which shirt do you want?',        pt: 'Qual camisetinha você quer?',              audioFile: '/sounds/phase-two/roupa-008-nova.mp3' },
        { type: 'phrase', en: 'Your hat goes on your head!',     pt: 'O gorrinho vai na cabeça!',                audioFile: '/sounds/phase-two/roupa-009-nova.mp3' },
        { type: 'phrase', en: "You're all dressed — yay!",       pt: 'Você está toda vestida — eba!',            audioFile: '/sounds/phase-two/roupa-010-nova.mp3' },
      ],
    },

    // ── 13. PASSEIO ───────────────────────────────────────────────────────────
    {
      id: 'passeio',
      navTag: 'Passeio',
      title: 'Passeio & Mundo Exterior',
      icon: Icons.passeio,
      color: 'orange',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: "Let's go outside!",               pt: 'Vamos lá fora!',                           audioFile: '/sounds/phase-two/passeio-001-shimmer.mp3' },
        { type: 'phrase', en: 'Look at the leaves blowing in the wind!', pt: 'Olha as folhinhas balançando no vento!', audioFile: '/sounds/phase-two/passeio-002-shimmer.mp3' },
        { type: 'phrase', en: 'Can you hear the birds?',         pt: 'Você consegue ouvir os pássaros?',         audioFile: '/sounds/phase-two/passeio-003-shimmer.mp3' },
        { type: 'phrase', en: 'Look — a doggy!',                 pt: 'Olha — um cachorrinho!',                   audioFile: '/sounds/phase-two/passeio-004-shimmer.mp3' },
        { type: 'phrase', en: 'Feel the grass with your hands.', pt: 'Sente a grama com as mãos.',               audioFile: '/sounds/phase-two/passeio-005-shimmer.mp3' },
        { type: 'phrase', en: 'The sun is bright today!',        pt: 'O sol está forte hoje!',                   audioFile: '/sounds/phase-two/passeio-006-shimmer.mp3' },
        { type: 'phrase', en: 'Wave to the people!',             pt: 'Acena para as pessoas!',                   audioFile: '/sounds/phase-two/passeio-007-shimmer.mp3' },
        { type: 'phrase', en: 'See the flowers?',                pt: 'Viu as flores?',                           audioFile: '/sounds/phase-two/passeio-008-shimmer.mp3' },
        { type: 'phrase', en: "Let's go down the slide!",        pt: 'Vamos descer o escorregador!',             audioFile: '/sounds/phase-two/passeio-009-shimmer.mp3' },
        { type: 'phrase', en: 'Time to go home.',                pt: 'Hora de ir para casa.',                    audioFile: '/sounds/phase-two/passeio-010-shimmer.mp3' },
      ],
    },

    // ── 14. ATENÇÃO CONJUNTA ─────────────────────────────────────────────────
    {
      id: 'atencao',
      navTag: 'Atenção',
      title: 'Atenção Conjunta',
      icon: Icons.atencao,
      color: 'red',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: 'Look at that!',                   pt: 'Olha aquilo!',                             audioFile: '/sounds/phase-two/atencao-001-sage.mp3' },
        { type: 'phrase', en: 'Do you see it?',                  pt: 'Você está vendo?',                         audioFile: '/sounds/phase-two/atencao-002-sage.mp3' },
        { type: 'phrase', en: "What's that over there?",         pt: 'O que é aquilo ali?',                      audioFile: '/sounds/phase-two/atencao-003-sage.mp3' },
        { type: 'phrase', en: 'Point to the ball.',              pt: 'Aponta para a bolinha.',                   audioFile: '/sounds/phase-two/atencao-004-sage.mp3' },
        { type: 'phrase', en: 'Look — a butterfly!',             pt: 'Olha — uma borboletinha!',                 audioFile: '/sounds/phase-two/atencao-005-sage.mp3' },
        { type: 'phrase', en: 'What do you see?',                pt: 'O que você está vendo?',                   audioFile: '/sounds/phase-two/atencao-006-sage.mp3' },
        { type: 'phrase', en: 'Look at me!',                     pt: 'Olha para mim!',                           audioFile: '/sounds/phase-two/atencao-007-sage.mp3' },
        { type: 'phrase', en: 'Can you show me?',                pt: 'Você consegue me mostrar?',                audioFile: '/sounds/phase-two/atencao-008-sage.mp3' },
        { type: 'phrase', en: "Where's the doggy?",              pt: 'Cadê o cachorrinho?',                      audioFile: '/sounds/phase-two/atencao-009-sage.mp3' },
        { type: 'phrase', en: 'Follow my finger!',               pt: 'Segue o meu dedinho!',                     audioFile: '/sounds/phase-two/atencao-010-sage.mp3' },
      ],
    },

    // ── 15. CAUSA E EFEITO ────────────────────────────────────────────────────
    {
      id: 'causa',
      navTag: 'Causa & Efeito',
      title: 'Causa e Efeito',
      icon: Icons.causa,
      color: 'purple',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: 'You pushed it — it fell!',        pt: 'Você empurrou — caiu!',                    audioFile: '/sounds/phase-two/causa-001-alloy.mp3' },
        { type: 'phrase', en: 'Press the button — it lights up!', pt: 'Aperta o botão — acendeu!',              audioFile: '/sounds/phase-two/causa-002-alloy.mp3' },
        { type: 'phrase', en: 'You shook it — it rattles!',      pt: 'Você sacudiu — fez barulho!',             audioFile: '/sounds/phase-two/causa-003-alloy.mp3' },
        { type: 'phrase', en: 'You dropped it — boom!',          pt: 'Você soltou — bum!',                      audioFile: '/sounds/phase-two/causa-004-alloy.mp3' },
        { type: 'phrase', en: 'Blow — the feather flies!',       pt: 'Sopra — a peninha voa!',                  audioFile: '/sounds/phase-two/causa-005-alloy.mp3' },
        { type: 'phrase', en: 'You clapped — what a noise!',     pt: 'Você bateu palma — que barulhão!',        audioFile: '/sounds/phase-two/causa-006-alloy.mp3' },
        { type: 'phrase', en: 'Pull the string — it moves!',     pt: 'Puxa a cordinha — mexeu!',                audioFile: '/sounds/phase-two/causa-007-alloy.mp3' },
        { type: 'phrase', en: 'You hit the drum — bang!',        pt: 'Você bateu no tambor — bum!',             audioFile: '/sounds/phase-two/causa-008-alloy.mp3' },
        { type: 'phrase', en: 'Roll the ball — it goes far!',    pt: 'Rola a bolinha — foi longe!',             audioFile: '/sounds/phase-two/causa-009-alloy.mp3' },
        { type: 'phrase', en: 'You opened it — peek-a-boo!',     pt: 'Você abriu — esconde-esconde!',           audioFile: '/sounds/phase-two/causa-010-alloy.mp3' },
      ],
    },

    // ── 16. SENSAÇÕES ────────────────────────────────────────────────────────
    {
      id: 'sensacoes',
      navTag: 'Sensações',
      title: 'Sensações & Toque',
      icon: Icons.sensacoes,
      color: 'blue',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: "What does this feel like? Let's find out!",     pt: 'Como isso se sente? Vamos descobrir!',               audioFile: '/sounds/phase-two/sensacoes-001-ash.mp3' },
        { type: 'phrase', en: 'Splash! The water is wet!',                     pt: 'Splash! A água é molhada!',                          audioFile: '/sounds/phase-two/sensacoes-002-ash.mp3' },
        { type: 'phrase', en: 'Squish squish — what\'s in your hands?',        pt: 'Aperta aperta — o que tem na mãozinha?',             audioFile: '/sounds/phase-two/sensacoes-003-ash.mp3' },
        { type: 'phrase', en: 'Sand! Sandy fingers — feel the sand!',          pt: 'Areia! Dedinhos na areia — sente a areia!',          audioFile: '/sounds/phase-two/sensacoes-004-ash.mp3' },
        { type: 'phrase', en: "That's bumpy! Run your fingers over it.",       pt: 'Que enrugadinho! Passa os dedinhos por cima.',       audioFile: '/sounds/phase-two/sensacoes-005-ash.mp3' },
        { type: 'phrase', en: 'Is it soft like your bunny or hard like a block?', pt: 'É macio igual seu coelhinho ou duro igual o bloquinho?', audioFile: '/sounds/phase-two/sensacoes-006-ash.mp3' },
        { type: 'phrase', en: 'So gooey! That\'s what mud feels like!',        pt: 'Que grudento! É assim que a lama se sente!',         audioFile: '/sounds/phase-two/sensacoes-007-ash.mp3' },
        { type: 'phrase', en: 'Cold! The floor tiles are cold!',               pt: 'Frio! Os azulejos do chão são frios!',               audioFile: '/sounds/phase-two/sensacoes-008-ash.mp3' },
        { type: 'phrase', en: 'Fuzzy! This blanket is so fuzzy!',              pt: 'Fofinho! Essa mantinha é tão fofinha!',              audioFile: '/sounds/phase-two/sensacoes-009-ash.mp3' },
        { type: 'phrase', en: 'Oooh, that tickles! Tickle tickle!',            pt: 'Ohhh, cócegas! Cócegas cócegas!',                   audioFile: '/sounds/phase-two/sensacoes-010-ash.mp3' },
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
        { type: 'vocab', en: 'Happy',         pt: 'Feliz',        phrase: 'Are you happy? Show me your happy face!',       phrasePt: 'Você está feliz? Me mostra sua carinha feliz!',      audioFile: '/sounds/phase-two/emocoes-001-coral.mp3' },
        { type: 'vocab', en: 'Sad',           pt: 'Tristinha',    phrase: 'Sad? Come here for a big hug.',                 phrasePt: 'Tristinha? Vem cá para um abraço grandão.',          audioFile: '/sounds/phase-two/emocoes-002-coral.mp3' },
        { type: 'vocab', en: 'Curious',       pt: 'Curiosa',      phrase: 'So curious! What are you looking at?',          phrasePt: 'Que curiosinha! O que você está olhando?',           audioFile: '/sounds/phase-two/emocoes-003-coral.mp3' },
        { type: 'vocab', en: 'Scared',        pt: 'Assustada',    phrase: "Are you scared? Take a big breath — it's okay.", phrasePt: 'Você está assustada? Respira fundo — tudo bem.',    audioFile: '/sounds/phase-two/emocoes-004-coral.mp3' },
        { type: 'vocab', en: 'Excited',       pt: 'Animada',      phrase: 'Excited! Clap your hands — excited!',           phrasePt: 'Animada! Bate palma — animada!',                     audioFile: '/sounds/phase-two/emocoes-005-coral.mp3' },
        { type: 'vocab', en: 'Frustrated',    pt: 'Frustrada',    phrase: "Frustrated? Take a breath. It's okay.",         phrasePt: 'Frustrada? Respira fundo. Está tudo bem.',           audioFile: '/sounds/phase-two/emocoes-006-coral.mp3' },
        { type: 'vocab', en: 'Proud',         pt: 'Orgulhosa',    phrase: 'So proud of you! You did it — proud!',          phrasePt: 'Tão orgulhoso de você! Você conseguiu — orgulho!',   audioFile: '/sounds/phase-two/emocoes-007-coral.mp3' },
        { type: 'vocab', en: 'Shy',           pt: 'Tímida',       phrase: "Shy? That's okay, you can peek.",               phrasePt: 'Tímida? Tudo bem, pode espiar.',                     audioFile: '/sounds/phase-two/emocoes-008-coral.mp3' },
        { type: 'vocab', en: 'Angry',         pt: 'Com raiva',    phrase: 'Angry? Tell me — are you angry?',               phrasePt: 'Com raiva? Me conta — você está com raiva?',         audioFile: '/sounds/phase-two/emocoes-009-coral.mp3' },
        { type: 'vocab', en: 'Happy again!',  pt: 'Feliz de novo!', phrase: "Happy again! There's that big smile!",        phrasePt: 'Feliz de novo! Aí está aquele sorriso grandão!',     audioFile: '/sounds/phase-two/emocoes-010-coral.mp3' },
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
        { type: 'phrasal-verb', verb: 'in',      meaning: 'dentro',         example: 'Put it in the box! In!',                        examplePt: 'Coloca dentro da caixa! Dentro!',                  audioFile: '/sounds/phase-two/espacial-001-nova.mp3' },
        { type: 'phrasal-verb', verb: 'out',     meaning: 'fora · pra fora', example: 'Take it out — pull it out!',                   examplePt: 'Tira pra fora — puxa pra fora!',                   audioFile: '/sounds/phase-two/espacial-002-nova.mp3' },
        { type: 'phrasal-verb', verb: 'under',   meaning: 'embaixo',        example: 'Where did it go? Under the blanket!',            examplePt: 'Para onde foi? Embaixo do cobertor!',              audioFile: '/sounds/phase-two/espacial-003-nova.mp3' },
        { type: 'phrasal-verb', verb: 'up',      meaning: 'para cima',      example: 'Climb up! Up you go!',                           examplePt: 'Sobe! Lá vai você!',                               audioFile: '/sounds/phase-two/espacial-004-nova.mp3' },
        { type: 'phrasal-verb', verb: 'behind',  meaning: 'atrás',          example: 'The teddy bear is behind the cushion! Behind!',  examplePt: 'O ursinho está atrás da almofada! Atrás!',         audioFile: '/sounds/phase-two/espacial-005-nova.mp3' },
        { type: 'phrasal-verb', verb: 'on top',  meaning: 'em cima',        example: 'On top! Put it on top!',                         examplePt: 'Em cima! Coloca em cima!',                         audioFile: '/sounds/phase-two/espacial-006-nova.mp3' },
        { type: 'phrasal-verb', verb: 'inside',  meaning: 'dentro',         example: "Peek — it's inside! Open it!",                   examplePt: 'Espia — está dentro! Abre!',                       audioFile: '/sounds/phase-two/espacial-007-nova.mp3' },
        { type: 'phrasal-verb', verb: 'here',    meaning: 'aqui',           example: 'Come here — come to Daddy!',                     examplePt: 'Vem aqui — vem pro Papai!',                        audioFile: '/sounds/phase-two/espacial-008-nova.mp3' },
        { type: 'phrasal-verb', verb: 'down',    meaning: 'para baixo',     example: 'It went down. It fell down!',                    examplePt: 'Foi pra baixo. Caiu lá embaixo!',                  audioFile: '/sounds/phase-two/espacial-009-nova.mp3' },
        { type: 'phrasal-verb', verb: 'next to', meaning: 'do lado',        example: 'Put it next to the other one.',                  examplePt: 'Coloca do lado do outro.',                         audioFile: '/sounds/phase-two/espacial-010-nova.mp3' },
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
        { type: 'phrase', en: 'Point to the dog! Where\'s the dog?',          pt: 'Aponta pro cachorro! Cadê o cachorro?',                    audioFile: '/sounds/phase-two/leitura-001-shimmer.mp3' },
        { type: 'phrase', en: 'What does the cat say? Meow!',                 pt: 'O que o gato faz? Miau!',                                  audioFile: '/sounds/phase-two/leitura-002-shimmer.mp3' },
        { type: 'phrase', en: 'Can you touch the ball in the picture?',       pt: 'Você consegue tocar a bolinha na figura?',                  audioFile: '/sounds/phase-two/leitura-003-shimmer.mp3' },
        { type: 'phrase', en: "Find the baby! Where's the baby?",             pt: 'Acha o bebê! Cadê o bebê?',                                audioFile: '/sounds/phase-two/leitura-004-shimmer.mp3' },
        { type: 'phrase', en: 'What color is that? Red!',                     pt: 'Que cor é essa? Vermelho!',                                audioFile: '/sounds/phase-two/leitura-005-shimmer.mp3' },
        { type: 'phrase', en: 'Tap the flower — tap tap!',                    pt: 'Bate na flor — bate bate!',                                audioFile: '/sounds/phase-two/leitura-006-shimmer.mp3' },
        { type: 'phrase', en: "Where's the bird? Point to the bird!",         pt: 'Cadê o pássaro? Aponta pro pássaro!',                      audioFile: '/sounds/phase-two/leitura-007-shimmer.mp3' },
        { type: 'phrase', en: 'Big or small? Is the elephant big?',           pt: 'Grande ou pequeno? O elefante é grande?',                  audioFile: '/sounds/phase-two/leitura-008-shimmer.mp3' },
        { type: 'phrase', en: "What's on this page? Let's see!",              pt: 'O que tem nessa página? Vamos ver!',                       audioFile: '/sounds/phase-two/leitura-009-shimmer.mp3' },
        { type: 'phrase', en: 'Find the one that\'s yellow!',                 pt: 'Acha o que é amarelo!',                                    audioFile: '/sounds/phase-two/leitura-010-shimmer.mp3' },
      ],
    },

    // ── 20. NÚMEROS ───────────────────────────────────────────────────────────
    {
      id: 'numeros',
      navTag: 'Números',
      title: 'Números',
      icon: Icons.numeros,
      color: 'green',
      layout: 'vocab-grid',
      items: [
        { type: 'vocab', en: 'One · Two · Three', pt: 'Um · Dois · Três',  phrase: 'One block — two blocks — three blocks!',       phrasePt: 'Um bloco — dois blocos — três blocos!',      audioFile: '/sounds/phase-two/numeros-001-sage.mp3' },
        { type: 'vocab', en: 'One',               pt: 'Um',                phrase: 'Clap once! One clap!',                         phrasePt: 'Bate uma palma! Uma palma!',                  audioFile: '/sounds/phase-two/numeros-002-sage.mp3' },
        { type: 'vocab', en: 'One · Two',         pt: 'Um · Dois',         phrase: 'Put in one — now two!',                        phrasePt: 'Coloca um — agora dois!',                     audioFile: '/sounds/phase-two/numeros-003-sage.mp3' },
        { type: 'vocab', en: 'One · Two',         pt: 'Um · Dois',         phrase: 'One, two — splash! Count the splashes!',        phrasePt: 'Um, dois — splash! Conta os splashes!',      audioFile: '/sounds/phase-two/numeros-004-sage.mp3' },
        { type: 'vocab', en: 'How many?',         pt: 'Quantos?',           phrase: "How many? Let's count — one, two!",            phrasePt: 'Quantos? Vamos contar — um, dois!',           audioFile: '/sounds/phase-two/numeros-005-sage.mp3' },
        { type: 'vocab', en: 'One · Two',         pt: 'Um · Dois',         phrase: 'One banana piece — two pieces!',                phrasePt: 'Um pedaço de banana — dois pedaços!',        audioFile: '/sounds/phase-two/numeros-006-sage.mp3' },
        { type: 'vocab', en: 'One · Two',         pt: 'Um · Dois',         phrase: 'Bounce once, bounce twice — one, two!',         phrasePt: 'Pula uma vez, pula duas — um, dois!',        audioFile: '/sounds/phase-two/numeros-007-sage.mp3' },
        { type: 'vocab', en: 'One · Two',         pt: 'Um · Dois',         phrase: 'Stack one block — now stack two!',              phrasePt: 'Empilha um bloco — agora empilha dois!',     audioFile: '/sounds/phase-two/numeros-008-sage.mp3' },
        { type: 'vocab', en: 'One · Two',         pt: 'Um · Dois',         phrase: 'One sock, two socks — all done!',               phrasePt: 'Uma meia, duas meias — acabou!',             audioFile: '/sounds/phase-two/numeros-009-sage.mp3' },
        { type: 'vocab', en: 'One · Two · Three', pt: 'Um · Dois · Três',  phrase: 'Count with me — one, two, three, go!',          phrasePt: 'Conta comigo — um, dois, três, vai!',        audioFile: '/sounds/phase-two/numeros-010-sage.mp3' },
      ],
    },

    // ── 21. GRAMÁTICA ────────────────────────────────────────────────────────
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
          tag: 'Imperativo Simples',
          content: 'Comandos curtos com gesto simultâneo. Amy ainda não fala, mas EXECUTA. Essa é a primeira gramática real que ela processa — faça sempre com entusiasmo.',
          example: '"Come here!" · "Wave bye-bye!" · "Clap your hands!" · "Touch your nose!" · "Look!"',
        },
        {
          type: 'grammar',
          tag: 'Presente Contínuo (ela)',
          content: 'Narre as ações dela em tempo real. Ela começa a mapear "you" com sensações que sente no próprio corpo — base da auto-referência linguística.',
          example: '"You\'re crawling so fast!" · "Amy is clapping!" · "You\'re laughing — so funny!" · "You\'re eating!"',
        },
        {
          type: 'grammar',
          tag: 'Perguntas Yes / No',
          content: 'Faça perguntas que ela pode "responder" com gestos, expressão ou som. Aguarde 3 segundos — ela está processando. Celebre qualquer resposta.',
          example: '"Are you hungry?" · "Do you want more?" · "Is that your bear?" · "Shall we read a book?"',
        },
        {
          type: 'grammar',
          tag: 'Som + Palavra (Onomatopeia)',
          content: 'Ligar sons de animais às palavras é uma das estratégias mais poderosas desta fase. O cérebro ancora a palavra ao som — acelerando o vocabulário.',
          example: '"Dog! Woof woof!" · "Cat! Meow!" · "Duck! Quack quack!" · "Cow! Moo!"',
        },
      ],
    },

    // ── 22. DICAS ─────────────────────────────────────────────────────────────
    {
      id: 'dicas',
      navTag: 'Dicas',
      title: 'Dicas',
      boxTitle: 'Regras de Ouro para esta Fase',
      icon: Icons.dicas,
      color: 'red',
      layout: 'tips-box',
      items: [
        { type: 'tip', number: 1, text: '<strong>Nomeie tudo que ela toca</strong> — ela não está falando ainda, mas está absorvendo. Cada objeto, cada ação, cada momento merece um nome em inglês.' },
        { type: 'tip', number: 2, text: '<strong>Sons de animais são "primeiras palavras"</strong> — muitos bebês dizem "moo" antes de "cow". Aceite e celebre cada tentativa de imitar.' },
        { type: 'tip', number: 3, text: '<strong>Pause após os comandos</strong> — depois de "clap your hands!", espere 3 segundos. Ela está processando. Não repita imediatamente.' },
        { type: 'tip', number: 4, text: '<strong>Reaja com entusiasmo</strong> — quando ela imitar um som ou gesto, comemore exageradamente. Isso reforça o aprendizado e motiva novas tentativas.' },
        { type: 'tip', number: 5, text: '<strong>Bilíngues são mais lentos no vocabulário inicial</strong> — isso é normal. O que conta é o total combinado (EN + PT). Não compare com bebês monolíngues.' },
        { type: 'tip', number: 6, text: '<strong>Expanda as tentativas dela</strong>: quando ela emitir um som apontando para algo, receba e adicione mais — ela aponta pro cachorro e diz "da" → você diz <em>"Dog! Yes, the big dog! The dog says woof woof!"</em> Isso dobra o vocabulário dela sem ela perceber.' },
      ],
    },

  ],
};
