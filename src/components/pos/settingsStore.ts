export type ReceiptFormat = 'Standard' | 'Detailed'

export type Settings = {
  storeName: string
  receiptFormat: ReceiptFormat
  taxPct: number
  paymentMethods: string[]
  orderTypes: string[]
}

const STORAGE_KEY = 'pos_settings_v1'

export const DEFAULT_SETTINGS: Settings = {
  storeName: 'GreenPOS Market',
  receiptFormat: 'Standard',
  taxPct: 8,
  paymentMethods: ['Cash', 'Card'],
  orderTypes: ['Dine-in', 'Takeout', 'Curbside'],
}

const clampTax = (n: number) => {
  if (Number.isNaN(n)) return DEFAULT_SETTINGS.taxPct
  return Math.min(100, Math.max(0, n))
}

export function loadSettings(): Settings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_SETTINGS

    const parsed = JSON.parse(raw) as Partial<Settings>

    return {
      storeName:
        typeof parsed.storeName === 'string'
          ? parsed.storeName
          : DEFAULT_SETTINGS.storeName,
      receiptFormat:
        parsed.receiptFormat === 'Standard' || parsed.receiptFormat === 'Detailed'
          ? parsed.receiptFormat
          : DEFAULT_SETTINGS.receiptFormat,
      taxPct: typeof parsed.taxPct === 'number' ? clampTax(parsed.taxPct) : DEFAULT_SETTINGS.taxPct,
      paymentMethods: Array.isArray(parsed.paymentMethods) && parsed.paymentMethods.length
        ? parsed.paymentMethods
        : DEFAULT_SETTINGS.paymentMethods,
      orderTypes: Array.isArray(parsed.orderTypes) && parsed.orderTypes.length
        ? parsed.orderTypes
        : DEFAULT_SETTINGS.orderTypes,
    }
  } catch {
    return DEFAULT_SETTINGS
  }
}

export function saveSettings(next: Settings) {
  window.localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      ...next,
      taxPct: clampTax(next.taxPct),
    }),
  )
}


export function getSettingsKey() {
  return STORAGE_KEY
}

