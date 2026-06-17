export default function Summary({
  subtotal = '$54.00',
  discount = '$5.00',
  serviceCharge = '$2.25',
  tax = '$4.32',
  total = '$55.57',
}: {
  subtotal?: string
  discount?: string
  serviceCharge?: string
  tax?: string
  total?: string
}) {
  return (
    <div className="rounded-lg border border-slate-200/70 bg-white/60 p-3 ring-1 ring-slate-100/60">
      <div className="space-y-2">
        <Row label="Subtotal" value={subtotal} />
        <Row label="Discount" value={discount} />
        <Row label="Service charge" value={serviceCharge} />
        <Row label="Tax" value={tax} />

        <div className="mt-1 flex items-center justify-between">
          <span className="text-sm font-semibold text-slate-700">Total</span>
          <span className="text-sm font-extrabold text-primary-700">
            {total}
          </span>
        </div>
      </div>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-slate-600">{label}</span>
      <span className="font-semibold text-slate-900">{value}</span>
    </div>
  )
}

