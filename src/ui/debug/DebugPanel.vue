<script setup lang="ts">
import type { GameSnapshot } from '@/core/runtime/types';

defineProps<{
  snapshot: GameSnapshot;
}>();
</script>

<template>
  <aside class="debug overlay-panel">
    <strong>Runtime Snapshot</strong>
    <dl>
      <div>
        <dt>phase</dt>
        <dd>{{ snapshot.phase }}</dd>
      </div>
      <div>
        <dt>damage</dt>
        <dd>+{{ snapshot.modifiers.damageBonus }}%</dd>
      </div>
      <div>
        <dt>move</dt>
        <dd>+{{ snapshot.modifiers.moveSpeedBonus }}%</dd>
      </div>
      <div>
        <dt>hp</dt>
        <dd>{{ Math.round(snapshot.player.hp) }}/{{ snapshot.player.maxHp }}</dd>
      </div>
    </dl>
  </aside>
</template>

<style scoped>
.debug {
  right: 18px;
  bottom: 18px;
  width: 240px;
  padding: 14px;
  color: #dbeafe;
  font-size: 12px;
}

.debug dl {
  display: grid;
  gap: 6px;
  margin: 10px 0 0;
}

.debug div {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

.debug dt {
  color: #94a3b8;
}

.debug dd {
  margin: 0;
}
</style>
