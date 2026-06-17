import { Button } from '../ui/button'
import { Receipt } from './Receipt'

export default function ReceiptPageOverlay({
  open,
  onClose,
  onNewOrder,
  orderType,
  paymentMethod,
  items,
  subtotal,
  discount,
  serviceCharge,
  tax,
  total,
}: {
  open: boolean
  onClose: () => void
  onNewOrder: () => void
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
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-md">
        <div className="rounded-2xl bg-white shadow-soft ring-1 ring-slate-200">
          <div className="flex items-center justify-between gap-3 border-b border-slate-200/70 p-4">
            <div>
              <div className="text-sm font-semibold text-slate-900">Receipt</div>
              <div className="mt-0.5 text-xs text-slate-500">
                Preview after checkout
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={onClose}>
              Close
            </Button>
          </div>

          <div className="p-4">
            <div id="pos-receipt-print">
              <Receipt
                orderType={orderType}
                paymentMethod={paymentMethod}
                items={items}
                subtotal={subtotal}
                discount={discount}
                serviceCharge={serviceCharge}
                tax={tax}
                total={total}
              />
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  const receiptEl = document.getElementById('pos-receipt-print')
                  if (!receiptEl) return

                  const receiptHTML = receiptEl.outerHTML
                  const printWindow = window.open(
                    '',
                    '_blank',
                    'width=480,height=800',
                  )

                  if (!printWindow) {
                    window.print()
                    return
                  }

                  const cssLinks = Array.from(document.styleSheets)
                    .map((s) => {
                      try {
                        return s.href
                          ? `<link rel="stylesheet" href="${s.href}">`
                          : ''
                      } catch {
                        return ''
                      }
                    })
                    .join('')

                  const appStyle = Array.from(document.querySelectorAll('style'))
                    .map((el) => el.textContent ?? '')
                    .join('\n')

                  printWindow.document.open()
                  printWindow.document.write(`
                    <!doctype html>
                    <html>
                      <head>
                        <meta charset="utf-8" />
                        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                        ${cssLinks}
                        <style>
                          ${appStyle}
                          @page { margin: 12mm; }
                          body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
                          * { box-shadow: none !important; }
                        </style>
                        <title>Receipt</title>
                      </head>
                      <body>
                        ${receiptHTML}
                        <script>
                          window.onload = function () {
                            window.focus();
                            window.print();
                            window.onafterprint = function () { window.close(); }
                          }
                        <\/script>
                      </body>
                    </html>
                  `)
                  printWindow.document.close()
                }}
              >
                Print
              </Button>

              <Button
                className="flex-1"
                onClick={() => {
                  onNewOrder()
                }}
              >
                New Order
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

