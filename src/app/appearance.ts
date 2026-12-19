// Keep this key and the boot values in sync with the inline script in index.html.
export const devicePreferencesKey = 'moneywise:device:v1'
export const appearanceOptions = ['system', 'light', 'dark'] as const
export type Appearance = (typeof appearanceOptions)[number]
type ResolvedAppearance = Exclude<Appearance, 'system'>

export function readAppearance(value: string | undefined): Appearance {
  return value === 'light' || value === 'dark' ? value : 'system'
}

export function resolveAppearance(preference: Appearance, systemIsDark: boolean): ResolvedAppearance {
  if (preference !== 'system') return preference
  return systemIsDark ? 'dark' : 'light'
}
