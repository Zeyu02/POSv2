import { Button } from '../ui/button'

export function Receipt({
  orderType,
  paymentMethod,
  items,
  subtotal,
  discount,
  serviceCharge,
  tax,
  total,
}: {
  orderType: 'dine-in' | 'takeout' | 'curbside'
  paymentMethod: 'cash' | 'gcash'
  items: Array<{
    id: string
    name: string
    price: number
    quantity: number
  }>
  subtotal: number
  discount: number
  serviceCharge: number
  tax: number
  total: number
}) {
  const title =
    orderType === 'dine-in'
      ? 'Dine In'
      : orderType === 'takeout'
        ? 'Takeout'
        : 'Delivery'


  return (
    <div className="rounded-lg border border-slate-200/70 bg-white/70 p-3">
      <div className="text-center">
        <div className="text-sm font-bold text-slate-900">POS Receipt</div>
        <div className="mt-1 text-xs text-slate-500">{title}</div>
        <div className="mt-0.5 text-xs text-slate-500">
          Payment: {paymentMethod === 'cash' ? 'Cash' : 'GCash'}
        </div>
      </div>


      <div className="mt-3 h-px bg-slate-200/70" />

      <div className="mt-3 space-y-2">
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="truncate text-xs font-semibold text-slate-900">{item.name}</div>
              <div className="text-[11px] text-slate-500">Qty {item.quantity}</div>
            </div>
            <div className="flex-none text-xs font-semibold text-slate-900">
              ${(item.price * item.quantity).toFixed(2)}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 h-px bg-slate-200/70" />

      <div className="mt-3 space-y-1 text-sm">
        <Row label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
        <Row label="Discount" value={`$${discount.toFixed(2)}`} />
        <Row label="Service charge" value={`$${serviceCharge.toFixed(2)}`} />
        <Row label="Tax" value={`$${tax.toFixed(2)}`} />

        <div className="mt-2 flex items-center justify-between">
          <span className="text-sm font-semibold text-slate-700">Total</span>
          <span className="text-sm font-extrabold text-primary-700">${total.toFixed(2)}</span>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-center gap-2">
        <div className="text-[11px] text-slate-500">Thank you!</div>
      </div>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-[13px]">
      <span className="text-slate-600">{label}</span>
      <span className="font-semibold text-slate-900">{value}</span>
    </div>
  )
}

export function ReceiptActions({
  onPrint,
}: {
  onPrint: () => void
}) {
  return (
    <div className="mt-3">
      <Button className="w-full" onClick={onPrint}>
        Print receipt
      </Button>
    </div>
  )
}

