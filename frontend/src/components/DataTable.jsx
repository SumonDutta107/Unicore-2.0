const widths = [40, 55, 70, 45, 65, 30]

function SkeletonRow({ cols }) {
  return (
    <tr>
      {Array.from({ length: cols }).map((_, i) => (
        <td key={i} className="table-td">
          <div
            className="h-3 bg-slate-100 rounded-full animate-pulse"
            style={{ width: `${widths[i % widths.length]}%` }}
          />
        </td>
      ))}
    </tr>
  )
}

export default function DataTable({ columns, data, loading }) {
  if (loading) {
    return (
      <div className="overflow-x-auto rounded-xl border border-slate-100 shadow-card">
        <table className="w-full">
          <thead className="bg-slate-50/80 border-b border-slate-100">
            <tr>
              {columns.map(col => (
                <th key={col.key} className="table-th">{col.label}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 bg-white">
            {[...Array(6)].map((_, i) => (
              <SkeletonRow key={i} cols={columns.length} />
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  if (!data || data.length === 0) {
    return (
      <div className="rounded-xl border border-slate-100 bg-white shadow-card">
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-12 h-12 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center mb-3">
            <svg className="w-5 h-5 text-slate-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.35-4.35"/>
            </svg>
          </div>
          <p className="text-sm font-medium text-slate-500">No records found</p>
          <p className="text-xs text-slate-400 mt-1">Add your first entry to get started</p>
        </div>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-100 shadow-card">
      <table className="w-full">
        <thead className="bg-slate-50/80 border-b border-slate-100">
          <tr>
            {columns.map(col => (
              <th key={col.key} className="table-th">{col.label}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50 bg-white">
          {data.map((row, i) => (
            <tr key={i} className="hover:bg-slate-50/70 transition-colors duration-100">
              {columns.map(col => (
                <td key={col.key} className="table-td">
                  {col.render ? col.render(row) : (row[col.key] ?? '—')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
