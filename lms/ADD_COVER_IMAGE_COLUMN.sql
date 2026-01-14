-- Add cover_image_url column to books table
-- Run this in Supabase SQL Editor if you haven't already

ALTER TABLE books 
ADD COLUMN IF NOT EXISTS cover_image_url TEXT DEFAULT '';

-- This column will store the URL of the book cover image
-- Images can be uploaded to Supabase Storage in the 'book-pdfs' bucket

