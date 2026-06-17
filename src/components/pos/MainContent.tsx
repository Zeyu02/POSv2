import { useEffect, useMemo, useState } from 'react'

import PanelShell from './PanelShell'
import { Button } from '../ui/button'
import CategoryTabs from './CategoryTabs'
import ProductGrid from './ProductGrid'

export default function MainContent({
  onAddToCart,
}: {
  onAddToCart: (productId: string) => void
}) {
  const [activeCategory, setActiveCategory] = useState<string>('all')

  const [search, setSearch] = useState<string>('')

  // Connect Header search -> ProductGrid filtering via a DOM event.
  // (Avoids prop drilling + keeps layout/UI-only.)
  if (typeof window !== 'undefined') {
    // no-op: handler is registered in useEffect below
  }

useEffect(() => {
    const onSearch = (event: Event) => {
      const ce = event as CustomEvent<{ value: string }>
      setSearch(ce.detail.value)
    }

    document.addEventListener('pos:search', onSearch as EventListener)
    return () => document.removeEventListener('pos:search', onSearch as EventListener)
  }, [])

  return (

    <main className="rounded-lg">
      <PanelShell title="Products" subtitle="Select items to add to the order">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <div className="text-xs font-medium text-slate-600">Filter</div>
            <Button
              variant="outline"
              size="sm"
              className={activeCategory === 'all' ? 'border-primary-300' : ''}
              onClick={() => setActiveCategory('all')}
            >
              All
            </Button>
            <Button
              variant="outline"
              size="sm"
              className={activeCategory === 'popular' ? 'border-primary-300' : ''}
              onClick={() => setActiveCategory('popular')}
            >
              Popular
            </Button>
          </div>

          {/* Search input moved to the Header to avoid duplicate search bars */}
        </div>


        <div className="mt-4 rounded-lg border border-slate-200/70 bg-white/50 p-2">
          <CategoryTabs
            activeId={activeCategory}
            onChange={setActiveCategory}
          />
        </div>

        <div className="mt-4">
          <ProductGrid
            onAddToCart={onAddToCart}
            activeCategory={activeCategory}
            search={search}
          />
        </div>

      </PanelShell>
    </main>
  )
}





