<template>
  <v-card>
    <v-card-title>
      <span>Daily Progress</span>
      <span v-if="pace !== undefined" class="pace-description">
        {{ Math.round(pace) }}% of day elapsed
      </span>
    </v-card-title>
    <v-card-text>
      <div
        v-for="macro in macros"
        :key="macro.key"
        v-ripple
        class="mb-3 rounded"
        style="cursor: pointer; padding: 4px; margin: -4px"
        @click="openBreakdown(macro)"
      >
        <MacroProgressRow
          :color="macro.color"
          :goal="store.goals[macro.key]"
          :label="macro.label"
          :pace="pace"
          :percent="store.progressPercentages[macro.key]"
          :unit="macro.unit"
          :value="store.dailyTotals[macro.key]"
        />
      </div>
    </v-card-text>
    <MacroBreakdownDialog
      v-model="breakdownDialog"
      :macro-color="selectedMacro.color"
      :macro-key="selectedMacro.key"
      :macro-label="selectedMacro.label"
      :macro-unit="selectedMacro.unit"
    />
  </v-card>
</template>

<script lang="ts" setup>
  import { computed, onUnmounted, ref } from 'vue'
  import { useAppStore } from '@/stores/app'
  import { useDailyLogStore } from '@/stores/dailyLog'
  import { toLocalDateStr } from '@/utils/date'
  import { type MacroDisplay, macroDisplays } from '@/utils/macroDisplay'
  import { pacePercent } from '@/utils/pace'
  import MacroBreakdownDialog from './MacroBreakdownDialog.vue'
  import MacroProgressRow from './MacroProgressRow.vue'

  const store = useDailyLogStore()

  const app = useAppStore()
  const now = ref(new Date())
  const timer = window.setInterval(() => {
    now.value = new Date()
  }, 30_000)
  onUnmounted(() => window.clearInterval(timer))

  const pace = computed(() => store.currentDate === toLocalDateStr(now.value)
    ? pacePercent(now.value, app.pace.start, app.pace.end)
    : undefined)

  const macros = macroDisplays

  const breakdownDialog = ref(false)
  const selectedMacro = ref(macros[0]!)

  function openBreakdown (macro: MacroDisplay) {
    selectedMacro.value = macro
    breakdownDialog.value = true
  }
</script>

<style scoped>
  .pace-description {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
</style>
