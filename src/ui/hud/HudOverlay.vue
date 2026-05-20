<script setup lang="ts">
import { computed } from 'vue';
import type { GameSnapshot } from '@/core/runtime/types';

const props = defineProps<{
  snapshot: GameSnapshot;
}>();

const emit = defineEmits<{
  'toggle-pause': [];
}>();

const hpPercent = computed(() => `${(props.snapshot.player.hp / props.snapshot.player.maxHp) * 100}%`);
const xpPercent = computed(() => `${(props.snapshot.player.xp / props.snapshot.player.xpToNextLevel) * 100}%`);
const elapsed = computed(() => {
  const seconds = Math.floor(props.snapshot.run.elapsedSeconds);
  const minutes = Math.floor(seconds / 60)
    .toString()
    .padStart(2, '0');
  const rest = (seconds % 60).toString().padStart(2, '0');
  return `${minutes}:${rest}`;
});
</script>

<template>
  <section class="hud overlay-panel">
    <div class="hud__row">
      <strong>Lv.{{ snapshot.player.level }}</strong>
      <span>{{ elapsed }}</span>
      <button class="hud__button" type="button" @click="emit('toggle-pause')">
        {{ snapshot.phase === 'paused' ? '继续' : '暂停' }}
      </button>
    </div>

    <div class="bar bar--hp" aria-label="生命值">
      <span :style="{ width: hpPercent }" />
    </div>
    <div class="bar bar--xp" aria-label="经验值">
      <span :style="{ width: xpPercent }" />
    </div>

    <div class="hud__meta">
      <span>击败 {{ snapshot.run.enemiesDefeated }}</span>
      <span>场上 {{ snapshot.run.enemiesAlive }}</span>
      <span>阶段 {{ snapshot.phase }}</span>
    </div>
  </section>
</template>

<style scoped>
.hud {
  top: 18px;
  left: 18px;
  width: min(420px, calc(100vw - 36px));
  padding: 14px;
}

.hud__row,
.hud__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.hud__meta {
  margin-top: 10px;
  color: #cbd5e1;
  font-size: 12px;
}

.hud__button {
  cursor: pointer;
  border: 1px solid rgba(148, 163, 184, 0.36);
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.8);
  padding: 6px 12px;
}

.bar {
  height: 9px;
  margin-top: 10px;
  overflow: hidden;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.92);
}

.bar span {
  display: block;
  height: 100%;
  transition: width 120ms linear;
}

.bar--hp span {
  background: linear-gradient(90deg, #ef4444, #f97316);
}

.bar--xp span {
  background: linear-gradient(90deg, #38bdf8, #818cf8);
}
</style>
