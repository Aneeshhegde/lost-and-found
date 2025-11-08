# Environment Variables Setup Guide

## Overview

All API keys and sensitive configuration are stored in the `.env` file for security and easy management.

---

## Files Created

### **`.env`** (Your actual keys - DO NOT COMMIT)
Contains all your actual API keys and configuration.

### **`.env.example`** (Template - Safe to commit)
Template file showing what variables are needed without actual values.

### **`.gitignore`** (Git ignore file)
Ensures `.env` file is never committed to version control.

---

## Environment Variables

### **Firebase Configuration**

```env
FIREBASE_API_KEY=AIzaSyBbN0sOaEPOvrXJ46oxwimX5sr0NayklLs
FIREBASE_AUTH_DOMAIN=lost-and-found-6100a.firebaseapp.com
FIREBASE_PROJECT_ID=lost-and-found-6100a
FIREBASE_STORAGE_BUCKET=lost-and-found-6100a.firebasestorage.app
FIREBASE_MESSAGING_SENDER_ID=897964923008
FIREBASE_APP_ID=1:897964923008:web:9fd64e990fa2253ca32e65
FIREBASE_MEASUREMENT_ID=G-XB2EMLP4JW
```

**Where to find:**
1. Go to https://console.firebase.google.com
2. Select your project: **lost-and-found-6100a**
3. Click gear icon → Project settings
4. Scroll to "Your apps" section
5. Copy the Firebase configuration

---

### **Cloudinary Configuration**

```env
CLOUDINARY_CLOUD_NAME=464272829389846
CLOUDINARY_UPLOAD_PRESET=mMa5F92On6JGSENhCtG4A3a8Z5Q
```

**Where to find:**
1. Go to https://cloudinary.com/console
2. **Cloud Name:** Visible on dashboard
3. **Upload Preset:** Settings → Upload → Upload presets

---

### **Server Configuration**

```env
PORT=3000
NODE_ENV=development
```

**PORT:** The port your server runs on (default: 3000)
**NODE_ENV:** Environment (development/production)

---

### **Email Domain Restriction**

```env
ALLOWED_EMAIL_DOMAIN=@drait.edu.in
```

**Purpose:** Only emails ending with this domain can sign up/sign in.

---

## Security Best Practices

### **✅ DO:**
- Keep `.env` file in `.gitignore`
- Use `.env.example` for documentation
- Never commit actual API keys
- Use different keys for development and production
- Rotate keys regularly

### **❌ DON'T:**
- Commit `.env` file to git
- Share `.env` file publicly
- Hardcode API keys in source code
- Use production keys in development
- Share keys in screenshots or documentation

---

## Using Environment Variables

### **In Node.js (Server-side)**

Install dotenv package:
```bash
npm install dotenv
```

Use in your code:
```javascript
require('dotenv').config();

const firebaseApiKey = process.env.FIREBASE_API_KEY;
const cloudinaryName = process.env.CLOUDINARY_CLOUD_NAME;
const port = process.env.PORT || 3000;
```

### **In Frontend (Client-side)**

**Note:** Frontend code runs in the browser, so API keys are visible. This is normal for Firebase web apps.

Current setup (hardcoded in `login.html`):
```javascript
const firebaseConfig = {
  apiKey: 'AIzaSyBbN0sOaEPOvrXJ46oxwimX5sr0NayklLs',
  // ... other config
};
```

**To use environment variables in frontend:**
You would need a build tool like Webpack or Vite to inject env vars at build time.

---

## File Structure

```
Mini Project/
├── .env                    # Your actual keys (NOT in git)
├── .env.example           # Template (safe to commit)
├── .gitignore             # Ignores .env file
├── public/
│   ├── login.html         # Uses Firebase keys
│   └── js/
│       ├── firebase.js    # Uses Firebase keys
│       └── cloudinary.js  # Uses Cloudinary keys
└── server.js              # Can use env vars
```

---

## Current Configuration

### **Firebase Project**
- **Project ID:** lost-and-found-6100a
- **Project Name:** DR AIT Lost & Found
- **Region:** asia-south1

### **Cloudinary Account**
- **Cloud Name:** 464272829389846
- **Upload Preset:** mMa5F92On6JGSENhCtG4A3a8Z5Q

### **Server**
- **Port:** 3000
- **URL:** http://localhost:3000

### **Email Domain**
- **Allowed:** @drait.edu.in only

---

## Updating Environment Variables

### **To Update Firebase Keys:**
1. Edit `.env` file
2. Update the Firebase variables
3. Restart your server
4. Update hardcoded values in `login.html` and `firebase.js`

### **To Update Cloudinary Keys:**
1. Edit `.env` file
2. Update the Cloudinary variables
3. Update hardcoded values in `cloudinary.js`

### **To Change Port:**
1. Edit `.env` file
2. Change `PORT=3000` to desired port
3. Restart server
4. Access at new port

---

## For New Team Members

### **Setup Instructions:**

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Mini Project
   ```

2. **Copy environment template**
   ```bash
   cp .env.example .env
   ```

3. **Get API keys from team lead**
   - Firebase configuration
   - Cloudinary credentials

4. **Update `.env` file**
   - Paste actual values
   - Save the file

5. **Install dependencies**
   ```bash
   npm install
   cd functions && npm install
   ```

6. **Start the server**
   ```bash
   npm start
   ```

---

## Troubleshooting

### **Issue: Environment variables not loading**
**Solution:**
- Check `.env` file exists in project root
- Ensure no spaces around `=` sign
- Restart server after changes

### **Issue: Firebase not connecting**
**Solution:**
- Verify Firebase keys in `.env`
- Check Firebase project is active
- Update hardcoded values in frontend files

### **Issue: Cloudinary upload fails**
**Solution:**
- Verify Cloudinary keys in `.env`
- Check upload preset is "unsigned"
- Update hardcoded values in `cloudinary.js`

---

## Production Deployment

### **For Production:**

1. **Create production `.env` file**
   ```env
   NODE_ENV=production
   PORT=80
   # Use production Firebase project
   # Use production Cloudinary account
   ```

2. **Set environment variables on hosting platform**
   - Netlify: Site settings → Environment variables
   - Vercel: Project settings → Environment variables
   - Heroku: Settings → Config Vars
   - Firebase Hosting: Use Firebase config

3. **Never commit production keys**
   - Keep them in hosting platform settings
   - Use CI/CD secrets for deployment

---

## Summary

✅ **`.env` file created** - Contains all API keys
✅ **`.env.example` created** - Template for team
✅ **`.gitignore` updated** - Protects sensitive data
✅ **Documentation complete** - This guide

**Your API keys are now organized and secure!**

---

## Quick Reference

| Variable | Value | Used In |
|----------|-------|---------|
| FIREBASE_API_KEY | AIzaSy... | login.html, firebase.js |
| FIREBASE_PROJECT_ID | lost-and-found-6100a | firebase.js |
| CLOUDINARY_CLOUD_NAME | 464272829389846 | cloudinary.js |
| CLOUDINARY_UPLOAD_PRESET | mMa5F92On6JGSENhCtG4A3a8Z5Q | cloudinary.js |
| PORT | 3000 | server.js |
| ALLOWED_EMAIL_DOMAIN | @drait.edu.in | login.html, auth.js |

---

**Status:** ✅ Environment variables configured and documented
