# Troubleshooting Guide

## "Email address is invalid" Error

**If you see: `Email address "test@gmail.com" is invalid`**

This means Supabase has email domain restrictions enabled. Here's how to fix it:

### Fix: Remove Email Domain Restrictions

1. Go to **Supabase Dashboard**
2. Click **Authentication** (left sidebar)
3. Click **Settings** (under Authentication)
4. Scroll to **Email Auth** section
5. Look for **"Email domain allowlist"** or **"Email domain blocklist"**
6. **Clear/Delete any entries** in these fields (leave them empty)
7. **Save** the settings
8. Try registering again

**Note:** These settings restrict which email domains can register. For development, you should leave them empty to allow any email.

---

## Signup 400 Bad Request Error

If you're getting `400 Bad Request` on signup, check these:

### 1. Check Browser Console for Full Error
Open browser DevTools (F12) → Console tab → Look for the full error message from Supabase.

### 2. Supabase Email Confirmation Settings
Go to **Supabase Dashboard** → **Authentication** → **Settings** → **Email Auth**

**Option A: Disable Email Confirmation (for development)**
- Uncheck "Enable email confirmations"
- This allows immediate login after signup

**Option B: Keep Email Confirmation Enabled**
- Users will need to click confirmation link in email before they can login
- Check your spam folder for the confirmation email

### 3. Password Requirements
Supabase requires passwords to be at least 6 characters. The form already enforces this, but make sure you're entering a valid password.

### 4. Check .env File
Make sure your `.env` file exists and has correct values:

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

**Important:** 
- No quotes around the values
- No spaces before/after the `=`
- Restart `npm run dev` after changing `.env`

### 5. Supabase Project Status
- Make sure your Supabase project is active (not paused)
- Check if you've hit any rate limits

### 6. Test with Simple Email/Password
Try registering with:
- Email: `test@example.com`
- Password: `password123`
- Name: `Test User`

If this works, the issue might be with your specific email format.

### 7. Check Network Tab
In DevTools → Network tab → Find the `/auth/v1/signup` request → Click it → Check the **Response** tab to see what Supabase is returning.

---

## Common Error Messages

**"User already registered"**
- Email is already in use, try logging in instead

**"Invalid email format"**
- Check email format (must be valid email)

**"Password should be at least 6 characters"**
- Password too short

**"Email rate limit exceeded"**
- Too many signup attempts, wait a few minutes

---

## Quick Fix: Disable Email Confirmation

1. Go to Supabase Dashboard
2. Authentication → Settings → Email Auth
3. **Uncheck** "Enable email confirmations"
4. Save
5. Try registering again

This is recommended for development/testing.
