import { useState, useRef, useEffect } from 'react'
import { useNotifications } from './use-notifications'
import { Button } from './button'

export function NotificationBell() {
  const { notifications, removeNotification, clearAll } = useNotifications()
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  const unreadCount = notifications.length

  return (
    <div className="relative" ref={menuRef}>
      <Button
        variant="outline"
        className="relative h-10 w-10 rounded-lg border-slate-200/80 bg-white p-0"
        aria-label="Notifications"
        type="button"
        onClick={() => setIsOpen(!isOpen)}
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
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </Button>

      {isOpen && (
        <div className="absolute right-0 top-12 z-50 w-80 rounded-lg border border-slate-200/70 bg-white shadow-lg">
          <div className="border-b border-slate-200/70 px-4 py-3">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-slate-900">Notifications</h3>
              {notifications.length > 0 && (
                <button
                  onClick={clearAll}
                  className="text-xs text-primary-600 hover:text-primary-700 font-medium"
                >
                  Clear all
                </button>
              )}
            </div>
          </div>

          <div className="max-h-96 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="px-4 py-8 text-center text-sm text-slate-500">
                No notifications yet
              </div>
            ) : (
              <ul className="divide-y divide-slate-200/70">
                {notifications.map((notification) => (
                  <li key={notification.id} className="px-4 py-3 hover:bg-slate-50">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-slate-900 text-sm">
                          {notification.title}
                        </div>
                        <div className="text-xs text-slate-600 mt-1">
                          {notification.message}
                        </div>
                        {notification.orderDetails && (
                          <div className="mt-2 text-xs bg-slate-50 rounded p-2">
                            <div className="font-medium text-slate-700 mb-1">
                              Order Details ({notification.orderDetails.orderType})
                            </div>
                            {notification.orderDetails.items.map((item, idx) => (
                              <div key={idx} className="text-slate-600">
                                {item.name} × {item.qty} = ${(item.price * item.qty).toFixed(2)}
                              </div>
                            ))}
                            <div className="font-semibold text-slate-900 mt-1 pt-1 border-t border-slate-200">
                              Total: ${notification.orderDetails.total.toFixed(2)}
                            </div>
                          </div>
                        )}
                        <div className="text-xs text-slate-500 mt-1">
                          {notification.timestamp.toLocaleTimeString()}
                        </div>
                      </div>
                      <button
                        onClick={() => removeNotification(notification.id)}
                        className="text-slate-400 hover:text-slate-600 flex-shrink-0"
                      >
                        ×
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
