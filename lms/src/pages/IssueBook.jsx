import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { issueBook, listIssues } from '../api/issues'
import { listBooks } from '../api/books'
import { listStudents } from '../api/students'
import { useAuth } from '../context/AuthContext'
import { format } from 'date-fns'

export default function IssueBook() {
  const qc = useQueryClient()
  const { user } = useAuth()
  const { data: books = [] } = useQuery({ queryKey: ['books'], queryFn: listBooks })
  const { data: students = [] } = useQuery({ queryKey: ['students'], queryFn: listStudents })
  const { data: issues = [] } = useQuery({ queryKey: ['issues'], queryFn: listIssues })
  const [form, setForm] = useState({ bookId: '', studentId: '', dueAt: '' })
  const [error, setError] = useState('')

  const { mutateAsync, isPending } = useMutation({
    mutationFn: async () => {
      if (!form.bookId || !form.studentId || !form.dueAt) {
        throw new Error('Please fill in all fields')
      }
      if (!user?.id) {
        throw new Error('You must be logged in to issue books')
      }
      return issueBook({
        bookId: form.bookId,
        studentId: form.studentId,
        dueAt: new Date(form.dueAt).getTime(),
        issuedBy: user.id,
      })
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['issues'] })
      qc.invalidateQueries({ queryKey: ['books'] })
      setForm({ bookId: '', studentId: '', dueAt: '' })
      setError('')
    },
    onError: (err) => {
      setError(err.message || 'Failed to issue book')
    },
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-50">Issue Book</h1>
        <p className="text-slate-400">Record new issues and see outstanding ones.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            mutateAsync()
          }}
          className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 space-y-4"
        >
          <h2 className="text-lg font-semibold text-slate-100">New Issue</h2>
          <select
            required
            value={form.bookId}
            onChange={(e) => setForm((f) => ({ ...f, bookId: e.target.value }))}
            className="w-full rounded border border-slate-800 bg-slate-950 px-3 py-2 text-slate-100"
          >
            <option value="">Select book</option>
            {books.map((b) => (
              <option key={b.id} value={b.id}>
                {b.title} ({b.availableCount ?? b.totalCount} available)
              </option>
            ))}
          </select>

          <select
            required
            value={form.studentId}
            onChange={(e) => setForm((f) => ({ ...f, studentId: e.target.value }))}
            className="w-full rounded border border-slate-800 bg-slate-950 px-3 py-2 text-slate-100"
          >
            <option value="">Select student</option>
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.displayName} · {s.dept} {s.year} yr
              </option>
            ))}
          </select>

          <input
            type="date"
            required
            value={form.dueAt}
            onChange={(e) => setForm((f) => ({ ...f, dueAt: e.target.value }))}
            className="w-full rounded border border-slate-800 bg-slate-950 px-3 py-2 text-slate-100"
            min={new Date().toISOString().split('T')[0]}
          />

          {error && <div className="text-sm text-red-300">{error}</div>}

          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-500 disabled:opacity-60"
          >
            {isPending ? 'Issuing…' : 'Issue Book'}
          </button>
        </form>

        <div className="rounded-xl border border-slate-800 bg-slate-900/60">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
            <h2 className="text-lg font-semibold text-slate-100">Outstanding</h2>
            <span className="text-xs uppercase tracking-wide text-slate-500">{issues.length} entries</span>
          </div>
          <div className="divide-y divide-slate-800">
            {issues.length === 0 ? (
              <div className="p-6 text-slate-400">No issues recorded.</div>
            ) : (
              issues.map((issue) => (
                <div key={issue.id} className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-slate-100 font-semibold">Book {issue.bookId}</p>
                    <p className="text-sm text-slate-400">Student {issue.studentId}</p>
                    {issue.dueAt ? <p className="text-xs text-amber-300">Due {format(issue.dueAt, 'PP')}</p> : null}
                  </div>
                  <span className="rounded-full border border-amber-700 bg-amber-900/60 px-3 py-1 text-xs font-semibold text-amber-100">
                    {issue.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

