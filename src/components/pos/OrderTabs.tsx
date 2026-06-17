import { Button } from '../ui/button'

type OrderTab = {
  id: string
  label: string
  isSaved: boolean
}

export default function OrderTabs({
  orders,
  activeId,
  onSelect,
  onNew,
}: {
  orders: OrderTab[]
  activeId: string
  onSelect: (id: string) => void
  onNew: () => void
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div className="text-xs font-medium text-slate-600">Orders</div>
        <Button
          size="sm"
          variant="outline"
          className="h-8 rounded-full border-primary-200 bg-white/60 text-primary-700 hover:bg-white"
          onClick={onNew}
        >
          + New
        </Button>
      </div>

      <div className="flex flex-wrap gap-2">
        {orders.map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => onSelect(o.id)}
            className={
              o.id === activeId
                ? 'rounded-full border-2 border-primary-500 bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-800'
                : 'rounded-full border border-slate-200 bg-white/60 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-white'
            }
          >
            {o.label}
            {o.isSaved ? (
              <span className="ml-1 text-[10px] font-bold text-primary-700">•</span>
            ) : null}
          </button>
        ))}
      </div>
    </div>
  )
}

