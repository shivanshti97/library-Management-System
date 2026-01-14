# Next Steps - Complete Firebase Setup

## ✅ Step 1: Create .env.local File

Create a file named `.env.local` in the `lms` folder with this content:

```env
VITE_FIREBASE_API_KEY=AIzaSyB-BDnF9tqP9zo30hrtxExrWwIN-9x5Rno
VITE_FIREBASE_AUTH_DOMAIN=library-management-syste-381ed.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=library-management-syste-381ed
VITE_FIREBASE_STORAGE_BUCKET=library-management-syste-381ed.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=979358513606
VITE_FIREBASE_APP_ID=1:979358513606:web:1e24be38cbdbaf9245dac7
```

**How to create:**
1. In VS Code or your editor, create a new file in the `lms` folder
2. Name it exactly: `.env.local`
3. Paste the content above
4. Save the file

## ✅ Step 2: Enable Billing (REQUIRED FIRST!)

**⚠️ IMPORTANT:** Firestore and Storage require billing to be enabled. Don't worry - you get generous free tiers!

### Quick Steps:
1. **Click this link:** https://console.developers.google.com/billing/enable?project=library-management-syste-381ed
2. Or go to Firebase Console → ⚙️ Settings → Usage and billing → Upgrade to Blaze plan
3. Add a payment method (credit/debit card)
4. **Wait 2-5 minutes** for billing to activate
5. See `ENABLE_BILLING.md` for detailed instructions

**Note:** You won't be charged unless you exceed free tier limits (which is very unlikely for a library system).

## ✅ Step 3: Enable Firebase Services

Go to your Firebase Console: https://console.firebase.google.com/project/library-management-syste-381ed

### Enable Authentication:
1. Click **"Authentication"** in left sidebar
2. Click **"Get started"** (if first time)
3. Go to **"Sign-in method"** tab
4. Click **"Email/Password"**
5. Toggle **"Enable"** to ON
6. Click **"Save"**

### Enable Firestore Database:
1. Click **"Firestore Database"** in left sidebar
2. Click **"Create database"**
3. Choose **"Start in test mode"**
4. Select a location (choose closest to you)
5. Click **"Enable"**
   
**If you see "billing required" error:** Make sure billing is enabled and wait a few minutes, then retry.

### Enable Storage:
1. Click **"Storage"** in left sidebar
2. Click **"Get started"**
3. Choose **"Start in test mode"**
4. Select a location (same as Firestore)
5. Click **"Done"**

## ✅ Step 3: Set Up Security Rules

### Firestore Rules:
1. Go to **"Firestore Database"** → **"Rules"** tab
2. Replace with this code:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isAuthenticated() {
      return request.auth != null;
    }
    
    function hasRole(role) {
      return isAuthenticated() && 
             request.auth.token.role == role;
    }
    
    function isOwner(userId) {
      return isAuthenticated() && 
             request.auth.uid == userId;
    }
    
    match /books/{bookId} {
      allow read: if isAuthenticated();
      allow create, update, delete: if hasRole('admin') || hasRole('teacher');
    }
    
    match /issues/{issueId} {
      allow read: if isAuthenticated() && 
                     (isOwner(resource.data.studentId) || 
                      hasRole('teacher') || 
                      hasRole('admin'));
      allow create, update: if hasRole('teacher') || hasRole('admin');
      allow delete: if hasRole('admin');
    }
    
    match /students/{studentId} {
      allow read: if isAuthenticated();
      allow create, update: if hasRole('admin') || hasRole('teacher');
      allow delete: if hasRole('admin');
    }
    
    match /departments/{deptId} {
      allow read: if isAuthenticated();
      allow create, update, delete: if hasRole('admin');
    }
  }
}
```

3. Click **"Publish"**

### Storage Rules:
1. Go to **"Storage"** → **"Rules"** tab
2. Replace with this code:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /books/{bookId}/{fileName} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
                      (request.auth.token.role == 'admin' || 
                       request.auth.token.role == 'teacher');
    }
  }
}
```

3. Click **"Publish"**

## ✅ Step 4: Restart Dev Server

Stop your current dev server (Ctrl+C) and restart:

```bash
npm run dev
```

## ✅ Step 5: Test Your App

1. Open http://localhost:5173
2. Click **"Sign Up"**
3. Create a test account:
   - Email: test@example.com
   - Password: (any password, 6+ characters)
4. Click **"Sign Up"**
5. Check Firebase Console → Authentication → Users (you should see your user!)

## ✅ Step 6: Set User Role (Important!)

After creating your first account:

1. Go to Firebase Console → **"Authentication"** → **"Users"** tab
2. Click on your user email
3. Click **"Add custom claim"**
4. Key: `role`
5. Value: `admin` (or `teacher` or `student`)
6. Click **"Save"**
7. **Log out and log back in** for the role to take effect

## 🎉 You're Done!

Your Library Management System is now connected to Firebase!

### What You Can Do Now:
- ✅ Sign up and login
- ✅ Add books (if you set role to admin/teacher)
- ✅ Issue books to students
- ✅ View student information
- ✅ Upload PDF files for books

### Next Steps (Optional):
- Add departments in Firestore manually
- Create more user accounts
- Customize the UI
- Add more features

---

**Need Help?** Check `FIREBASE_SETUP.md` for detailed instructions.

