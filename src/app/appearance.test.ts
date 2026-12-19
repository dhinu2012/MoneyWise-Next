import { describe, expect, it } from 'vitest'
import { readAppearance, resolveAppearance } from './appearance'

describe('device appearance', () => {
  it.each(['light', 'dark', 'system'] as const)('recognizes %s', (preference) => {
    expect(readAppearance(preference)).toBe(preference)
  })

  it.each([undefined, '', 'sepia', 'DARK'])('defaults to System for %s', (preference) => {
    expect(readAppearance(preference)).toBe('system')
  })

  it('uses the system appearance only for System', () => {
    expect(resolveAppearance('system', false)).toBe('light')
    expect(resolveAppearance('system', true)).toBe('dark')
    expect(resolveAppearance('dark', false)).toBe('dark')
    expect(resolveAppearance('light', true)).toBe('light')
  })
})
