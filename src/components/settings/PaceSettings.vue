<template>
  <v-card class="mb-4">
    <v-card-title>Daily Pace</v-card-title>
    <v-card-text>
      <p class="mb-4">The line on each progress bar shows how much of your day has passed in local time.</p>
      <v-row dense>
        <v-col cols="6">
          <v-text-field
            v-model="start"
            density="compact"
            hide-details
            label="Day start"
            type="time"
            variant="outlined"
          />
        </v-col>
        <v-col cols="6">
          <v-text-field
            v-model="end"
            density="compact"
            hide-details
            label="Day end"
            type="time"
            variant="outlined"
          />
        </v-col>
      </v-row>
      <p v-if="!valid" class="text-error mt-2" role="alert">Enter both times with the end later than the start.</p>
    </v-card-text>
    <v-card-actions>
      <v-spacer />
      <v-btn color="primary" :disabled="!valid" variant="flat" @click="save">Save Pace</v-btn>
    </v-card-actions>
  </v-card>
</template>

<script lang="ts" setup>
  import { computed, ref } from 'vue'
  import { useAppStore } from '@/stores/app'
  import { validPaceWindow } from '@/utils/pace'

  const app = useAppStore()
  const start = ref(app.pace.start)
  const end = ref(app.pace.end)
  const valid = computed(() => validPaceWindow(start.value, end.value))

  function save () {
    app.setPaceWindow(start.value, end.value)
    app.showSnackbar('Daily pace updated')
  }
</script>
