import { useQuery } from '@tanstack/react-query'
import { listIssues } from '../api/issues'
import { formatDistanceToNow } from 'date-fns'

export default function Returns() {
  const { data: issues = [] } = useQuery({ queryKey: ['issues'], queryFn: listIssues })
  const outstanding = issues.filter((i) => i.status !== 'returned')

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-50">Returns & Overdue</h1>
        <p className="text-slate-400">Track items not yet returned and their due dates.</p>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-900/60">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
          <h2 className="text-lg font-semibold text-slate-100">Pending Returns</h2>
          <span className="text-xs uppercase tracking-wide text-slate-500">{outstanding.length} items</span>
        </div>
        <div className="divide-y divide-slate-800">
          {outstanding.length === 0 ? (
            <div className="p-6 text-slate-400">All caught up!</div>
          ) : (
            outstanding.map((issue) => {
              const overdue = issue.dueAt && issue.dueAt < Date.now()
              return (
                <div key={issue.id} className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-slate-100 font-semibold">Book {issue.bookId}</p>
                    <p className="text-sm text-slate-400">Student {issue.studentId}</p>
                    {issue.dueAt ? (
                      <p className={`text-xs ${overdue ? 'text-red-300' : 'text-amber-200'}`}>
                        {overdue ? 'Overdue' : 'Due'} {formatDistanceToNow(issue.dueAt, { addSuffix: true })}
                      </p>
                    ) : null}
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      overdue ? 'border-red-700 bg-red-900/60 text-red-100' : 'border-amber-700 bg-amber-900/60 text-amber-100'
                    }`}
                  >
                    {overdue ? 'Overdue' : 'Issued'}
                  </span>
                </div>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}

