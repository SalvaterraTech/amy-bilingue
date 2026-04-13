import {
  Sun,
  Baby,
  Drop,
  Bathtub,
  Moon,
  Heart,
  GameController,
  HandHeart,
  Bag,
  MusicNote,
  ChatCircle,
  Bed,
  Brain,
  Lightbulb,
} from '@phosphor-icons/react/dist/ssr';

const SIZE  = 20;
const WEIGHT = 'bold' as const;

export const Icons = {
  manha:       <Sun         size={SIZE} weight={WEIGHT} />,
  alimentacao: <Baby        size={SIZE} weight={WEIGHT} />,
  fralda:      <Drop        size={SIZE} weight={WEIGHT} />,
  banho:       <Bathtub     size={SIZE} weight={WEIGHT} />,
  dormir:      <Moon        size={SIZE} weight={WEIGHT} />,
  consolar:    <Heart       size={SIZE} weight={WEIGHT} />,
  brincar:     <GameController size={SIZE} weight={WEIGHT} />,
  carinho:     <HandHeart   size={SIZE} weight={WEIGHT} />,
  itens:       <Bag         size={SIZE} weight={WEIGHT} />,
  musicas:     <MusicNote   size={SIZE} weight={WEIGHT} />,
  phrasal:     <ChatCircle  size={SIZE} weight={WEIGHT} />,
  objetos:     <Bed         size={SIZE} weight={WEIGHT} />,
  gramatica:   <Brain       size={SIZE} weight={WEIGHT} />,
  dicas:       <Lightbulb   size={SIZE} weight={WEIGHT} />,
} as const;
