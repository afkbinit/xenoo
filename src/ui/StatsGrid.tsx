export default function StatsGrid({ items }: { items: { label: string, value: string | number, delta?: number }[] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {items.map((x, i) => (
        <div key={i} className="card p-4">
          <div className="text-sm text-slate-500">{x.label}</div>
          <div className="text-2xl font-bold">{x.value}</div>
          {typeof x.delta === 'number' && (
            <div className={`text-sm ${x.delta >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
              {x.delta >= 0 ? '▲' : '▼'} {Math.abs(x.delta).toFixed(1)}%
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
