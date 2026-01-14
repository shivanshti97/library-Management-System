# Quick Start - Supabase Setup (5 Minutes)

## ✅ Step 1: Create Supabase Account
1. Go to: https://supabase.com
2. Click **"Start your project"**
3. Sign up with GitHub or Email (FREE, no credit card needed!)

## ✅ Step 2: Create Project
1. Click **"New Project"**
2. Name: `library-management-system`
3. Set a database password (save it!)
4. Choose region closest to you
5. Select **"Free"** plan
6. Click **"Create new project"**
7. Wait 2-3 minutes

## ✅ Step 3: Get API Keys
1. In Supabase dashboard → **Settings** → **API**
2. Copy:
   - **Project URL** (e.g., `https://xxxxx.supabase.co`)
   - **anon public key** (long string)

## ✅ Step 4: Update .env.local
Open `.env.local` in `lms` folder and add:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

Replace with your actual values from Step 3.

## ✅ Step 5: Create Database Tables
1. Supabase dashboard → **SQL Editor**
2. Click **"New query"**
3. Copy the SQL from `SUPABASE_SETUP.md` (Step 5)
4. Paste and click **"Run"**

## ✅ Step 6: Set Up Storage
1. Dashboard → **Storage**
2. Create bucket: `book-pdfs`
3. Make it **Public**
4. Set policies (see `SUPABASE_SETUP.md` Step 6)

## ✅ Step 7: Test!
1. Restart dev server: `npm run dev`
2. Open http://localhost:5173
3. Click **"Sign Up"** and create account
4. Check Supabase → **Authentication** → **Users** (should see your user!)

## 🎉 Done!

See `SUPABASE_SETUP.md` for detailed instructions.

