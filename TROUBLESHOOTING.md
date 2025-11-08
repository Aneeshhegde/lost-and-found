# Troubleshooting Guide

## Server Issues

### ❌ "Port 8080 already in use"

**Error Message:**
```
Error: listen EADDRINUSE: address already in use :::8080
```

**Solution:**

Option 1: Kill the existing process
```powershell
# Find process
netstat -ano | findstr :8080

# Kill it (replace 12345 with actual PID)
taskkill /PID 12345 /F
```

Option 2: Use a different port
- Edit `server.js`
- Change `const PORT = 8080;` to `const PORT = 3000;`
- Run `npm start`

### ❌ "Cannot find module 'http'"

**Solution:** This shouldn't happen. Ensure you're using Node.js v14+

```powershell
node --version  # Should be v14 or higher
```

### ❌ Server starts but page won't load

**Solution:**
1. Check if server is actually running
2. Try http://localhost:8080 directly
3. Check browser console (F12) for errors
4. Check server output for error messages

---

## Authentication Issues

### ❌ "Only @drait.edu.in emails are allowed"

**Problem:** You're trying to sign in with a non-DRAIT email

**Solution:**
- Use a @drait.edu.in email address
- Or modify `DRAIT_DOMAIN` in `public/js/auth.js` to allow other domains

### ❌ "Sign-in failed" with no error message

**Problem:** Firebase configuration issue

**Solution:**
1. Check `public/js/firebase.js` has correct credentials
2. Verify Firebase project is active
3. Check browser console (F12) for detailed error
4. Ensure Google Sign-In is enabled in Firebase Console

### ❌ Email sign-in link not received

**Problem:** Email service not configured

**Solution:**
1. Check Firebase Console → Authentication → Templates
2. Ensure email is configured
3. Check spam folder
4. Try signing in with Google instead

---

## Image Upload Issues

### ❌ "Upload failed: 401"

**Problem:** Cloudinary credentials are wrong

**Solution:**
1. Check `public/js/cloudinary.js`
2. Verify `CLOUDINARY_CLOUD_NAME` is correct
3. Verify `CLOUDINARY_UPLOAD_PRESET` exists and is "Unsigned"
4. Check Cloudinary dashboard

### ❌ "Upload failed: 400"

**Problem:** Invalid request to Cloudinary

**Solution:**
1. Check cloud name spelling
2. Ensure upload preset exists
3. Check file size (should be < 5MB)
4. Check file format (JPEG or PNG only)

### ❌ Image uploads but doesn't appear

**Problem:** URL issue or Cloudinary misconfiguration

**Solution:**
1. Check browser console for the returned URL
2. Try opening URL directly in browser
3. Check Cloudinary Media Library
4. Verify image was actually uploaded

### ❌ "CORS error" when uploading

**Problem:** Cross-origin request blocked

**Solution:**
- This shouldn't happen with Cloudinary
- Check browser console for exact error
- Try uploading from different browser/incognito

---

## Database Issues

### ❌ "Cannot read property 'toDate()' of undefined"

**Problem:** Firestore timestamp not properly formatted

**Solution:**
- This is a data format issue
- Check Firestore console for data structure
- Ensure `occurredAt` field exists and is a Timestamp

### ❌ "Permission denied" when accessing data

**Problem:** Firestore security rules blocking access

**Solution:**
1. Check `firestore.rules` file
2. Ensure user is authenticated
3. Check if user has required role
4. Verify document structure matches rules

### ❌ "No items found" but items exist

**Problem:** Filter or query issue

**Solution:**
1. Try clearing filters
2. Check browser console for query errors
3. Verify items have correct status
4. Check Firestore console for data

---

## UI/Display Issues

### ❌ Page layout broken or styles missing

**Problem:** CSS file not loading

**Solution:**
1. Check browser console (F12) for 404 errors
2. Verify `public/css/styles.css` exists
3. Check server is serving CSS correctly
4. Try hard refresh (Ctrl+Shift+R)

### ❌ Images showing as broken

**Problem:** Image URL is invalid

**Solution:**
1. Check browser console for image errors
2. Verify Cloudinary URL is correct
3. Check if image still exists in Cloudinary
4. Try re-uploading image

### ❌ Buttons not responding

**Problem:** JavaScript not loading or error

**Solution:**
1. Check browser console (F12) for errors
2. Verify JavaScript files are loading
3. Check for module import errors
4. Try hard refresh (Ctrl+Shift+R)

---

## Module/Import Issues

### ❌ "Failed to fetch module script"

**Problem:** JavaScript module not found

**Solution:**
1. Check file path is correct
2. Verify file exists in `public/js/`
3. Check for typos in import statements
4. Ensure server is running

### ❌ "Cannot find module 'firebase'"

**Problem:** Firebase SDK not loading from CDN

**Solution:**
- This is normal - Firebase is loaded from CDN
- Check browser console for network errors
- Verify internet connection
- Try different browser

### ❌ "Unexpected token" in JavaScript

**Problem:** Syntax error in JavaScript file

**Solution:**
1. Check browser console for exact line number
2. Look for missing semicolons or brackets
3. Verify file encoding is UTF-8
4. Check for special characters

---

## Performance Issues

### ❌ App is very slow

**Problem:** Too many items or large images

**Solution:**
1. Limit number of items loaded (pagination)
2. Compress images before upload
3. Check Firestore query performance
4. Check network tab for slow requests

### ❌ Images load slowly

**Problem:** Large file sizes

**Solution:**
1. Ensure image compression is working
2. Check Cloudinary transformations
3. Verify internet connection
4. Try different image format

---

## Quick Checklist

- [ ] Server is running (`npm start`)
- [ ] Can access http://localhost:8080
- [ ] Firebase credentials are correct
- [ ] Cloudinary credentials are correct
- [ ] Using @drait.edu.in email for login
- [ ] Browser console has no errors (F12)
- [ ] Network tab shows successful requests
- [ ] Firestore has data
- [ ] Cloudinary has uploaded images

---

## Getting Help

1. **Check browser console** (F12)
   - Look for error messages
   - Check Network tab for failed requests

2. **Check server output**
   - Look for error messages in terminal

3. **Check Firebase Console**
   - Verify project is active
   - Check Firestore data
   - Check Authentication logs

4. **Check Cloudinary Dashboard**
   - Verify upload preset exists
   - Check Media Library for images
   - Check API usage

5. **Check file paths**
   - Ensure all files exist
   - Verify import paths are correct
   - Check for typos

---

## Still Having Issues?

1. Take a screenshot of the error
2. Check browser console (F12)
3. Check server output
4. Verify all credentials are correct
5. Try restarting the server
6. Try a different browser
7. Clear browser cache and cookies

**Most common issues:**
- Wrong Cloudinary credentials
- Firebase not configured
- Port already in use
- Browser cache issues
