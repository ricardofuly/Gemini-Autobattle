
import React from 'react';

export interface UnitStats {
  hp: number;
  attackDamage: number;
  attackSpeed: number; // attacks per second
  armor: number;
  critChance: number; // 0 to 1
  critDamage: number; // multiplier, e.g., 1.5 for 150%
}

export interface Item {
  id: string;
  name: string;
  // Fix: Use React.ReactElement instead of JSX.Element to explicitly use the imported React module for typing,
  // resolving issues with the JSX namespace in .ts files.
  icon: (props: { className?: string }) => React.ReactElement;
  description: string;
  stats: Partial<UnitStats>;
}

export type Build = Item[];

export enum GamePhase {
  ITEM_SELECTION = 'ITEM_SELECTION',
  BATTLE = 'BATTLE',
  GAME_OVER = 'GAME_OVER',
}

export interface BattleResult {
  winner: 'PLAYER' | 'AI' | null;
  log: string[];
}

export interface SuggestedCombination {
  combinationName: string;
  itemNames: string[];
  synergy: string;
}
