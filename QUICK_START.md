# 🚀 Quick Start Guide

## Start in 30 Seconds

### 1. Open Terminal/PowerShell

### 2. Run This Command
```bash
npm start
```

### 3. Open Browser
```
http://localhost:8080
```

Done! 🎉

---

## What You Get

✅ **Local Server** - Running on http://localhost:8080
✅ **Firebase Auth** - Google & Email Sign-In
✅ **Cloudinary** - Image uploads configured
✅ **Firestore** - Database ready
✅ **Cloud Functions** - Matching algorithm

---

## First Time Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Build Functions
```bash
npm run build
```

### 3. Start Server
```bash
npm start
```

### 4. Open Browser
```
http://localhost:8080
```

---

## Common Commands

```bash
npm start              # Start server (http://localhost:8080)
npm run build         # Build cloud functions
npm run deploy        # Deploy to Firebase
npm run serve         # Firebase emulator
```

---

## Credentials (Already Configured)

### Cloudinary
- Cloud Name: `464272829389846`
- Upload Preset: `mMa5F92On6JGSENhCtG4A3a8Z5Q`

### Firebase
- Project: `lost-and-found-6100a`
- Auth: Google & Email
- Database: Firestore

---

## Test the App

1. **Sign In**
   - Use Google with @drait.edu.in email
   - Or use email link sign-in

2. **Report Item**
   - Click "Report Lost Item" or "Report Found Item"
   - Fill in details
   - Upload photo (goes to Cloudinary)
   - Submit

3. **Browse Items**
   - Click "Browse"
   - See all reported items
   - Filter by type, building, category
   - Search by title/description

4. **View Matches**
   - Click on an item
   - See potential matches
   - View match scores

---

## Troubleshooting

### Port Already in Use
```powershell
netstat -ano | findstr :8080
taskkill /PID <PID> /F
npm start
```

### Module Not Found
- Check browser console (F12)
- Verify file paths
- Try hard refresh (Ctrl+Shift+R)

### Can't Sign In
- Use @drait.edu.in email
- Check Firebase credentials
- Check browser console for errors

### Image Upload Fails
- Check Cloudinary credentials
- Verify file size (< 5MB)
- Check file format (JPEG/PNG)

---

## Documentation

- **LOCAL_SETUP.md** - Detailed setup guide
- **TROUBLESHOOTING.md** - Common issues
- **CLOUDINARY_SETUP.md** - Image upload guide
- **SETUP_COMPLETE.md** - Full overview

---

## Project Structure

```
public/
├── index.html          # Login
├── dashboard.html      # Main page
├── report.html         # Report item
├── items.html          # Browse items
├── item.html           # Item details
├── match.html          # Match details
├── admin.html          # Admin panel
├── desk.html           # Desk panel
├── js/                 # JavaScript
└── css/                # Styles

functions/
├── src/
│   ├── auth.ts
│   ├── matching.ts
│   ├── email.ts
│   └── desk.ts
└── package.json

server.js              # Local dev server
package.json           # Scripts
firebase.json          # Firebase config
```

---

## Features

### For Everyone
- Report lost/found items
- Upload photos
- Browse items
- Search and filter
- View matches

### For Desk Staff
- Approve items
- Manage handovers
- Track items

### For Admins
- Full system access
- View audit logs
- Manage users

---

## Next Steps

1. ✅ Run `npm start`
2. ✅ Open http://localhost:8080
3. ✅ Sign in with Google
4. ✅ Report an item
5. ✅ Upload a photo
6. ✅ Browse items
7. ✅ Deploy to Firebase (when ready)

---

## Need Help?

1. Check browser console (F12)
2. Check server output
3. Read TROUBLESHOOTING.md
4. Check Firebase Console
5. Check Cloudinary Dashboard

---

## That's It!

You're ready to go. Start the server and enjoy! 🎉

```bash
npm start
```
