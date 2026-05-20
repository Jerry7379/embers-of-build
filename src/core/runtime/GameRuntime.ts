import type { GameSnapshot, RuntimeEvent, RuntimePhase, UpgradeOption } from './types';

type RuntimeListener = (event: RuntimeEvent) => void;

const XP_PER_ENEMY = 8;

export class GameRuntime {
  private phase: RuntimePhase = 'playing';
  private elapsedSeconds = 0;
  private enemiesAlive = 0;
  private enemiesDefeated = 0;
  private hp = 100;
  private maxHp = 100;
  private level = 1;
  private xp = 0;
  private xpToNextLevel = 24;
  private damageBonus = 0;
  private moveSpeedBonus = 0;
  private maxHpBonus = 0;
  private pendingUpgradeOptions: UpgradeOption[] = [];
  private readonly listeners = new Set<RuntimeListener>();

  subscribe(listener: RuntimeListener): () => void {
    this.listeners.add(listener);
    listener({ type: 'snapshot', snapshot: this.getSnapshot() });

    return () => this.listeners.delete(listener);
  }

  update(deltaSeconds: number): void {
    if (this.phase !== 'playing') {
      return;
    }

    this.elapsedSeconds += Math.max(0, deltaSeconds);
    this.emitSnapshot();
  }

  setEnemiesAlive(count: number): void {
    this.enemiesAlive = Math.max(0, Math.floor(count));
    this.emitSnapshot();
  }

  registerEnemyDefeated(): void {
    if (this.phase !== 'playing') {
      return;
    }

    this.enemiesDefeated += 1;
    this.gainXp(XP_PER_ENEMY);
    this.emitSnapshot();
  }

  damagePlayer(amount: number): void {
    if (this.phase !== 'playing') {
      return;
    }

    this.hp = Math.max(0, this.hp - Math.max(0, amount));

    if (this.hp === 0) {
      this.phase = 'game-over';
    }

    this.emitSnapshot();
  }

  togglePause(): void {
    if (this.phase === 'playing') {
      this.phase = 'paused';
    } else if (this.phase === 'paused') {
      this.phase = 'playing';
    }

    this.emitSnapshot();
  }

  selectUpgrade(optionId: string): void {
    if (this.phase !== 'selecting-upgrade') {
      return;
    }

    const option = this.pendingUpgradeOptions.find((item) => item.id === optionId);
    if (!option) {
      return;
    }

    if (option.stat === 'damage') {
      this.damageBonus += option.value;
    }

    if (option.stat === 'moveSpeed') {
      this.moveSpeedBonus += option.value;
    }

    if (option.stat === 'maxHp') {
      this.maxHpBonus += option.value;
      this.maxHp += option.value;
      this.hp += option.value;
    }

    this.pendingUpgradeOptions = [];
    this.phase = 'playing';
    this.emit({ type: 'level-up-options', options: [] });
    this.emitSnapshot();
  }

  getSnapshot(): GameSnapshot {
    return {
      phase: this.phase,
      player: {
        hp: this.hp,
        maxHp: this.maxHp,
        level: this.level,
        xp: this.xp,
        xpToNextLevel: this.xpToNextLevel,
      },
      run: {
        elapsedSeconds: this.elapsedSeconds,
        enemiesAlive: this.enemiesAlive,
        enemiesDefeated: this.enemiesDefeated,
      },
      modifiers: {
        damageBonus: this.damageBonus,
        moveSpeedBonus: this.moveSpeedBonus,
        maxHpBonus: this.maxHpBonus,
      },
    };
  }

  private gainXp(amount: number): void {
    this.xp += Math.max(0, amount);

    while (this.xp >= this.xpToNextLevel) {
      this.xp -= this.xpToNextLevel;
      this.level += 1;
      this.xpToNextLevel = Math.round(this.xpToNextLevel * 1.35);
      this.phase = 'selecting-upgrade';
      this.pendingUpgradeOptions = this.createUpgradeOptions();
      this.emit({ type: 'level-up-options', options: this.pendingUpgradeOptions });
    }
  }

  private createUpgradeOptions(): UpgradeOption[] {
    return [
      {
        id: `damage-${this.level}`,
        title: '力量涌动',
        description: '基础伤害 +10%，适合更快清怪。',
        stat: 'damage',
        value: 10,
      },
      {
        id: `move-speed-${this.level}`,
        title: '疾行步伐',
        description: '移动速度 +8%，适合拉扯和走位。',
        stat: 'moveSpeed',
        value: 8,
      },
      {
        id: `max-hp-${this.level}`,
        title: '生命扩容',
        description: '最大生命 +20，并立刻恢复等量生命。',
        stat: 'maxHp',
        value: 20,
      },
    ];
  }

  private emitSnapshot(): void {
    this.emit({ type: 'snapshot', snapshot: this.getSnapshot() });
  }

  private emit(event: RuntimeEvent): void {
    for (const listener of this.listeners) {
      listener(event);
    }
  }
}
