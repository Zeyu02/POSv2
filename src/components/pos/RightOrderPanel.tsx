import PanelShell from './PanelShell'
import { Button } from '../ui/button'
import Summary from './Summary'
import CheckoutPanel from './CheckoutPanel'
import { Receipt } from './Receipt'



export type CartItem = {
  id: string
  name: string
  price: number
  quantity: number
  totalPrice: number
}


const titleById: Record<string, string> = {
  p1: 'Espresso',
  p2: 'Cheeseburger',
  p3: 'Red Wine',
  p4: 'Tomato Soup',
  p5: 'Margherita Pizza',
  p6: 'Grilled Fish',
  p7: 'Latte',
  p8: 'Caesar Salad',
  p9: 'Pinot Noir',
  p10: 'Miso Soup',
  p11: 'Pepperoni Pizza',
  p12: 'Salmon Plate',
}

export default function RightOrderPanel({
  cartItems,
  subtotal,
  discount,
  serviceCharge,
  tax,
  total,
  orderType,
  paymentMethod,
  onChangeOrderType,
  onChangePaymentMethod,
  onIncrementQty,
  onDecrementQty,
  onRemoveItem,
  onCheckout,
}: {
  cartItems: CartItem[]
  subtotal: number
  discount: number
  serviceCharge: number
  tax: number
  total: number
  orderType: 'dine-in' | 'takeout' | 'curbside'
  paymentMethod: 'cash' | 'gcash'
  onChangeOrderType: (
    next: 'dine-in' | 'takeout' | 'curbside',
  ) => void
  onChangePaymentMethod: (next: 'cash' | 'gcash') => void
  onIncrementQty: (productId: string) => void
  onDecrementQty: (productId: string) => void
  onRemoveItem: (productId: string) => void
  onCheckout: () => void
}) {


  const itemCount = cartItems.reduce((sum, i) => sum + i.quantity, 0)


  return (
    <aside className="md:block">
      <PanelShell title="Order" subtitle="Review items & checkout">
        <div className="space-y-3">
          <div className="rounded-lg border border-slate-200/70 bg-white/70 p-3">
            <div className="text-xs font-medium text-slate-600">Order type</div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <Button
                className={
                  orderType === 'dine-in'
                    ? 'bg-primary-600 text-white shadow-md hover:bg-primary-700 focus-visible:ring-primary-500 font-semibold'
                    : '!bg-black !text-white hover:!bg-slate-800 border-2 border-black font-semibold focus-visible:!ring-slate-500'
                }
                onClick={() => onChangeOrderType('dine-in')}
              >
                Dine In
              </Button>
              <Button
                className={
                  orderType === 'takeout'
                    ? 'bg-primary-600 text-white shadow-md hover:bg-primary-700 focus-visible:ring-primary-500 font-semibold'
                    : '!bg-black !text-white hover:!bg-slate-800 border-2 border-black font-semibold focus-visible:!ring-slate-500'
                }
                onClick={() => onChangeOrderType('takeout')}
              >
                Takeout
              </Button>
              <Button
                className={
                  orderType === 'curbside'
                    ? 'bg-primary-600 text-white shadow-md hover:bg-primary-700 focus-visible:ring-primary-500 font-semibold'
                    : '!bg-black !text-white hover:!bg-slate-800 border-2 border-black font-semibold focus-visible:!ring-slate-500'
                }
                onClick={() => onChangeOrderType('curbside')}
              >
                Delivery
              </Button>
            </div>
          </div>
          <div className="rounded-lg border border-slate-200/70 bg-white/70 p-3">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-xs font-medium text-slate-600">Payment</div>
              </div>
              <div className="text-xs font-semibold text-slate-900">Select</div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <Button
                variant={paymentMethod === 'cash' ? 'default' : 'outline'}
                size="sm"
                type="button"
                className={
                  paymentMethod === 'cash'
                    ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-sm'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }
                onClick={() => onChangePaymentMethod('cash')}
              >
                Cash
              </Button>
              <Button
                variant={paymentMethod === 'gcash' ? 'default' : 'outline'}
                size="sm"
                type="button"
                className={
                  paymentMethod === 'gcash'
                    ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-sm'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }
                onClick={() => onChangePaymentMethod('gcash')}
              >
                GCash
              </Button>
            </div>

          </div>





          <div className="rounded-lg border border-slate-200/70 bg-white/70 p-3">
            <div className="flex items-center justify-between">
              <div className="text-xs font-medium text-slate-600">Items</div>
              <div className="text-xs text-slate-500">{itemCount}</div>
            </div>

            <div className="mt-3 space-y-2">
              {cartItems.length ? (
                cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-semibold text-slate-900">
                        {titleById[item.id] ?? item.id}
                      </div>
                      <div className="mt-0.5 flex items-center gap-2">
                        <div className="text-xs text-slate-500">
                          Qty {item.quantity}

                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex flex-col items-end">
                        <div className="text-sm font-semibold text-slate-900">
                          ${(item.price * item.quantity).toFixed(2)}

                        </div>
                        <div className="mt-1 flex items-center gap-1">
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-8 w-8 p-0"
                            onClick={() => onDecrementQty(item.id)}
                            aria-label={`Decrease ${item.id}`}
                          >
                            -
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-8 w-8 p-0"
                            onClick={() => onIncrementQty(item.id)}
                            aria-label={`Increase ${item.id}`}
                          >
                            +
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-8 w-8 p-0"
                            onClick={() => onRemoveItem(item.id)}
                            aria-label={`Remove ${item.id}`}
                          >
                            ×
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="rounded-md border border-dashed border-slate-200/70 bg-white/50 p-3 text-sm text-slate-500">
                  Cart is empty. Click <span className="font-semibold text-slate-700">Add</span> on a product.
                </div>
              )}
            </div>
          </div>

          <Summary
            subtotal={`$${subtotal.toFixed(2)}`}
            discount={`$${discount.toFixed(2)}`}
            serviceCharge={`$${serviceCharge.toFixed(2)}`}
            tax={`$${tax.toFixed(2)}`}
            total={`$${total.toFixed(2)}`}
          />

          {/* Checkout flow */}
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline">Discount</Button>
            <Button onClick={onCheckout}>Checkout</Button>
          </div>

          {/* Receipt is shown on the checkout page */}


        </div>

      </PanelShell>
    </aside>
  )
}


