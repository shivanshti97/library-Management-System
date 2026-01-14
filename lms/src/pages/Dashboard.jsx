import { useQuery } from '@tanstack/react-query'
import { listBooks } from '../api/books'
import { listIssues } from '../api/issues'
import StatCard from '../components/StatCard'
import { listStudents } from '../api/students'
import { format } from 'date-fns'

export default function Dashboard() {
  const { data: books = [] } = useQuery({ queryKey: ['books'], queryFn: listBooks })
  const { data: issues = [] } = useQuery({ queryKey: ['issues'], queryFn: listIssues })
  const { data: students = [] } = useQuery({ queryKey: ['students'], queryFn: listStudents })

  const issuedCount = issues.filter((i) => i.status !== 'returned').length
  const overdueCount = issues.filter((i) => i.dueAt && i.dueAt < Date.now()).length

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-50">Dashboard</h1>
        <p className="text-slate-400">Overview of books, issues, students, and overdue returns.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Books" value={books.length} description="Total in catalog" />
        <StatCard title="Issued" value={issuedCount} description="Currently checked out" />
        <StatCard title="Overdue" value={overdueCount} description="Past due date" />
        <StatCard title="Students" value={students.length} description="Active profiles" />
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-100">Recent Issues</h2>
          <span className="text-xs uppercase tracking-wide text-slate-500">latest 5</span>
        </div>
        <div className="mt-4 divide-y divide-slate-800">
          {issues.slice(0, 5).map((issue) => (
            <div key={issue.id} className="flex items-center justify-between py-3">
              <div>
                <p className="text-sm text-slate-200">
                  Book <span className="font-medium text-sky-300">{issue.bookId}</span> → Student{' '}
                  <span className="font-medium text-sky-300">{issue.studentId}</span>
                </p>
                <p className="text-xs text-slate-500">Issued: {format(issue.issuedAt ?? Date.now(), 'PP')}</p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  issue.status === 'returned'
                    ? 'bg-emerald-900/60 text-emerald-200 border border-emerald-700'
                    : 'bg-amber-900/60 text-amber-200 border border-amber-700'
                }`}
              >
                {issue.status}
              </span>
            </div>
          ))}
          {issues.length === 0 ? <div className="py-6 text-center text-slate-500">No issues yet.</div> : null}
        </div>
      </div>
    </div>
  )
}

