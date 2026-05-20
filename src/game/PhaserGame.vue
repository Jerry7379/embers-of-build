<script setup lang="ts">
import Phaser from 'phaser';
import { markRaw, onBeforeUnmount, onMounted, shallowRef, useTemplateRef } from 'vue';
import { createGame } from './createGame';

const host = useTemplateRef<HTMLElement>('host');
const game = shallowRef<Phaser.Game | null>(null);

onMounted(() => {
  if (!host.value) {
    return;
  }

  game.value = markRaw(createGame(host.value));
});

onBeforeUnmount(() => {
  game.value?.destroy(true);
  game.value = null;
});

defineExpose({ game });
</script>

<template>
  <section ref="host" class="phaser-host" aria-label="Phaser 战斗画布" />
</template>
