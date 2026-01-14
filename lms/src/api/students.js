import { supabase, demoMode } from './supabase'

const demoStudents = [
  { id: 's1', displayName: 'Aisha Khan', dept: 'CSE', course: 'B.Tech', year: '3', email: 'aisha@example.com' },
  { id: 's2', displayName: 'Ravi Verma', dept: 'ECE', course: 'B.Tech', year: '2', email: 'ravi@example.com' },
]

export async function listStudents() {
  if (demoMode) return demoStudents
  const { data, error } = await supabase.from('students').select('*').order('display_name')
  if (error) throw error
  // Transform snake_case to camelCase
  return (data || []).map((student) => ({
    id: student.id,
    displayName: student.display_name,
    email: student.email,
    dept: student.dept,
    course: student.course,
    year: student.year,
  }))
}

export async function createStudent(studentData) {
  if (demoMode) return { id: crypto.randomUUID(), ...studentData }
  const { data, error } = await supabase
    .from('students')
    .insert({
      display_name: studentData.displayName,
      email: studentData.email,
      dept: studentData.dept || '',
      course: studentData.course || '',
      year: studentData.year || '',
    })
    .select()
    .single()
  if (error) throw error
  return {
    id: data.id,
    displayName: data.display_name,
    email: data.email,
    dept: data.dept,
    course: data.course,
    year: data.year,
  }
}
