import { Game } from './types';

export const GAMES: Game[] = [
  {
    id: 'emojiflip',
    title: 'EmojiFlip',
    description: 'Test your memory by flipping matching emojis.',
    thumbnail: 'https://picsum.photos/seed/emoji/400/300',
    category: 'Puzzle',
    path: '/emojiflip',
    iframeUrl: '/game/emojiflip/index.html',
  },
  // {
  //   id: 'memory',
  //   title: 'Memory Match',
  //   description: 'A classic memory game to sharpen your mind.',
  //   thumbnail: 'https://picsum.photos/seed/memory/400/300',
  //   category: 'Puzzle',
  //   path: '/game/memory/index.html',
  // },
  {
    id: 'snake',
    title: 'Retro Snake',
    description: 'The classic snake game with a modern twist.',
    thumbnail: 'https://picsum.photos/seed/snake/400/300',
    category: 'Arcade',
    path: '/snake',
    iframeUrl: '/game/snake/index.html',
  },
  {
    id: 'lantai-guess',
    title: 'Lantai Guess',
    description: 'Khas untuk streamer buat game interaksi bersama viewer',
    thumbnail: 'https://picsum.photos/seed/lantaiguess/400/300',
    category: 'Puzzle',
    path: '/lantai-guess',
    iframeUrl: 'https://lantai-guess.fitrimahadzir.my/',
  },
  {
    id: 'tetris',
    title: 'More Games Coming Soon',
    description: 'I am currently working on new game projects. Stay tuned!',
    thumbnail: 'https://picsum.photos/seed/blocks/400/300',
    category: 'Puzzle',
    path: '#',
    iframeUrl: '',
    isComingSoon: true,
  },
];

export const CATEGORIES = ['All', 'Puzzle', 'Arcade'] as const;
