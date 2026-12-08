export const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'] as const
export type UtmKey = (typeof UTM_KEYS)[number]
export type Utm = Partial<Record<UtmKey, string>>

const UTM_VALUE = /^[a-z0-9_-]{1,100}$/

/** Geldige UTM-waarde (max 100 tekens, [a-z0-9_-]) of undefined. */
export function cleanUtmValue(value: unknown): string | undefined {
  return typeof value === 'string' && UTM_VALUE.test(value) ? value : undefined
}

/** Houdt enkel geldige UTM-velden over; ongeldige worden gedropt. */
export function cleanUtm(input: Record<string, unknown>): Utm {
  const out: Utm = {}
  for (const key of UTM_KEYS) {
    const v = cleanUtmValue(input[key])
    if (v) out[key] = v
  }
  return out
}
