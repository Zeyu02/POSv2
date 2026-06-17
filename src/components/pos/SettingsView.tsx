import { useEffect, useMemo, useState } from 'react'

import PanelShell from './PanelShell'
import { Button } from '../ui/button'

import { DEFAULT_SETTINGS, type ReceiptFormat, type Settings } from './settingsStore'

const STORAGE_KEY = 'pos_settings_v1'

const clampTax = (n: number) => {


  if (Number.isNaN(n)) return DEFAULT_SETTINGS.taxPct
  return Math.min(100, Math.max(0, n))
}


const PAYMENT_METHODS = ['Cash', 'Card', 'Mobile', 'Gift'] as const
const ORDER_TYPES = ['Dine-in', 'Takeout', 'Curbside'] as const


function TogglePill({
  label,
  selected,
  onToggle,
}: {
  label: string
  selected: boolean
  onToggle: () => void
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={
        'w-full rounded-lg border px-3 py-2 text-left text-sm font-semibold transition-colors ' +
        (selected
          ? 'border-primary-200 bg-primary-50 text-primary-800'
          : 'border-slate-200/70 bg-white/60 text-slate-800 hover:bg-white')
      }
    >
      {label}
    </button>
  )
}

export default function SettingsView() {
  const [storeName, setStoreName] = useState(DEFAULT_SETTINGS.storeName)
  const [receiptFormat, setReceiptFormat] = useState<ReceiptFormat>(
    DEFAULT_SETTINGS.receiptFormat,
  )
  const [taxPct, setTaxPct] = useState<number>(DEFAULT_SETTINGS.taxPct)
  const [paymentMethods, setPaymentMethods] = useState<string[]>(
    DEFAULT_SETTINGS.paymentMethods,
  )
  const [orderTypes, setOrderTypes] = useState<string[]>(DEFAULT_SETTINGS.orderTypes)

  const [toast, setToast] = useState<{ title: string; variant?: 'success' } | null>(null)

  // Bridge to the rest of the app: both SettingsView and the POS UI should read/write the same key.


  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return
      const parsed = JSON.parse(raw) as Partial<Settings>

      if (typeof parsed.storeName === 'string') setStoreName(parsed.storeName)
      if (parsed.receiptFormat === 'Standard' || parsed.receiptFormat === 'Detailed') {
        setReceiptFormat(parsed.receiptFormat)
      }
      if (typeof parsed.taxPct === 'number') setTaxPct(clampTax(parsed.taxPct))

      if (Array.isArray(parsed.paymentMethods)) {
        const cleaned = parsed.paymentMethods.filter((x) => PAYMENT_METHODS.includes(x as any))
        setPaymentMethods(cleaned.length ? cleaned : DEFAULT_SETTINGS.paymentMethods)
      }

      if (Array.isArray(parsed.orderTypes)) {
        const cleaned = parsed.orderTypes.filter((x) => ORDER_TYPES.includes(x as any))
        setOrderTypes(cleaned.length ? cleaned : DEFAULT_SETTINGS.orderTypes)
      }
    } catch {
      // If storage is corrupted/unreadable, fall back to defaults.
    }
  }, [])

  const receiptOptions = useMemo<ReceiptFormat[]>(() => ['Standard', 'Detailed'], [])

  const selectedPaymentSet = useMemo(() => new Set(paymentMethods), [paymentMethods])
  const selectedOrderSet = useMemo(() => new Set(orderTypes), [orderTypes])

  const togglePayment = (method: string) => {
    setPaymentMethods((prev) => {
      const set = new Set(prev)
      if (set.has(method)) set.delete(method)
      else set.add(method)
      return Array.from(set)
    })
  }

  const toggleOrderType = (type: string) => {
    setOrderTypes((prev) => {
      const set = new Set(prev)
      if (set.has(type)) set.delete(type)
      else set.add(type)
      return Array.from(set)
    })
  }

  const persistDraft = (next: Settings, opts?: { showToast?: boolean }) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))

    // Make same-tab updates reactive (storage event doesn't fire in the same tab).
    window.dispatchEvent(new Event('pos:settings-updated'))

    if (opts?.showToast) {
      setToast({ title: 'Settings saved', variant: 'success' })
      window.setTimeout(() => setToast(null), 2200)
    }
  }


  const makeNext = (): Settings => ({
    storeName: storeName.trim() || DEFAULT_SETTINGS.storeName,
    receiptFormat,
    taxPct: clampTax(taxPct),
    paymentMethods:
      paymentMethods.length ? paymentMethods : DEFAULT_SETTINGS.paymentMethods,
    orderTypes: orderTypes.length ? orderTypes : DEFAULT_SETTINGS.orderTypes,
  })

  const save = () => {
    persistDraft(makeNext(), { showToast: true })
  }

  // NOTE: no live persistence loop. Persist only on explicit user edits to avoid overwriting during mount/remount.



  const reset = () => {
    const next = DEFAULT_SETTINGS
    setStoreName(next.storeName)
    setReceiptFormat(next.receiptFormat)
    setTaxPct(next.taxPct)
    setPaymentMethods(next.paymentMethods)
    setOrderTypes(next.orderTypes)

    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))

    setToast({ title: 'Settings reset to default', variant: 'success' })
    window.setTimeout(() => setToast(null), 2200)
  }

  return (
    <main className="rounded-lg">
      <PanelShell title="Settings" subtitle="Saved locally in your browser">
        <div className="space-y-4">
          {toast ? (
            <div
              className="rounded-lg border border-primary-200/80 bg-primary-50/70 px-3 py-2 text-sm font-semibold text-primary-900"
              role="status"
            >
              {toast.title}
            </div>
          ) : null}

          <div className="rounded-lg border border-slate-200/70 bg-white/50 p-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-semibold text-slate-900">General</div>
                <div className="mt-1 text-xs text-slate-500">Store + receipt + tax</div>
              </div>
              <Button variant="outline" size="sm" type="button" onClick={() => {}}>
                Manage
              </Button>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="rounded-md border border-slate-200/70 bg-white/60 p-3">
                <div className="text-xs font-medium text-slate-600">Store name</div>
                <input
                  className="mt-1 w-full rounded-md border border-slate-200/70 bg-white px-3 py-2 text-sm font-semibold text-slate-900 outline-none transition focus:border-primary-200 focus:ring-2 focus:ring-primary-200"
                  value={storeName}
                  onChange={(e) => {
                    const v = e.target.value
                    setStoreName(v)
                    persistDraft({
                      ...makeNext(),
                      storeName: v.trim() || DEFAULT_SETTINGS.storeName,
                    })
                  }}
                  placeholder="Store name"
                />

              </label>

              <label className="rounded-md border border-slate-200/70 bg-white/60 p-3">
                <div className="text-xs font-medium text-slate-600">Receipt format</div>
                <select
                  className="mt-1 w-full rounded-md border border-slate-200/70 bg-white px-3 py-2 text-sm font-semibold text-slate-900 outline-none transition focus:border-primary-200 focus:ring-2 focus:ring-primary-200"
                  value={receiptFormat}
                  onChange={(e) => {
                    const v = e.target.value as ReceiptFormat
                    setReceiptFormat(v)
                    persistDraft({
                      ...makeNext(),
                      receiptFormat: v,
                    })
                  }}
                >

                  {receiptOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>

              <label className="rounded-md border border-slate-200/70 bg-white/60 p-3 sm:col-span-2">
                <div className="text-xs font-medium text-slate-600">Tax</div>
                <div className="mt-1 flex items-center gap-2">
                  <input
                    type="number"
                    inputMode="decimal"
                    className="w-full rounded-md border border-slate-200/70 bg-white px-3 py-2 text-sm font-semibold text-slate-900 outline-none transition focus:border-primary-200 focus:ring-2 focus:ring-primary-200"
                    value={taxPct}
                    min={0}
                    max={100}
                    step={0.25}
                    onChange={(e) => {
                      const v = Number(e.target.value)
                      setTaxPct(v)
                      persistDraft({
                        ...makeNext(),
                        taxPct: clampTax(v),
                      })
                    }}
                  />

                  <div className="text-sm font-semibold text-slate-600">%</div>
                </div>
              </label>
            </div>
          </div>



          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Button variant="outline" type="button" onClick={reset}>
              Reset
            </Button>
            <Button type="button" onClick={save}>
              Save
            </Button>
          </div>

          <div className="rounded-lg bg-primary-50/50 p-3 ring-1 ring-primary-200/70">
            <div className="text-xs font-medium text-slate-700">Note</div>
            <div className="mt-1 text-xs text-slate-600">
              Saved to localStorage. This is a UI layer only—no server calls.
            </div>
          </div>
        </div>
      </PanelShell>
    </main>
  )
}

