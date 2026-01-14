-- Add default student to the library
-- Run this in Supabase SQL Editor
-- Update the values below with your information

-- First, make sure email column can be unique (optional, but recommended)
-- ALTER TABLE students ADD CONSTRAINT students_email_unique UNIQUE (email);

-- Add default student (replace with your information)
INSERT INTO students (display_name, email, dept, course, year) 
VALUES 
('Your Name', 'your-email@example.com', 'CSE', 'B.Tech', '3')
ON CONFLICT DO NOTHING;

-- Instructions:
-- 1. Replace 'Your Name' with your actual name
-- 2. Replace 'your-email@example.com' with the email you used to sign up
-- 3. Update dept (CSE, ECE, ME, etc.), course (B.Tech, M.Tech, etc.), and year (1, 2, 3, 4) as needed

-- Example:
-- INSERT INTO students (display_name, email, dept, course, year) 
-- VALUES 
-- ('John Doe', 'john.doe@example.com', 'CSE', 'B.Tech', '3')
-- ON CONFLICT DO NOTHING;
