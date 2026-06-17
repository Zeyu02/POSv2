import { useMemo, useReducer, useState } from 'react'

import type { PaymentMethod } from './components/pos/types'

import { usePosSettings } from './components/pos/usePosSettings'

import Sidebar from './components/pos/Sidebar'
import Header from './components/pos/Header'
import MainContent from './components/pos/MainContent'
import RightOrderPanel from './components/pos/RightOrderPanel'

import ReceiptPageOverlay from './components/pos/ReceiptPageOverlay'
import HistoryView from './components/pos/HistoryView'
import SettingsView from './components/pos/SettingsView'

import { ToastProvider, useToast } from './components/ui/use-toast'

type OrderType = 'dine-in' | 'takeout' | 'curbside'

type CartItem = import('./components/pos/RightOrderPanel').CartItem

type CartState = {
  itemsById: Record<string, CartItem>
}

type CartAction =
  | { type: 'ADD'; payload: { id: string; name: string; price: number } }
  | { type: 'INCREMENT'; payload: { id: string } }
  | { type: 'DECREMENT'; payload: { id: string } }
  | { type: 'REMOVE'; payload: { id: string } }
  | { type: 'RESET' }

const reducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD': {
      const { id, name, price } = action.payload
      const existing = state.itemsById[id]
      const nextQty = (existing?.quantity ?? 0) + 1
      const nextItem: CartItem = {
        id,
        name,
        price,
        quantity: nextQty,
        totalPrice: price * nextQty,
      }
      return {
        ...state,
        itemsById: {
          ...state.itemsById,
          [id]: nextItem,
        },
      }
    }

    case 'INCREMENT': {
      const existing = state.itemsById[action.payload.id]
      if (!existing) return state
      const nextQty = existing.quantity + 1
      return {
        ...state,
        itemsById: {
          ...state.itemsById,
          [existing.id]: {
            ...existing,
            quantity: nextQty,
            totalPrice: existing.price * nextQty,
          },
        },
      }
    }

    case 'DECREMENT': {
      const existing = state.itemsById[action.payload.id]
      if (!existing) return state
      const nextQty = existing.quantity - 1
      if (nextQty <= 0) {
        const copy = { ...state.itemsById }
        delete copy[existing.id]
        return { ...state, itemsById: copy }
      }
      return {
        ...state,
        itemsById: {
          ...state.itemsById,
          [existing.id]: {
            ...existing,
            quantity: nextQty,
            totalPrice: existing.price * nextQty,
          },
        },
      }
    }

    case 'REMOVE': {
      const copy = { ...state.itemsById }
      delete copy[action.payload.id]
      return { ...state, itemsById: copy }
    }

    case 'RESET': {
      return { itemsById: {} }
    }

    default:
      return state
  }
}

function AppInner() {
  const { toast } = useToast()
  const { settings } = usePosSettings()

  const [orderType, setOrderType] = useState<OrderType>('dine-in')

  const priceById: Record<string, number> = {
    p1: 3.5,
    p2: 12.99,
    p3: 9.0,
    p4: 6.25,
    p5: 15.5,
    p6: 18.75,
    p7: 4.5,
    p8: 11.0,
    p9: 10.75,
    p10: 5.75,
    p11: 16.25,
    p12: 19.5,
  }

  const nameById: Record<string, string> = {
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

  const [cart, dispatch] = useReducer(reducer, { itemsById: {} })

  const cartItems = useMemo(
    () => Object.values(cart.itemsById),
    [cart.itemsById],
  )

  const subtotal = cartItems.reduce((sum, i) => sum + i.totalPrice, 0)
  const discount = 0
  const serviceCharge = 0
  const tax = subtotal * 0.08
  const total = subtotal - discount + serviceCharge + tax

  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'gcash'>('cash')

  function addToCart(productId: string) {
    dispatch({
      type: 'ADD',
      payload: {
        id: productId,
        name: nameById[productId] ?? productId,
        price: priceById[productId] ?? 0,
      },
    })

    toast({ title: 'Item added', description: 'Added to cart.' })
  }

  function incrementQty(productId: string) {
    dispatch({ type: 'INCREMENT', payload: { id: productId } })
  }

  function decrementQty(productId: string) {
    dispatch({ type: 'DECREMENT', payload: { id: productId } })
    toast({ title: 'Cart updated', description: 'Item quantity changed.' })
  }

  function removeFromCart(productId: string) {
    dispatch({ type: 'REMOVE', payload: { id: productId } })
    toast({ title: 'Removed', description: 'Item removed from cart.' })
  }

  const [activePage, setActivePage] = useState<
    'menu' | 'history' | 'bills' | 'settings'
  >('menu')

  // Dispatches notification on “New Order” (i.e., after completion), not on “Checkout”.
  function handleNewOrder() {
    if (cartItems.length > 0) {
      const itemsDetail = cartItems
        .map(
          (i) => `${i.name} x${i.quantity} - $${(i.price * i.quantity).toFixed(2)}`,
        )
        .join('\n')

      document.dispatchEvent(
        new CustomEvent('pos:notify', {
          detail: {
            message: `📦 Completed Order\nPayment: ${paymentMethod}\n${itemsDetail}\nTotal: $${total.toFixed(2)}`,
          },
        }),
      )
    }

    dispatch({ type: 'RESET' })
    setCheckoutOpen(false)
  }

  return (
    <div className="min-h-screen bg-primary-50/60">
      <div className="mx-auto w-full max-w-[1400px] px-4 py-6">
        <Header
          userName="Alex Johnson"
          clockInTime="09:15 AM"
          brand={settings.storeName}
        />

        <ReceiptPageOverlay
          open={checkoutOpen}
          onClose={() => setCheckoutOpen(false)}
          onNewOrder={handleNewOrder}
          orderType={orderType}
          paymentMethod={paymentMethod}
          items={cartItems.map((i) => ({
            id: i.id,
            name: i.name,
            price: i.price,
            quantity: i.quantity,
          }))}
          subtotal={subtotal}
          discount={discount}
          serviceCharge={serviceCharge}
          tax={tax}
          total={total}
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-[260px_1fr_320px]">
          <Sidebar
            activeId={activePage}
            items={[
              { id: 'menu', label: 'Menu', icon: <span>🍽️</span> },
              { id: 'history', label: 'History', icon: <span>🕘</span> },
              { id: 'settings', label: 'Settings', icon: <span>⚙️</span> },
            ]}
            brandLabel={settings.storeName}
            onLogout={() => {}}
            onNavigate={(id) => setActivePage(id as typeof activePage)}
          />

          {activePage === 'menu' ? (
            <MainContent onAddToCart={addToCart} />
          ) : activePage === 'history' ? (
            <HistoryView />
          ) : (
            <SettingsView />
          )}

          <RightOrderPanel
            cartItems={cartItems}
            subtotal={subtotal}
            discount={discount}
            serviceCharge={serviceCharge}
            tax={tax}
            total={total}
            orderType={orderType}
            paymentMethod={paymentMethod}
            onChangeOrderType={setOrderType}
            onChangePaymentMethod={setPaymentMethod}
            onIncrementQty={incrementQty}
            onDecrementQty={decrementQty}
            onRemoveItem={removeFromCart}
            onCheckout={() => {
              if (checkoutOpen) {
                toast({
                  title: 'Already completed',
                  description: 'This order was already closed.',
                })
                return
              }
              if (cartItems.length === 0) {
                toast({ title: 'Cart is empty', description: 'Add items before checkout.' })
                return
              }

              const summary = cartItems
                .map((i) => `${i.name} x${i.quantity}`)
                .join(', ')

              toast({
                title: 'Checkout ready',
                description: `${orderType} • ${cartItems.length} items • $$${total.toFixed(
                  2,
                )} total • ${summary}`,
              })

              // IMPORTANT: do NOT dispatch pos:notify here.
              setCheckoutOpen(true)
            }}
          />
        </div>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <ToastProvider>
      <AppInner />
    </ToastProvider>
  )
}

