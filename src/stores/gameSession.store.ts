import { defineStore } from 'pinia';
import type { GameSnapshot, UpgradeOption } from '@/core/runtime/types';

const initialSnapshot: GameSnapshot = {
  phase: 'playing',
  player: {
    hp: 100,
    maxHp: 100,
    level: 1,
    xp: 0,
    xpToNextLevel: 24,
  },
  run: {
    elapsedSeconds: 0,
    enemiesAlive: 0,
    enemiesDefeated: 0,
  },
  modifiers: {
    damageBonus: 0,
    moveSpeedBonus: 0,
    maxHpBonus: 0,
  },
};

export const useGameSessionStore = defineStore('game-session', {
  state: () => ({
    snapshot: initialSnapshot,
    levelUpOptions: [] as UpgradeOption[],
  }),
  actions: {
    setSnapshot(snapshot: GameSnapshot): void {
      this.snapshot = snapshot;
    },
    setLevelUpOptions(options: UpgradeOption[]): void {
      this.levelUpOptions = options;
    },
  },
});
