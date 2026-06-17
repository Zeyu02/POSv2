import { Receipt } from './Receipt'

export function ReceiptPrintView({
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
  return (
    <div className="px-3 py-2">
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
  )
}

