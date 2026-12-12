<template>
  <v-container>
    <h1 class="text-h5 mb-4">Settings</h1>
    <ThemeToggle />
    <GoalsForm />
    <PaceSettings />
    <AiSettings />
    <DataManagement />
    <AboutSection />
  </v-container>
</template>

<script lang="ts" setup>
  import { onMounted } from 'vue'
  import AboutSection from '@/components/settings/AboutSection.vue'
  import AiSettings from '@/components/settings/AiSettings.vue'
  import DataManagement from '@/components/settings/DataManagement.vue'
  import GoalsForm from '@/components/settings/GoalsForm.vue'
  import PaceSettings from '@/components/settings/PaceSettings.vue'
  import ThemeToggle from '@/components/settings/ThemeToggle.vue'
  import { useDailyLogStore } from '@/stores/dailyLog'

  const store = useDailyLogStore()

  onMounted(() => {
    store.loadGoals()
  })
</script>
