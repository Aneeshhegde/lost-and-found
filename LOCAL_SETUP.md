# Local Development Setup Guide

## Quick Start

### 1. Start the Local Server

```bash
npm start
```

Or use the dev alias:

```bash
npm run dev
```

The server will start at: **http://localhost:8080**

### 2. Open in Browser

Navigate to: http://localhost:8080

You should see the login page.

## What's Included

✅ **Local HTTP Server** - Serves the public folder
✅ **SPA Routing** - Automatically redirects to index.html for unknown routes
✅ **MIME Type Support** - Proper content types for all file types
✅ **Cache Control** - No-cache headers for development
✅ **CORS Enabled** - Allows cross-origin requests

## Project Structure

```
Mini Project/
├── public/                 # Frontend files (served by server)
│   ├── index.html         # Login page
│   ├── dashboard.html     # Main dashboard
│   ├── report.html        # Report item page
│   ├── items.html         # Browse items
│   ├── item.html          # Item details
│   ├── match.html         # Match details
│   ├── matches.html       # Browse matches
│   ├── my-reports.html    # User's reports
│   ├── admin.html         # Admin panel
│   ├── desk.html          # Desk staff panel
│   ├── js/                # JavaScript modules
│   │   ├── firebase.js    # Firebase config
│   │   ├── auth.js        # Authentication
│   │   ├── api.js         # Firestore & Cloudinary API
│   │   ├── cloudinary.js  # Cloudinary upload
│   │   └── *.js           # Page modules
│   └── css/               # Stylesheets
├── functions/             # Cloud Functions (TypeScript)
├── server.js              # Local development server
├── package.json           # Dependencies & scripts
└── firebase.json          # Firebase config
```

## Available Scripts

```bash
# Start local development server
npm start
npm run dev

# Build cloud functions
npm run build
npm run build:functions

# Deploy to Firebase
npm run deploy
npm run deploy:functions
npm run deploy:hosting
npm run deploy:rules

# Firebase emulator
npm run serve
```

## Features

### Authentication
- Google Sign-In (requires @drait.edu.in email)
- Email Link Sign-In
- Role-based access (student, desk, admin)

### Image Upload
- Images upload to Cloudinary
- Automatic compression (max 1200x1200px)
- Organized in folders (items/, users/)

### Database
- Firestore for data storage
- Real-time updates
- Audit logging

### Matching Algorithm
- Text similarity matching
- Category matching
- Building proximity
- Time-based scoring
- Image similarity (when available)

## Troubleshooting

### Port Already in Use

If port 8080 is already in use:

```bash
# Find process using port 8080
netstat -ano | findstr :8080

# Kill process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

Or modify `server.js` to use a different port:

```javascript
const PORT = 3000; // Change to any available port
```

### Module Not Found Errors

**Problem:** `Cannot find module 'firebase'`

**Solution:** This is normal - the app uses Firebase SDK from CDN, not npm.

### Firebase Connection Issues

**Problem:** App loads but can't sign in

**Solution:** 
1. Check Firebase credentials in `public/js/firebase.js`
2. Ensure Firebase project is active
3. Check browser console for errors (F12)

### Cloudinary Upload Fails

**Problem:** Images won't upload

**Solution:**
1. Verify Cloudinary credentials in `public/js/cloudinary.js`
2. Check that upload preset is set to "Unsigned"
3. Check browser console for error details

### CORS Errors

**Problem:** Cross-origin request blocked

**Solution:**
- Local server handles CORS automatically
- Cloudinary API has CORS enabled
- Firebase handles CORS for Firestore

## Development Workflow

1. **Start Server**
   ```bash
   npm start
   ```

2. **Open Browser**
   - Navigate to http://localhost:8080

3. **Make Changes**
   - Edit files in `public/` folder
   - Changes are reflected immediately (refresh browser)

4. **Test Features**
   - Sign in with Google or email link
   - Report items (uploads to Cloudinary)
   - Browse items
   - View matches

5. **Check Console**
   - Open DevTools (F12)
   - Check Console tab for errors
   - Check Network tab for API calls

## Important Notes

### Firebase Configuration
- API keys are public (this is normal for web apps)
- Security is enforced by Firestore rules
- Check `firestore.rules` for access control

### Cloudinary Configuration
- Upload preset is unsigned (no API key needed)
- Images are public after upload
- Deletion requires server-side authentication

### Local vs Production
- Local server is for development only
- Use Firebase Hosting for production
- Cloud Functions run on Firebase servers

## Next Steps

1. ✅ Start the local server
2. ✅ Test login functionality
3. ✅ Test image upload to Cloudinary
4. ✅ Test item reporting
5. ✅ Test browsing items
6. ✅ Deploy to Firebase when ready

## Support

- **Firebase Docs:** https://firebase.google.com/docs
- **Cloudinary Docs:** https://cloudinary.com/documentation
- **MDN Web Docs:** https://developer.mozilla.org

## Server Code

The `server.js` file provides:
- Static file serving
- SPA routing (redirects unknown routes to index.html)
- MIME type detection
- Error handling
- CORS support

No additional dependencies needed - uses Node.js built-in modules only.
