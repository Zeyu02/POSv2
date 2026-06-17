import { useMemo, useState } from 'react'
import { Button } from '../ui/button'

export default function CheckoutPanel({
  total,
  onCheckout,
}: {
  total: number
  onCheckout: (payload: {
    payment: number
    change: number
  }) => void
}) {
  const [payment, setPayment] = useState<string>('')

  const paymentNumber = useMemo(() => {
    const n = Number(payment)
    return Number.isFinite(n) ? n : 0
  }, [payment])

  const change = paymentNumber - total
  const canCheckout = payment.trim().length > 0 && change >= 0

  return (
    <div className="rounded-lg border border-slate-200/70 bg-white/70 p-3">
      <div className="text-xs font-medium text-slate-600">Checkout</div>

      <div className="mt-3 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-600">Total due</span>
          <span className="text-sm font-semibold text-slate-900">
            ${total.toFixed(2)}
          </span>
        </div>

        <div>
          <div className="text-[11px] font-medium text-slate-500">
            Customer payment
          </div>
          <input
            inputMode="decimal"
            value={payment}
            onChange={(e) => setPayment(e.target.value)}
            placeholder="0.00"
            className="mt-1 h-10 w-full rounded-lg border border-slate-200/70 bg-white px-3 text-sm text-slate-900 shadow-sm focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
          />
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-600">Change</span>
          <span
            className={
              canCheckout
                ? 'text-sm font-semibold text-primary-700'
                : 'text-sm font-semibold text-slate-900'
            }
          >
            ${Math.max(change, 0).toFixed(2)}
          </span>
        </div>

        <Button
          className="w-full"
          onClick={() => {
            if (!canCheckout) return
            onCheckout({ payment: paymentNumber, change })
          }}
          disabled={!canCheckout}
        >
          Confirm & Print
        </Button>

        {!canCheckout && payment.trim().length > 0 ? (
          <div className="text-xs text-rose-600">Payment is not enough.</div>
        ) : null}
      </div>
    </div>
  )
}

