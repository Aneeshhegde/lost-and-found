# API Documentation

## Cloud Functions

### Auth Triggers

#### onAuthCreate
**Type**: Auth onCreate trigger

**Triggered when**: User signs up

**Behavior**:
1. Checks if email ends with @drait.edu.in
2. If not, disables account and logs
3. If yes:
   - Sets custom claim: `role: 'student'`
   - Creates user document in Firestore
   - Logs user creation

**Example**:
```javascript
// Automatic - no manual call needed
// User signs in → onAuthCreate fires
```

#### onAuthDelete
**Type**: Auth onDelete trigger

**Triggered when**: User account deleted

**Behavior**:
1. Deletes user document from Firestore
2. Logs deletion

---

### Callable Functions

#### computeMatches
**Type**: Callable Cloud Function

**URL**: `functions.httpsCallable('computeMatches')`

**Parameters**:
```javascript
{
  itemId: string  // ID of item to find matches for
}
```

**Returns**:
```javascript
{
  matches: [
    {
      lostId: string,
      foundId: string,
      score: number,           // 0-1
      scoreBreakdown: {
        text: number,          // 0-1
        category: number,      // 0-1
        building: number,      // 0-1
        time: number,          // 0-1
        image: number          // 0-1
      },
      state: 'suggested',
      createdAt: Timestamp
    }
  ]
}
```

**Example**:
```javascript
import { computeMatches } from '/js/api.js';

const result = await computeMatches('item_123');
console.log(result.matches);  // Top 5 matches
```

**Algorithm**:
```
Score = 0.5×textSim + 0.2×category + 0.15×building + 0.1×time + 0.05×image

textSim: Cosine similarity of TF-IDF vectors
category: 1.0 if same, 0.5 if different
building: 1.0 same, 0.7 neighbor, 0.4 else
time: exp(-|days|/7)
image: 0.8 if both have photos, 0 else
```

**Filters**:
- Opposite type (lost ↔ found)
- Similar category
- Within ±30 days
- Same or neighbor building
- Status: pending or approved

---

#### deskHandover
**Type**: Callable Cloud Function

**URL**: `functions.httpsCallable('deskHandover')`

**Parameters**:
```javascript
{
  matchId: string  // ID of match to complete
}
```

**Returns**:
```javascript
{
  success: boolean,
  matchId: string
}
```

**Behavior**:
1. Updates match state: 'approved' → 'returned'
2. Updates lost item status: 'approved' → 'returned'
3. Updates found item status: 'approved' → 'closed'
4. Writes audit log

**Example**:
```javascript
import { deskHandover } from '/js/api.js';

await deskHandover('match_123');
// Match and items updated
```

---

### HTTP Functions

#### adminApproveMatch
**Type**: HTTP Cloud Function

**URL**: `https://region-project.cloudfunctions.net/adminApproveMatch`

**Method**: POST

**Body**:
```json
{
  "matchId": "string",
  "approvedBy": "string"  // User UID
}
```

**Response**:
```json
{
  "success": true,
  "matchId": "string"
}
```

**Behavior**:
1. Updates match state: 'suggested' → 'approved'
2. Sets approvedBy and approvedAt
3. Triggers onMatchApproved

---

### Firestore Triggers

#### onMatchApproved
**Type**: Firestore onUpdate trigger

**Triggered when**: Match document updated with state='approved'

**Behavior**:
1. Gets lost and found items
2. Gets lost item owner
3. Sends email to owner with:
   - Item title
   - Found building
   - Pickup location
   - Link to match detail
4. Updates match: notified=true, state='notified'
5. Writes audit log

**Email Template**:
```
Subject: DR AIT Lost & Found: Your item may be found (Ref #{matchId})

Body:
  Greeting with owner name
  Item title and found building
  Pickup location: Admin Block – Room 108, 10:00–17:00 (Mon–Fri)
  Button to match detail page
```

---

## Firestore API

### Collections

#### users/{uid}
**Document**:
```javascript
{
  name: string,
  email: string,
  role: 'student' | 'staff' | 'desk' | 'admin',
  department?: string,
  year?: number,
  phone?: string,
  photoUrl?: string,
  createdAt: Timestamp
}
```

**Queries**:
```javascript
// Get user
const user = await getUser(uid);

// Update user
await updateUser(uid, { phone: '9876543210' });
```

---

#### buildings/{code}
**Document**:
```javascript
{
  code: string,
  name: string,
  lat?: number,
  lng?: number,
  neighbors?: [string]  // Array of building codes
}
```

**Queries**:
```javascript
// Get all buildings
const buildings = await getBuildings();

// Get specific building
const building = await getBuilding('CS');
```

---

#### items/{itemId}
**Document**:
```javascript
{
  type: 'lost' | 'found',
  title: string,
  category: 'ID Card' | 'Book' | 'Bag' | 'Phone' | 'Laptop' | 'Wallet' | 'Keys' | 'Others',
  description: string,
  photos: [string],  // URLs
  phash?: [number],  // Perceptual hash
  building: string,
  room?: string,
  geo?: GeoPoint,
  occurredAt: Timestamp,
  postedBy: string,  // User UID
  status: 'pending' | 'approved' | 'at_desk' | 'matched' | 'returned' | 'closed',
  deskSlot?: string,
  createdAt: Timestamp
}
```

**Queries**:
```javascript
// Get item
const item = await getItem(itemId);

// Get items with filters
const result = await getItems({
  type: 'lost',
  building: 'CS',
  category: 'Phone'
}, pageSize, pageToken);

// Get user's items
const items = await getItemsByUser(uid);

// Create item
const itemId = await createItem({
  type: 'lost',
  title: 'Blue Backpack',
  category: 'Bag',
  description: '...',
  building: 'CS',
  occurredAt: Timestamp.now(),
  postedBy: uid,
  status: 'pending',
  photos: []
});

// Update item
await updateItem(itemId, { status: 'approved' });

// Delete item
await deleteItem(itemId);
```

---

#### matches/{matchId}
**Document**:
```javascript
{
  lostId: string,
  foundId: string,
  score: number,
  scoreBreakdown: {
    text: number,
    category: number,
    building: number,
    time: number,
    image: number
  },
  state: 'suggested' | 'approved' | 'notified' | 'handover_pending' | 'returned' | 'closed',
  approvedBy?: string,
  approvedAt?: Timestamp,
  notified?: boolean,
  createdAt: Timestamp
}
```

**Queries**:
```javascript
// Get match
const match = await getMatch(matchId);

// Get matches with filters
const matches = await getMatches({ state: 'approved' });

// Create match (usually automatic)
const matchId = await createMatch({
  lostId: '...',
  foundId: '...',
  score: 0.85,
  scoreBreakdown: {...},
  state: 'suggested'
});

// Update match
await updateMatch(matchId, { state: 'approved' });
```

---

#### matches/{matchId}/messages/{messageId}
**Document**:
```javascript
{
  by: string,        // User UID
  text: string,
  at: Timestamp
}
```

**Queries**:
```javascript
// Send message
const messageId = await sendMessage(matchId, 'Hello!', userId);

// Get messages
const messages = await getMessages(matchId);
```

---

#### auditLogs/{logId}
**Document**:
```javascript
{
  actor: string,     // User UID or 'system'
  action: string,    // e.g., 'item_created', 'match_approved'
  targetType: 'item' | 'match' | 'user',
  targetId: string,
  meta: object,      // Additional data
  at: Timestamp
}
```

**Queries**:
```javascript
// Get audit logs
const logs = await getAuditLogs(limit);

// Add audit log
await addAuditLog(
  userId,
  'item_created',
  'item',
  itemId,
  { category: 'Phone' }
);
```

---

## Storage API

### Paths

#### items/{itemId}/{filename}
**Allowed**: Item owner

**MIME types**: image/jpeg, image/png

**Max size**: 5MB

**Example**:
```javascript
const url = await uploadItemPhoto(itemId, file);
```

#### users/{uid}/profile.jpg
**Allowed**: User themselves

**MIME types**: image/jpeg, image/png

**Max size**: 5MB

**Example**:
```javascript
const url = await uploadUserPhoto(uid, file);
```

---

## Security Rules

### Firestore Rules

```
Require: auth && email.endsWith('@drait.edu.in')

users/{uid}:
  read: self or admin
  write: self or admin

items/{itemId}:
  read: authenticated
  create: owner
  update: owner (until returned) or admin
  delete: admin

matches/{matchId}:
  read: party to match or admin
  write: admin only

matches/{matchId}/messages/{messageId}:
  read: party to match (after approval)
  write: party to match (after approval)

auditLogs/{logId}:
  read: admin only
  write: admin only
```

### Storage Rules

```
Require: auth && email.endsWith('@drait.edu.in')

items/{itemId}/{filename}:
  read: authenticated
  write: item owner
  validate: JPEG/PNG, ≤5MB

users/{uid}/{filename}:
  read: authenticated
  write: user themselves
  validate: JPEG/PNG, ≤5MB
```

---

## Error Handling

### Common Errors

```javascript
// Authentication errors
"Only @drait.edu.in emails are allowed"
"User not authenticated"

// Firestore errors
"Item not found"
"Match not found"
"Permission denied"

// Storage errors
"File type not allowed"
"File size exceeds limit"

// Function errors
"Internal server error"
"Invalid argument"
```

### Error Handling Pattern

```javascript
try {
  const result = await computeMatches(itemId);
} catch (error) {
  console.error('Error:', error.message);
  // Handle error
}
```

---

## Rate Limiting

- Firestore: 50,000 reads/day (free tier)
- Storage: 1GB/day (free tier)
- Functions: 2M invocations/month (free tier)

---

## Pagination

```javascript
const { items, nextPageToken } = await getItems(filters, 20);

// Get next page
const { items: nextItems, nextPageToken: nextToken } = 
  await getItems(filters, 20, nextPageToken);
```

---

## Timestamps

All timestamps are Firestore Timestamp objects:

```javascript
// Create timestamp
const now = Timestamp.now();

// Convert to Date
const date = now.toDate();

// Convert from Date
const timestamp = Timestamp.fromDate(new Date());
```

---

## Best Practices

1. **Always validate input** before sending to functions
2. **Use pagination** for large result sets
3. **Cache results** where appropriate
4. **Handle errors gracefully** with user-friendly messages
5. **Log important actions** to audit logs
6. **Compress images** before upload
7. **Use indexes** for complex queries
8. **Monitor function performance** in Firebase Console
