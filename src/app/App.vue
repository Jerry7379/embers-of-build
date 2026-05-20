<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue';
import PhaserGame from '@/game/PhaserGame.vue';
import { EventBus } from '@/game/EventBus';
import type { GameSnapshot, UpgradeOption } from '@/core/runtime/types';
import DebugPanel from '@/ui/debug/DebugPanel.vue';
import HudOverlay from '@/ui/hud/HudOverlay.vue';
import LevelUpPanel from '@/ui/level-up/LevelUpPanel.vue';
import { useGameSessionStore } from '@/stores/gameSession.store';

const gameSession = useGameSessionStore();

const onSnapshot = (snapshot: GameSnapshot) => {
  gameSession.setSnapshot(snapshot);
};

const onLevelUpOptions = (options: UpgradeOption[]) => {
  gameSession.setLevelUpOptions(options);
};

const selectUpgrade = (optionId: string) => {
  EventBus.emit('command:select-upgrade', { optionId });
};

const togglePause = () => {
  EventBus.emit('command:toggle-pause', undefined);
};

onMounted(() => {
  EventBus.on('runtime:snapshot', onSnapshot);
  EventBus.on('runtime:level-up-options', onLevelUpOptions);
});

onBeforeUnmount(() => {
  EventBus.off('runtime:snapshot', onSnapshot);
  EventBus.off('runtime:level-up-options', onLevelUpOptions);
});
</script>

<template>
  <main class="game-shell">
    <PhaserGame />
    <HudOverlay :snapshot="gameSession.snapshot" @toggle-pause="togglePause" />
    <LevelUpPanel :options="gameSession.levelUpOptions" @select="selectUpgrade" />
    <DebugPanel :snapshot="gameSession.snapshot" />
  </main>
</template>
