# Manual Deployment Steps

Since the CLI requires interactive authentication, follow these steps manually:

## Step 1: Authenticate with Firebase CLI

Open PowerShell/Command Prompt in your project directory and run:

```powershell
firebase login --no-localhost
```

This will:
1. Open a browser window
2. Ask you to sign in with Google
3. Ask for permission to access your Firebase account
4. Return an authorization code
5. Paste the code back into the terminal

## Step 2: Verify Authentication

After login completes, verify it worked:

```powershell
firebase projects:list
```

You should see your project: `lost-and-found-6100a`

## Step 3: Deploy to Firebase

Run the deployment command:

```powershell
firebase deploy
```

This will deploy:
- ✅ Cloud Functions (from `/functions/lib`)
- ✅ Firestore rules
- ✅ Storage rules
- ✅ Hosting (from `/public`)

**Expected output:**
```
✔ Deploy complete!

Project Console: https://console.firebase.google.com/project/lost-and-found-6100a
Hosting URL: https://lost-and-found-6100a.web.app
```

## Step 4: Access Your App

Once deployment completes, visit:

**https://lost-and-found-6100a.web.app**

## Troubleshooting

### "firebase: command not found"
```powershell
npm install -g firebase-tools
```

### "You do not have permission"
```powershell
firebase logout
firebase login --no-localhost
```

### Functions deployment fails
Check the build:
```powershell
cd functions
npm run build
cd ..
```

Then try deploying again:
```powershell
firebase deploy --only functions
```

### Firestore rules error
Deploy only hosting first:
```powershell
firebase deploy --only hosting
```

Then fix rules and deploy again:
```powershell
firebase deploy --only firestore:rules
```

## Deploy Individual Components

If you need to deploy specific parts:

```powershell
# Only hosting (frontend)
firebase deploy --only hosting

# Only functions
firebase deploy --only functions

# Only Firestore rules
firebase deploy --only firestore:rules

# Only storage rules
firebase deploy --only storage
```

## After Deployment

### 1. Enable Firebase Services

Go to: https://console.firebase.google.com/project/lost-and-found-6100a

Enable:
- [ ] Authentication (Google + Email Link)
- [ ] Firestore Database (production mode)
- [ ] Cloud Storage
- [ ] Cloud Functions

### 2. Set Functions Configuration (Optional)

If you want email notifications:

```powershell
firebase functions:config:set sendgrid.api_key="YOUR_SENDGRID_KEY"
firebase functions:config:set mail.from="lostfound@drait.edu.in"
firebase functions:config:set site.base_url="https://lost-and-found-6100a.web.app"
```

Then redeploy functions:
```powershell
firebase deploy --only functions
```

### 3. Seed Demo Data (Optional)

```powershell
# First download service account key from Firebase Console
# Then run:
node seed-buildings.js
node seed-demo-data.js
```

### 4. Create Admin User

1. Sign in to your app at: https://lost-and-found-6100a.web.app
2. Go to Firebase Console → Authentication
3. Find your user
4. Click the user and edit custom claims:
```json
{
  "role": "admin"
}
```
5. Click Save

## Verify Deployment

After deployment:

1. Visit: https://lost-and-found-6100a.web.app
2. Try to sign in
3. Check Firebase Console → Functions → Logs for any errors
4. Check Firebase Console → Firestore for data

## Need Help?

- **Deployment issues**: See `DEPLOY_NOW.md`
- **Setup guide**: See `SETUP.md`
- **API reference**: See `API.md`
- **Testing**: See `TESTING.md`

---

**Your app is ready to deploy!** 🚀

Run: `firebase login --no-localhost` then `firebase deploy`
