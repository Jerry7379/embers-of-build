import type Phaser from 'phaser';
import type { GameSnapshot, UpgradeOption } from '@/core/runtime/types';

export type GameEventMap = {
  'scene:ready': Phaser.Scene;
  'runtime:snapshot': GameSnapshot;
  'runtime:level-up-options': UpgradeOption[];
  'command:select-upgrade': { optionId: string };
  'command:toggle-pause': undefined;
};
