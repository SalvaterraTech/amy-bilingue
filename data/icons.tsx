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
  // Object icons
  Lamp,
  PawPrint,
  Armchair,
  FrameCorners,
  AppWindow,
  Radio,
  Swatches,
  TShirt,
  Dresser,
  Blueprint,
  GridFour,
  Books,
  Sparkle,
  PicnicTable,
} from '@phosphor-icons/react/dist/ssr';

const SIZE  = 20;
const WEIGHT = 'bold' as const;

export const Icons = {
  manha:       <Sun            size={SIZE} weight={WEIGHT} />,
  alimentacao: <Baby           size={SIZE} weight={WEIGHT} />,
  fralda:      <Drop           size={SIZE} weight={WEIGHT} />,
  banho:       <Bathtub        size={SIZE} weight={WEIGHT} />,
  dormir:      <Moon           size={SIZE} weight={WEIGHT} />,
  consolar:    <Heart          size={SIZE} weight={WEIGHT} />,
  brincar:     <GameController size={SIZE} weight={WEIGHT} />,
  carinho:     <HandHeart      size={SIZE} weight={WEIGHT} />,
  itens:       <Bag            size={SIZE} weight={WEIGHT} />,
  musicas:     <MusicNote      size={SIZE} weight={WEIGHT} />,
  phrasal:     <ChatCircle     size={SIZE} weight={WEIGHT} />,
  objetos:     <Bed            size={SIZE} weight={WEIGHT} />,
  gramatica:   <Brain          size={SIZE} weight={WEIGHT} />,
  dicas:       <Lightbulb      size={SIZE} weight={WEIGHT} />,
} as const;

const OBJ_SIZE   = 28;
const OBJ_WEIGHT = 'bold' as const;

export const ObjIcons = {
  crib:          <Bed          size={OBJ_SIZE} weight={OBJ_WEIGHT} />,
  mobile:        <Sparkle      size={OBJ_SIZE} weight={OBJ_WEIGHT} />,
  changingTable: <PicnicTable  size={OBJ_SIZE} weight={OBJ_WEIGHT} />,
  nightLight:    <Lamp         size={OBJ_SIZE} weight={OBJ_WEIGHT} />,
  teddyBear:     <PawPrint     size={OBJ_SIZE} weight={OBJ_WEIGHT} />,
  rockingChair:  <Armchair     size={OBJ_SIZE} weight={OBJ_WEIGHT} />,
  mirror:        <FrameCorners size={OBJ_SIZE} weight={OBJ_WEIGHT} />,
  window:        <AppWindow    size={OBJ_SIZE} weight={OBJ_WEIGHT} />,
  babyMonitor:   <Radio        size={OBJ_SIZE} weight={OBJ_WEIGHT} />,
  blanket:       <Blueprint    size={OBJ_SIZE} weight={OBJ_WEIGHT} />,
  wardrobe:      <TShirt       size={OBJ_SIZE} weight={OBJ_WEIGHT} />,
  dresser:       <Dresser      size={OBJ_SIZE} weight={OBJ_WEIGHT} />,
  rug:           <GridFour     size={OBJ_SIZE} weight={OBJ_WEIGHT} />,
  shelf:         <Books        size={OBJ_SIZE} weight={OBJ_WEIGHT} />,
} as const;
