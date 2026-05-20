export type RuntimePhase = 'playing' | 'paused' | 'selecting-upgrade' | 'game-over';

export interface PlayerVitals {
  hp: number;
  maxHp: number;
  level: number;
  xp: number;
  xpToNextLevel: number;
}

export interface RunStats {
  elapsedSeconds: number;
  enemiesAlive: number;
  enemiesDefeated: number;
}

export interface UpgradeOption {
  id: string;
  title: string;
  description: string;
  stat: 'damage' | 'moveSpeed' | 'maxHp';
  value: number;
}

export interface GameSnapshot {
  phase: RuntimePhase;
  player: PlayerVitals;
  run: RunStats;
  modifiers: {
    damageBonus: number;
    moveSpeedBonus: number;
    maxHpBonus: number;
  };
}

export type RuntimeEvent =
  | { type: 'snapshot'; snapshot: GameSnapshot }
  | { type: 'level-up-options'; options: UpgradeOption[] };
