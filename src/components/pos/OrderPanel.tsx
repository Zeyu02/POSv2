import PanelShell from './PanelShell'
import { Button } from '../ui/button'

export default function OrderPanel() {
  return (
    <div className="space-y-3">
      <PanelShell
        title="Order Details"
        subtitle="Customer & fulfillment"
      >
        <div className="space-y-3">
          <div className="rounded-lg border border-slate-200/70 bg-white/70 p-3">
            <div className="text-xs font-medium text-slate-600">
              Customer
            </div>
            <div className="mt-2 grid grid-cols-2 gap-3">
              <div>
                <div className="text-[11px] text-slate-500">Name</div>
                <div className="mt-0.5 text-sm font-semibold text-slate-900">
                  Alex Johnson
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-500">Date</div>
                <div className="mt-0.5 text-sm font-semibold text-slate-900">
                  2026-06-07
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-500">Time</div>
                <div className="mt-0.5 text-sm font-semibold text-slate-900">
                  09:15 AM
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-500">Phone</div>
                <div className="mt-0.5 text-sm font-semibold text-slate-900">
                  (555) 123-4567
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200/70 bg-white/70 p-3">
            <div className="text-xs font-medium text-slate-600">
              Fulfillment
            </div>
            <div className="mt-2 flex items-center gap-2">
              <Button
                size="sm"
                className="bg-primary-600 text-white shadow-soft hover:bg-primary-700"
              >
                Dine In
              </Button>
              <Button variant="outline" size="sm">
                Takeout
              </Button>
              <Button variant="outline" size="sm">
                Curbside
              </Button>
            </div>
          </div>

          

          <div className="rounded-lg border border-slate-200/70 bg-white/70 p-3">
            <div className="flex items-center justify-between">
              <div className="text-xs font-medium text-slate-600">
                Order Items
              </div>
              <div className="text-xs text-slate-500">3</div>
            </div>

            <div className="mt-3 space-y-2">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="flex items-center justify-between gap-3 rounded-md border border-slate-200/70 bg-white/60 px-2 py-1.5"
                >
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-slate-900">
                      Product {n}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-500">
                      Qty 1
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-slate-900">
                    ${(n * 6).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg bg-primary-50/80 p-3 ring-1 ring-primary-200/70">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Subtotal</span>
              <span className="font-semibold text-slate-900">$54.00</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-sm">
              <span className="text-slate-600">Tax</span>
              <span className="font-semibold text-slate-900">$4.32</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-sm">
              <span className="text-slate-600">Total</span>
              <span className="font-bold text-slate-900">$58.32</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline">Discount</Button>
            <Button>Checkout</Button>
          </div>

          <Button variant="outline" className="w-full justify-center">
            Print
          </Button>
        </div>
      </PanelShell>
    </div>
  )
}

