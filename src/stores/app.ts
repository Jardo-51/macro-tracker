import { defineStore } from 'pinia'
import { nextTick, ref } from 'vue'
import { validPaceWindow } from '@/utils/pace'

export interface SnackbarAction {
  label: string
  handler: () => void
}

export const useAppStore = defineStore('app', () => {
  const snackbar = ref(false)
  const snackbarText = ref('')
  const snackbarColor = ref('success')
  const snackbarAction = ref<SnackbarAction | null>(null)
  const start = localStorage.getItem('paceStart') ?? '08:00'
  const end = localStorage.getItem('paceEnd') ?? '22:00'
  const pace = ref(validPaceWindow(start, end) ? { start, end } : { start: '08:00', end: '22:00' })

  function setPaceWindow (start: string, end: string) {
    if (!validPaceWindow(start, end)) {
      return
    }
    localStorage.setItem('paceStart', start)
    localStorage.setItem('paceEnd', end)
    pace.value = { start, end }
  }

  const darkMode = ref(localStorage.getItem('darkMode') === 'true')
  const openaiApiKey = ref(localStorage.getItem('openaiApiKey') ?? '')

  // Monotonic token so that if a newer showSnackbar call arrives while an
  // earlier one is suspended at `await nextTick()`, the stale continuation
  // bails instead of overwriting the newer message.
  let snackbarToken = 0
  // True from the moment `snackbar` is set to false until the flush that lets
  // Vuetify observe the close. A call arriving in that window must await the
  // flush too, otherwise the ref goes true -> false -> true within one tick,
  // the watcher never sees a change, and the timeout is not restarted.
  let snackbarClosing = false

  async function showSnackbar (text: string, color = 'success', action: SnackbarAction | null = null) {
    const token = ++snackbarToken
    // Close and reopen so a message replacing a visible one gets a fresh
    // timeout instead of inheriting the remainder of the previous timer.
    if (snackbar.value || snackbarClosing) {
      snackbar.value = false
      snackbarClosing = true
      await nextTick()
      snackbarClosing = false
      if (token !== snackbarToken) {
        return
      }
    }
    snackbarText.value = text
    snackbarColor.value = color
    snackbarAction.value = action
    snackbar.value = true
  }

  function toggleDarkMode () {
    darkMode.value = !darkMode.value
    localStorage.setItem('darkMode', String(darkMode.value))
  }

  function setOpenaiApiKey (key: string) {
    openaiApiKey.value = key
    localStorage.setItem('openaiApiKey', key)
  }

  function clearOpenaiApiKey () {
    openaiApiKey.value = ''
    localStorage.removeItem('openaiApiKey')
  }

  return {
    snackbar,
    snackbarText,
    snackbarColor,
    snackbarAction,
    pace,
    setPaceWindow,
    darkMode,
    openaiApiKey,
    showSnackbar,
    toggleDarkMode,
    setOpenaiApiKey,
    clearOpenaiApiKey,
  }
})
