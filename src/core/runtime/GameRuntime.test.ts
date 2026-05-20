import { describe, expect, it } from 'vitest';
import { GameRuntime } from './GameRuntime';
import type { UpgradeOption } from './types';

describe('GameRuntime', () => {
  it('把运行状态作为唯一真相源并产出快照', () => {
    const runtime = new GameRuntime();

    runtime.setEnemiesAlive(7);
    runtime.update(1.5);

    expect(runtime.getSnapshot().run.enemiesAlive).toBe(7);
    expect(runtime.getSnapshot().run.elapsedSeconds).toBe(1.5);
  });

  it('击败敌人获得经验并在升级时进入升级选择阶段', () => {
    const runtime = new GameRuntime();
    let options: UpgradeOption[] = [];

    runtime.subscribe((event) => {
      if (event.type === 'level-up-options') {
        options = event.options;
      }
    });

    runtime.registerEnemyDefeated();
    runtime.registerEnemyDefeated();
    runtime.registerEnemyDefeated();

    const snapshot = runtime.getSnapshot();
    expect(snapshot.player.level).toBe(2);
    expect(snapshot.phase).toBe('selecting-upgrade');
    expect(options).toHaveLength(3);
  });

  it('选择升级后应用修正并恢复战斗阶段', () => {
    const runtime = new GameRuntime();

    runtime.registerEnemyDefeated();
    runtime.registerEnemyDefeated();
    runtime.registerEnemyDefeated();
    runtime.selectUpgrade('damage-2');

    const snapshot = runtime.getSnapshot();
    expect(snapshot.phase).toBe('playing');
    expect(snapshot.modifiers.damageBonus).toBe(10);
  });
});
