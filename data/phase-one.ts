// ── Amy Bilingue — Phase One Data ────────────────────────────────────────────
import type {
  PhraseCardData,
  ItemCardData,
  PhrasalVerbCardData,
  ObjCardData,
  SongCardData,
  GrammarItemData,
  TipItemData,
} from './types';

// ── 1. Manhã / Bom Dia ───────────────────────────────────────────────────────
export const morning: PhraseCardData[] = [
  { en: 'Good morning, Amy!',          pt: 'Bom dia, Amy!' },
  { en: 'Good morning, sunshine!',     pt: 'Bom dia, meu sol!' },
  { en: 'Rise and shine!',             pt: 'Acorda e brilha!' },
  { en: 'Wakey wakey!',               pt: 'Acordaaaa!' },
  { en: "Look who's awake!",           pt: 'Olha quem acordou!' },
  { en: 'Good morning, sleepyhead!',   pt: 'Bom dia, dorminhoca!' },
  { en: "There's my girl!",            pt: 'Aí está minha menina!' },
  { en: 'Did you sleep well?',         pt: 'Você dormiu bem?' },
  { en: 'How are you feeling today?',  pt: 'Como você está se sentindo hoje?' },
  { en: 'Look at that beautiful smile!', pt: 'Olha esse sorriso lindo!' },
  { en: 'Did you have good dreams?',   pt: 'Você teve bons sonhos?' },
  { en: "It's a brand new day!",       pt: 'É um dia novo e lindo!' },
];

// ── 2. Alimentação ───────────────────────────────────────────────────────────
export const feeding: PhraseCardData[] = [
  { en: 'Are you hungry?',             pt: 'Você está com fome?' },
  { en: "It's feeding time!",          pt: 'É hora de comer!' },
  { en: "Here comes the milk!",        pt: 'Aí vem o leite!' },
  { en: 'Is that yummy?',              pt: 'Está gostoso?' },
  { en: 'Good girl! You ate so well!', pt: 'Boa menina! Você comeu muito bem!' },
  { en: 'You must be so full now!',    pt: 'Você deve estar tão cheia agora!' },
  { en: "Let's burp!",                 pt: 'Vamos arrotar!' },
  { en: 'Pat, pat, pat on your back.', pt: 'Tapinha, tapinha, tapinha nas costas.' },
];

// ── 3. Fralda ────────────────────────────────────────────────────────────────
export const diaper: PhraseCardData[] = [
  { en: "Let's change your diaper!",  pt: 'Vamos trocar sua fralda!' },
  { en: 'You have a dirty diaper!',   pt: 'Você está com a fralda suja!' },
  { en: 'Let me clean you up.',       pt: 'Deixa eu te limpar.' },
  { en: "There we go! All clean!",    pt: 'Pronto! Toda limpinha!' },
  { en: "Doesn't that feel better?",  pt: 'Não está melhor assim?' },
  { en: "You're all fresh now!",      pt: 'Você está toda fresquinha agora!' },
];

// ── 4. Banho ─────────────────────────────────────────────────────────────────
export const bath: PhraseCardData[] = [
  { en: 'Bath time!',                       pt: 'Hora do banho!' },
  { en: 'Is the water warm enough?',        pt: 'A água está quentinha?' },
  { en: "Let's wash your hair.",            pt: 'Vamos lavar seu cabelo.' },
  { en: "Let's wash your little hands.",    pt: 'Vamos lavar suas mãozinhas.' },
  { en: 'Almost done!',                     pt: 'Quase acabou!' },
  { en: "All done! You smell so good!",     pt: 'Acabou! Você cheira tão bem!' },
  { en: 'Let me dry you off!',              pt: 'Deixa eu te secar!' },
  { en: "Let's pat you dry!",               pt: 'Vamos dar tapinhas pra secar!' },
  { en: 'Nice and dry!',                    pt: 'Sequinha!' },
  { en: 'Let me wrap you up!',              pt: 'Deixa eu te enrolar!' },
];

// ── 5. Dormir ────────────────────────────────────────────────────────────────
export const sleep: PhraseCardData[] = [
  { en: "It's nap time!",                       pt: 'É hora da soneca!' },
  { en: "It's bedtime, Amy.",                   pt: 'É hora de dormir, Amy.' },
  { en: 'Time to sleep, my love.',              pt: 'Hora de dormir, meu amor.' },
  { en: 'Daddy loves you so much.',             pt: 'O papai te ama muito.' },
  { en: 'Close your little eyes.',              pt: 'Fecha os olhinhos.' },
  { en: 'Sweet dreams, baby girl.',             pt: 'Sonhos doces, meu bebê.' },
  { en: 'Sleep tight.',                         pt: 'Durma bem.' },
  { en: "I'll be right here when you wake up.", pt: 'Vou estar aqui quando você acordar.' },
];

// ── 6. Consolar ──────────────────────────────────────────────────────────────
export const comfort: PhraseCardData[] = [
  { en: "What's wrong, baby?",              pt: 'O que foi, bebê?' },
  { en: "It's okay, I'm here.",             pt: 'Está tudo bem, estou aqui.' },
  { en: "Don't cry, don't cry.",            pt: 'Não chora, não chora.' },
  { en: "Daddy's got you.",                 pt: 'O papai está com você.' },
  { en: 'Are you cold? Are you hot?',       pt: 'Você está com frio? Com calor?' },
  { en: 'Everything is going to be okay.',  pt: 'Vai ficar tudo bem.' },
];

// ── 7. Brincar ───────────────────────────────────────────────────────────────
export const play: PhraseCardData[] = [
  { en: 'Look at this!',             pt: 'Olha isso!' },
  { en: 'Can you see the colors?',   pt: 'Você consegue ver as cores?' },
  { en: 'Red! Blue! Yellow!',        pt: 'Vermelho! Azul! Amarelo!' },
  { en: 'Look at daddy!',            pt: 'Olha pro papai!' },
  { en: 'Peek-a-boo!',               pt: 'Achou! / Cu-cu!' },
  { en: "Where's Amy? There she is!", pt: 'Cadê a Amy? Achei!' },
  { en: "You're so smart!",          pt: 'Você é tão esperta!' },
  { en: 'High five!',                pt: 'Dá um toco!' },
  { en: 'Shake, shake, shake!',      pt: 'Mexe, mexe, mexe!' },
];

// ── 8. Carinho ───────────────────────────────────────────────────────────────
export const affection: PhraseCardData[] = [
  { en: 'I love you so much, Amy.',        pt: 'Eu te amo muito, Amy.' },
  { en: "You're my favorite girl.",        pt: 'Você é minha garota favorita.' },
  { en: 'Daddy is here.',                  pt: 'O papai está aqui.' },
  { en: "You're so beautiful.",            pt: 'Você é tão linda.' },
  { en: "I'm so happy you're here.",       pt: 'Estou tão feliz que você está aqui.' },
  { en: 'You make me so happy.',           pt: 'Você me faz tão feliz.' },
  { en: 'Give me a hug!',                  pt: 'Me dá um abraço!' },
  { en: "You're doing so well!",           pt: 'Você está indo tão bem!' },
];

// ── 9. Itens do Bebê ─────────────────────────────────────────────────────────
export const babyItems: ItemCardData[] = [
  { en: 'Pacifier / Paci / Dummy', pt: 'Chupeta',               phrase: "Here's your paci, baby. There you go!",          phrasePt: 'Aqui está sua chupeta, bebê. Pronto!' },
  { en: 'Bib',                     pt: 'Babador',               phrase: "Let me put your bib on — feeding time!",          phrasePt: 'Deixa eu colocar seu babador — hora de comer!' },
  { en: 'Rattle',                  pt: 'Chocalho',              phrase: 'Shake your rattle! Shake, shake, shake!',          phrasePt: 'Balança seu chocalho! Mexe, mexe, mexe!' },
  { en: 'Stroller',                pt: 'Carrinho de bebê',      phrase: "Time to go in the stroller! Let's go outside!",   phrasePt: 'Hora de ir no carrinho! Vamos lá fora!' },
  { en: 'Car seat',                pt: 'Cadeirinha do carro',   phrase: "Let's buckle you into your car seat. Click!",     phrasePt: 'Vamos te colocar na cadeirinha. Clique!' },
  { en: 'Teething ring',           pt: 'Mordedor',              phrase: "Here's your teething ring — chew on that!",       phrasePt: 'Aqui está seu mordedor — morde bem!' },
  { en: 'Wipes',                   pt: 'Lenços umedecidos',     phrase: 'Let me wipe your little hands. So clean!',        phrasePt: 'Deixa eu limpar suas mãozinhas. Limpinha!' },
  { en: 'Ointment / Diaper cream', pt: 'Pomada / Creme p/ fralda', phrase: 'A little cream to keep you comfy, okay?',      phrasePt: 'Um pouco de pomada pra ficar confortável, tá?' },
  { en: 'Cotton balls',            pt: 'Bolas de algodão',      phrase: 'Gentle, gentle with the cotton ball. So soft!',   phrasePt: 'Suave, suave com o algodão. Tão macio!' },
  { en: 'Soft toy',                pt: 'Bichinho de pelúcia',   phrase: "Here's your soft toy — give it a big squeeze!",   phrasePt: 'Aqui está seu bichinho — dá um abraço forte!' },
  { en: 'Swaddle / Wrap',          pt: 'Manta de enrolar',      phrase: 'Let me swaddle you up nice and cozy!',            phrasePt: 'Deixa eu te enrolar bem confortável!' },
  { en: 'Baby carrier',            pt: 'Sling / Canguru',       phrase: "Daddy's going to carry you in the carrier!",      phrasePt: 'O papai vai te carregar no canguru!' },
];

// ── 10. Músicas ──────────────────────────────────────────────────────────────
export const songs: SongCardData[] = [
  { note: '⭐', title: 'Twinkle Twinkle Little Star' },
  { note: '🚣', title: 'Row, Row, Row Your Boat' },
  { note: '☀️', title: 'You Are My Sunshine' },
  { note: '🌙', title: 'Hush Little Baby' },
  { note: '🚌', title: 'The Wheels on the Bus' },
  { note: '😊', title: "If You're Happy and You Know It" },
];

// ── 11. Phrasal Verbs ────────────────────────────────────────────────────────
export const phrasalVerbs: PhrasalVerbCardData[] = [
  { verb: 'pick up',   meaning: 'pegar no colo',            example: 'Daddy is going to pick you up!',        examplePt: 'O papai vai te pegar no colo!' },
  { verb: 'put down',  meaning: 'colocar (no berço, etc.)', example: 'Let me put you down gently.',            examplePt: 'Deixa eu te colocar com cuidado.' },
  { verb: 'wake up',   meaning: 'acordar',                  example: 'Time to wake up, sleepy girl!',          examplePt: 'Hora de acordar, dorminhoca!' },
  { verb: 'calm down', meaning: 'acalmar',                  example: "Calm down, baby, it's okay.",            examplePt: 'Acalma, bebê, está tudo bem.' },
  { verb: 'wrap up',   meaning: 'enrolar',                  example: 'Let me wrap you up in your blanket.',    examplePt: 'Deixa eu te enrolar no cobertor.' },
  { verb: 'hold on',   meaning: 'espera / segura',          example: 'Hold on, daddy is coming!',              examplePt: 'Espera, o papai está vindo!' },
  { verb: 'look up',   meaning: 'olhar pra cima',           example: 'Look up! Can you see the mobile?',       examplePt: 'Olha pra cima! Você consegue ver o móbile?' },
];

// ── 12. Quarto do Bebê ───────────────────────────────────────────────────────
export const babyRoom: ObjCardData[] = [
  { emoji: '🛏️', en: 'Crib',              pt: 'Berço',                   phrase: 'Time to go to your crib, Amy!',                   phrasePt: 'Hora de ir para o seu berço, Amy!' },
  { emoji: '🎠', en: 'Mobile',            pt: 'Móbile',                  phrase: 'Look at the mobile! So pretty!',                   phrasePt: 'Olha o móbile! Tão bonito!' },
  { emoji: '🪑', en: 'Changing table',    pt: 'Fraldário',               phrase: "Let's go to the changing table!",                   phrasePt: 'Vamos pro fraldário!' },
  { emoji: '💡', en: 'Night light',       pt: 'Luminária noturna',       phrase: "See the night light? It's soft and warm.",          phrasePt: 'Viu a luminária? É suave e quentinha.' },
  { emoji: '🧸', en: 'Teddy bear',        pt: 'Ursinho de pelúcia',      phrase: "Here's your teddy bear, give him a hug!",           phrasePt: 'Aqui está seu ursinho, dá um abraço!' },
  { emoji: '🛋️', en: 'Rocking chair',    pt: 'Cadeira de balanço',      phrase: "Let's sit in the rocking chair together.",          phrasePt: 'Vamos sentar na cadeira de balanço juntos.' },
  { emoji: '🪞', en: 'Mirror',            pt: 'Espelho',                 phrase: 'Look in the mirror! Who is that cute baby?',        phrasePt: 'Olha no espelho! Quem é esse bebê lindo?' },
  { emoji: '🪟', en: 'Window',            pt: 'Janela',                  phrase: 'Look at the window! Can you see outside?',          phrasePt: 'Olha a janela! Você consegue ver lá fora?' },
  { emoji: '🎵', en: 'Baby monitor',      pt: 'Monitor de bebê',         phrase: 'Daddy can always hear you on the monitor.',         phrasePt: 'O papai sempre consegue te ouvir pelo monitor.' },
  { emoji: '🛏️', en: 'Blanket',          pt: 'Cobertor',                phrase: "Let me tuck you in with your blanket!",             phrasePt: 'Deixa eu te aconchegar no cobertor!' },
  { emoji: '🚪', en: 'Wardrobe / Closet', pt: 'Guarda-roupa / Armário',  phrase: "Let's pick a cute outfit from the wardrobe!",       phrasePt: 'Vamos escolher uma roupinha no guarda-roupa!' },
  { emoji: '🗄️', en: 'Dresser',          pt: 'Cômoda',                  phrase: 'Your little clothes are in the dresser.',           phrasePt: 'Suas roupinhas estão na cômoda.' },
  { emoji: '🟫', en: 'Rug',              pt: 'Tapete',                   phrase: 'Look at the colorful rug! So soft!',                phrasePt: 'Olha o tapete colorido! Tão macio!' },
  { emoji: '📚', en: 'Shelf',            pt: 'Prateleira',               phrase: 'All your books are on the shelf!',                  phrasePt: 'Todos os seus livros estão na prateleira!' },
];

// ── 13. Gramática ────────────────────────────────────────────────────────────
export const grammar: GrammarItemData[] = [
  {
    tag: 'Narração Contínua',
    content: 'Descreva tudo que você faz em voz alta — como um locutor esportivo. O cérebro dela mapeia sons a contextos antes de entender palavras.',
    example: '"I\'m changing your diaper now." · "Now I\'m putting on your onesie!" · "Daddy is washing your hair."',
  },
  {
    tag: 'Tom & Ritmo',
    content: 'Não é o significado — é a melodia. Varie o tom: sussurre, exclame, pergunte. Bilíngues reconhecem ritmos diferentes ainda no útero.',
    example: 'Tom suave para dormir · Tom animado para brincar · Tom ascendente para perguntas · "Oh no! Uh oh! Yay!"',
  },
  {
    tag: 'Frases-Âncora',
    content: 'Mesmas frases, todo dia, nos mesmos momentos. Isso cria "slots" neurais para o inglês — ela vai antecipar as palavras antes de entender.',
    example: '"Good morning, sunshine!" · "All done!" · "Here we go!" · "So cozy!" · "I love you so much!"',
  },
  {
    tag: 'Presente Contínuo',
    content: "Use sempre o presente contínuo (I'm doing / You're sleeping) para descrever ações em andamento. É a estrutura que ela mais vai absorver primeiro.",
    example: '"I\'m picking you up!" · "You\'re eating so well!" · "Daddy is making your bottle."',
  },
];

// ── 14. Dicas ────────────────────────────────────────────────────────────────
export const tips: TipItemData[] = [
  { number: 1, text: '<strong>Nunca mude para o português com ela</strong> — mesmo que ela não entenda ou chore. A consistência é tudo.' },
  { number: 2, text: '<strong>Não precisa ser perfeito</strong> — pronúncia e gramática imperfeitas são infinitamente melhores do que silêncio.' },
  { number: 3, text: '<strong>Quantidade importa</strong> — quanto mais horas de exposição, melhor. Fale sempre que estiver com ela.' },
  { number: 4, text: '<strong>Repita o vocabulário</strong> — repetição é como o cérebro dela vai aprender cada palavra.' },
  { number: 5, text: '<strong>Divirta-se</strong> — seu tom de voz e entusiasmo são tão importantes quanto as palavras. 😄' },
];
