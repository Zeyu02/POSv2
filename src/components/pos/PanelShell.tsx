import { type ReactNode } from 'react'

export default function PanelShell({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle?: string
  children: ReactNode
}) {
  return (
    <section className="rounded-lg bg-white/80 shadow-soft ring-1 ring-slate-200/70 backdrop-blur">
      <header className="flex items-start justify-between gap-3 px-4 py-3">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
          {subtitle ? (
            <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>
          ) : null}
        </div>
      </header>
      <div className="px-4 pb-4">{children}</div>
    </section>
  )
}

