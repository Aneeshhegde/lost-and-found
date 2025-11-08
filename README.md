# DR AIT Campus Lost & Found

A production-ready web application for managing lost and found items at Dr. Ambedkar Institute of Technology, Bengaluru.

## Features

- **Domain-Gated Authentication**: Only @drait.edu.in emails allowed (Google Sign-In + Email Link)
- **Item Reporting**: Report lost/found items with photos, category, location, and timestamp
- **Smart Matching Algorithm**: TF-IDF text similarity + category + building proximity + time decay
- **Admin Approval**: Admin approves matches and automatically emails item owners
- **Desk Handover**: Desk staff mark items as handed over and returned
- **Chat System**: Matched parties can communicate securely
- **Analytics**: Admin dashboard with statistics and audit logs
- **Responsive Design**: Works on desktop, tablet, and mobile

## Setup Instructions

### Prerequisites

- Firebase project (create at https://console.firebase.google.com)
- Node.js 18+
- Firebase CLI (`npm install -g firebase-tools`)
- SendGrid account (for email) or SMTP credentials

### 1. Firebase Project Setup

1. Create a new Firebase project
2. Enable Authentication:
   - Google Sign-In
   - Email Link Sign-In
3. Create a Firestore database (production mode)
4. Enable Storage
5. Enable Cloud Functions (Node 18)

### 2. Configure Firebase

Update `.firebaserc`:
```json
{
  "projects": {
    "default": "your-project-id"
  }
}
```

### 3. Update Firebase Config

Edit `public/js/firebase.js` with your Firebase config:
```javascript
const firebaseConfig = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'your-project.firebaseapp.com',
  projectId: 'your-project-id',
  storageBucket: 'your-project.appspot.com',
  messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
  appId: 'YOUR_APP_ID',
};
```

### 4. Set Functions Configuration

```bash
firebase functions:config:set sendgrid.api_key="YOUR_SENDGRID_KEY"
firebase functions:config:set mail.from="lostfound@drait.edu.in"
firebase functions:config:set site.base_url="https://lostfound.drait.edu.in"
```

Or for SMTP:
```bash
firebase functions:config:set smtp.host="smtp.gmail.com"
firebase functions:config:set smtp.port="587"
firebase functions:config:set smtp.user="your-email@gmail.com"
firebase functions:config:set smtp.pass="your-app-password"
```

### 5. Deploy

```bash
# Deploy everything
firebase deploy

# Or deploy specific components
firebase deploy --only functions
firebase deploy --only hosting
firebase deploy --only firestore:rules,storage
```

### 6. Seed Buildings (Optional)

Create a script to seed buildings:

```bash
firebase firestore:delete buildings --recursive
```

Then use the Firebase Console to add buildings:
- Admin Block
- Central Library
- CS/IS Block
- ECE Block
- Mechanical Block
- Civil Block
- Workshop
- Auditorium
- Canteen
- Parking (Main)
- Sports Complex
- Hostel A
- Hostel B
- Exam Section

### 7. Create Admin User

1. Sign in with @drait.edu.in email
2. In Firebase Console, go to Authentication
3. Find the user and edit custom claims:
```json
{
  "role": "admin"
}
```

## Firestore Security Rules

All rules are in `firestore.rules`:
- Users can only read/write their own profile
- Admins can read all users
- Items can be created/edited by owner until returned
- Admins can edit items anytime
- Matches are read-only for involved parties
- Only admins can approve matches
- Chat messages only visible to matched parties after approval

## Cloud Functions

### Auth Triggers
- `onAuthCreate`: Enforce @drait.edu.in domain, set role='student', create user doc
- `onAuthDelete`: Clean up user document

### Callable Functions
- `computeMatches(itemId)`: Find and score candidate matches
- `deskHandover(matchId)`: Complete handover, mark items returned

### Firestore Triggers
- `onMatchApproved`: Send email to lost item owner when match approved

## Matching Algorithm

Score = 0.5×textSim + 0.2×category + 0.15×building + 0.1×time + 0.05×image

- **textSim**: Cosine similarity of TF-IDF vectors (title + description)
- **category**: 1.0 if same, 0.5 if different
- **building**: 1.0 same, 0.7 neighbor, 0.4 else
- **time**: exp(-|days|/7)
- **image**: 0.8 if both have photos, 0 else

## Acceptance Tests

- [ ] Non-@drait.edu.in sign-ins are rejected
- [ ] Reporting "Lost Phone at CS/IS Block" shows 2+ suggested matches
- [ ] Admin approves match → owner receives email
- [ ] Desk completes handover → both items marked returned/closed
- [ ] Admin analytics show #returned, avg days, top buildings

## Emulator Setup

```bash
firebase emulators:start
```

Then uncomment in `public/js/firebase.js`:
```javascript
connectFunctionsEmulator(functions, 'localhost', 5001);
```

## Deployment

### Firebase Hosting
```bash
firebase deploy --only hosting
```

### Cloud Functions
```bash
firebase deploy --only functions
```

### Firestore Rules
```bash
firebase deploy --only firestore:rules
```

## Environment Variables

Set via Firebase Functions Config:
- `sendgrid.api_key`: SendGrid API key
- `mail.from`: From email address
- `site.base_url`: Base URL for email links

## Support

For issues or questions, contact the DR AIT IT team.

## License

© 2024 Dr. Ambedkar Institute of Technology, Bengaluru
