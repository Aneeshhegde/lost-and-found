# Complete Firebase Deployment Guide

## 📋 Prerequisites

- ✅ Firebase CLI installed
- ✅ Logged in to Firebase (`firebase login --no-localhost`)
- ✅ Project ID: `lost-and-found-6100a`

---

## 🔧 Step 1: Enable Firebase Services

### 1.1 Enable Cloud Storage

1. Go to: https://console.firebase.google.com/project/lost-and-found-6100a/storage
2. Click **"Get Started"**
3. Accept default settings
4. Click **"Create"**
5. Wait for setup to complete ✅

### 1.2 Enable Firestore Database

1. Go to: https://console.firebase.google.com/project/lost-and-found-6100a/firestore
2. Click **"Create Database"**
3. Select **"Production mode"**
4. Choose region: **asia-south1** (or nearest to India)
5. Click **"Create"**
6. Wait for setup to complete ✅

### 1.3 Enable Authentication

1. Go to: https://console.firebase.google.com/project/lost-and-found-6100a/authentication/providers
2. Click **"Google"**
   - Enable it
   - Add your email as test user (optional)
   - Click "Save"
3. Click **"Email Link (passwordless)"**
   - Enable it
   - Click "Save"
4. ✅ Done

---

## 🚀 Step 2: Deploy to Firebase

### 2.1 Open Terminal

Open PowerShell or Command Prompt in your project folder:
```
C:\Users\anees\Desktop\Mini Project
```

### 2.2 Run Deploy Command

```powershell
firebase deploy
```

### 2.3 Wait for Completion

The deployment will show:
```
✔ Deploy complete!

Project Console: https://console.firebase.google.com/project/lost-and-found-6100a
Hosting URL: https://lost-and-found-6100a.web.app
```

**Expected time**: 2-5 minutes

---

## ✅ Step 3: Verify Deployment

### 3.1 Check Hosting

Visit: https://lost-and-found-6100a.web.app

You should see the login page ✅

### 3.2 Check Functions

Go to: https://console.firebase.google.com/project/lost-and-found-6100a/functions

You should see 6 functions deployed:
- ✅ onAuthCreate
- ✅ onAuthDelete
- ✅ computeMatches
- ✅ adminApproveMatch
- ✅ onMatchApproved
- ✅ deskHandover

### 3.3 Check Firestore Rules

Go to: https://console.firebase.google.com/project/lost-and-found-6100a/firestore/rules

You should see your security rules deployed ✅

### 3.4 Check Storage Rules

Go to: https://console.firebase.google.com/project/lost-and-found-6100a/storage/rules

You should see your storage rules deployed ✅

---

## 🌱 Step 4: Seed Data (Optional)

### 4.1 Download Service Account Key

1. Go to: https://console.firebase.google.com/project/lost-and-found-6100a/settings/serviceaccounts/adminsdk
2. Click **"Generate new private key"**
3. Save as `serviceAccountKey.json` in your project folder

### 4.2 Seed Buildings

```powershell
node seed-buildings.js
```

Expected output:
```
✓ Created Admin Block
✓ Created Central Library
✓ Created CS/IS Block
... (14 buildings total)
✓ All buildings seeded successfully!
```

### 4.3 Seed Demo Data (Optional)

```powershell
node seed-demo-data.js
```

Expected output:
```
Creating demo users...
✓ Created student1@drait.edu.in (student)
✓ Created student2@drait.edu.in (student)
✓ Created admin@drait.edu.in (admin)
✓ Created desk@drait.edu.in (desk)

Creating demo items...
✓ Created item: Blue Backpack (lost)
✓ Created item: Blue Backpack (found)
... (8 items total)
✓ Demo data seeded successfully!
```

---

## 👤 Step 5: Create Admin User

### 5.1 Sign In to Your App

1. Visit: https://lost-and-found-6100a.web.app
2. Sign in with your email (any email works for now)

### 5.2 Set Admin Role

1. Go to: https://console.firebase.google.com/project/lost-and-found-6100a/authentication/users
2. Find your user email
3. Click on the user
4. Scroll to "Custom claims"
5. Click "Edit"
6. Paste this:
```json
{
  "role": "admin"
}
```
7. Click "Save"

### 5.3 Verify

1. Sign out from the app
2. Sign in again
3. You should see the Admin Dashboard ✅

---

## 🔐 Step 6: Configure Email (Optional)

If you want email notifications:

### 6.1 Get SendGrid API Key

1. Create account at: https://sendgrid.com
2. Create API key in Settings → API Keys
3. Copy the key

### 6.2 Set Functions Config

```powershell
firebase functions:config:set sendgrid.api_key="YOUR_SENDGRID_KEY"
firebase functions:config:set mail.from="lostfound@drait.edu.in"
firebase functions:config:set site.base_url="https://lost-and-found-6100a.web.app"
```

### 6.3 Redeploy Functions

```powershell
firebase deploy --only functions
```

---

## 🧪 Step 7: Test the App

### 7.1 Test Sign In

1. Visit: https://lost-and-found-6100a.web.app
2. Try Google Sign-In
3. Try Email Link Sign-In

### 7.2 Test Item Reporting

1. Sign in
2. Click "Report Lost Item"
3. Fill form and submit
4. Check Firestore Console for data

### 7.3 Test Admin Features

1. Sign in as admin user
2. Go to Admin page
3. Approve pending items
4. Approve suggested matches

### 7.4 Check Logs

```powershell
firebase functions:log
```

---

## 📊 Deployment Checklist

- [ ] Cloud Storage enabled
- [ ] Firestore Database created
- [ ] Authentication enabled (Google + Email Link)
- [ ] `firebase deploy` completed successfully
- [ ] Hosting URL accessible
- [ ] Functions deployed (6 functions visible)
- [ ] Firestore rules deployed
- [ ] Storage rules deployed
- [ ] Buildings seeded (optional)
- [ ] Demo data seeded (optional)
- [ ] Admin user created
- [ ] Email configured (optional)
- [ ] App tested

---

## 🆘 Troubleshooting

### Error: "Storage has not been set up"
**Solution**: Go to Firebase Console → Storage → Get Started

### Error: "Firestore not initialized"
**Solution**: Go to Firebase Console → Firestore → Create Database

### Error: "Authentication provider not enabled"
**Solution**: Go to Firebase Console → Authentication → Enable Google & Email Link

### Error: "Functions deployment failed"
**Solution**: 
```powershell
cd functions
npm run build
cd ..
firebase deploy --only functions
```

### Error: "Permission denied"
**Solution**:
```powershell
firebase logout
firebase login --no-localhost
firebase deploy
```

### Functions not triggering
**Solution**: Check logs:
```powershell
firebase functions:log
```

---

## 📱 Access Your App

**Production URL**: https://lost-and-found-6100a.web.app

**Firebase Console**: https://console.firebase.google.com/project/lost-and-found-6100a

**Functions Logs**: https://console.firebase.google.com/project/lost-and-found-6100a/functions/logs

**Firestore Data**: https://console.firebase.google.com/project/lost-and-found-6100a/firestore/data

---

## 🎯 Quick Command Reference

```powershell
# Login to Firebase
firebase login --no-localhost

# Deploy everything
firebase deploy

# Deploy only hosting
firebase deploy --only hosting

# Deploy only functions
firebase deploy --only functions

# Deploy only rules
firebase deploy --only firestore:rules,storage

# View function logs
firebase functions:log

# Seed buildings
node seed-buildings.js

# Seed demo data
node seed-demo-data.js

# Check project
firebase projects:list
```

---

## ✨ You're Done!

Your app is now live at: **https://lost-and-found-6100a.web.app** 🎉

**Next steps**:
1. Test the app
2. Add more buildings if needed
3. Customize email templates
4. Set up monitoring and alerts

---

**Need help?** See:
- `SETUP.md` - Detailed setup
- `USER_GUIDE.md` - How to use the app
- `API.md` - API reference
- `TESTING.md` - Testing procedures
