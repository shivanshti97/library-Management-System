# Supabase Setup Guide - Library Management System

## 🎉 Why Supabase?

Supabase is an open-source Firebase alternative that offers:
- ✅ **FREE tier** without requiring a payment method
- ✅ PostgreSQL database (more powerful than Firestore)
- ✅ Built-in authentication
- ✅ File storage included
- ✅ Real-time subscriptions
- ✅ No billing required to get started!

## 🚀 Step 1: Create Supabase Account

1. Go to: https://supabase.com
2. Click **"Start your project"** or **"Sign up"**
3. Sign up with:
   - GitHub account (recommended), or
   - Email and password
4. Verify your email if needed

## 📦 Step 2: Create a New Project

1. After logging in, click **"New Project"**
2. Fill in the details:
   - **Name**: `library-management-system` (or any name)
   - **Database Password**: Create a strong password (save it!)
   - **Region**: Choose closest to you
   - **Pricing Plan**: Select **"Free"** (no credit card needed!)
3. Click **"Create new project"**
4. Wait 2-3 minutes for project to be created

## 🔑 Step 3: Get Your API Keys

1. In your Supabase project dashboard, click **"Settings"** (gear icon) in the left sidebar
2. Click **"API"** under Project Settings
3. You'll see two important values:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon public key** (long string starting with `eyJ...`)

## 📝 Step 4: Update .env.local File

1. Open the `.env.local` file in your `lms` folder
2. Replace the Firebase config with Supabase config:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

**Example:**
```env
VITE_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTY0NTg3NjEwMCwiZXhwIjoxOTYxNDUyMTAwfQ.example-key-here
```

3. Save the file

## 🗄️ Step 5: Create Database Tables

1. In Supabase dashboard, click **"SQL Editor"** in the left sidebar
2. Click **"New query"**
3. Copy and paste this SQL script:

```sql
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

-- Drop existing policies if they exist (prevents "already exists" errors)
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

-- Create policies (allow authenticated users to read, admins/teachers to write)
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
```

4. Click **"Run"** (or press Ctrl+Enter)
5. You should see "Success. No rows returned"

## 📁 Step 6: Set Up Storage Bucket

1. Click **"Storage"** in the left sidebar
2. Click **"Create a new bucket"**
3. Name: `book-pdfs`
4. **Public bucket**: Toggle ON (so PDFs can be accessed)
5. Click **"Create bucket"**

### Set Storage Policies:

**Option 1: Using SQL Editor (Recommended)**

1. Go to **"SQL Editor"** in left sidebar
2. Click **"New query"**
3. Copy and paste this SQL:

```sql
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
```

4. Click **"Run"** (or press Ctrl+Enter)

**Option 2: Using Policy Editor (Alternative)**

If you prefer the UI:
1. Click on the `book-pdfs` bucket
2. Go to **"Policies"** tab
3. Click **"New Policy"** → **"Create policy from scratch"**
4. For each policy, fill in:
   - **Policy name**: (e.g., "Allow authenticated read")
   - **Allowed operation**: SELECT, INSERT, UPDATE, or DELETE
   - **Target roles**: `authenticated`
   - **USING expression**: `bucket_id = 'book-pdfs'` (and role check for admin/teacher policies)
   - **WITH CHECK expression**: Same as USING for INSERT policies

## 👤 Step 7: Set Up User Roles (Optional)

To add roles to users, you'll need to set up a custom claim:

1. Go to **"Authentication"** → **"Users"**
2. Click on a user
3. Under **"User Metadata"**, you can add:
   ```json
   {
     "role": "admin"
   }
   ```

Or use SQL to update:
```sql
UPDATE auth.users 
SET raw_user_meta_data = jsonb_set(
  COALESCE(raw_user_meta_data, '{}'::jsonb),
  '{role}',
  '"admin"'
)
WHERE email = 'your-email@example.com';
```

## ✅ Step 8: Test Your Connection

1. Restart your dev server:
   ```bash
   npm run dev
   ```

2. Open http://localhost:5173
3. Click **"Sign Up"** and create an account
4. Check Supabase Dashboard → **"Authentication"** → **"Users"** (you should see your user!)

## 🎉 You're Done!

Your Library Management System is now connected to Supabase!

### What You Can Do Now:
- ✅ Sign up and login
- ✅ Add books (with or without PDFs)
- ✅ Issue books to students
- ✅ View student information
- ✅ Upload PDF files for books

## 📊 Free Tier Limits

Supabase Free tier includes:
- **500 MB** database storage
- **1 GB** file storage
- **2 GB** bandwidth
- **50,000** monthly active users
- **Unlimited** API requests

Perfect for small-to-medium library systems!

## 🆘 Troubleshooting

### "Invalid API key" error:
- Check `.env.local` file has correct values
- Make sure there are no extra spaces
- Restart dev server after changing `.env.local`

### "relation does not exist" error:
- Make sure you ran the SQL script in Step 5
- Check table names match exactly

### Storage upload fails:
- Make sure bucket is public
- Check storage policies are set correctly
- Verify user has correct role

### Authentication not working:
- Check email confirmation is disabled (Settings → Authentication → Email Auth)
- Or verify email if confirmation is enabled

## 📚 Next Steps

1. **Add some departments**: Insert data into `departments` table
2. **Create test students**: Add student records
3. **Add books**: Use the Books page to add books
4. **Test issue/return**: Issue books to students

---

**Need Help?** Check the [Supabase Documentation](https://supabase.com/docs) or review the code comments in `src/api/supabase.js`

