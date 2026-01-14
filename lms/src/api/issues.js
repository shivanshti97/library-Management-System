import { supabase, demoMode } from './supabase'
import { decrementAvailability, incrementAvailability } from './books'

const demoIssues = [
  {
    id: 'i1',
    bookId: 'b1',
    studentId: 's1',
    issuedBy: 't1',
    issuedAt: Date.now() - 86400000 * 3,
    dueAt: Date.now() + 86400000 * 4,
    status: 'issued',
  },
]

export async function listIssues() {
  if (demoMode) return demoIssues
  const { data, error } = await supabase.from('issues').select('*').order('issued_at', { ascending: false })
  if (error) throw error
  // Transform snake_case to camelCase and convert dates
  return (data || []).map(issue => ({
    id: issue.id,
    bookId: issue.book_id,
    studentId: issue.student_id,
    issuedBy: issue.issued_by,
    issuedAt: issue.issued_at ? new Date(issue.issued_at).getTime() : null,
    dueAt: issue.due_at ? new Date(issue.due_at).getTime() : null,
    returnedAt: issue.returned_at ? new Date(issue.returned_at).getTime() : null,
    status: issue.status,
  }))
}

export async function issueBook({ bookId, studentId, dueAt, issuedBy }) {
  if (demoMode) return { id: crypto.randomUUID(), bookId, studentId, dueAt, issuedBy }

  if (!bookId || !studentId || !dueAt || !issuedBy) {
    throw new Error('Missing required fields: bookId, studentId, dueAt, and issuedBy are required')
  }

  try {
    // Decrement availability first
    await decrementAvailability(bookId)

    // Create issue record
    const { data, error } = await supabase
      .from('issues')
      .insert({
        book_id: bookId,
        student_id: studentId,
        issued_by: issuedBy,
        due_at: new Date(dueAt).toISOString(),
        status: 'issued',
      })
      .select()
      .single()

    if (error) {
      // Rollback availability if issue creation fails
      await incrementAvailability(bookId)
      throw new Error(error.message || 'Failed to create issue record')
    }

    return data
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Error issuing book:', err)
    throw err
  }
}

export async function returnBook(issueId, bookId) {
  if (demoMode) return
  
  // Increment availability
  await incrementAvailability(bookId)

  // Update issue status
  const { error } = await supabase
    .from('issues')
    .update({ 
      status: 'returned',
      returned_at: new Date().toISOString(),
    })
    .eq('id', issueId)

  if (error) throw error
}
