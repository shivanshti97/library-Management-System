export default function StatCard({ title, value, description }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 shadow-sm">
      <div className="text-sm uppercase tracking-wide text-slate-400">{title}</div>
      <div className="mt-2 text-2xl font-semibold text-slate-100">{value}</div>
      {description ? <div className="mt-1 text-sm text-slate-400">{description}</div> : null}
    </div>
  )
}

