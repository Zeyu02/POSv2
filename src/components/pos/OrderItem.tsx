export type OrderItemTag = {
  id: string
  label: string
}

export default function OrderItem({
  category,
  name,
  price,
  tags = [],
}: {
  category: 'Appetizer' | 'Main Course' | 'Dessert'
  name: string
  price: string
  tags?: OrderItemTag[]
}) {
  return (
    <div className="rounded-md border border-slate-200/70 bg-white/60 px-2 py-1.5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[11px] font-medium text-slate-500">
            {category}
          </div>
          <div className="truncate text-sm font-semibold text-slate-900">
            {name}
          </div>

          {tags.length ? (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {tags.map((t) => (
                <span
                  key={t.id}
                  className="inline-flex max-w-full items-center rounded-full bg-primary-50 px-2 py-0.5 text-[10px] font-medium text-primary-700 ring-1 ring-primary-200"
                >
                  {t.label}
                </span>
              ))}
            </div>
          ) : null}
        </div>

        <div className="flex-none text-sm font-semibold text-slate-900">
          {price}
        </div>
      </div>
    </div>
  )
}

