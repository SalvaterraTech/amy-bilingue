import React from 'react';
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
  FirstAid,
  // Phase 2 section icons
  Dog,
  Person,
  HandWaving,
  Palette,
  HandsClapping,
  Rainbow,
  // New section icons (Phases 1 & 2)
  PersonSimpleWalk,
  HandPalm,
  Eye,
  Lightning,
  // Song icons
  Star,
  Boat,
  Sun as SunSong,
  Moon as MoonSong,
  Bus,
  SmileyWink,
  Horse,
  Fish,
  // Object icons (Phase 1)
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
  // Object icons (Phase 2 — Banheiro)
  Towel,
  Tooth,
  Toilet,
  SprayBottle,
  HairDryer,
  Shower,
  HandSoap,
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
  saude:       <FirstAid       size={SIZE} weight={WEIGHT} />,
  // Phase 2
  animais:     <Dog            size={SIZE} weight={WEIGHT} />,
  corpo:       <Person         size={SIZE} weight={WEIGHT} />,
  acoes:       <HandWaving     size={SIZE} weight={WEIGHT} />,
  cores:       <Palette        size={SIZE} weight={WEIGHT} />,
  // Shared (Phases 1 & 2)
  roupa:       <TShirt         size={SIZE} weight={WEIGHT} />,
  passeio:     <PersonSimpleWalk size={SIZE} weight={WEIGHT} />,
  sensacoes:   <HandPalm       size={SIZE} weight={WEIGHT} />,
  atencao:     <Eye            size={SIZE} weight={WEIGHT} />,
  causa:       <Lightning      size={SIZE} weight={WEIGHT} />,
} as const;

const SONG_SIZE   = 32;
const SONG_WEIGHT = 'bold' as const;

export const SongIcons = {
  twinkle:      <Star          size={SONG_SIZE} weight={SONG_WEIGHT} />,
  rowRow:       <Boat          size={SONG_SIZE} weight={SONG_WEIGHT} />,
  sunshine:     <SunSong       size={SONG_SIZE} weight={SONG_WEIGHT} />,
  hush:         <MoonSong      size={SONG_SIZE} weight={SONG_WEIGHT} />,
  wheels:       <Bus           size={SONG_SIZE} weight={SONG_WEIGHT} />,
  happy:        <SmileyWink    size={SONG_SIZE} weight={SONG_WEIGHT} />,
  // Phase 2
  headShoulders: <Person       size={SONG_SIZE} weight={SONG_WEIGHT} />,
  oldMacdonald:  <Horse        size={SONG_SIZE} weight={SONG_WEIGHT} />,
  animalSounds:  <Dog          size={SONG_SIZE} weight={SONG_WEIGHT} />,
  clapHands:     <HandsClapping size={SONG_SIZE} weight={SONG_WEIGHT} />,
  openShut:      <HandWaving   size={SONG_SIZE} weight={SONG_WEIGHT} />,
  babyShark:     <Fish         size={SONG_SIZE} weight={SONG_WEIGHT} />,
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
  // Phase 2 — Banheiro
  bathtub:       <Bathtub      size={OBJ_SIZE} weight={OBJ_WEIGHT} />,
  soap:          <HandSoap     size={OBJ_SIZE} weight={OBJ_WEIGHT} />,
  shampoo:       <SprayBottle  size={OBJ_SIZE} weight={OBJ_WEIGHT} />,
  towel:         <Towel        size={OBJ_SIZE} weight={OBJ_WEIGHT} />,
  bathMirror:    <FrameCorners size={OBJ_SIZE} weight={OBJ_WEIGHT} />,
  sink:          <Shower       size={OBJ_SIZE} weight={OBJ_WEIGHT} />,
  toothbrush:    <Tooth        size={OBJ_SIZE} weight={OBJ_WEIGHT} />,
  hairbrush:     <HairDryer    size={OBJ_SIZE} weight={OBJ_WEIGHT} />,
  toilet:        <Toilet       size={OBJ_SIZE} weight={OBJ_WEIGHT} />,
  potty:         <Baby         size={OBJ_SIZE} weight={OBJ_WEIGHT} />,
} as const;
