# Quick Start Guide - Firebase Connection

## 🚀 Quick Steps (5 minutes)

### 1. Create Firebase Project
- Visit: https://console.firebase.google.com/
- Click "Add project"
- Name it: "library-management-system"
- Skip Analytics (optional)
- Click "Create project"

### 2. Get Config Keys
- Click ⚙️ (gear icon) → "Project settings"
- Scroll to "Your apps" → Click Web icon `</>`
- Register app → Copy the config values

### 3. Enable Services
Enable these 3 services in Firebase Console:
- ✅ **Authentication** → Sign-in method → Enable Email/Password
- ✅ **Firestore Database** → Create database → Start in test mode
- ✅ **Storage** → Get started → Start in test mode

### 4. Add Config to Project
Create `.env.local` file in `lms` folder:

```env
VITE_FIREBASE_API_KEY=AIzaSy...
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abc123
```

### 5. Restart Dev Server
```bash
npm run dev
```

### 6. Test It!
- Go to http://localhost:5173
- Click "Sign Up"
- Create an account
- Check Firebase Console → Authentication → Users (should see your user)

## 📋 Detailed Instructions
See `FIREBASE_SETUP.md` for complete step-by-step guide with security rules.

## ⚠️ Important Notes
- `.env.local` is already gitignored (safe to commit)
- Never commit your actual Firebase keys
- Update security rules before production (see FIREBASE_SETUP.md)

