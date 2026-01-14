-- Supabase Database Tables and Policies
-- Run this in Supabase SQL Editor
-- If you get "already exists" errors, run the DROP statements first, then run the CREATE statements

-- Drop existing policies if they exist (run this first if you get "already exists" errors)
DROP POLICY IF EXISTS "Anyone can read books" ON books;
DROP POLICY IF EXISTS "Admins and teachers can insert books" ON books;
DROP POLICY IF EXISTS "Admins and teachers can update books" ON books;
DROP POLICY IF EXISTS "Admins and teachers can delete books" ON books;
DROP POLICY IF EXISTS "Anyone can read students" ON students;
DROP POLICY IF EXISTS "Admins and teachers can manage students" ON students;
DROP POLICY IF EXISTS "Users can read their own issues" ON issues;
DROP POLICY IF EXISTS "Admins and teachers can manage issues" ON issues;
DROP POLICY IF EXISTS "Anyone can read departments" ON departments;
DROP POLICY IF EXISTS "Admins can manage departments" ON departments;

-- Drop existing tables if they exist (optional - only if you want to start fresh)
-- DROP TABLE IF EXISTS issues CASCADE;
-- DROP TABLE IF EXISTS books CASCADE;
-- DROP TABLE IF EXISTS students CASCADE;
-- DROP TABLE IF EXISTS departments CASCADE;

-- Create books table
CREATE TABLE IF NOT EXISTS books (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  category TEXT,
  type TEXT DEFAULT 'Printed',
  total_count INTEGER DEFAULT 1,
  available_count INTEGER DEFAULT 1,
  pdf_url TEXT DEFAULT '',
  cover_image_url TEXT DEFAULT '',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create students table
CREATE TABLE IF NOT EXISTS students (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  display_name TEXT NOT NULL,
  email TEXT NOT NULL,
  dept TEXT,
  course TEXT,
  year TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create issues table
CREATE TABLE IF NOT EXISTS issues (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  book_id UUID REFERENCES books(id) ON DELETE CASCADE,
  student_id TEXT NOT NULL,
  issued_by TEXT NOT NULL,
  issued_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  due_at TIMESTAMP WITH TIME ZONE NOT NULL,
  returned_at TIMESTAMP WITH TIME ZONE,
  status TEXT DEFAULT 'issued',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create departments table (optional)
CREATE TABLE IF NOT EXISTS departments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  code TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE books ENABLE ROW LEVEL SECURITY;
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE issues ENABLE ROW LEVEL SECURITY;
ALTER TABLE departments ENABLE ROW LEVEL SECURITY;

-- Create policies for books
CREATE POLICY "Anyone can read books" ON books FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Admins and teachers can insert books" ON books FOR INSERT WITH CHECK (auth.jwt() ->> 'role' IN ('admin', 'teacher'));
CREATE POLICY "Admins and teachers can update books" ON books FOR UPDATE USING (auth.jwt() ->> 'role' IN ('admin', 'teacher'));
CREATE POLICY "Admins and teachers can delete books" ON books FOR DELETE USING (auth.jwt() ->> 'role' IN ('admin', 'teacher'));

-- Create policies for students
CREATE POLICY "Anyone can read students" ON students FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Admins and teachers can manage students" ON students FOR ALL USING (auth.jwt() ->> 'role' IN ('admin', 'teacher'));

-- Create policies for issues
CREATE POLICY "Users can read their own issues" ON issues FOR SELECT USING (auth.uid()::text = student_id OR auth.jwt() ->> 'role' IN ('admin', 'teacher'));
CREATE POLICY "Admins and teachers can manage issues" ON issues FOR ALL USING (auth.jwt() ->> 'role' IN ('admin', 'teacher'));

-- Create policies for departments
CREATE POLICY "Anyone can read departments" ON departments FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Admins can manage departments" ON departments FOR ALL USING (auth.jwt() ->> 'role' = 'admin');

