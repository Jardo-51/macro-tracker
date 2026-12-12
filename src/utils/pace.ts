export function validPaceWindow (start: string, end: string): boolean {
  const time = /^([01]\d|2[0-3]):[0-5]\d$/
  return time.test(start) && time.test(end) && start < end
}

function minutes (time: string): number {
  return Number(time.slice(0, 2)) * 60 + Number(time.slice(3))
}

export function pacePercent (now: Date, start: string, end: string): number {
  const elapsed = now.getHours() * 60 + now.getMinutes() - minutes(start)
  return Math.max(0, Math.min(100, 100 * elapsed / (minutes(end) - minutes(start))))
}
