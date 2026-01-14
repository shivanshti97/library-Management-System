# Deploy Library Management System to Vercel

## 🚀 Quick Deployment Guide

### Prerequisites
- GitHub account
- Vercel account (free tier works great!)
- Supabase project set up

## Step 1: Push Code to GitHub

1. **Initialize Git** (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Library Management System"
   ```

2. **Create GitHub Repository**:
   - Go to https://github.com/new
   - Create a new repository (e.g., `library-management-system`)
   - Don't initialize with README (we already have files)

3. **Push to GitHub**:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/library-management-system.git
   git branch -M main
   git push -u origin main
   ```

## Step 2: Deploy to Vercel

### Option A: Via Vercel Website (Recommended)

1. **Go to Vercel**:
   - Visit: https://vercel.com
   - Sign up/Login with GitHub

2. **Import Project**:
   - Click **"Add New..."** → **"Project"**
   - Import your GitHub repository
   - Select the repository you just created

3. **Configure Project**:
   - **Framework Preset**: Vite
   - **Root Directory**: `./` (or leave default)
   - **Build Command**: `npm run build` (auto-detected)
   - **Output Directory**: `dist` (auto-detected)
   - **Install Command**: `npm install` (auto-detected)

4. **Add Environment Variables**:
   Click **"Environment Variables"** and add:
   ```
   VITE_SUPABASE_URL=your-supabase-url
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```
   
   Get these from:
   - Supabase Dashboard → Settings → API
   - Copy **Project URL** and **anon public key**

5. **Deploy**:
   - Click **"Deploy"**
   - Wait 2-3 minutes for build to complete
   - Your app will be live! 🎉

### Option B: Via Vercel CLI

1. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

2. **Login**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   vercel
   ```
   
   Follow the prompts:
   - Link to existing project? **No** (first time)
   - Project name: `library-management-system`
   - Directory: `./`
   - Override settings? **No**

4. **Add Environment Variables**:
   ```bash
   vercel env add VITE_SUPABASE_URL
   vercel env add VITE_SUPABASE_ANON_KEY
   ```

5. **Deploy to Production**:
   ```bash
   vercel --prod
   ```

## Step 3: Configure Environment Variables

### In Vercel Dashboard:
1. Go to your project → **Settings** → **Environment Variables**
2. Add:
   - **Name**: `VITE_SUPABASE_URL`
   - **Value**: Your Supabase project URL
   - **Environment**: Production, Preview, Development (select all)
   
   - **Name**: `VITE_SUPABASE_ANON_KEY`
   - **Value**: Your Supabase anon key
   - **Environment**: Production, Preview, Development (select all)

3. **Redeploy** after adding variables:
   - Go to **Deployments** tab
   - Click **"..."** on latest deployment
   - Click **"Redeploy"**

## Step 4: Update Supabase Settings

### Add Vercel URL to Supabase Allowed URLs:

1. Go to **Supabase Dashboard** → **Authentication** → **URL Configuration**
2. Add your Vercel URL to:
   - **Site URL**: `https://your-app.vercel.app`
   - **Redirect URLs**: `https://your-app.vercel.app/**`

## ✅ Post-Deployment Checklist

- [ ] Environment variables set in Vercel
- [ ] Supabase URLs configured
- [ ] Test login/signup
- [ ] Test book creation
- [ ] Test book issuing
- [ ] Check browser console for errors

## 🔧 Troubleshooting

### Build Fails:
- Check build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Verify Node.js version (Vercel auto-detects)

### Environment Variables Not Working:
- Make sure variables start with `VITE_`
- Redeploy after adding variables
- Check variable names match exactly

### Authentication Not Working:
- Verify Supabase URLs are added to allowed URLs
- Check environment variables are set correctly
- Ensure Supabase project is active

### CORS Errors:
- Add Vercel URL to Supabase allowed URLs
- Check Supabase project settings

## 📝 Custom Domain (Optional)

1. Go to Vercel project → **Settings** → **Domains**
2. Add your custom domain
3. Follow DNS configuration instructions
4. Update Supabase allowed URLs with new domain

## 🎉 You're Live!

Your Library Management System is now deployed and accessible worldwide!

**Next Steps**:
- Share your Vercel URL with users
- Monitor usage in Vercel dashboard
- Set up custom domain (optional)
- Configure Supabase for production usage

---

**Need Help?**
- Vercel Docs: https://vercel.com/docs
- Vercel Support: https://vercel.com/support

