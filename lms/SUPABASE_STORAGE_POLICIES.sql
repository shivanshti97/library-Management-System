-- Supabase Storage Policies for book-pdfs bucket
-- Run this in Supabase SQL Editor

-- Policy 1: Allow authenticated users to read files
CREATE POLICY "Allow authenticated read"
ON storage.objects FOR SELECT
TO authenticated
USING (bucket_id = 'book-pdfs');

-- Policy 2: Allow admins/teachers to upload files
CREATE POLICY "Allow admin/teacher upload"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'book-pdfs' AND
  (auth.jwt() ->> 'role') IN ('admin', 'teacher')
);

-- Policy 3: Allow admins/teachers to update files
CREATE POLICY "Allow admin/teacher update"
ON storage.objects FOR UPDATE
TO authenticated
USING (
  bucket_id = 'book-pdfs' AND
  (auth.jwt() ->> 'role') IN ('admin', 'teacher')
);

-- Policy 4: Allow admins/teachers to delete files
CREATE POLICY "Allow admin/teacher delete"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'book-pdfs' AND
  (auth.jwt() ->> 'role') IN ('admin', 'teacher')
);

-- Note: If you want to allow all authenticated users to upload (without role check),
-- use this simpler version for Policy 2:
-- CREATE POLICY "Allow authenticated upload"
-- ON storage.objects FOR INSERT
-- TO authenticated
-- WITH CHECK (bucket_id = 'book-pdfs');

