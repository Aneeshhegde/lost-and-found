# DR AIT Lost & Found - Setup Guide

## Quick Start

### Step 1: Create Firebase Project

1. Go to https://console.firebase.google.com
2. Click "Create a project"
3. Name: `drait-lost-found`
4. Accept terms and create

### Step 2: Enable Services

#### Authentication
1. Go to Authentication → Sign-in method
2. Enable **Google**
   - Add your Firebase project to Google Cloud Console
   - Configure OAuth consent screen
3. Enable **Email Link**
   - Set "Email link (passwordless sign-in)" to enabled

#### Firestore Database
1. Go to Firestore Database
2. Create database in **production mode**
3. Set location: `asia-south1` (or nearest)
4. Click "Create"

#### Cloud Storage
1. Go to Storage
2. Click "Get started"
3. Accept default rules
4. Create bucket

#### Cloud Functions
1. Go to Functions
2. Ensure billing is enabled
3. Create function (we'll deploy via CLI)

### Step 3: Update Configuration

#### Update `.firebaserc`
```json
{
  "projects": {
    "default": "drait-lost-found"
  }
}
```

Replace `drait-lost-found` with your actual Firebase project ID.

#### Update `public/js/firebase.js`

Get your Firebase config from Project Settings:
1. Go to Project Settings (⚙️ icon)
2. Copy the config object
3. Update `public/js/firebase.js`:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "drait-lost-found.firebaseapp.com",
  projectId: "drait-lost-found",
  storageBucket: "drait-lost-found.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
};
```

### Step 4: Set Up Email Service

#### Option A: SendGrid (Recommended)

1. Create SendGrid account at https://sendgrid.com
2. Create API key in Settings → API Keys
3. Set Firebase config:

```bash
firebase functions:config:set sendgrid.api_key="SG.xxxxx"
firebase functions:config:set mail.from="lostfound@drait.edu.in"
firebase functions:config:set site.base_url="https://lostfound.drait.edu.in"
```

#### Option B: SMTP (Gmail)

1. Enable 2FA on Gmail account
2. Create App Password: https://myaccount.google.com/apppasswords
3. Set Firebase config:

```bash
firebase functions:config:set smtp.host="smtp.gmail.com"
firebase functions:config:set smtp.port="587"
firebase functions:config:set smtp.user="your-email@gmail.com"
firebase functions:config:set smtp.pass="your-app-password"
firebase functions:config:set mail.from="lostfound@drait.edu.in"
firebase functions:config:set site.base_url="https://lostfound.drait.edu.in"
```

### Step 5: Deploy

#### Install dependencies
```bash
npm install
cd functions && npm install && cd ..
```

#### Build functions
```bash
npm run build:functions
```

#### Deploy everything
```bash
firebase deploy
```

Or deploy specific components:
```bash
firebase deploy --only functions
firebase deploy --only hosting
firebase deploy --only firestore:rules,storage
```

### Step 6: Seed Buildings

1. Download service account key:
   - Go to Project Settings → Service Accounts
   - Click "Generate new private key"
   - Save as `serviceAccountKey.json`

2. Run seed script:
```bash
node seed-buildings.js
```

### Step 7: Create Admin User

1. Sign in to the app with your @drait.edu.in email
2. In Firebase Console → Authentication, find your user
3. Click the user and edit custom claims:
```json
{
  "role": "admin"
}
```
4. Click "Save"

### Step 8: Test

1. Open https://lostfound.drait.edu.in (or your hosting URL)
2. Sign in with @drait.edu.in email
3. Report a test item
4. Check admin dashboard

## Firestore Security Rules

The `firestore.rules` file enforces:
- Only @drait.edu.in emails can access
- Users can only read/write their own profile
- Admins can read all users
- Items can be edited by owner until returned
- Admins can edit items anytime
- Matches are read-only for involved parties
- Only admins can approve matches
- Chat only visible to matched parties

## Storage Security Rules

The `storage.rules` file enforces:
- Only @drait.edu.in users can upload
- Only JPEG/PNG images allowed
- Max 5MB per file
- Item photos stored in `items/{itemId}/`
- User photos stored in `users/{uid}/`

## Cloud Functions

### Functions Deployed

1. **onAuthCreate** - Auth trigger
   - Enforces @drait.edu.in domain
   - Sets role='student' custom claim
   - Creates user document
   - Disables non-drait accounts

2. **onAuthDelete** - Auth trigger
   - Cleans up user document

3. **computeMatches** - Callable function
   - Finds candidate matches for an item
   - Computes similarity scores
   - Returns top 5 matches

4. **adminApproveMatch** - HTTP function
   - Admin-only approval endpoint
   - Sets match state to 'approved'

5. **deskHandover** - Callable function
   - Marks handover as complete
   - Updates item statuses

6. **onMatchApproved** - Firestore trigger
   - Sends email to lost item owner
   - Updates match state to 'notified'
   - Writes audit log

## Emulator Setup

For local development:

```bash
firebase emulators:start
```

Then uncomment in `public/js/firebase.js`:
```javascript
connectFunctionsEmulator(functions, 'localhost', 5001);
```

## Troubleshooting

### "Only @drait.edu.in emails allowed"
- Ensure Google Sign-In is configured with `hd: 'drait.edu.in'`
- Check Firebase Auth settings

### Functions not deploying
- Ensure billing is enabled on Firebase project
- Check Node.js version: `node --version` (should be 18+)
- Run `npm run build:functions` to check for TypeScript errors

### Emails not sending
- Check SendGrid API key is valid
- Verify `mail.from` is authorized in SendGrid
- Check Firebase Functions logs: `firebase functions:log`

### Firestore rules errors
- Ensure all indexes are created (check Firestore console)
- Verify user has @drait.edu.in email
- Check custom claims are set for admin users

## Deployment to Production

### Custom Domain

1. Go to Hosting → Custom domains
2. Add your domain (e.g., lostfound.drait.edu.in)
3. Follow DNS setup instructions
4. Update `site.base_url` in Functions config

### Monitoring

- **Functions**: Firebase Console → Functions → Logs
- **Firestore**: Firebase Console → Firestore → Logs
- **Hosting**: Firebase Console → Hosting → Analytics

### Scaling

- Firestore automatically scales
- Cloud Functions scale automatically
- Storage scales automatically
- Consider composite indexes for complex queries

## Backup & Recovery

### Firestore Backup
```bash
gcloud firestore export gs://your-bucket/backup
```

### Restore
```bash
gcloud firestore import gs://your-bucket/backup
```

## Support

For issues:
1. Check Firebase Console logs
2. Review security rules
3. Verify configuration
4. Check browser console for errors

## Next Steps

1. Customize email templates in `functions/src/email.ts`
2. Add more buildings to Firestore
3. Configure analytics
4. Set up monitoring alerts
5. Create user documentation
