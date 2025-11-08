# Quick Start Guide

## 5-Minute Setup

### Prerequisites
- Firebase project created
- Node.js 18+ installed
- Firebase CLI installed (`npm install -g firebase-tools`)

### Step 1: Configure Firebase (2 min)

```bash
# Update .firebaserc with your project ID
# Update public/js/firebase.js with your Firebase config
```

### Step 2: Set Email Service (1 min)

```bash
# SendGrid
firebase functions:config:set sendgrid.api_key="YOUR_KEY"
firebase functions:config:set mail.from="lostfound@drait.edu.in"
firebase functions:config:set site.base_url="https://lostfound.drait.edu.in"
```

### Step 3: Deploy (2 min)

```bash
npm install
cd functions && npm install && cd ..
npm run build:functions
firebase deploy
```

### Step 4: Seed Data (Optional)

```bash
# Download service account key first
node seed-buildings.js
node seed-demo-data.js
```

### Step 5: Create Admin User

1. Sign in with @drait.edu.in email
2. In Firebase Console → Authentication, find your user
3. Edit custom claims: `{"role": "admin"}`

**Done!** 🎉

---

## Testing the App

### Test Scenario 1: Report Item

1. Sign in as student1@drait.edu.in
2. Click "Report Lost Item"
3. Fill form and submit
4. Item appears in Firestore

### Test Scenario 2: Find Match

1. Sign in as student2@drait.edu.in
2. Report a similar found item
3. Go to admin dashboard
4. Approve the suggested match
5. Check student1's email for notification

### Test Scenario 3: Complete Handover

1. Sign in as desk@drait.edu.in
2. Go to Desk page
3. Click "Complete Handover"
4. Items marked as returned

---

## Common Commands

```bash
# Deploy everything
firebase deploy

# Deploy only functions
firebase deploy --only functions

# Deploy only hosting
firebase deploy --only hosting

# Deploy only rules
firebase deploy --only firestore:rules,storage

# View logs
firebase functions:log

# Start emulator
firebase emulators:start

# Seed buildings
node seed-buildings.js

# Seed demo data
node seed-demo-data.js
```

---

## File Checklist

Before deploying, ensure you have:

- [ ] `.firebaserc` - Updated with project ID
- [ ] `public/js/firebase.js` - Updated with Firebase config
- [ ] `functions/src/` - All TypeScript files present
- [ ] `public/` - All HTML and JS files present
- [ ] `firestore.rules` - Security rules
- [ ] `storage.rules` - Storage rules
- [ ] `firebase.json` - Hosting config

---

## Troubleshooting

**Functions won't deploy**
```bash
npm run build:functions  # Check for TypeScript errors
firebase deploy --only functions  # Try again
```

**Firestore rules error**
- Check syntax in firestore.rules
- Verify all indexes created
- Check Firebase Console for errors

**Email not sending**
- Verify SendGrid API key
- Check Functions logs: `firebase functions:log`
- Verify `mail.from` is authorized

**Can't sign in**
- Ensure @drait.edu.in email used
- Check Firebase Auth settings
- Verify Google Sign-In configured

---

## Next Steps

1. Read `SETUP.md` for detailed setup
2. Read `USER_GUIDE.md` for user documentation
3. Read `API.md` for API reference
4. Read `TESTING.md` for testing procedures
5. Customize email templates in `functions/src/email.ts`
6. Add more buildings to Firestore
7. Configure monitoring and alerts

---

## Support

- **Documentation**: See README.md and other .md files
- **Issues**: Check Firebase Console logs
- **Questions**: Contact admin@drait.edu.in

---

**Ready to deploy?** Follow SETUP.md for detailed instructions.
