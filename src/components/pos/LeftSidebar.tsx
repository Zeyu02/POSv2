  import PanelShell from './PanelShell'
import { Button } from '../ui/button'

export default function LeftSidebar() {
  return (
    <aside className="hidden md:block">
      <PanelShell title="Categories" subtitle="Browse products">
        <div className="space-y-2">
          {[
            'Drinks',
            'Meals',
            'Desserts',
            'Snacks',
            'Add-ons',
            'Promos',
          ].map((label, idx) => (
            <Button
              key={label}
              variant={idx === 0 ? 'default' : 'outline'}
              className="w-full justify-start"
            >
              {label}
            </Button>
          ))}
        </div>

        <div className="mt-4 rounded-lg border border-slate-200/70 bg-white p-3">
          <p className="text-xs font-medium text-slate-600">Quick actions</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <Button variant="outline" size="sm">
              New
            </Button>
            <Button variant="outline" size="sm">
              Hold
            </Button>
            <Button variant="outline" size="sm">
              Refund
            </Button>
            <Button variant="outline" size="sm">
              Void
            </Button>
          </div>
        </div>
      </PanelShell>
    </aside>
  )
}

