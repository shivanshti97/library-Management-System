-- Fix: Drop existing policies and recreate them
-- Run this if you get "already exists" errors

-- Drop all existing policies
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

-- Now recreate the policies
CREATE POLICY "Anyone can read books" ON books FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Admins and teachers can insert books" ON books FOR INSERT WITH CHECK (auth.jwt() ->> 'role' IN ('admin', 'teacher'));
CREATE POLICY "Admins and teachers can update books" ON books FOR UPDATE USING (auth.jwt() ->> 'role' IN ('admin', 'teacher'));
CREATE POLICY "Admins and teachers can delete books" ON books FOR DELETE USING (auth.jwt() ->> 'role' IN ('admin', 'teacher'));

CREATE POLICY "Anyone can read students" ON students FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Admins and teachers can manage students" ON students FOR ALL USING (auth.jwt() ->> 'role' IN ('admin', 'teacher'));

CREATE POLICY "Users can read their own issues" ON issues FOR SELECT USING (auth.uid()::text = student_id OR auth.jwt() ->> 'role' IN ('admin', 'teacher'));
CREATE POLICY "Admins and teachers can manage issues" ON issues FOR ALL USING (auth.jwt() ->> 'role' IN ('admin', 'teacher'));

CREATE POLICY "Anyone can read departments" ON departments FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Admins can manage departments" ON departments FOR ALL USING (auth.jwt() ->> 'role' = 'admin');

