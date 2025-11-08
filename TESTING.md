# Testing Guide

## Unit Tests

### Authentication Tests

```javascript
// Test: Non-@drait.edu.in email rejected
- Sign in with non-drait email
- Expected: Account disabled, error message shown

// Test: Google Sign-In works
- Click "Sign in with Google"
- Select @drait.edu.in account
- Expected: Redirected to dashboard

// Test: Email Link Sign-In works
- Enter @drait.edu.in email
- Click "Send link"
- Check email for link
- Click link
- Expected: Signed in, redirected to dashboard
```

### Item Reporting Tests

```javascript
// Test: Report lost item
- Go to Report page
- Select "Lost"
- Fill form with valid data
- Upload photo
- Submit
- Expected: Item created in Firestore, redirected to item detail

// Test: Report found item
- Go to Report page
- Select "Found"
- Fill form with valid data
- Upload multiple photos
- Submit
- Expected: Item created with photos in Storage

// Test: Validation
- Try to submit empty form
- Expected: Validation errors shown

// Test: Photo upload
- Drag and drop image
- Expected: Preview shown
- Remove photo
- Expected: Preview removed
```

### Matching Tests

```javascript
// Test: Compute matches
- Report "Lost Phone at CS/IS Block"
- Report "Found Phone at CS/IS Block"
- Go to lost item detail
- Expected: Found item shows as match with score > 0.5

// Test: Match scoring
- Similar items, same building: score > 0.7
- Similar items, neighbor building: score > 0.5
- Similar items, far building: score < 0.5
- Different categories: score lower

// Test: Match candidates
- Only opposite type considered
- Only similar category considered
- Only ±30 days considered
- Only same/neighbor building considered
```

### Admin Approval Tests

```javascript
// Test: Admin approves match
- Admin goes to Admin page
- Finds suggested match
- Clicks "Approve"
- Expected: Match state changes to 'approved'
- Expected: Email sent to lost item owner

// Test: Email notification
- Check lost owner's email
- Expected: Email received with:
  - Item title
  - Found building
  - Pickup location
  - Link to match detail

// Test: Match state transitions
- suggested → approved (admin)
- approved → notified (email trigger)
- notified → handover_pending (desk)
- handover_pending → returned (desk)
```

### Desk Handover Tests

```javascript
// Test: Complete handover
- Go to Desk page
- Find approved match
- Click "Complete Handover"
- Expected: Match state = 'returned'
- Expected: Lost item status = 'returned'
- Expected: Found item status = 'closed'

// Test: Audit log
- Check audit logs
- Expected: 'desk_handover' action logged
```

### Chat Tests

```javascript
// Test: Send message
- Go to approved match detail
- Type message
- Click Send
- Expected: Message appears in chat
- Expected: Message saved to Firestore

// Test: Chat visibility
- Suggested match: chat hidden
- Approved match: chat visible
- Only matched parties can see messages
```

### Admin Dashboard Tests

```javascript
// Test: Statistics
- Items returned: count correct
- Pending items: count correct
- Avg days to return: calculated correctly
- Top building: identified correctly

// Test: Pending items list
- Shows items with status='pending'
- Can approve items

// Test: Suggested matches list
- Shows matches with state='suggested'
- Can approve matches

// Test: Audit logs
- Shows recent actions
- Filters work correctly
```

## Integration Tests

### End-to-End Flow

```
1. User A signs in
2. User A reports "Lost Wallet at Admin Block"
3. User B signs in
4. User B reports "Found Wallet at Admin Block"
5. Admin approves match
6. User A receives email
7. User A and B chat
8. Desk staff completes handover
9. Both items marked returned/closed
```

### Security Tests

```javascript
// Test: Firestore rules
- Non-authenticated user: access denied
- Non-@drait.edu.in user: access denied
- User can read own profile
- User cannot read other profiles
- Admin can read all profiles
- User can create own items
- User cannot edit other items
- Admin can edit any items

// Test: Storage rules
- Non-authenticated: upload denied
- Non-JPEG/PNG: upload denied
- >5MB file: upload denied
- Valid file: upload allowed
- User can only upload to own folder
```

### Performance Tests

```javascript
// Test: Query performance
- Load 100 items: < 2 seconds
- Filter by building: < 1 second
- Search by text: < 2 seconds

// Test: Function performance
- computeMatches: < 5 seconds
- adminApproveMatch: < 2 seconds
- deskHandover: < 2 seconds

// Test: Image compression
- 5MB image: compressed to < 500KB
- Quality maintained
```

## Manual Testing Checklist

### Before Each Release

- [ ] Sign in with Google
- [ ] Sign in with Email Link
- [ ] Report lost item
- [ ] Report found item
- [ ] Upload photos
- [ ] Browse items
- [ ] Filter items
- [ ] Search items
- [ ] View item detail
- [ ] View suggested matches
- [ ] Admin approves match
- [ ] Check email received
- [ ] View match detail
- [ ] Send chat message
- [ ] Desk completes handover
- [ ] View admin dashboard
- [ ] Check audit logs

### Responsive Design

- [ ] Desktop (1920x1080)
- [ ] Tablet (768x1024)
- [ ] Mobile (375x667)
- [ ] All pages responsive
- [ ] Forms usable on mobile
- [ ] Images scale correctly

### Browser Compatibility

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari
- [ ] Mobile Chrome

### Accessibility

- [ ] Keyboard navigation works
- [ ] Screen reader compatible
- [ ] Color contrast sufficient
- [ ] Form labels present
- [ ] Error messages clear
- [ ] Focus indicators visible

## Test Data

### Demo Users

```
Admin:
- Email: admin@drait.edu.in
- Role: admin

Desk Staff:
- Email: desk@drait.edu.in
- Role: desk

Student 1:
- Email: student1@drait.edu.in
- Role: student

Student 2:
- Email: student2@drait.edu.in
- Role: student
```

### Demo Items

```
Lost Items:
- Blue Backpack (CS/IS Block)
- iPhone 14 (Admin Block)
- Student ID Card (Library)
- Laptop (ECE Block)

Found Items:
- Blue Backpack (CS/IS Block)
- Samsung Phone (Admin Block)
- ID Card (Library)
- Dell Laptop (ECE Block)
```

## Regression Testing

After each update:

- [ ] Authentication still works
- [ ] Item reporting still works
- [ ] Matching algorithm still works
- [ ] Admin approval still works
- [ ] Email sending still works
- [ ] Desk handover still works
- [ ] Chat still works
- [ ] Admin dashboard still works
- [ ] Security rules still enforced

## Performance Benchmarks

### Target Metrics

- Page load: < 3 seconds
- Item list load: < 2 seconds
- Match computation: < 5 seconds
- Email send: < 10 seconds
- Chat message send: < 1 second

### Monitoring

- Firebase Console → Functions → Logs
- Firebase Console → Firestore → Usage
- Firebase Console → Storage → Usage
- Firebase Console → Hosting → Analytics

## Bug Reporting

When reporting bugs, include:

1. Steps to reproduce
2. Expected behavior
3. Actual behavior
4. Browser/device info
5. Screenshots/videos
6. Console errors
7. Firebase logs

## Test Results Template

```
Date: _______________
Tester: _______________
Version: _______________

Passed: _____ / _____
Failed: _____ / _____

Issues Found:
1. _______________
2. _______________
3. _______________

Sign-off: _______________
```
