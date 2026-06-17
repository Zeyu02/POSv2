import * as React from 'react'

type ToastId = string

type ToastOptions = {
  title?: string
  description?: string
  durationMs?: number
}

type InternalToast = ToastOptions & {
  id: ToastId
}

type ToastApi = {
  toast: (opts: ToastOptions) => void
}

const ToastContext = React.createContext<ToastApi | null>(null)

function uid() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<InternalToast[]>([])

  const api = React.useMemo<ToastApi>(() => {
    return {
      toast: (opts) => {
        const id = uid()
        const durationMs = opts.durationMs ?? 2500

        setToasts((prev) => [{ id, ...opts, durationMs }, ...prev].slice(0, 5) as InternalToast[])

        window.setTimeout(() => {
          setToasts((prev) => prev.filter((t) => t.id !== id))
        }, durationMs)
      },
    }
  }, [])

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="pointer-events-none fixed left-1/2 top-4 z-[999999] flex w-[360px] -translate-x-1/2 flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="pointer-events-auto rounded-xl bg-white/90 px-4 py-3 shadow-soft ring-1 ring-slate-200 backdrop-blur"
          >
            {t.title ? (
              <div className="text-sm font-semibold text-slate-900">{t.title}</div>
            ) : null}
            {t.description ? (
              <div className="mt-0.5 text-xs text-slate-600">{t.description}</div>
            ) : null}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = React.useContext(ToastContext)
  if (!ctx) {
    throw new Error('useToast must be used within ToastProvider')
  }
  return ctx
}

