import { describe, expect, it } from 'vitest'
import { pacePercent, validPaceWindow } from '../pace'

describe('daily pace', () => {
  it.each([[7, 0], [8, 0], [15, 50], [22, 100], [23, 100]])('at %i local time', (hour, expected) => {
    expect(pacePercent(new Date(2026, 0, 1, hour), '08:00', '22:00')).toBe(expected)
  })

  it('uses minutes in custom windows', () => {
    expect(validPaceWindow('09:15', '10:15')).toBe(true)
    expect(pacePercent(new Date(2026, 0, 1, 9, 30), '09:15', '10:15')).toBe(25)
  })

  it.each(['', '07:59', '08:00', '24:00', '09:60'])('rejects invalid end time %s', end => {
    expect(validPaceWindow('08:00', end)).toBe(false)
  })
})
