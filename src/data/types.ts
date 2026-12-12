export const LANGS = ['en', 'es'] as const;
export type Lang = (typeof LANGS)[number];

/** A bilingual value. */
export interface L<T = string> {
  en: T;
  es: T;
}

export interface Lesson {
  title: L;
  /** Trusted HTML authored in this repo. */
  body: L;
}

export interface Command {
  cmd: string;
  explain: L;
}

export interface QuizQuestion {
  q: L;
  options: L<string[]>;
  answer: number;
  explain: L;
}

export interface Challenge {
  title: L;
  prompt: L;
  hint: L;
  /** sha256(trim(lowercase(answer))) — the answer never ships in clear text. */
  hash: string;
  xp: number;
  /** Optional artifact the player must analyze (rendered in a terminal box). */
  data?: string;
  /** Optional HTML comment injected in the page source (view-source puzzles). */
  sourceSecret?: string;
  /** Renders the mini client-side login widget. */
  widget?: 'login';
}

export interface Resource {
  name: string;
  url: string;
  note: L;
}

export interface Module {
  id: string;
  num: number;
  icon: string;
  xp: number;
  minutes: number;
  tier: 'init' | 'core' | 'offense' | 'defense' | 'pro';
  title: L;
  tagline: L;
  objectives: L<string[]>;
  lessons: Lesson[];
  commands?: Command[];
  lab: L;
  resources: Resource[];
  quiz: QuizQuestion[];
  challenge: Challenge;
}
