import { useQuery } from '@tanstack/react-query'
import { listStudents } from '../api/students'

export default function Students() {
  const { data: students = [], isLoading } = useQuery({ queryKey: ['students'], queryFn: listStudents })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-50">Students</h1>
        <p className="text-slate-400">Student directory with department, course, and year.</p>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-900/60">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
          <h2 className="text-lg font-semibold text-slate-100">Directory</h2>
          <span className="text-xs uppercase tracking-wide text-slate-500">{students.length} students</span>
        </div>
        <div className="divide-y divide-slate-800">
          {isLoading ? (
            <div className="p-6 text-slate-400">Loading…</div>
          ) : students.length === 0 ? (
            <div className="p-6 text-slate-400">No students yet.</div>
          ) : (
            students.map((s) => (
              <div key={s.id} className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-slate-100 font-semibold">{s.displayName}</p>
                  <p className="text-sm text-slate-400">
                    {s.dept} · {s.course} · Year {s.year}
                  </p>
                  <p className="text-xs text-slate-500">{s.email}</p>
                </div>
                <span className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300">ID: {s.id}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

