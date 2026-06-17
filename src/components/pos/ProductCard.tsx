import { Button } from '../ui/button'

export default function ProductCard({
  name,
  price,
  imageSrc,
  onAddLabel = 'Add',
  onAdd,
  onAdded,
}: {
  name: string
  price: string
  imageSrc: string
  onAddLabel?: string
  onAdd?: () => void
  onAdded?: () => void
}) {


  return (
    <div
      className="group rounded-lg border border-slate-200/70 bg-white/70 p-3 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-soft"
    >

      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="truncate text-base font-semibold text-slate-900">
            {name}
          </div>
          <div className="mt-1 text-xs text-slate-500">SKU-001</div>
        </div>
        <div className="h-14 w-14 flex-none overflow-hidden rounded-md bg-primary-100 shadow-sm">
          <img
            src={imageSrc}
            alt={name}
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="text-sm font-semibold text-slate-900">{price}</div>

        <Button
          size="sm"
          className="bg-primary-600 text-white shadow-sm transition-transform duration-150 group-hover:scale-[1.03] hover:bg-primary-700"
          aria-label={`${onAddLabel}: ${name}`}
        onClick={() => {
              onAdd?.()
              onAdded?.()
            }}
        >
          <span className="inline-flex items-center gap-2">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 5V19"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M5 12H19"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            {onAddLabel}
          </span>
        </Button>
      </div>
    </div>
  )
}

