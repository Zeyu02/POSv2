import { useMemo, useState } from 'react'
import PanelShell from './PanelShell'
import { Button } from '../ui/button'

type RangeMode = 'today' | 'thisWeek' | 'thisMonth' | 'custom'

type MetricMode = 'sold' | 'profit'

type SoldRow = {
  name: string
  quantity: number
  total: number
}

type ProfitRow = {
  label: string
  value: number
}

function formatMoney(n: number) {
  return `$${n.toFixed(2)}`
}

function safeHtml(s: string) {
  return s.replaceAll('&', '&amp;').replaceAll('<', '<').replaceAll('>', '>')
}

export default function HistoryView() {
  const [rangeMode, setRangeMode] = useState<RangeMode>('today')
  const [metricMode, setMetricMode] = useState<MetricMode>('sold')

  const selectedDateLabel = useMemo(() => {
    if (rangeMode === 'today') return 'Today'
    if (rangeMode === 'thisWeek') return 'This week'
    if (rangeMode === 'thisMonth') return 'This month'
    return 'Selected date'
  }, [rangeMode])

  const soldRows = useMemo<SoldRow[]>(() => {
    const multiplier =
      rangeMode === 'today'
        ? 1
        : rangeMode === 'thisWeek'
          ? 5.4
          : rangeMode === 'thisMonth'
            ? 22
            : 1

    return [
      {
        name: 'Espresso',
        quantity: Math.round(24 * multiplier),
        total: 3.5 * Math.round(24 * multiplier),
      },
      {
        name: 'Latte',
        quantity: Math.round(18 * multiplier),
        total: 4.5 * Math.round(18 * multiplier),
      },
      {
        name: 'Cheeseburger',
        quantity: Math.round(12 * multiplier),
        total: 12.99 * Math.round(12 * multiplier),
      },
      {
        name: 'Margherita Pizza',
        quantity: Math.round(9 * multiplier),
        total: 15.5 * Math.round(9 * multiplier),
      },
    ]
  }, [rangeMode])

  const profitRows = useMemo<ProfitRow[]>(() => {
    const base =
      rangeMode === 'today'
        ? 410.25
        : rangeMode === 'thisWeek'
          ? 410.25 * 6.2
          : rangeMode === 'thisMonth'
            ? 410.25 * 26
            : 487.6

    return [
      { label: 'Total sales', value: base + 1200 },
      {
        label: 'Average per day',
        value: (base + 1200) / (rangeMode === 'today' ? 1 : rangeMode === 'thisWeek' ? 7 : 30),
      },
      { label: 'Top category (mock)', value: (base + 1200) * 0.42 },
    ]
  }, [rangeMode])

  const totals = useMemo(() => {
    const soldTotal = soldRows.reduce((s, r) => s + r.total, 0)
    const totalUnits = soldRows.reduce((s, r) => s + r.quantity, 0)
    return { soldTotal, totalUnits }
  }, [soldRows])

  return (
    <main className="rounded-lg">
      <PanelShell
        title="History / Statistics"
        subtitle="View sold items and sales breakdown by date (UI-only mock data)"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-xs font-medium text-slate-600 mr-1">Date</div>

            <Button
              size="sm"
              variant={rangeMode === 'today' ? 'default' : 'outline'}
              className={rangeMode === 'today' ? 'shadow-soft' : ''}
              onClick={() => setRangeMode('today')}
            >
              Today
            </Button>

            <Button
              size="sm"
              variant={rangeMode === 'thisWeek' ? 'default' : 'outline'}
              className={rangeMode === 'thisWeek' ? 'shadow-soft' : ''}
              onClick={() => setRangeMode('thisWeek')}
            >
              This week
            </Button>

            <Button
              size="sm"
              variant={rangeMode === 'thisMonth' ? 'default' : 'outline'}
              className={rangeMode === 'thisMonth' ? 'shadow-soft' : ''}
              onClick={() => setRangeMode('thisMonth')}
            >
              This month
            </Button>

            <Button
              size="sm"
              variant={rangeMode === 'custom' ? 'default' : 'outline'}
              className={rangeMode === 'custom' ? 'shadow-soft' : ''}
              onClick={() => setRangeMode('custom')}
            >
              Calendar
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="text-xs font-medium text-slate-600 mr-1">Show</div>

            <Button
              size="sm"
              variant={metricMode === 'sold' ? 'default' : 'outline'}
              onClick={() => setMetricMode('sold')}
            >
              Sold items
            </Button>

            <Button
              size="sm"
              variant={metricMode === 'profit' ? 'default' : 'outline'}
              onClick={() => setMetricMode('profit')}
            >
              Profit
            </Button>
          </div>
        </div>

        {rangeMode === 'custom' ? (
          <div className="mt-4 rounded-lg border border-slate-200/70 bg-white/50 p-3">
            <div className="text-xs text-slate-600 font-medium mb-2">Pick a day</div>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <input
                type="date"
                className="h-10 w-full rounded-lg border border-slate-200/70 bg-white px-3 text-sm shadow-sm focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200"
                onChange={() => {
                  // UI-only placeholder
                }}
              />
              <Button variant="outline" className="sm:w-auto" onClick={() => {}}>
                Apply
              </Button>
            </div>
            <div className="mt-2 text-xs text-slate-500">
              This is UI-only right now. It will display mock data for the selected mode.
            </div>
          </div>
        ) : null}

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="rounded-lg border border-slate-200/70 bg-white/60 p-3">
            <div className="flex items-center justify-between">
              <div className="text-xs font-medium text-slate-600">Selected date</div>
              <div className="text-xs text-slate-500">{selectedDateLabel}</div>
            </div>

            <div className="mt-2 flex items-center justify-between">
              <div className="text-sm font-semibold text-slate-700">Total units</div>
              <div className="text-sm font-extrabold text-primary-700">{totals.totalUnits}</div>
            </div>

            <div className="mt-2 flex items-center justify-between">
              <div className="text-sm font-semibold text-slate-700">Total sales (mock)</div>
              <div className="text-sm font-extrabold text-primary-700">{formatMoney(totals.soldTotal)}</div>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200/70 bg-white/60 p-3">
            <div className="text-xs font-medium text-slate-600">Metric</div>
            <div className="mt-2 text-sm font-semibold text-slate-900">
              {metricMode === 'sold' ? 'Sold items breakdown' : 'Sales breakdown'}
            </div>
            <div className="mt-1 text-xs text-slate-500">
              {metricMode === 'sold'
                ? 'Shows what items were sold for the selected date range.'
                : 'Sales-only breakdown for the selected date range.'}
            </div>
          </div>
        </div>

        <div className="mt-4 rounded-lg border border-slate-200/70 bg-white/50 p-3">
          {metricMode === 'sold' ? (
            <>
              <div className="text-xs font-medium text-slate-600 mb-3">Sold items</div>
              <div className="space-y-2">
                {soldRows.map((r) => (
                  <div
                    key={r.name}
                    className="flex items-center justify-between gap-3 rounded-md border border-slate-200/70 bg-white/60 px-3 py-2"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-slate-900">{r.name}</div>
                      <div className="text-xs text-slate-500">Qty {r.quantity}</div>
                    </div>
                    <div className="text-sm font-semibold text-slate-900">{formatMoney(r.total)}</div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="text-xs font-medium text-slate-600 mb-3">Sales</div>
              <div className="space-y-2">
                {profitRows.map((r) => (
                  <div
                    key={r.label}
                    className="flex items-center justify-between gap-3 rounded-md border border-slate-200/70 bg-white/60 px-3 py-2"
                  >
                    <div className="text-sm font-semibold text-slate-700">{r.label}</div>
                    <div className="text-sm font-extrabold text-primary-700">{formatMoney(r.value)}</div>
                  </div>
                ))}
              </div>

              <div className="mt-3 text-xs text-slate-500">Sales are mocked for now (UI layout only).</div>
            </>
          )}
        </div>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-end">
          <Button
            onClick={() => {
              const title = `History / Statistics - ${selectedDateLabel}`

              const win = window.open('', '_blank')
              if (!win) return

              const rowsHtml =
                metricMode === 'sold'
                  ? soldRows
                      .map(
                        (r) =>
                          `<tr>` +
                          `<td style="padding:8px 10px;border-top:1px solid #e5e7eb;">${safeHtml(r.name)}</td>` +
                          `<td style="padding:8px 10px;border-top:1px solid #e5e7eb;text-align:right;">${r.quantity}</td>` +
                          `<td style="padding:8px 10px;border-top:1px solid #e5e7eb;text-align:right;">${safeHtml(formatMoney(r.total))}</td>` +
                          `</tr>`,
                      )
                      .join('')
                  : profitRows
                      .map(
                        (r) =>
                          `<tr>` +
                          `<td style="padding:8px 10px;border-top:1px solid #e5e7eb;">${safeHtml(r.label)}</td>` +
                          `<td style="padding:8px 10px;border-top:1px solid #e5e7eb;text-align:right;">${safeHtml(formatMoney(r.value))}</td>` +
                          `</tr>`,
                      )
                      .join('')

              const headerTotal = formatMoney(totals.soldTotal)

              win.document.write(
                `<!doctype html><html><head><title>${safeHtml(title)}</title>` +
                  `<meta name="viewport" content="width=device-width, initial-scale=1" />` +
                  `<style>` +
                  `body{font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial; padding:24px; color:#0f172a;}` +
                  `h1{font-size:18px;margin:0 0 10px;}` +
                  `.meta{font-size:12px;color:#64748b;line-height:1.4;}` +
                  `table{width:100%; border-collapse:collapse; margin-top:14px;}` +
                  `th{font-size:12px; color:#475569; text-align:left; padding:8px 10px; border-bottom:1px solid #e5e7eb;}` +
                  `.right{text-align:right;}` +
                  `.totals{margin-top:14px; display:flex; gap:14px;}` +
                  `.box{flex:1; border:1px solid #e5e7eb; border-radius:12px; padding:12px 14px;}` +
                  `.k{font-size:12px; color:#64748b;}` +
                  `.v{margin-top:6px; font-size:14px; font-weight:700;}` +
                  `</style>` +
                  `</head><body>`,
              )

              win.document.write(
                `<h1>${safeHtml(title)}</h1>` +
                  `<div class="meta">Range: ${safeHtml(rangeMode)} &nbsp;•&nbsp; View: ${safeHtml(metricMode)}</div>` +
                  `<div class="meta">Store: GreenPOS Market</div>`,
              )

              win.document.write('<table>')
              win.document.write(
                metricMode === 'sold'
                  ? '<thead><tr><th>Item</th><th class="right">Qty</th><th class="right">Sales</th></tr></thead>'
                  : '<thead><tr><th>Category</th><th class="right">Sales</th></tr></thead>',
              )
              win.document.write(`<tbody>${rowsHtml}</tbody>`) 
              win.document.write('</table>')

              win.document.write(
                `<div class="totals">` +
                  `<div class="box"><div class="k">Total units</div><div class="v">${totals.totalUnits}</div></div>` +
                  `<div class="box"><div class="k">Total sales (mock)</div><div class="v">${safeHtml(headerTotal)}</div></div>` +
                  `</div>`,
              )

              win.document.write('</body></html>')
              win.document.close()
              win.focus()
              win.print()
            }}
          >
            Print
          </Button>
        </div>
      </PanelShell>
    </main>
  )
}

