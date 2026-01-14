# Firebase Storage Setup Guide

## ⚠️ Storage Requires Blaze Plan

Firebase Storage requires upgrading to the **Blaze (pay-as-you-go) plan**, but don't worry - **it's still FREE for most usage!**

## 💰 Free Tier Limits (Blaze Plan)

The Blaze plan includes these **FREE** quotas every month:
- **5 GB** storage
- **1 GB** downloads per day
- **20,000** uploads per day
- **50,000** downloads per day

**You only pay if you exceed these limits**, which is very unlikely for a library management system unless you have thousands of users uploading large PDFs daily.

## 🚀 How to Upgrade to Blaze Plan

### Step 1: Go to Firebase Console
1. Visit: https://console.firebase.google.com/project/library-management-syste-381ed
2. Click on **"Upgrade"** button (usually in the top right or in the Storage section)

### Step 2: Enable Billing
1. You'll be redirected to Google Cloud Console
2. Click **"Enable billing"**
3. Add a payment method (credit/debit card)
4. **Don't worry** - you won't be charged unless you exceed free limits
5. Complete the setup

### Step 3: Verify Storage is Enabled
1. Go back to Firebase Console
2. Click **"Storage"** in the left sidebar
3. You should now see "Get started" instead of the upgrade message
4. Click **"Get started"**
5. Choose **"Start in test mode"**
6. Select a location
7. Click **"Done"**

### Step 4: Set Storage Security Rules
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

## ✅ After Setup

Once Storage is enabled:
- PDF uploads will work automatically
- Books can have PDF files attached
- Students can download PDFs from the library

## 🔄 Alternative: Use Without Storage

**Good news!** The app will work fine without Storage:
- ✅ All other features work (books, issues, students, etc.)
- ✅ You can still add books without PDFs
- ✅ You can add external PDF URLs manually
- ❌ PDF upload feature will be disabled

The code has been updated to handle Storage being unavailable gracefully.

## 💡 Tips to Stay Within Free Limits

1. **Limit PDF sizes**: Keep PDFs under 5MB each
2. **Compress PDFs**: Use online tools to compress large PDFs
3. **Monitor usage**: Check Firebase Console → Usage and billing regularly
4. **Set file size limits**: Add validation in your app (max 5MB per file)

## 📊 Cost Estimate

For a typical library management system:
- **100 books** with PDFs (~5MB each) = ~500MB storage
- **100 downloads per day** = ~500MB downloads/day = ~15GB/month
- **Total**: Well within free tier!

You'd need **thousands of books** and **heavy daily usage** to exceed free limits.

## 🆘 Need Help?

- Check Firebase Console → Usage and billing for current usage
- Set up billing alerts to get notified if you approach limits
- Review [Firebase Storage Pricing](https://firebase.google.com/pricing)

---

**Remember**: The Blaze plan is free for most small-to-medium projects. You only pay for what you use beyond the free tier!

