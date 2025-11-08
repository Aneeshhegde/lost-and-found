# Firebase Email Authentication - Domain Allowlist Fix

## Error: "Domain not allowlisted by project (auth/unauthorized-continue-uri)"

This error occurs when the redirect URL used in email sign-in is not allowlisted in your Firebase project.

---

## Solution: Add Domains to Firebase Console

### Step 1: Go to Firebase Console

1. Open: https://console.firebase.google.com
2. Select your project: **lost-and-found-6100a**
3. Go to **Authentication** → **Settings** (gear icon)

### Step 2: Add Authorized Domains

In the **Authorized domains** section, add these domains:

#### For Local Development:
```
localhost
127.0.0.1
```

#### For Production (Firebase Hosting):
```
lost-and-found-6100a.firebaseapp.com
lost-and-found-6100a.web.app
```

#### If Using Custom Domain:
```
yourdomain.com
www.yourdomain.com
```

### Step 3: Save Changes

Click **Save** to apply the changes.

---

## Step-by-Step Instructions

### 1. Open Firebase Console
- Go to https://console.firebase.google.com
- Click on your project: **lost-and-found-6100a**

### 2. Navigate to Authentication Settings
- Click **Authentication** in the left menu
- Click the **Settings** tab (gear icon at top)

### 3. Find "Authorized domains" Section
- Scroll down to find **Authorized domains**
- You should see a list of domains

### 4. Add localhost
- Click **Add domain**
- Enter: `localhost`
- Click **Add**

### 5. Add 127.0.0.1
- Click **Add domain**
- Enter: `127.0.0.1`
- Click **Add**

### 6. Save
- Changes should save automatically
- Wait a few seconds for propagation

---

## Verify the Fix

After adding domains:

1. **Refresh the browser**
   - Hard refresh: Ctrl+Shift+R (or Cmd+Shift+R on Mac)

2. **Try Email Sign-In Again**
   - Go to http://localhost:8080
   - Click "Sign in with Email Link"
   - Enter your @drait.edu.in email
   - You should receive an email with sign-in link

3. **Click Email Link**
   - Open the email
   - Click the sign-in link
   - You should be signed in

---

## Complete List of Domains to Add

### For Development
```
localhost
127.0.0.1
```

### For Production
```
lost-and-found-6100a.firebaseapp.com
lost-and-found-6100a.web.app
```

### Optional (if using custom domain)
```
yourdomain.com
www.yourdomain.com
```

---

## Screenshot Guide

### Finding Settings Tab
1. Firebase Console → Your Project
2. Authentication (left menu)
3. Settings tab (gear icon)
4. Scroll to "Authorized domains"

### Adding a Domain
1. Click "Add domain" button
2. Enter domain name
3. Click "Add"
4. Wait for confirmation

---

## Common Issues

### Issue: Domain Still Not Working
**Solution:**
1. Hard refresh browser (Ctrl+Shift+R)
2. Clear browser cache
3. Wait 1-2 minutes for Firebase to propagate
4. Try again

### Issue: Can't Find Settings Tab
**Solution:**
1. Make sure you're in Authentication section
2. Look for gear icon (⚙️) at the top
3. Click it to open settings

### Issue: "Add domain" Button Not Visible
**Solution:**
1. Scroll down in the settings page
2. Look for "Authorized domains" section
3. If still not visible, refresh the page

---

## What URLs Will Work After Adding Domains

### Local Development
- ✅ http://localhost:8080
- ✅ http://127.0.0.1:8080
- ✅ http://localhost:3000 (if using different port)

### Production
- ✅ https://lost-and-found-6100a.firebaseapp.com
- ✅ https://lost-and-found-6100a.web.app
- ✅ https://yourdomain.com (if custom domain)

---

## Email Sign-In Flow

After fixing the domain issue:

1. User enters email on login page
2. Clicks "Sign in with Email Link"
3. Firebase sends email with sign-in link
4. User clicks link in email
5. App recognizes the link and signs in user
6. User redirected to dashboard

---

## Testing

### Test Email Sign-In

1. **Start server**
   ```bash
   npm start
   ```

2. **Open browser**
   ```
   http://localhost:8080
   ```

3. **Click "Sign in with Email Link"**

4. **Enter email**
   ```
   yourname@drait.edu.in
   ```

5. **Click "Sending link..."**

6. **Check email**
   - Look for email from Firebase
   - Click the sign-in link

7. **Verify sign-in**
   - Should redirect to dashboard
   - Should see "Welcome" message

---

## Troubleshooting

### Email Not Received
- Check spam folder
- Wait 1-2 minutes
- Try again with different email
- Check Firebase Console for errors

### Link Expired
- Email links expire after 24 hours
- Request a new sign-in link
- Try again

### Still Getting Error
1. Hard refresh browser (Ctrl+Shift+R)
2. Clear browser cache
3. Wait 2-3 minutes
4. Try again

---

## Firebase Console Path

**Quick Path:**
1. https://console.firebase.google.com
2. Select project: **lost-and-found-6100a**
3. Authentication (left menu)
4. Settings (gear icon)
5. Scroll to "Authorized domains"

---

## Important Notes

- ✅ Changes take effect immediately
- ✅ Domains are case-insensitive
- ✅ Include both localhost and 127.0.0.1
- ✅ For production, add Firebase Hosting domains
- ✅ Custom domains need SSL certificate

---

## After Fixing

Once domains are allowlisted:

1. ✅ Email sign-in will work
2. ✅ Sign-in links will be valid
3. ✅ Users can complete authentication
4. ✅ App will redirect to dashboard

---

## Support

- **Firebase Auth Docs:** https://firebase.google.com/docs/auth
- **Email Link Auth:** https://firebase.google.com/docs/auth/custom-auth
- **Authorized Domains:** https://firebase.google.com/docs/auth/web#sign_up_new_users

---

## Summary

**To fix the error:**

1. Go to Firebase Console
2. Select your project
3. Go to Authentication → Settings
4. Add `localhost` and `127.0.0.1` to Authorized domains
5. Save changes
6. Hard refresh browser
7. Try email sign-in again

**That's it!** Email authentication should now work. 🎉
