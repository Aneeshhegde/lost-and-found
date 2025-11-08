# 🔧 Firebase Email Auth - Quick Fix

## Error You're Getting
```
Firebase: Domain not allowlisted by project (auth/unauthorized-continue-uri)
```

## Solution in 3 Steps

### Step 1: Open Firebase Console
```
https://console.firebase.google.com
```

### Step 2: Add Authorized Domains
1. Select project: **lost-and-found-6100a**
2. Click **Authentication** (left menu)
3. Click **Settings** (gear icon at top)
4. Scroll to **Authorized domains**
5. Click **Add domain**

### Step 3: Add These Domains

**For Local Development:**
- `localhost`
- `127.0.0.1`

**For Production (Firebase Hosting):**
- `lost-and-found-6100a.firebaseapp.com`
- `lost-and-found-6100a.web.app`

---

## After Adding Domains

1. **Hard refresh browser**
   ```
   Ctrl+Shift+R (Windows/Linux)
   Cmd+Shift+R (Mac)
   ```

2. **Try email sign-in again**
   - Go to http://localhost:8080
   - Click "Sign in with Email Link"
   - Enter your @drait.edu.in email
   - Check your email for sign-in link

3. **Click the email link**
   - You should be signed in automatically

---

## Visual Guide

### Finding Settings
```
Firebase Console
  ↓
Select Project (lost-and-found-6100a)
  ↓
Authentication (left menu)
  ↓
Settings (gear icon ⚙️)
  ↓
Scroll down to "Authorized domains"
```

### Adding Domain
```
Click "Add domain"
  ↓
Enter: localhost
  ↓
Click "Add"
  ↓
Repeat for: 127.0.0.1
```

---

## Domains to Add

| Domain | Purpose | Status |
|--------|---------|--------|
| localhost | Local dev | ✅ Add |
| 127.0.0.1 | Local dev | ✅ Add |
| lost-and-found-6100a.firebaseapp.com | Production | ✅ Add |
| lost-and-found-6100a.web.app | Production | ✅ Add |

---

## Testing

### Test Email Sign-In

1. Start server: `npm start`
2. Open: http://localhost:8080
3. Click "Sign in with Email Link"
4. Enter: `yourname@drait.edu.in`
5. Check email for sign-in link
6. Click link → Should sign in ✅

---

## If Still Not Working

1. **Hard refresh** (Ctrl+Shift+R)
2. **Clear cache** (Ctrl+Shift+Delete)
3. **Wait 2-3 minutes** (Firebase propagation)
4. **Try again**

---

## Code Changes Made

✅ Updated `public/js/auth.js`
- Changed redirect URL to use root with query parameter

✅ Updated `public/index.html`
- Added email sign-in link handler
- Improved error messages

---

## That's It! 🎉

Email authentication should now work on localhost.

**Need help?** See `FIREBASE_EMAIL_AUTH_FIX.md` for detailed instructions.
