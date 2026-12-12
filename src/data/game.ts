import type { L } from './types';

export interface Rank {
  minXp: number;
  name: L;
  color: string;
}

export const RANKS: Rank[] = [
  { minXp: 0, name: { en: 'Script Kiddie', es: 'Script Kiddie' }, color: '#586e75' },
  { minXp: 300, name: { en: 'Packet Sniffer', es: 'Rastreador de paquetes' }, color: '#268bd2' },
  { minXp: 800, name: { en: 'Shell Walker', es: 'Caminante de shells' }, color: '#859900' },
  { minXp: 1500, name: { en: 'Bug Hunter', es: 'Cazador de bugs' }, color: '#6c71c4' },
  { minXp: 2400, name: { en: 'Root Seeker', es: 'Buscador de root' }, color: '#cb4b16' },
  { minXp: 3400, name: { en: 'Netrunner', es: 'Netrunner' }, color: '#d33682' },
  { minXp: 4500, name: { en: 'Elite Operator', es: 'Operador élite' }, color: '#dc322f' },
];

export interface Achievement {
  id: string;
  icon: string;
  name: L;
  desc: L;
}

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'boot', icon: '⏻', name: { en: 'Hello, World', es: 'Hola, Mundo' }, desc: { en: 'Jacked in for the first time.', es: 'Te conectaste por primera vez.' } },
  { id: 'first_blood', icon: '🩸', name: { en: 'First Blood', es: 'Primera sangre' }, desc: { en: 'Captured your first flag.', es: 'Capturaste tu primera flag.' } },
  { id: 'no_hints', icon: '🧠', name: { en: 'Big Brain', es: 'Cerebrito' }, desc: { en: 'Captured 5 flags without hints.', es: 'Capturaste 5 flags sin pistas.' } },
  { id: 'quiz_ace', icon: '🎯', name: { en: 'Sharpshooter', es: 'Francotirador' }, desc: { en: 'Passed a quiz on the first try.', es: 'Superaste un test al primer intento.' } },
  { id: 'scholar', icon: '📚', name: { en: 'Scholar', es: 'Erudito' }, desc: { en: 'Read 6 briefings.', es: 'Leíste 6 briefings.' } },
  { id: 'polyglot', icon: '🌐', name: { en: 'Polyglot', es: 'Políglota' }, desc: { en: 'Switched language.', es: 'Cambiaste de idioma.' } },
  { id: 'terminal', icon: '⌨', name: { en: 'Console Cowboy', es: 'Vaquero de consola' }, desc: { en: 'Used the hidden terminal.', es: 'Usaste la terminal oculta.' } },
  { id: 'night_owl', icon: '🦉', name: { en: 'Night Owl', es: 'Búho nocturno' }, desc: { en: 'Studied between 00:00 and 05:00.', es: 'Estudiaste entre las 00:00 y las 05:00.' } },
  { id: 'streak3', icon: '🔥', name: { en: 'On Fire', es: 'En racha' }, desc: { en: 'Studied 3 days in a row.', es: 'Estudiaste 3 días seguidos.' } },
  { id: 'half', icon: '⚡', name: { en: 'Halfway There', es: 'A mitad de camino' }, desc: { en: 'Completed half of the modules.', es: 'Completaste la mitad de los módulos.' } },
  { id: 'all_flags', icon: '🏴', name: { en: 'Flag Collector', es: 'Coleccionista de flags' }, desc: { en: 'Captured every flag.', es: 'Capturaste todas las flags.' } },
  { id: 'elite', icon: '👾', name: { en: 'Elite', es: 'Élite' }, desc: { en: 'Reached the top rank.', es: 'Alcanzaste el rango máximo.' } },
];

/** XP rewards per action (module XP is defined per module). */
export const REWARDS = {
  lessonsRead: 50,
  quizPass: 100,
};
