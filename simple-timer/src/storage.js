// BẢN CHẠY TRÊN MÁY BẠN – DÙNG localStorage
// (Bản nộp cho thầy vẫn để @capacitor/storage như cũ nhé)

const TIMER_VALUE_KEY = 'timer_value'
const TIMER_RUNNING_KEY = 'timer_running'
const TIMER_HISTORY_KEY = 'timer_history'

export async function loadTimerState() {
  const valueStr = window.localStorage.getItem(TIMER_VALUE_KEY)
  const runningStr = window.localStorage.getItem(TIMER_RUNNING_KEY)

  const seconds = valueStr ? parseInt(valueStr, 10) : 0
  const isRunning = runningStr === 'true'

  return { seconds, isRunning }
}

export async function saveTimerState(seconds, isRunning) {
  window.localStorage.setItem(TIMER_VALUE_KEY, String(seconds))
  window.localStorage.setItem(TIMER_RUNNING_KEY, String(isRunning))
}

export async function loadHistory() {
  const value = window.localStorage.getItem(TIMER_HISTORY_KEY)
  if (!value) return []
  try {
    const parsed = JSON.parse(value)
    if (Array.isArray(parsed)) return parsed
    return []
  } catch (e) {
    return []
  }
}

export async function saveHistory(history) {
  window.localStorage.setItem(TIMER_HISTORY_KEY, JSON.stringify(history))
}
