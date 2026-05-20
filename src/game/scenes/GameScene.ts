import Phaser from 'phaser';
import { GameRuntime } from '@/core/runtime/GameRuntime';
import { EventBus } from '@/game/EventBus';

type Enemy = {
  node: Phaser.GameObjects.Arc;
  speed: number;
};

const PLAYER_BASE_SPEED = 230;
const ENEMY_SPAWN_INTERVAL_MS = 850;
const ATTACK_INTERVAL_MS = 420;
const ATTACK_RANGE = 210;

export class GameScene extends Phaser.Scene {
  private readonly runtime = new GameRuntime();
  private unsubscribeRuntime?: () => void;
  private player?: Phaser.GameObjects.Arc;
  private keys?: Record<'up' | 'down' | 'left' | 'right', Phaser.Input.Keyboard.Key>;
  private enemies: Enemy[] = [];
  private spawnAccumulator = 0;
  private attackAccumulator = 0;
  private attackGraphics?: Phaser.GameObjects.Graphics;

  constructor() {
    super('GameScene');
  }

  create(): void {
    const { width, height } = this.scale;

    this.player = this.add.circle(width / 2, height / 2, 18, 0x57e389, 1).setDepth(2);
    this.attackGraphics = this.add.graphics().setDepth(1);
    this.keys = this.createMovementKeys();
    this.cameras.main.setBackgroundColor('#070b13');

    this.unsubscribeRuntime = this.runtime.subscribe((event) => {
      if (event.type === 'snapshot') {
        EventBus.emit('runtime:snapshot', event.snapshot);
      }

      if (event.type === 'level-up-options') {
        EventBus.emit('runtime:level-up-options', event.options);
      }
    });

    EventBus.on('command:toggle-pause', this.handleTogglePause);
    EventBus.on('command:select-upgrade', this.handleSelectUpgrade);
    EventBus.emit('scene:ready', this);
  }

  update(_time: number, deltaMs: number): void {
    const deltaSeconds = deltaMs / 1000;
    const snapshot = this.runtime.getSnapshot();

    if (snapshot.phase !== 'playing') {
      return;
    }

    this.runtime.update(deltaSeconds);
    this.updatePlayer(deltaSeconds);
    this.updateEnemies(deltaSeconds);
    this.updateSpawning(deltaMs);
    this.updateAutoAttack(deltaMs);
    this.runtime.setEnemiesAlive(this.enemies.length);
  }

  shutdown(): void {
    this.unsubscribeRuntime?.();
    EventBus.off('command:toggle-pause', this.handleTogglePause);
    EventBus.off('command:select-upgrade', this.handleSelectUpgrade);
  }

  private createMovementKeys(): Record<'up' | 'down' | 'left' | 'right', Phaser.Input.Keyboard.Key> {
    if (!this.input.keyboard) {
      throw new Error('Keyboard input is unavailable.');
    }

    return {
      up: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W),
      down: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S),
      left: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A),
      right: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D),
    };
  }

  private updatePlayer(deltaSeconds: number): void {
    if (!this.player || !this.keys) {
      return;
    }

    const snapshot = this.runtime.getSnapshot();
    const speed = PLAYER_BASE_SPEED * (1 + snapshot.modifiers.moveSpeedBonus / 100);
    const direction = new Phaser.Math.Vector2(
      Number(this.keys.right.isDown) - Number(this.keys.left.isDown),
      Number(this.keys.down.isDown) - Number(this.keys.up.isDown),
    );

    if (direction.lengthSq() > 0) {
      direction.normalize();
      this.player.x += direction.x * speed * deltaSeconds;
      this.player.y += direction.y * speed * deltaSeconds;
    }

    this.player.x = Phaser.Math.Clamp(this.player.x, 24, this.scale.width - 24);
    this.player.y = Phaser.Math.Clamp(this.player.y, 24, this.scale.height - 24);
  }

  private updateEnemies(deltaSeconds: number): void {
    if (!this.player) {
      return;
    }

    for (const enemy of this.enemies) {
      const direction = new Phaser.Math.Vector2(this.player.x - enemy.node.x, this.player.y - enemy.node.y);

      if (direction.lengthSq() > 0) {
        direction.normalize();
        enemy.node.x += direction.x * enemy.speed * deltaSeconds;
        enemy.node.y += direction.y * enemy.speed * deltaSeconds;
      }

      if (Phaser.Math.Distance.Between(this.player.x, this.player.y, enemy.node.x, enemy.node.y) < 28) {
        this.runtime.damagePlayer(6 * deltaSeconds);
      }
    }
  }

  private updateSpawning(deltaMs: number): void {
    this.spawnAccumulator += deltaMs;

    while (this.spawnAccumulator >= ENEMY_SPAWN_INTERVAL_MS) {
      this.spawnAccumulator -= ENEMY_SPAWN_INTERVAL_MS;
      this.spawnEnemy();
    }
  }

  private updateAutoAttack(deltaMs: number): void {
    if (!this.player) {
      return;
    }

    this.attackAccumulator += deltaMs;

    if (this.attackAccumulator < ATTACK_INTERVAL_MS) {
      return;
    }

    this.attackAccumulator = 0;

    const target = this.findNearestEnemy();
    if (!target) {
      return;
    }

    this.flashAttack(target.node.x, target.node.y);
    target.node.destroy();
    this.enemies = this.enemies.filter((enemy) => enemy !== target);
    this.runtime.registerEnemyDefeated();
  }

  private findNearestEnemy(): Enemy | undefined {
    if (!this.player) {
      return undefined;
    }

    let best: Enemy | undefined;
    let bestDistance = Number.POSITIVE_INFINITY;

    for (const enemy of this.enemies) {
      const distance = Phaser.Math.Distance.Between(this.player.x, this.player.y, enemy.node.x, enemy.node.y);
      if (distance < bestDistance && distance <= ATTACK_RANGE) {
        best = enemy;
        bestDistance = distance;
      }
    }

    return best;
  }

  private spawnEnemy(): void {
    const side = Phaser.Math.Between(0, 3);
    const margin = 32;
    const x = side === 0 ? -margin : side === 1 ? this.scale.width + margin : Phaser.Math.Between(0, this.scale.width);
    const y = side === 2 ? -margin : side === 3 ? this.scale.height + margin : Phaser.Math.Between(0, this.scale.height);
    const enemy = this.add.circle(x, y, 14, 0xf97316, 1).setDepth(2);

    this.enemies.push({
      node: enemy,
      speed: Phaser.Math.Between(55, 92),
    });
  }

  private flashAttack(targetX: number, targetY: number): void {
    if (!this.player || !this.attackGraphics) {
      return;
    }

    this.attackGraphics.clear();
    this.attackGraphics.lineStyle(3, 0x93c5fd, 0.95);
    this.attackGraphics.lineBetween(this.player.x, this.player.y, targetX, targetY);
    this.time.delayedCall(80, () => this.attackGraphics?.clear());
  }

  private readonly handleTogglePause = (): void => {
    this.runtime.togglePause();
  };

  private readonly handleSelectUpgrade = ({ optionId }: { optionId: string }): void => {
    this.runtime.selectUpgrade(optionId);
  };
}
