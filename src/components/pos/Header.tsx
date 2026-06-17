import { useEffect, useMemo, useState } from 'react'

import { Button } from '../ui/button'

type NotificationItem = {
  id: string
  message: string
  createdAt: number
}

function formatTime(ts: number) {
  try {
    return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  } catch {
    return ''
  }
}

export default function Header({
  userName = 'Alex Johnson',
  clockInTime = '09:15 AM',
  brand = 'POS',
}: {
  userName?: string
  clockInTime?: string
  brand?: string
}) {
  const [open, setOpen] = useState(false)
  const [items, setItems] = useState<NotificationItem[]>([])

  useEffect(() => {
    const onNotif = (e: Event) => {
      const ce = e as CustomEvent
      const payload = ce.detail as { message?: string }
      if (!payload?.message) return

      setItems((prev) => {
        const next: NotificationItem = {
          id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
          message: payload.message!,
          createdAt: Date.now(),
        }
        const merged = [next, ...prev]
        return merged.slice(0, 5)
      })

      // Do not auto-open dropdown on new notifications (keeps UI non-blocking).
    }

    document.addEventListener('pos:notify', onNotif)
    return () => document.removeEventListener('pos:notify', onNotif)
  }, [])

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      const target = e.target as Node
      const el =
        target instanceof HTMLElement
          ? target.closest('[data-notif-root="true"]')
          : null
      if (!el) setOpen(false)
    }

    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  const unread = useMemo(() => items.length, [items])

  return (
    <header className="mb-4 rounded-lg bg-white/80 shadow-soft ring-1 ring-slate-200/70 backdrop-blur overflow-visible relative z-[100]">
      <div className="flex items-center justify-between gap-4 px-4 py-3">
        {/* Search */}
        <div className="flex min-w-0 flex-1 items-center">
          <div className="relative w-full">
            <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10.5 18C14.6421 18 18 14.6421 18 10.5C18 6.35786 14.6421 3 10.5 3C6.35786 3 3 6.35786 3 10.5C3 14.6421 6.35786 18 10.5 18Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M16.5 16.5L21 21"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search products"
              className="h-10 w-full rounded-lg border border-slate-200/70 bg-white pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
              onChange={(e) => {
                const value = e.target.value
                document.dispatchEvent(new CustomEvent('pos:search', { detail: { value } }))
              }}
            />
          </div>
        </div>

        {/* User info + bell */}
        <div className="relative flex items-center gap-3">
          <div className="hidden items-center gap-3 lg:flex">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 text-primary-700 ring-1 ring-primary-200">
              <span className="text-sm font-semibold">
                {userName
                  .split(' ')
                  .filter(Boolean)
                  .slice(0, 2)
                  .map((s) => s[0]?.toUpperCase())
                  .join('')}
              </span>
            </div>
            <div className="leading-tight">
              <div className="truncate text-sm font-semibold text-slate-900">{userName}</div>
              <div className="text-xs text-slate-500">Clock-in: {clockInTime}</div>
            </div>
          </div>

          <div className="relative">
            <Button
              variant="outline"
              className="h-10 w-10 rounded-lg border-slate-200/80 bg-white p-0"
              aria-label="Notifications"
              type="button"
              onClick={() => setOpen((v) => !v)}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-slate-700"
              >
                <path
                  d="M18 8C18 5.23858 15.7614 3 13 3H11C8.23858 3 6 5.23858 6 8V10.5C6 11.0523 5.55228 11.5 5 11.5C4.44772 11.5 4 11.0523 4 10.5V10C4 9.44772 4.44772 9 5 9H6"
                  stroke="currentColor"
                  strokeWidth="0"
                  fill="none"
                />
                <path
                  d="M6.5 10.5V8.5C6.5 5.73858 8.73858 3.5 11.5 3.5H12.5C15.2614 3.5 17.5 5.73858 17.5 8.5V10.5L19.2 12.9C19.6 13.467 19.2 14.25 18.5 14.25H5.5C4.8 14.25 4.4 13.467 4.8 12.9L6.5 10.5Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 20C9.8 21.3333 11 22 12 22C13 22 14.2 21.3333 15 20"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </Button>

            {unread > 0 ? (
              <span className="absolute -right-1 -top-1 inline-flex min-w-5 items-center justify-center rounded-full bg-primary-600 px-1.5 py-0.5 text-[10px] font-bold text-white ring-2 ring-white">
                {unread}
              </span>
            ) : null}

            {open ? (
              <div
                data-notif-root="true"
                className="fixed z-[999999] w-[320px] rounded-xl bg-white shadow-soft ring-1 ring-slate-200/70 pointer-events-auto"
                style={{
                  right: '1rem',
                  top: '3.5rem',
                  position: 'fixed',
                  zIndex: 999999,
                  pointerEvents: 'auto',
                }}
              >
                <div className="flex items-center justify-between gap-2 border-b border-slate-200/70 px-4 py-3 pointer-events-auto">
                  <div>
                    <div className="text-sm font-semibold text-slate-900">Notifications</div>
                    <div className="text-xs text-slate-500">Latest updates</div>
                  </div>
                  {unread > 0 ? (
                    <span className="rounded-full bg-primary-50 px-2 py-1 text-xs font-semibold text-primary-700 ring-1 ring-primary-200">
                      {unread} new
                    </span>
                  ) : null}
                </div>

                <div className="max-h-[280px] space-y-2 overflow-auto px-2 py-2">
                  {items.length === 0 ? (
                    <div className="px-3 py-6 text-center text-sm text-slate-500">
                      No notifications
                    </div>
                  ) : (
                    items.map((n) => (
                      <div
                        key={n.id}
                        className="rounded-lg bg-primary-50/40 px-3 py-2 ring-1 ring-primary-200/60"
                      >
                        <div className="text-xs font-semibold text-slate-900">{n.message}</div>
                        <div className="mt-1 text-[11px] text-slate-500">
                          {formatTime(n.createdAt)}
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="border-t border-slate-200/70 px-4 py-3">
                  <Button
                    variant="outline"
                    className="w-full justify-center"
                    onClick={() => {
                      setItems([])
                      setOpen(false)
                    }}
                    type="button"
                  >
                    Clear
                  </Button>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  )
}

