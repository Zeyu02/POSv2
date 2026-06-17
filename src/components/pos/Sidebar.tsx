import { Button } from '../ui/button'
import { cn } from '../../lib/utils'

export type SidebarItem = {
  id: string
  label: string
  icon: React.ReactNode
}


export default function Sidebar({
  items,
  activeId,
  brandLabel = 'POS',
  onLogout,
  onNavigate,
}: {
  items: SidebarItem[]
  activeId: string
  brandLabel?: string
  onLogout?: () => void
  onNavigate?: (id: string) => void
}) {
  return (
    <aside className="hidden md:block">
      <div className="flex h-full w-full flex-col rounded-lg bg-white/80 shadow-soft ring-1 ring-slate-200/70 backdrop-blur">
        {/* Header / Logo */}
        <div className="flex items-center gap-3 px-4 py-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-100 text-primary-700 ring-1 ring-primary-200">
            <span className="text-sm font-extrabold tracking-tight">{brandLabel.slice(0, 2)}</span>
          </div>
            <div className="min-w-0">
            <div className="truncate text-sm font-semibold text-slate-900">{brandLabel}</div>
            <div className="truncate text-xs text-slate-500">Point of Sale</div>
          </div>
        </div>

        {/* Menu */}
        <nav className="flex-1 px-2 pb-2">
          <ul className="space-y-1">
            {items.map((item) => {
              const active = item.id === activeId
              return (
                <li key={item.id}>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => onNavigate?.(item.id)}
                    className={cn(
                      'w-full justify-start gap-3 rounded-lg px-3 py-2 text-slate-700',
                      'hover:bg-slate-50',
                      active &&
                        'bg-primary-600 text-black hover:bg-primary-600 hover:text-black shadow-soft',
                    )}
                  >
                    <span
                      className={cn(
                        'flex h-8 w-8 items-center justify-center rounded-md flex-shrink-0',
                        active
                          ? 'bg-white/15 text-white'
                          : 'bg-primary-50 text-primary-700 ring-1 ring-primary-100',
                      )}
                    >
                      {item.icon}
                    </span>
                    <span className={cn('text-sm font-semibold text-inherit min-w-0', active && 'text-black')}>
                      {item.label}
                    </span>
                  </Button>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Logout */}
        <div className="px-2 py-3">
          <Button
            type="button"
            variant="outline"
            className="w-full justify-center gap-2 border-slate-200 bg-white"
            onClick={onLogout}
          >
            <span className="text-slate-700">⎋</span>
            Logout
          </Button>
        </div>
      </div>
    </aside>
  )
}

