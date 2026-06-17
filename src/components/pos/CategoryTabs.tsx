import { Button } from '../ui/button'

export type CategoryTab = {
  id: string
  label: string
}

export default function CategoryTabs({
  activeId = 'food',
  tabs = [
    { id: 'bar', label: 'Bar' },
    { id: 'food', label: 'Food' },
    { id: 'wine', label: 'Wine' },
    { id: 'soup', label: 'Soup' },
    { id: 'pizzas', label: 'Pizzas' },
    { id: 'fish', label: 'Fish' },
     { id: 'dog', label: 'Dog' },
  ],
  onChange,
}: {
  activeId?: string
  tabs?: CategoryTab[]
  onChange?: (id: string) => void
}) {
  return (
    <div className="overflow-x-auto">
      <div className="flex w-max items-center gap-2 pb-1">
        {tabs.map((tab) => {
          const isActive = tab.id === activeId
          return (
            <Button
  key={tab.id}
  variant={isActive ? 'default' : 'outline'}
  size="sm"
  onClick={() => onChange?.(tab.id)}
  className={
    isActive
      ? 'bg-primary-600 text-white shadow-soft hover:bg-primary-700'
      : 'bg-white/70 hover:bg-white'
  }
>
  {tab.label}
</Button>
          )
        })}
      </div>
    </div>
  )
}

