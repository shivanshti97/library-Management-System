# Fix: "Email not confirmed" Error

## Quick Fix: Disable Email Confirmation (Recommended for Development)

Supabase requires email confirmation by default. For development/testing, you can disable it:

### Steps:

1. **Go to Supabase Dashboard**
   - Visit: https://supabase.com/dashboard
   - Select your project

2. **Navigate to Authentication Settings**
   - Click **"Authentication"** in the left sidebar
   - Click **"Providers"** tab
   - Find **"Email"** provider

3. **Disable Email Confirmation**
   - Scroll down to **"Confirm email"** section
   - **Toggle OFF** the "Confirm email" switch
   - Click **"Save"**

4. **Test Again**
   - Try signing up again
   - You should be able to login immediately without email confirmation

## Alternative: Keep Email Confirmation Enabled

If you want to keep email confirmation enabled (for production), you can:

1. **Check your email** after signing up
2. **Click the confirmation link** in the email
3. **Then login** with your credentials

## For Production

In production, you should:
- ✅ Keep email confirmation enabled
- ✅ Set up proper email templates
- ✅ Configure SMTP settings (or use Supabase's email service)

## Troubleshooting

### Still seeing "Email not confirmed" after disabling?

1. **Clear browser cache** and try again
2. **Check Supabase Dashboard** → Authentication → Users
   - See if user exists
   - Check "Email Confirmed" status
3. **Manually confirm email** in Supabase Dashboard:
   - Go to Authentication → Users
   - Click on the user
   - Click "Confirm email" button

### Email not received?

1. Check **spam/junk folder**
2. Check Supabase Dashboard → Authentication → Users → User details
3. Verify email address is correct
4. Check Supabase logs for email delivery errors

---

**For development/testing**: Disable email confirmation (steps above)
**For production**: Keep it enabled and set up proper email configuration

