<template>
  <div class="d-flex justify-space-between text-body-2 mb-1">
    <span>{{ label }}</span>
    <span>
      {{ value }}{{ unit }} / {{ goal }}{{ unit }} ({{ percent }}%)
    </span>
  </div>
  <v-progress-linear
    :color="color"
    height="12"
    :model-value="Math.min(100, percent)"
    rounded
  >
    <span
      v-if="pace !== undefined"
      :aria-label="`${Math.round(pace)}% of day elapsed`"
      class="pace-marker"
      role="img"
      :style="{ left: `clamp(2px, ${pace}%, 100% - 2px)` }"
    />
  </v-progress-linear>
</template>

<script lang="ts" setup>
  defineProps<{
    label: string
    value: number
    goal: number
    unit: string
    color: string
    percent: number
    pace?: number
  }>()
</script>

<style scoped>
  .pace-marker {
    position: absolute;
    inset-block: 0;
    width: 2px;
    transform: translateX(-50%);
    background: rgb(var(--v-theme-on-surface));
    box-shadow: 0 0 0 1px rgb(var(--v-theme-surface));
    pointer-events: none;
  }
</style>
