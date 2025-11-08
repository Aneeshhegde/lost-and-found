# Quick Firebase Setup (5 Minutes)

## ⚠️ Required Before Deployment

Your Firebase project needs 3 services enabled. Follow these steps:

---

## 🔧 Step 1: Enable Cloud Storage (2 min)

1. **Go to**: https://console.firebase.google.com/project/lost-and-found-6100a/storage
2. **Click**: "Get Started"
3. **Accept** default settings
4. **Click**: "Create"
5. **Wait** for setup to complete ✅

---

## 🔧 Step 2: Enable Firestore Database (2 min)

1. **Go to**: https://console.firebase.google.com/project/lost-and-found-6100a/firestore
2. **Click**: "Create Database"
3. **Select**: "Production mode"
4. **Choose region**: "asia-south1"
5. **Click**: "Create"
6. **Wait** for setup to complete ✅

---

## 🔧 Step 3: Enable Authentication (1 min)

1. **Go to**: https://console.firebase.google.com/project/lost-and-found-6100a/authentication/providers
2. **Click**: "Google"
   - Click "Enable"
   - Click "Save"
3. **Click**: "Email Link (passwordless)"
   - Click "Enable"
   - Click "Save"
4. ✅ Done

---

## ✅ After Setup

Once all 3 services are enabled, run in terminal:

```powershell
firebase deploy
```

---

## 🎯 Quick Links

- **Storage**: https://console.firebase.google.com/project/lost-and-found-6100a/storage
- **Firestore**: https://console.firebase.google.com/project/lost-and-found-6100a/firestore
- **Authentication**: https://console.firebase.google.com/project/lost-and-found-6100a/authentication/providers

---

**Do these 3 steps, then run `firebase deploy` again!** 🚀
