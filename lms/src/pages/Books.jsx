import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createBook, listBooks } from '../api/books'
import { supabase, demoMode } from '../api/supabase'

export default function Books() {
  const qc = useQueryClient()
  const { data: books = [], isLoading } = useQuery({ queryKey: ['books'], queryFn: listBooks })
  const [form, setForm] = useState({ title: '', author: '', category: '', type: 'Printed', totalCount: 1 })
  const [pdfFile, setPdfFile] = useState(null)
  const [coverImageFile, setCoverImageFile] = useState(null)

  const { mutateAsync, isPending } = useMutation({
    mutationFn: () => createBook({ ...form, totalCount: Number(form.totalCount) }, pdfFile, coverImageFile),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['books'] })
      setForm({ title: '', author: '', category: '', type: 'Printed', totalCount: 1 })
      setPdfFile(null)
      setCoverImageFile(null)
    },
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    await mutateAsync()
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-50">Books Library</h1>
        <p className="text-slate-400">Browse our collection of books with PDFs and cover images.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        <form onSubmit={handleSubmit} className="lg:col-span-1 rounded-xl border border-slate-800 bg-slate-900/60 p-5 space-y-4">
          <h2 className="text-lg font-semibold text-slate-100">Add New Book</h2>
          <input
            required
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            placeholder="Title"
            className="w-full rounded border border-slate-800 bg-slate-950 px-3 py-2 text-slate-100"
          />
          <input
            required
            value={form.author}
            onChange={(e) => setForm((f) => ({ ...f, author: e.target.value }))}
            placeholder="Author"
            className="w-full rounded border border-slate-800 bg-slate-950 px-3 py-2 text-slate-100"
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
              placeholder="Category"
              className="rounded border border-slate-800 bg-slate-950 px-3 py-2 text-slate-100"
            />
            <select
              value={form.type}
              onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}
              className="rounded border border-slate-800 bg-slate-950 px-3 py-2 text-slate-100"
            >
              <option>Printed</option>
              <option>PDF</option>
            </select>
          </div>
          <input
            type="number"
            min={1}
            value={form.totalCount}
            onChange={(e) => setForm((f) => ({ ...f, totalCount: e.target.value }))}
            placeholder="Total copies"
            className="w-full rounded border border-slate-800 bg-slate-950 px-3 py-2 text-slate-100"
          />
          <div className="space-y-2">
            <label className="text-xs text-slate-400">Cover Image (optional)</label>
            <input 
              type="file" 
              accept="image/*" 
              onChange={(e) => setCoverImageFile(e.target.files?.[0] ?? null)} 
              className="w-full text-sm text-slate-300"
              disabled={demoMode || !supabase}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs text-slate-400">PDF File (optional)</label>
            <input 
              type="file" 
              accept="application/pdf" 
              onChange={(e) => setPdfFile(e.target.files?.[0] ?? null)} 
              className="w-full text-sm text-slate-300"
              disabled={demoMode || !supabase}
            />
          </div>
          {demoMode && (
            <div className="rounded border border-amber-800 bg-amber-900/20 p-3 text-xs text-amber-300">
              <p className="font-semibold">⚠️ Demo Mode</p>
              <p className="mt-1">File uploads disabled. Configure Supabase to enable.</p>
            </div>
          )}
          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-500 disabled:opacity-60"
          >
            {isPending ? 'Saving…' : 'Add Book'}
          </button>
        </form>

        <div className="lg:col-span-3">
          {isLoading ? (
            <div className="p-6 text-slate-400 text-center">Loading books...</div>
          ) : books.length === 0 ? (
            <div className="p-6 text-slate-400 text-center">No books yet. Add your first book!</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {books.map((book) => (
                <div
                  key={book.id}
                  className="group rounded-xl border border-slate-800 bg-slate-900/60 overflow-hidden hover:border-sky-500/50 transition-all duration-200 hover:shadow-lg hover:shadow-sky-500/10"
                >
                  {/* Book Cover Image */}
                  <div className="relative h-64 bg-gradient-to-br from-slate-800 to-slate-900 overflow-hidden">
                    {book.coverImageUrl ? (
                      <img
                        src={book.coverImageUrl}
                        alt={book.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                        onError={(e) => {
                          e.target.style.display = 'none'
                          e.target.nextSibling.style.display = 'flex'
                        }}
                      />
                    ) : null}
                    <div
                      className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br from-slate-700 to-slate-800 ${
                        book.coverImageUrl ? 'hidden' : ''
                      }`}
                    >
                      <div className="text-center p-4">
                        <div className="text-4xl mb-2">📚</div>
                        <p className="text-xs text-slate-400 font-semibold">{book.title}</p>
                      </div>
                    </div>
                    {/* Availability Badge */}
                    <div className="absolute top-2 right-2">
                      <span
                        className={`rounded-full px-2 py-1 text-xs font-semibold ${
                          (book.availableCount ?? 0) > 0
                            ? 'bg-emerald-900/80 text-emerald-200 border border-emerald-700'
                            : 'bg-red-900/80 text-red-200 border border-red-700'
                        }`}
                      >
                        {book.availableCount ?? 0}/{book.totalCount ?? '-'} available
                      </span>
                    </div>
                    {/* Type Badge */}
                    <div className="absolute top-2 left-2">
                      <span className="rounded-full bg-slate-900/80 text-slate-300 px-2 py-1 text-xs font-semibold border border-slate-700">
                        {book.type}
                      </span>
                    </div>
                  </div>

                  {/* Book Info */}
                  <div className="p-4 space-y-2">
                    <h3 className="text-lg font-bold text-slate-100 line-clamp-2 group-hover:text-sky-300 transition-colors">
                      {book.title}
                    </h3>
                    <p className="text-sm text-slate-400">by {book.author}</p>
                    {book.category && (
                      <p className="text-xs text-slate-500 uppercase tracking-wide">{book.category}</p>
                    )}
                    
                    {/* Actions */}
                    <div className="flex items-center gap-2 pt-2">
                      {book.pdfUrl ? (
                        <a
                          href={book.pdfUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 rounded bg-sky-600 px-3 py-2 text-xs font-semibold text-white text-center transition hover:bg-sky-500"
                        >
                          📄 Read PDF
                        </a>
                      ) : (
                        <span className="flex-1 rounded bg-slate-800 px-3 py-2 text-xs font-semibold text-slate-500 text-center">
                          No PDF
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
