import type { Module } from './types';
import { part1 } from './modules-1';
import { part2 } from './modules-2';
import { part3 } from './modules-3';
import { part4 } from './modules-4';

export const MODULES: Module[] = [...part1, ...part2, ...part3, ...part4];

/** module base XP + challenge XP + lessons-read bonus (150) + quiz-pass bonus (100). */
export const TOTAL_XP = MODULES.reduce((s, m) => s + m.xp + m.challenge.xp + 150 + 100, 0);
export const TOTAL_FLAGS = MODULES.length;

export function moduleById(id: string): Module | undefined {
  return MODULES.find((m) => m.id === id);
}
