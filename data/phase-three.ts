// ── Amy Bilingue — Phase Three Data ───────────────────────────────────────────
// Audio files live at /public/sounds/phase-three/{sectionId}-{001}.mp3
// Each section has its own independent numbering (not a global counter).
// To regenerate audio: npx tsx scripts/generate-audio.ts --phase phase-three

import type { PhaseData } from './types';
import { Icons, ObjIcons, SongIcons } from './icons';

export const phaseThree: PhaseData = {
  id: 'phase-three',
  number: 3,
  label: 'Fase 3',
  title: 'Primeiras Palavras',
  ageRange: '12–18 meses',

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
        { type: 'phrase', en: "Good morning! Can you say 'morning'? Mo-rning!",    pt: "Bom dia! Consegue dizer 'manhã'? Ma-nhã!",           audioFile: '/sounds/phase-three/manha-001-sage.mp3' },
        { type: 'phrase', en: 'Eggs or bread today? Which one do you want?',    pt: 'Ovo ou pão hoje? Qual você quer?',                   audioFile: '/sounds/phase-three/manha-002-sage.mp3' },
        { type: 'phrase', en: "Let's say hi to the sun! Hi, sun! Can you wave?", pt: 'Vamos dizer oi pro sol! Oi, sol! Consegue acenar?', audioFile: '/sounds/phase-three/manha-003-sage.mp3' },
        { type: 'phrase', en: 'What do you want to do today? Show me!',         pt: 'O que você quer fazer hoje? Me mostra!',             audioFile: '/sounds/phase-three/manha-004-sage.mp3' },
        { type: 'phrase', en: "Look at the birds outside! Can you say 'bird'?", pt: "Olha os pássaros lá fora! Consegue dizer 'pássaro'?", audioFile: '/sounds/phase-three/manha-005-sage.mp3' },
        { type: 'phrase', en: 'Tell Daddy — are you happy today? Happy!',       pt: 'Fala pro Papai — você está feliz hoje? Feliz!',      audioFile: '/sounds/phase-three/manha-006-sage.mp3' },
        { type: 'phrase', en: "Let's name what we see! Chair! Table! Window!",  pt: 'Vamos nomear o que a gente vê! Cadeira! Mesa! Janela!', audioFile: '/sounds/phase-three/manha-007-sage.mp3' },
        { type: 'phrase', en: "Can you say your name? Amy! That's YOU!",        pt: "Consegue dizer seu nome? Amy! Essa é VOCÊ!",         audioFile: '/sounds/phase-three/manha-008-sage.mp3' },
        { type: 'phrase', en: 'Time to get dressed! Shirt or dress — you choose!', pt: 'Hora de se vestir! Camiseta ou vestido — você escolhe!', audioFile: '/sounds/phase-three/manha-009-sage.mp3' },
        { type: 'phrase', en: "Ready for the day? Say 'ready'! Ready!",         pt: "Pronta pro dia? Diz 'pronta'! Pronta!",              audioFile: '/sounds/phase-three/manha-010-sage.mp3' },
      ],
    },

    // ── 2. FAMÍLIA ────────────────────────────────────────────────────────────
    {
      id: 'familia',
      navTag: 'Família',
      title: 'Família',
      icon: Icons.familia,
      color: 'green',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: "Where's Mommy?",                     pt: 'Cadê a Mamãe?',                              audioFile: '/sounds/phase-three/familia-001-alloy.mp3' },
        { type: 'phrase', en: 'Here comes Daddy!',                  pt: 'Lá vem o Papai!',                            audioFile: '/sounds/phase-three/familia-002-alloy.mp3' },
        { type: 'phrase', en: "Can you say 'grandma'?",             pt: "Você consegue dizer 'vovó'?",                audioFile: '/sounds/phase-three/familia-003-alloy.mp3' },
        { type: 'phrase', en: 'Give Grandpa a kiss!',               pt: 'Dá um beijo no Vovô!',                       audioFile: '/sounds/phase-three/familia-004-alloy.mp3' },
        { type: 'phrase', en: 'Wave to Auntie!',                    pt: 'Acena para a Tia!',                          audioFile: '/sounds/phase-three/familia-005-alloy.mp3' },
        { type: 'phrase', en: "Say hi to your cousin!",             pt: 'Diz oi pro seu priminho!',                   audioFile: '/sounds/phase-three/familia-006-alloy.mp3' },
        { type: 'phrase', en: 'Daddy loves you so much!',           pt: 'Papai te ama muito!',                        audioFile: '/sounds/phase-three/familia-007-alloy.mp3' },
        { type: 'phrase', en: "Go give Mommy a big hug!",           pt: 'Vai dar um abraço enorme na Mamãe!',         audioFile: '/sounds/phase-three/familia-008-alloy.mp3' },
        { type: 'phrase', en: "This is your friend!",               pt: 'Esse é seu amiguinho!',                      audioFile: '/sounds/phase-three/familia-009-alloy.mp3' },
        { type: 'phrase', en: "We're a family!",                    pt: 'Somos uma família!',                         audioFile: '/sounds/phase-three/familia-010-alloy.mp3' },
      ],
    },

    // ── 3. COMIDAS ────────────────────────────────────────────────────────────
    {
      id: 'comidas',
      navTag: 'Comidas',
      title: 'Primeiras Comidas',
      icon: Icons.comidas,
      color: 'orange',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: "Can you say 'banana'? Ba-na-na! Good job!",  pt: "Consegue dizer 'banana'? Ba-na-na! Muito bem!",      audioFile: '/sounds/phase-three/comidas-001-ash.mp3' },
        { type: 'phrase', en: 'Do you want more banana?',           pt: 'Você quer mais banana?',                     audioFile: '/sounds/phase-three/comidas-002-ash.mp3' },
        { type: 'phrase', en: 'Mmm, yummy! Is that good?',          pt: 'Mmm, gostoso! Está bom?',                    audioFile: '/sounds/phase-three/comidas-003-ash.mp3' },
        { type: 'phrase', en: 'Open wide!',                         pt: 'Abre a boca bem grande!',                    audioFile: '/sounds/phase-three/comidas-004-ash.mp3' },
        { type: 'phrase', en: 'More? Say MORE! Mo-re! Yes, more banana!',    pt: 'Mais? Fala MAIS! Ma-is! Sim, mais banana!',          audioFile: '/sounds/phase-three/comidas-005-ash.mp3' },
        { type: 'phrase', en: "All done! Can you say 'all done'? Hands up — all done!", pt: "Acabou! Consegue dizer 'acabou'? Mãos pra cima — acabou!", audioFile: '/sounds/phase-three/comidas-006-ash.mp3' },
        { type: 'phrase', en: 'Do you want some milk?',             pt: 'Você quer um pouco de leite?',               audioFile: '/sounds/phase-three/comidas-007-ash.mp3' },
        { type: 'phrase', en: "Let's eat your apple.",              pt: 'Vamos comer a maçã.',                        audioFile: '/sounds/phase-three/comidas-008-ash.mp3' },
        { type: 'phrase', en: "Try the bread — it's yummy!",        pt: 'Experimenta o pão — é gostoso!',             audioFile: '/sounds/phase-three/comidas-009-ash.mp3' },
        { type: 'phrase', en: 'Drink your water, please.',          pt: 'Beba a água, por favor.',                    audioFile: '/sounds/phase-three/comidas-010-ash.mp3' },
        { type: 'phrase', en: "Good job! Say 'yummy'! Was it yummy?",     pt: "Muito bem! Diz 'gostoso'! Era gostoso?",             audioFile: '/sounds/phase-three/comidas-011-ash.mp3' },
        { type: 'phrase', en: 'One more bite?',                     pt: 'Mais uma mordidinha?',                       audioFile: '/sounds/phase-three/comidas-012-ash.mp3' },
      ],
    },

    // ── 4. ROUPA ──────────────────────────────────────────────────────────────
    {
      id: 'roupa',
      navTag: 'Roupa',
      title: 'Roupas Básicas',
      icon: Icons.roupa,
      color: 'yellow',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: "Let's pick your shirt today!",       pt: 'Vamos escolher sua camiseta hoje!',          audioFile: '/sounds/phase-three/roupa-001-coral.mp3' },
        { type: 'phrase', en: 'Can you find your shoes?',           pt: 'Você consegue achar seus sapatos?',          audioFile: '/sounds/phase-three/roupa-002-coral.mp3' },
        { type: 'phrase', en: 'Put your arms through!',             pt: 'Coloca os braços pelas mangas!',             audioFile: '/sounds/phase-three/roupa-003-coral.mp3' },
        { type: 'phrase', en: "Where's your other sock?",           pt: 'Cadê a outra meia?',                         audioFile: '/sounds/phase-three/roupa-004-coral.mp3' },
        { type: 'phrase', en: "These are your pants!",              pt: 'Essa é a sua calça!',                        audioFile: '/sounds/phase-three/roupa-005-coral.mp3' },
        { type: 'phrase', en: "Let's put on your jacket — it's cold!", pt: "Vamos colocar a jaqueta — está frio!",    audioFile: '/sounds/phase-three/roupa-006-coral.mp3' },
        { type: 'phrase', en: 'Take off your shoes, please.',       pt: 'Tira os sapatos, por favor.',                audioFile: '/sounds/phase-three/roupa-007-coral.mp3' },
        { type: 'phrase', en: 'Which hat do you want to wear?',     pt: 'Qual chapéu você quer usar?',                audioFile: '/sounds/phase-three/roupa-008-coral.mp3' },
        { type: 'phrase', en: 'Your coat goes on now!',             pt: 'Agora veste o casaco!',                      audioFile: '/sounds/phase-three/roupa-009-coral.mp3' },
        { type: 'phrase', en: 'All dressed! You look great!',       pt: 'Toda vestida! Você está linda!',             audioFile: '/sounds/phase-three/roupa-010-coral.mp3' },
      ],
    },

    // ── 5. TRANSPORTE ─────────────────────────────────────────────────────────
    {
      id: 'transporte',
      navTag: 'Transporte',
      title: 'Transporte',
      icon: Icons.transporte,
      color: 'blue',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: 'Look — a car! Vroom!',               pt: 'Olha — um carro! Vrum!',                     audioFile: '/sounds/phase-three/transporte-001-nova.mp3' },
        { type: 'phrase', en: 'There goes a bus!',                  pt: 'Lá vai um ônibus!',                          audioFile: '/sounds/phase-three/transporte-002-nova.mp3' },
        { type: 'phrase', en: 'Can you hear that airplane?',        pt: 'Você ouviu o avião?',                        audioFile: '/sounds/phase-three/transporte-003-nova.mp3' },
        { type: 'phrase', en: 'Vroom, vroom — it\'s a truck!',      pt: 'Vrum, vrum — é um caminhão!',                audioFile: '/sounds/phase-three/transporte-004-nova.mp3' },
        { type: 'phrase', en: 'Look at the big fire truck!',        pt: 'Olha o caminhão de bombeiros!',              audioFile: '/sounds/phase-three/transporte-005-nova.mp3' },
        { type: 'phrase', en: 'Choo choo — it\'s a train!',         pt: 'Choo choo — é um trem!',                    audioFile: '/sounds/phase-three/transporte-006-nova.mp3' },
        { type: 'phrase', en: 'That\'s a bicycle — can you say bike?', pt: 'Isso é uma bicicleta — consegue dizer bike?', audioFile: '/sounds/phase-three/transporte-007-nova.mp3' },
        { type: 'phrase', en: 'The boat goes on water!',            pt: 'O barco anda na água!',                      audioFile: '/sounds/phase-three/transporte-008-nova.mp3' },
        { type: 'phrase', en: "Let's take the stroller!",           pt: 'Vamos no carrinho!',                         audioFile: '/sounds/phase-three/transporte-009-nova.mp3' },
        { type: 'phrase', en: 'Beep beep!',                         pt: 'Biii biii!',                                 audioFile: '/sounds/phase-three/transporte-010-nova.mp3' },
      ],
    },

    // ── 6. NATUREZA ───────────────────────────────────────────────────────────
    {
      id: 'natureza',
      navTag: 'Natureza',
      title: 'Natureza',
      icon: Icons.natureza,
      color: 'teal',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: 'What color are the leaves? Green! Can you say green?', pt: 'Que cor são as folhas? Verde! Consegue dizer verde?', audioFile: '/sounds/phase-three/natureza-001-shimmer.mp3' },
        { type: 'phrase', en: "It's raining! Splash, splash!",      pt: 'Está chovendo! Plic, ploc!',                 audioFile: '/sounds/phase-three/natureza-002-shimmer.mp3' },
        { type: 'phrase', en: 'Can you see the sun?',               pt: 'Você consegue ver o sol?',                   audioFile: '/sounds/phase-three/natureza-003-shimmer.mp3' },
        { type: 'phrase', en: 'Look at those clouds!',              pt: 'Olha aquelas nuvens!',                       audioFile: '/sounds/phase-three/natureza-004-shimmer.mp3' },
        { type: 'phrase', en: 'Feel the grass!',                    pt: 'Sente a grama!',                             audioFile: '/sounds/phase-three/natureza-005-shimmer.mp3' },
        { type: 'phrase', en: 'Pick up that leaf!',                 pt: 'Pega aquela folha!',                         audioFile: '/sounds/phase-three/natureza-006-shimmer.mp3' },
        { type: 'phrase', en: "Look at the moon tonight!",          pt: 'Olha a lua hoje à noite!',                   audioFile: '/sounds/phase-three/natureza-007-shimmer.mp3' },
        { type: 'phrase', en: "There's a bird in the sky!",         pt: 'Tem um pássaro no céu!',                     audioFile: '/sounds/phase-three/natureza-008-shimmer.mp3' },
        { type: 'phrase', en: 'Touch the flower — gently!',         pt: 'Toca a flor — devagarinho!',                 audioFile: '/sounds/phase-three/natureza-009-shimmer.mp3' },
        { type: 'phrase', en: 'Feel the wind!',                     pt: 'Sente o vento!',                             audioFile: '/sounds/phase-three/natureza-010-shimmer.mp3' },
        { type: 'phrase', en: 'Is that a rock? Pick it up!',        pt: 'Isso é uma pedra? Pega ela!',                audioFile: '/sounds/phase-three/natureza-011-shimmer.mp3' },
        { type: 'phrase', en: 'Look at the stars tonight!',         pt: 'Olha as estrelas hoje à noite!',             audioFile: '/sounds/phase-three/natureza-012-shimmer.mp3' },
      ],
    },

    // ── 7. BRINQUEDOS ─────────────────────────────────────────────────────────
    {
      id: 'brinquedos',
      navTag: 'Brinquedos',
      title: 'Brinquedos',
      icon: Icons.brinquedos,
      color: 'purple',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: "Let's play with your ball!",         pt: 'Vamos brincar com a bolinha!',               audioFile: '/sounds/phase-three/brinquedos-001-sage.mp3' },
        { type: 'phrase', en: 'Can you stack the blocks?',          pt: 'Você consegue empilhar os blocos?',          audioFile: '/sounds/phase-three/brinquedos-002-sage.mp3' },
        { type: 'phrase', en: "Where's your teddy bear?",           pt: 'Cadê o seu ursinho?',                        audioFile: '/sounds/phase-three/brinquedos-003-sage.mp3' },
        { type: 'phrase', en: "Let's blow some bubbles!",           pt: 'Vamos fazer bolinhas de sabão!',             audioFile: '/sounds/phase-three/brinquedos-004-sage.mp3' },
        { type: 'phrase', en: 'Color with your crayon!',            pt: 'Desenha com o seu giz de cera!',             audioFile: '/sounds/phase-three/brinquedos-005-sage.mp3' },
        { type: 'phrase', en: "Let's do the puzzle together!",      pt: 'Vamos fazer o quebra-cabeça juntos!',        audioFile: '/sounds/phase-three/brinquedos-006-sage.mp3' },
        { type: 'phrase', en: "Where's your dolly?",                pt: 'Cadê a sua boneca?',                         audioFile: '/sounds/phase-three/brinquedos-007-sage.mp3' },
        { type: 'phrase', en: 'Throw the ball to Daddy!',           pt: 'Joga a bola para o Papai!',                  audioFile: '/sounds/phase-three/brinquedos-008-sage.mp3' },
        { type: 'phrase', en: "Let's read your book!",              pt: "Vamos ler o seu livrinho!",                  audioFile: '/sounds/phase-three/brinquedos-009-sage.mp3' },
        { type: 'phrase', en: 'Put the blocks in the bucket!',      pt: 'Coloca os blocos no balde!',                 audioFile: '/sounds/phase-three/brinquedos-010-sage.mp3' },
      ],
    },

    // ── 8. FORMAS ─────────────────────────────────────────────────────────────
    {
      id: 'formas',
      navTag: 'Formas',
      title: 'Formas Básicas',
      icon: Icons.formas,
      color: 'pink',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: "It's a circle! Like the ball!",      pt: 'É um círculo! Igual à bolinha!',             audioFile: '/sounds/phase-three/formas-001-alloy.mp3' },
        { type: 'phrase', en: "That's a square — like the window!", pt: 'Aquilo é um quadrado — como a janela!',      audioFile: '/sounds/phase-three/formas-002-alloy.mp3' },
        { type: 'phrase', en: 'Look — a triangle!',                 pt: 'Olha — um triângulo!',                       audioFile: '/sounds/phase-three/formas-003-alloy.mp3' },
        { type: 'phrase', en: 'Can you find the star shape?',       pt: 'Você consegue achar o formato de estrela?',  audioFile: '/sounds/phase-three/formas-004-alloy.mp3' },
        { type: 'phrase', en: 'This is a heart — I love you!',      pt: 'Isso é um coração — eu te amo!',             audioFile: '/sounds/phase-three/formas-005-alloy.mp3' },
        { type: 'phrase', en: 'The wheel is a circle!',             pt: 'A roda é um círculo!',                       audioFile: '/sounds/phase-three/formas-006-alloy.mp3' },
        { type: 'phrase', en: 'Your cracker is a square!',          pt: 'Seu biscoito é um quadrado!',                audioFile: '/sounds/phase-three/formas-007-alloy.mp3' },
        { type: 'phrase', en: 'Point to the triangle!',             pt: 'Aponta para o triângulo!',                   audioFile: '/sounds/phase-three/formas-008-alloy.mp3' },
        { type: 'phrase', en: 'Draw a circle with me!',             pt: 'Desenha um círculo comigo!',                 audioFile: '/sounds/phase-three/formas-009-alloy.mp3' },
        { type: 'phrase', en: 'What shape is the door?',            pt: 'Que formato tem a porta?',                   audioFile: '/sounds/phase-three/formas-010-alloy.mp3' },
      ],
    },

    // ── 9. SENSAÇÕES ──────────────────────────────────────────────────────────
    {
      id: 'sensacoes',
      navTag: 'Sensações',
      title: 'Sensações & Texturas',
      icon: Icons.sensacoes,
      color: 'purple',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: 'Is the soup hot or cold? Hot! Be careful — hot!',      pt: 'A sopa está quente ou fria? Quente! Cuidado — quente!',  audioFile: '/sounds/phase-three/sensacoes-001-ash.mp3' },
        { type: 'phrase', en: 'The bread is soft. Can you say soft? Soooft!',      pt: 'O pão é macio. Consegue dizer macio? Maaaaacio!',        audioFile: '/sounds/phase-three/sensacoes-002-ash.mp3' },
        { type: 'phrase', en: 'Feel the rough wall. Rough! That\'s rough.',        pt: 'Sente a parede áspera. Áspero! Isso é áspero.',          audioFile: '/sounds/phase-three/sensacoes-003-ash.mp3' },
        { type: 'phrase', en: 'Which is softer — the blanket or the floor? Try both!', pt: 'Qual é mais macio — a manta ou o chão? Testa os dois!', audioFile: '/sounds/phase-three/sensacoes-004-ash.mp3' },
        { type: 'phrase', en: 'The rain makes everything wet. Wet!',               pt: 'A chuva deixa tudo molhado. Molhado!',                   audioFile: '/sounds/phase-three/sensacoes-005-ash.mp3' },
        { type: 'phrase', en: 'It smells like flowers! Smell it — mmm!',           pt: 'Cheira flores! Cheira — mmm!',                           audioFile: '/sounds/phase-three/sensacoes-006-ash.mp3' },
        { type: 'phrase', en: 'Crunchy! The cracker goes crunch. Can you say crunch?', pt: 'Crocante! O biscoito faz croc. Consegue dizer croc?',  audioFile: '/sounds/phase-three/sensacoes-007-ash.mp3' },
        { type: 'phrase', en: 'The ice is cold — very cold! Cold!',                pt: 'O gelo é frio — muito frio! Frio!',                      audioFile: '/sounds/phase-three/sensacoes-008-ash.mp3' },
        { type: 'phrase', en: 'This mud is squishy AND sticky — two things!',      pt: 'Essa lama é mole E grudenta — duas coisas!',             audioFile: '/sounds/phase-three/sensacoes-009-ash.mp3' },
        { type: 'phrase', en: 'What does the grass feel like? Tell me — soft? Rough?', pt: 'Como é a grama? Me conta — macia? Áspera?',           audioFile: '/sounds/phase-three/sensacoes-010-ash.mp3' },
      ],
    },

    // ── 10. ATENÇÃO CONJUNTA ──────────────────────────────────────────────────
    {
      id: 'atencao',
      navTag: 'Atenção',
      title: 'Atenção Conjunta',
      icon: Icons.atencao,
      color: 'blue',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: 'Come look what I found!',            pt: 'Vem ver o que eu achei!',                    audioFile: '/sounds/phase-three/atencao-001-coral.mp3' },
        { type: 'phrase', en: 'Did you see that?',                  pt: 'Você viu aquilo?',                           audioFile: '/sounds/phase-three/atencao-002-coral.mp3' },
        { type: 'phrase', en: "Let's look at this together.",       pt: 'Vamos olhar isso juntos.',                   audioFile: '/sounds/phase-three/atencao-003-coral.mp3' },
        { type: 'phrase', en: "What's on this page?",               pt: 'O que tem nessa página?',                    audioFile: '/sounds/phase-three/atencao-004-coral.mp3' },
        { type: 'phrase', en: 'Point to the picture!',              pt: 'Aponta para a figurinha!',                   audioFile: '/sounds/phase-three/atencao-005-coral.mp3' },
        { type: 'phrase', en: 'Look — a butterfly!',                pt: 'Olha — uma borboletinha!',                   audioFile: '/sounds/phase-three/atencao-006-coral.mp3' },
        { type: 'phrase', en: 'Can you find the ball in the picture?', pt: 'Você consegue achar a bola na figura?',   audioFile: '/sounds/phase-three/atencao-007-coral.mp3' },
        { type: 'phrase', en: 'What do you see here?',              pt: 'O que você vê aqui?',                        audioFile: '/sounds/phase-three/atencao-008-coral.mp3' },
        { type: 'phrase', en: "Show me your favorite page!",        pt: 'Me mostra a sua página favorita!',           audioFile: '/sounds/phase-three/atencao-009-coral.mp3' },
        { type: 'phrase', en: "Let's look out the window!",         pt: 'Vamos olhar pela janela!',                   audioFile: '/sounds/phase-three/atencao-010-coral.mp3' },
      ],
    },

    // ── 11. CAUSA E EFEITO ────────────────────────────────────────────────────
    {
      id: 'causa',
      navTag: 'Causa & Efeito',
      title: 'Causa e Efeito',
      icon: Icons.causa,
      color: 'orange',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: 'You did it! You turned it on!',      pt: 'Você conseguiu! Você ligou!',                audioFile: '/sounds/phase-three/causa-001-nova.mp3' },
        { type: 'phrase', en: 'What happens when you press this?',  pt: 'O que acontece quando você aperta isso?',    audioFile: '/sounds/phase-three/causa-002-nova.mp3' },
        { type: 'phrase', en: 'You knocked it over — boom!',        pt: 'Você derrubou — bum!',                       audioFile: '/sounds/phase-three/causa-003-nova.mp3' },
        { type: 'phrase', en: 'Because you cried, Daddy came!',     pt: 'Porque você chorou, o Papai veio!',          audioFile: '/sounds/phase-three/causa-004-nova.mp3' },
        { type: 'phrase', en: 'Push it — see what happens!',        pt: 'Empurra — vê o que acontece!',               audioFile: '/sounds/phase-three/causa-005-nova.mp3' },
        { type: 'phrase', en: "That's why we put the lid on!",      pt: 'É por isso que a gente coloca a tampa!',     audioFile: '/sounds/phase-three/causa-006-nova.mp3' },
        { type: 'phrase', en: 'You dropped it — it fell!',          pt: 'Você soltou — caiu!',                        audioFile: '/sounds/phase-three/causa-007-nova.mp3' },
        { type: 'phrase', en: 'Turn the key — it opens!',           pt: 'Gira a chave — abre!',                       audioFile: '/sounds/phase-three/causa-008-nova.mp3' },
        { type: 'phrase', en: "So that's why it was wet!",          pt: 'Então é por isso que estava molhado!',       audioFile: '/sounds/phase-three/causa-009-nova.mp3' },
        { type: 'phrase', en: 'You did it — that\'s why it lit up!', pt: 'Você fez — é por isso que acendeu!',        audioFile: '/sounds/phase-three/causa-010-nova.mp3' },
      ],
    },

    // ── 12. MÚSICAS ───────────────────────────────────────────────────────────
    {
      id: 'musicas',
      navTag: 'Músicas',
      title: 'Músicas Essenciais',
      icon: Icons.musicas,
      color: 'teal',
      layout: 'songs-grid',
      items: [
        { type: 'song', icon: SongIcons.wheels,       title: 'Wheels on the Bus',        youtubeUrl: 'https://www.youtube.com/watch?v=e_04ZrNroTo' },
        { type: 'song', icon: SongIcons.abcSong,      title: 'The ABC Song',             youtubeUrl: 'https://www.youtube.com/watch?v=75p-N9YKqNo' },
        { type: 'song', icon: SongIcons.fiveMonkeys,  title: 'Five Little Monkeys',      youtubeUrl: 'https://www.youtube.com/watch?v=ZTsLqQnpIoA' },
        { type: 'song', icon: SongIcons.twinkle,      title: 'Twinkle Twinkle',          youtubeUrl: 'https://www.youtube.com/watch?v=yCjJyiqpAuU' },
        { type: 'song', icon: SongIcons.farmerDell,   title: 'The Farmer in the Dell',   youtubeUrl: 'https://www.youtube.com/watch?v=jKFBKt9_Y60' },
        { type: 'song', icon: SongIcons.thisPiggy,    title: 'This Little Piggy',        youtubeUrl: 'https://www.youtube.com/watch?v=GKbq_n6T0RU' },
      ],
    },

    // ── 13. PHRASAL VERBS ─────────────────────────────────────────────────────
    {
      id: 'phrasal',
      navTag: 'Phrasal Verbs',
      title: 'Phrasal Verbs',
      icon: Icons.phrasal,
      color: 'yellow',
      layout: 'phrasal-grid',
      items: [
        { type: 'phrasal-verb', verb: 'put on',    meaning: 'colocar (roupa)',   example: "Let's put on your shoes! One, two!",               examplePt: 'Vamos colocar seus sapatos! Um, dois!',          audioFile: '/sounds/phase-three/phrasal-001-shimmer.mp3' },
        { type: 'phrasal-verb', verb: 'take off',  meaning: 'tirar (roupa)',     example: "Take off your hat — there you are!",               examplePt: 'Tira o chapéu — aí está você!',                  audioFile: '/sounds/phase-three/phrasal-002-shimmer.mp3' },
        { type: 'phrasal-verb', verb: 'fall down', meaning: 'cair',              example: "Uh oh, you fell down! Are you okay?",              examplePt: 'Uh oh, você caiu! Você está bem?',               audioFile: '/sounds/phase-three/phrasal-003-shimmer.mp3' },
        { type: 'phrasal-verb', verb: 'get up',    meaning: 'levantar',          example: "Get up, up, up! You can do it!",                   examplePt: 'Levanta, levanta! Você consegue!',               audioFile: '/sounds/phase-three/phrasal-004-shimmer.mp3' },
        { type: 'phrasal-verb', verb: 'come back', meaning: 'voltar',            example: "Come back here, please!",                         examplePt: 'Volta aqui, por favor!',                         audioFile: '/sounds/phase-three/phrasal-005-shimmer.mp3' },
        { type: 'phrasal-verb', verb: 'run away',  meaning: 'fugir, sair correndo', example: "Don't run away! Wait for Daddy!",              examplePt: 'Não vai fugindo! Espera o Papai!',               audioFile: '/sounds/phase-three/phrasal-006-shimmer.mp3' },
        { type: 'phrasal-verb', verb: 'throw away', meaning: 'jogar fora',       example: "Let's throw away the wrapper — in the bin!",      examplePt: 'Vamos jogar fora o papel — no lixo!',           audioFile: '/sounds/phase-three/phrasal-007-shimmer.mp3' },
      ],
    },

    // ── 14. OBJETOS ───────────────────────────────────────────────────────────
    {
      id: 'objetos',
      navTag: 'Sala de Estar',
      title: 'Sala de Estar',
      icon: Icons.objetos,
      color: 'teal',
      layout: 'object-grid',
      items: [
        { type: 'object', icon: ObjIcons.couch,        en: 'Couch/Sofa',    pt: 'Sofá',            phrase: "Let's sit on the couch together!",         phrasePt: 'Vamos sentar no sofá juntos!',          audioFile: '/sounds/phase-three/objetos-001-sage.mp3' },
        { type: 'object', icon: ObjIcons.tvSet,        en: 'TV',            pt: 'Televisão',       phrase: "The TV is on — what are you watching?",    phrasePt: 'A TV está ligada — o que você está assistindo?', audioFile: '/sounds/phase-three/objetos-002-sage.mp3' },
        { type: 'object', icon: ObjIcons.remoteCtrl,   en: 'Remote',        pt: 'Controle remoto', phrase: "Don't touch the remote, please!",           phrasePt: 'Não mexa no controle remoto, por favor!', audioFile: '/sounds/phase-three/objetos-003-sage.mp3' },
        { type: 'object', icon: ObjIcons.livingRug,    en: 'Rug',           pt: 'Tapete',          phrase: "Sit on the rug — let's play here!",         phrasePt: 'Senta no tapete — vamos brincar aqui!', audioFile: '/sounds/phase-three/objetos-004-sage.mp3' },
        { type: 'object', icon: ObjIcons.coffeeTable,  en: 'Coffee Table',  pt: 'Mesa de centro',  phrase: "Don't climb the coffee table!",             phrasePt: 'Não sobe na mesa de centro!',           audioFile: '/sounds/phase-three/objetos-005-sage.mp3' },
        { type: 'object', icon: ObjIcons.painting,     en: 'Picture',       pt: 'Quadro',          phrase: "Look at the pretty picture on the wall!",   phrasePt: 'Olha o quadro lindo na parede!',        audioFile: '/sounds/phase-three/objetos-006-sage.mp3' },
        { type: 'object', icon: ObjIcons.livingWindow, en: 'Window',        pt: 'Janela',          phrase: "Look out the window — what do you see?",    phrasePt: 'Olha pela janela — o que você vê?',     audioFile: '/sounds/phase-three/objetos-007-sage.mp3' },
        { type: 'object', icon: ObjIcons.door,         en: 'Door',          pt: 'Porta',           phrase: "Close the door, please!",                   phrasePt: 'Fecha a porta, por favor!',             audioFile: '/sounds/phase-three/objetos-008-sage.mp3' },
        { type: 'object', icon: ObjIcons.wallClock,    en: 'Clock',         pt: 'Relógio',         phrase: "Look at the clock — it's almost nap time!", phrasePt: 'Olha o relógio — está quase na hora da soneca!', audioFile: '/sounds/phase-three/objetos-009-sage.mp3' },
        { type: 'object', icon: ObjIcons.floorLamp,    en: 'Lamp',          pt: 'Luminária',       phrase: "Turn on the lamp — it's getting dark!",     phrasePt: 'Liga a luminária — está ficando escuro!', audioFile: '/sounds/phase-three/objetos-010-sage.mp3' },
        { type: 'object', icon: ObjIcons.stereo,       en: 'Stereo',        pt: 'Aparelho de som', phrase: "Let's turn on some music!",                 phrasePt: 'Vamos colocar uma música!',             audioFile: '/sounds/phase-three/objetos-011-sage.mp3' },
      ],
    },

    // ── 15. ANIMAIS ───────────────────────────────────────────────────────────
    {
      id: 'animais',
      navTag: 'Animais',
      title: 'Animais',
      icon: Icons.animais,
      color: 'green',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: 'The dog is barking! Can you say dog? Dog!',         pt: 'O cachorro está latindo! Consegue dizer cachorro? Cachorro!', audioFile: '/sounds/phase-three/animais-001-alloy.mp3' },
        { type: 'phrase', en: 'Look at the cat sleeping. Cats say meow — can you?', pt: 'Olha o gato dormindo. Gatos falam miau — você consegue?',   audioFile: '/sounds/phase-three/animais-002-alloy.mp3' },
        { type: 'phrase', en: 'The bird is flying! Birds have wings. Wings!',      pt: 'O pássaro está voando! Pássaros têm asas. Asas!',            audioFile: '/sounds/phase-three/animais-003-alloy.mp3' },
        { type: 'phrase', en: 'What does the cow say? Moo! Say moo!',              pt: 'O que a vaca faz? Muuu! Fala muuu!',                         audioFile: '/sounds/phase-three/animais-004-alloy.mp3' },
        { type: 'phrase', en: 'The horse is running so fast! Can you say horse?',  pt: 'O cavalo está correndo muito rápido! Consegue dizer cavalo?', audioFile: '/sounds/phase-three/animais-005-alloy.mp3' },
        { type: 'phrase', en: 'Fish swim in water. Swim swim swim! Fish!',         pt: 'Peixes nadam na água. Nada nada nada! Peixe!',               audioFile: '/sounds/phase-three/animais-006-alloy.mp3' },
        { type: 'phrase', en: 'The duck is in the pond. Can you say duck?',        pt: 'O pato está no lago. Consegue dizer pato?',                  audioFile: '/sounds/phase-three/animais-007-alloy.mp3' },
        { type: 'phrase', en: 'Dogs and cats are pets. We have a dog — dog!',      pt: 'Cachorros e gatos são animais de estimação. A gente tem um cachorro — cachorro!', audioFile: '/sounds/phase-three/animais-008-alloy.mp3' },
        { type: 'phrase', en: 'The rabbit hops! Hop hop hop! Say rabbit!',         pt: 'O coelho pula! Pula pula pula! Fala coelho!',                audioFile: '/sounds/phase-three/animais-009-alloy.mp3' },
        { type: 'phrase', en: "What's your favorite animal? Show me!",             pt: 'Qual é o seu animal favorito? Me mostra!',                   audioFile: '/sounds/phase-three/animais-010-alloy.mp3' },
      ],
    },

    // ── 16. CORES ─────────────────────────────────────────────────────────────
    {
      id: 'cores',
      navTag: 'Cores',
      title: 'Cores',
      icon: Icons.cores,
      color: 'yellow',
      layout: 'phrase-grid',
      items: [
        { type: 'phrase', en: 'What color is the ball? Red! Can you say red?',     pt: 'Que cor é a bola? Vermelho! Consegue dizer vermelho?',       audioFile: '/sounds/phase-three/cores-001-ash.mp3' },
        { type: 'phrase', en: "Here's your blue cup — blue! Can you say blue?",    pt: 'Aqui está seu copinho azul — azul! Consegue dizer azul?',    audioFile: '/sounds/phase-three/cores-002-ash.mp3' },
        { type: 'phrase', en: 'The banana is yellow! Yellow — like the sun!',      pt: 'A banana é amarela! Amarelo — igual ao sol!',                audioFile: '/sounds/phase-three/cores-003-ash.mp3' },
        { type: 'phrase', en: 'Look at the green grass! Green! Touch the green grass.', pt: 'Olha a grama verde! Verde! Toca a grama verde.',        audioFile: '/sounds/phase-three/cores-004-ash.mp3' },
        { type: 'phrase', en: 'Your shirt is orange! Orange — can you say that?',  pt: 'Sua camiseta é laranja! Laranja — consegue dizer isso?',     audioFile: '/sounds/phase-three/cores-005-ash.mp3' },
        { type: 'phrase', en: 'Point to something red! Find the red one!',         pt: 'Aponta para algo vermelho! Acha o vermelho!',                audioFile: '/sounds/phase-three/cores-006-ash.mp3' },
        { type: 'phrase', en: 'What color is the sky? Blue! Big blue sky!',        pt: 'Que cor é o céu? Azul! Céu azul grandão!',                  audioFile: '/sounds/phase-three/cores-007-ash.mp3' },
        { type: 'phrase', en: 'Green like a frog, blue like the ocean — colors!',  pt: 'Verde igual sapo, azul igual oceano — cores!',               audioFile: '/sounds/phase-three/cores-008-ash.mp3' },
        { type: 'phrase', en: 'Can you find something yellow? Yellow — like a banana!', pt: 'Consegue achar algo amarelo? Amarelo — igual banana!',  audioFile: '/sounds/phase-three/cores-009-ash.mp3' },
        { type: 'phrase', en: "Let's sort by color! All the red ones here!",       pt: 'Vamos separar por cor! Todos os vermelhos aqui!',            audioFile: '/sounds/phase-three/cores-010-ash.mp3' },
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
        { type: 'vocab', en: 'Happy',            pt: 'Feliz',              phrase: 'How do you feel? Happy? Can you say happy?',   phrasePt: 'Como você se sente? Feliz? Consegue dizer feliz?',   audioFile: '/sounds/phase-three/emocoes-001-coral.mp3' },
        { type: 'vocab', en: 'Sad',              pt: 'Triste',             phrase: 'Are you sad? Show me — sad face.',             phrasePt: 'Você está triste? Me mostra — carinha triste.',      audioFile: '/sounds/phase-three/emocoes-002-coral.mp3' },
        { type: 'vocab', en: 'Excited',          pt: 'Animada',            phrase: "You're so excited! Can you say excited?",      phrasePt: 'Você está tão animada! Consegue dizer animada?',     audioFile: '/sounds/phase-three/emocoes-003-coral.mp3' },
        { type: 'vocab', en: 'Scared',           pt: 'Assustada',          phrase: "Scared? It's okay — can you say scared?",      phrasePt: 'Assustada? Tudo bem — consegue dizer assustada?',    audioFile: '/sounds/phase-three/emocoes-004-coral.mp3' },
        { type: 'vocab', en: 'Happy or sad?',    pt: 'Feliz ou triste?',   phrase: 'Tell Daddy — are you happy or sad?',           phrasePt: 'Fala pro Papai — você está feliz ou triste?',        audioFile: '/sounds/phase-three/emocoes-005-coral.mp3' },
        { type: 'vocab', en: 'Happy!',           pt: 'Feliz!',             phrase: "I'm happy! Can you say happy? HAPPY!",         phrasePt: 'Eu estou feliz! Consegue dizer feliz? FELIZ!',       audioFile: '/sounds/phase-three/emocoes-006-coral.mp3' },
        { type: 'vocab', en: 'Frustrated',       pt: 'Frustrada',          phrase: 'You seem frustrated. Can you say frustrated?', phrasePt: 'Você parece frustrada. Consegue dizer frustrada?',   audioFile: '/sounds/phase-three/emocoes-007-coral.mp3' },
        { type: 'vocab', en: 'Proud',            pt: 'Orgulhosa',          phrase: "Give me a proud face! You're so proud!",       phrasePt: 'Me faz uma carinha de orgulho! Você está orgulhosa!', audioFile: '/sounds/phase-three/emocoes-008-coral.mp3' },
        { type: 'vocab', en: 'Surprised',        pt: 'Surpresa',           phrase: 'Surprised! Say surprised — sur-prised!',       phrasePt: 'Surpresa! Diz surpresa — sur-pre-sa!',               audioFile: '/sounds/phase-three/emocoes-009-coral.mp3' },
        { type: 'vocab', en: 'How do you feel?', pt: 'Como você se sente?', phrase: 'How does that make you feel? Tell me!',       phrasePt: 'Como isso te faz sentir? Me conta!',                 audioFile: '/sounds/phase-three/emocoes-010-coral.mp3' },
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
        { type: 'phrasal-verb', verb: 'in',             meaning: 'dentro',        example: 'Where is the spoon? In the cup! Can you say in?',    examplePt: 'Onde está a colher? Dentro do copo! Consegue dizer dentro?',  audioFile: '/sounds/phase-three/espacial-001-nova.mp3' },
        { type: 'phrasal-verb', verb: 'on',             meaning: 'em cima',       example: 'Put it on the table. On! Good!',                     examplePt: 'Coloca em cima da mesa. Em cima! Boa!',                       audioFile: '/sounds/phase-three/espacial-002-nova.mp3' },
        { type: 'phrasal-verb', verb: 'under',          meaning: 'embaixo',       example: "What's under the blanket? Can you say under?",       examplePt: 'O que está embaixo do cobertor? Consegue dizer embaixo?',     audioFile: '/sounds/phase-three/espacial-003-nova.mp3' },
        { type: 'phrasal-verb', verb: 'behind',         meaning: 'atrás',         example: "Who's hiding behind the door? Peek — say behind!",   examplePt: 'Quem está se escondendo atrás da porta? Espia — diz atrás!', audioFile: '/sounds/phase-three/espacial-004-nova.mp3' },
        { type: 'phrasal-verb', verb: 'inside / outside', meaning: 'dentro / fora', example: 'Inside or outside? Where is it? Tell me!',         examplePt: 'Dentro ou fora? Onde está? Me conta!',                       audioFile: '/sounds/phase-three/espacial-005-nova.mp3' },
        { type: 'phrasal-verb', verb: 'next to',        meaning: 'do lado',       example: 'Next to — put it next to the cup. Next to!',         examplePt: 'Do lado — coloca do lado do copinho. Do lado!',               audioFile: '/sounds/phase-three/espacial-006-nova.mp3' },
        { type: 'phrasal-verb', verb: 'up',             meaning: 'para cima',     example: 'You climbed up! Can you say up? Up!',                examplePt: 'Você subiu! Consegue dizer up? Up!',                          audioFile: '/sounds/phase-three/espacial-007-nova.mp3' },
        { type: 'phrasal-verb', verb: 'on top',         meaning: 'em cima',       example: 'The cat is on top! On top — say on top!',            examplePt: 'O gato está em cima! Em cima — diz em cima!',                audioFile: '/sounds/phase-three/espacial-008-nova.mp3' },
        { type: 'phrasal-verb', verb: 'between',        meaning: 'entre',         example: "Between! You're standing between the chairs.",       examplePt: 'Entre! Você está de pé entre as cadeiras.',                  audioFile: '/sounds/phase-three/espacial-009-nova.mp3' },
        { type: 'phrasal-verb', verb: 'where?',         meaning: 'onde?',         example: 'Where did it go? Find it — where is it?',            examplePt: 'Para onde foi? Acha — onde está?',                           audioFile: '/sounds/phase-three/espacial-010-nova.mp3' },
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
        { type: 'phrase', en: "What's that? Can you say what it is?",          pt: 'O que é isso? Consegue dizer o que é?',                    audioFile: '/sounds/phase-three/leitura-001-shimmer.mp3' },
        { type: 'phrase', en: 'Point to the dog — now can you say dog?',       pt: 'Aponta pro cachorro — agora consegue dizer cachorro?',      audioFile: '/sounds/phase-three/leitura-002-shimmer.mp3' },
        { type: 'phrase', en: 'What does it do? Show me!',                     pt: 'O que ele faz? Me mostra!',                                 audioFile: '/sounds/phase-three/leitura-003-shimmer.mp3' },
        { type: 'phrase', en: 'What color is the ball? Tell me!',              pt: 'Que cor é a bola? Me conta!',                               audioFile: '/sounds/phase-three/leitura-004-shimmer.mp3' },
        { type: 'phrase', en: "What's happening in this picture?",             pt: 'O que está acontecendo nessa figura?',                      audioFile: '/sounds/phase-three/leitura-005-shimmer.mp3' },
        { type: 'phrase', en: 'Who is that? Can you say the name?',            pt: 'Quem é esse? Consegue dizer o nome?',                       audioFile: '/sounds/phase-three/leitura-006-shimmer.mp3' },
        { type: 'phrase', en: 'What sound does it make? You tell me!',         pt: 'Que barulho ele faz? Você me conta!',                       audioFile: '/sounds/phase-three/leitura-007-shimmer.mp3' },
        { type: 'phrase', en: "What comes next? Turn the page — you choose!",  pt: 'O que vem depois? Vira a página — você escolhe!',           audioFile: '/sounds/phase-three/leitura-008-shimmer.mp3' },
        { type: 'phrase', en: 'Find something red! Can you find it?',          pt: 'Acha algo vermelho! Você consegue achar?',                  audioFile: '/sounds/phase-three/leitura-009-shimmer.mp3' },
        { type: 'phrase', en: "Tell Daddy the story — what do YOU see?",       pt: 'Conta a história pro Papai — o que VOCÊ vê?',              audioFile: '/sounds/phase-three/leitura-010-shimmer.mp3' },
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
        { type: 'vocab', en: 'How many?',              pt: 'Quantos?',               phrase: 'How many claps? Count them — one, two, three!',          phrasePt: 'Quantas palmas? Conta — um, dois, três!',                audioFile: '/sounds/phase-three/numeros-001-sage.mp3' },
        { type: 'vocab', en: 'One',                    pt: 'Um',                     phrase: 'Can you say one? ONE! Hold up one finger!',               phrasePt: 'Consegue dizer um? UM! Levanta um dedo!',                audioFile: '/sounds/phase-three/numeros-002-sage.mp3' },
        { type: 'vocab', en: 'Two',                    pt: 'Dois',                   phrase: 'Two! How many ears do you have? Touch them — one, two!',  phrasePt: 'Dois! Quantas orelhas você tem? Toca — um, dois!',       audioFile: '/sounds/phase-three/numeros-003-sage.mp3' },
        { type: 'vocab', en: 'One · Two · Three · Four', pt: 'Um · Dois · Três · Quatro', phrase: 'Count the steps — one, two, three, four!',          phrasePt: 'Conta os degraus — um, dois, três, quatro!',             audioFile: '/sounds/phase-three/numeros-004-sage.mp3' },
        { type: 'vocab', en: 'One',                    pt: 'Um',                     phrase: 'Give me one. Just one! Can you say one?',                 phrasePt: 'Me dá um. Só um! Consegue dizer um?',                    audioFile: '/sounds/phase-three/numeros-005-sage.mp3' },
        { type: 'vocab', en: 'One or two?',            pt: 'Um ou dois?',            phrase: 'How many? Tell me — one or two?',                         phrasePt: 'Quantos? Me conta — um ou dois?',                        audioFile: '/sounds/phase-three/numeros-006-sage.mp3' },
        { type: 'vocab', en: 'Three',                  pt: 'Três',                   phrase: 'Three! Can you hold up three fingers?',                   phrasePt: 'Três! Consegue levantar três dedos?',                     audioFile: '/sounds/phase-three/numeros-007-sage.mp3' },
        { type: 'vocab', en: 'One · Two · Three...',   pt: 'Um · Dois · Três...',    phrase: 'Count your toes — one, two, three...',                    phrasePt: 'Conta os dedinhos do pé — um, dois, três...',            audioFile: '/sounds/phase-three/numeros-008-sage.mp3' },
        { type: 'vocab', en: 'One more!',              pt: 'Mais um!',               phrase: 'One more! Can you say one more?',                         phrasePt: 'Mais um! Consegue dizer mais um?',                       audioFile: '/sounds/phase-three/numeros-009-sage.mp3' },
        { type: 'vocab', en: 'Count them!',            pt: 'Conta!',                 phrase: 'How many kisses? Count them!',                             phrasePt: 'Quantos beijinhos? Conta!',                              audioFile: '/sounds/phase-three/numeros-010-sage.mp3' },
      ],
    },

    // ── 21. GRAMÁTICA ────────────────────────────────────────────────────────
    {
      id: 'gramatica',
      navTag: 'Gramática',
      title: 'Gramática Contextual',
      boxTitle: 'Como o inglês cresce com ela agora',
      icon: Icons.gramatica,
      color: 'orange',
      layout: 'grammar-box',
      items: [
        {
          type: 'grammar',
          tag: 'Presente Contínuo (eu)',
          content: 'Descreva suas próprias ações em voz alta. Ela começa a entender que "I" é você e "you" é ela — a base de toda gramática futura.',
          example: '"I\'m cutting your apple." · "Daddy is cooking dinner." · "I\'m putting on my shoes too!"',
        },
        {
          type: 'grammar',
          tag: 'Imperativo Expandido',
          content: 'Frases de ação com contexto — ela já entende e obedece mais de 50 comandos. Adicione "please" para modelar educação desde cedo.',
          example: '"Put your cup on the table!" · "Give it to me, please." · "Don\'t touch that — it\'s hot!" · "Wash your hands first."',
        },
        {
          type: 'grammar',
          tag: 'Possessivos',
          content: 'Ela vai gritar "mine!" — modele de volta a forma correta. Possessivos são uma das primeiras gramáticas que ela vai produzir ativamente.',
          example: '"Yes, that\'s Amy\'s cup!" · "That\'s Daddy\'s phone, not yours." · "This is your book. That one is mine."',
        },
        {
          type: 'grammar',
          tag: 'Simple Present (rotinas)',
          content: 'Frases no presente simples nos mesmos contextos todos os dias. Isso cria âncoras para o tempo verbal — ela aprende antes de entender a gramática.',
          example: '"We eat breakfast every morning." · "Daddy goes to work." · "You drink your milk after your nap."',
        },
      ],
    },

    // ── 16. DICAS ─────────────────────────────────────────────────────────────
    {
      id: 'dicas',
      navTag: 'Dicas',
      title: 'Dicas',
      boxTitle: 'Regras de Ouro para esta Fase',
      icon: Icons.dicas,
      color: 'red',
      layout: 'tips-box',
      items: [
        { type: 'tip', number: 1, text: '<strong>Responda sempre ao "Dat?" dela</strong> — quando ela aponta e faz sons perguntando o nome de algo, nomeie imediatamente em inglês. Isso é ouro para o vocabulário.' },
        { type: 'tip', number: 2, text: '<strong>Celebre qualquer tentativa de falar</strong> — mesmo que ela diga "ba" para "ball", comemore. Corrija com carinho: "Ball! Yes, ball!" Não diga "não, é ball".' },
        { type: 'tip', number: 3, text: '<strong>Expanda o que ela diz</strong> — se ela disser "ball", você diz "Yes! Big ball! Red ball! Roll the ball!". Isso acelera o crescimento do vocabulário.' },
        { type: 'tip', number: 4, text: '<strong>Leia livros em inglês todo dia</strong> — 10 minutos antes de dormir. Livros com imagens grandes e palavras simples. Pause, aponte e pergunte: "What\'s that?".' },
        { type: 'tip', number: 5, text: '<strong>Bilíngues podem ter início mais lento nas primeiras palavras</strong> — o que importa é o total combinado de EN + PT. Aos 18 meses, 50 palavras no total é o alvo.' },
        { type: 'tip', number: 6, text: '<strong>Modelo de expansão completo</strong>: ela diz uma palavra → você expande para uma frase inteira. Ela diz <em>"ba"</em> → você diz <em>"Ball! The big red ball! Roll the ball to Daddy!"</em> Não corrija — sempre expanda. É a intervenção com mais evidência científica para aceleração de fala.' },
      ],
    },

  ],
};
