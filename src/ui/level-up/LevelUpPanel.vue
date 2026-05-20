<script setup lang="ts">
import type { UpgradeOption } from '@/core/runtime/types';

defineProps<{
  options: UpgradeOption[];
}>();

const emit = defineEmits<{
  select: [optionId: string];
}>();
</script>

<template>
  <section v-if="options.length > 0" class="level-up">
    <div class="level-up__card overlay-panel">
      <p class="level-up__eyebrow">升级</p>
      <h2>选择一个强化</h2>
      <div class="level-up__options">
        <button v-for="option in options" :key="option.id" type="button" @click="emit('select', option.id)">
          <strong>{{ option.title }}</strong>
          <span>{{ option.description }}</span>
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.level-up {
  position: absolute;
  inset: 0;
  z-index: 10;
  display: grid;
  place-items: center;
  background: rgba(2, 6, 23, 0.36);
}

.level-up__card {
  width: min(720px, calc(100vw - 40px));
  padding: 24px;
}

.level-up__eyebrow {
  margin: 0 0 6px;
  color: #93c5fd;
  font-size: 13px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.level-up h2 {
  margin: 0 0 18px;
}

.level-up__options {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.level-up__options button {
  min-height: 148px;
  cursor: pointer;
  border: 1px solid rgba(147, 197, 253, 0.3);
  border-radius: 16px;
  background: rgba(15, 23, 42, 0.88);
  padding: 16px;
  text-align: left;
}

.level-up__options strong,
.level-up__options span {
  display: block;
}

.level-up__options span {
  margin-top: 10px;
  color: #cbd5e1;
  font-size: 14px;
  line-height: 1.5;
}

@media (max-width: 720px) {
  .level-up__options {
    grid-template-columns: 1fr;
  }
}
</style>
