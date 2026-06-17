import { useEffect, useState } from 'react'

export default function Toast({
  open,
  message,
  onClose,
}: {
  open: boolean
  message: string
  onClose: () => void
}) {
  const [visible, setVisible] = useState(open)

  useEffect(() => {
    setVisible(open)
    if (!open) return

    const t = window.setTimeout(() => {
      setVisible(false)
      onClose()
    }, 2200)

    return () => window.clearTimeout(t)
  }, [open, onClose])

  if (!visible) return null

  return (
    <div className="pointer-events-none fixed right-4 top-24 z-50 flex justify-end">
      <div className="rounded-lg bg-slate-900/90 px-4 py-3 text-sm font-medium text-white shadow-soft ring-1 ring-black/10">
        {message}
      </div>
    </div>
  )
}






