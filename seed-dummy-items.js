// Seed dummy lost and found items into Firestore
// Run with: node seed-dummy-items.js

const admin = require('firebase-admin');

// Initialize Firebase Admin
const serviceAccount = require('./serviceAccountKey.json');
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();

// Dummy user ID (you can replace with actual user ID)
const DUMMY_USER_ID = 'dummy_user_123';

const dummyItems = [
  // Lost Items
  {
    type: 'lost',
    title: 'Blue Backpack',
    category: 'Bag',
    description: 'Navy blue backpack with laptop compartment. Has a small tear on the left strap. Contains important documents.',
    building: 'LIB',
    room: '201',
    occurredAt: new Date('2024-11-07T10:30:00'),
    postedBy: DUMMY_USER_ID,
    status: 'pending',
    photos: [],
    createdAt: admin.firestore.Timestamp.now(),
  },
  {
    type: 'lost',
    title: 'Student ID Card',
    category: 'ID Card',
    description: 'Student ID card with name "Rahul Sharma". Lost near the canteen area.',
    building: 'CANTEEN',
    room: '',
    occurredAt: new Date('2024-11-06T14:15:00'),
    postedBy: DUMMY_USER_ID,
    status: 'pending',
    photos: [],
    createdAt: admin.firestore.Timestamp.now(),
  },
  {
    type: 'lost',
    title: 'Black Wallet',
    category: 'Wallet',
    description: 'Black leather wallet with college ID and some cash. Lost in CS Block.',
    building: 'CS',
    room: '305',
    occurredAt: new Date('2024-11-05T16:45:00'),
    postedBy: DUMMY_USER_ID,
    status: 'pending',
    photos: [],
    createdAt: admin.firestore.Timestamp.now(),
  },
  {
    type: 'lost',
    title: 'Red Water Bottle',
    category: 'Others',
    description: 'Red stainless steel water bottle with stickers. Lost in sports complex.',
    building: 'SPORTS',
    room: '',
    occurredAt: new Date('2024-11-04T09:00:00'),
    postedBy: DUMMY_USER_ID,
    status: 'pending',
    photos: [],
    createdAt: admin.firestore.Timestamp.now(),
  },
  {
    type: 'lost',
    title: 'Engineering Textbook',
    category: 'Book',
    description: 'Engineering Mathematics textbook by RK Jain. Has my name written inside.',
    building: 'ECE',
    room: '102',
    occurredAt: new Date('2024-11-03T11:30:00'),
    postedBy: DUMMY_USER_ID,
    status: 'pending',
    photos: [],
    createdAt: admin.firestore.Timestamp.now(),
  },
  {
    type: 'lost',
    title: 'Silver Laptop',
    category: 'Laptop',
    description: 'Dell Inspiron 15 silver laptop. Lost in library study area.',
    building: 'LIB',
    room: '301',
    occurredAt: new Date('2024-11-02T15:20:00'),
    postedBy: DUMMY_USER_ID,
    status: 'pending',
    photos: [],
    createdAt: admin.firestore.Timestamp.now(),
  },

  // Found Items
  {
    type: 'found',
    title: 'iPhone 13',
    category: 'Phone',
    description: 'Black iPhone 13 with cracked screen protector. Found near parking area.',
    building: 'PARKING',
    room: '',
    occurredAt: new Date('2024-11-07T08:00:00'),
    postedBy: DUMMY_USER_ID,
    status: 'pending',
    photos: [],
    createdAt: admin.firestore.Timestamp.now(),
  },
  {
    type: 'found',
    title: 'Set of Keys',
    category: 'Keys',
    description: 'Bunch of keys with blue keychain. Found in Mechanical Block corridor.',
    building: 'MECH',
    room: '',
    occurredAt: new Date('2024-11-06T12:30:00'),
    postedBy: DUMMY_USER_ID,
    status: 'pending',
    photos: [],
    createdAt: admin.firestore.Timestamp.now(),
  },
  {
    type: 'found',
    title: 'Grey Hoodie',
    category: 'Others',
    description: 'Grey hoodie with DRAIT logo. Found in auditorium.',
    building: 'AUDIT',
    room: '',
    occurredAt: new Date('2024-11-05T18:00:00'),
    postedBy: DUMMY_USER_ID,
    status: 'pending',
    photos: [],
    createdAt: admin.firestore.Timestamp.now(),
  },
  {
    type: 'found',
    title: 'Calculator',
    category: 'Others',
    description: 'Scientific calculator Casio fx-991ES. Found in exam section.',
    building: 'EXAM',
    room: '101',
    occurredAt: new Date('2024-11-04T13:45:00'),
    postedBy: DUMMY_USER_ID,
    status: 'pending',
    photos: [],
    createdAt: admin.firestore.Timestamp.now(),
  },
  {
    type: 'found',
    title: 'Notebook',
    category: 'Book',
    description: 'Blue notebook with physics notes. Found in Civil Block.',
    building: 'CIVIL',
    room: '204',
    occurredAt: new Date('2024-11-03T10:15:00'),
    postedBy: DUMMY_USER_ID,
    status: 'pending',
    photos: [],
    createdAt: admin.firestore.Timestamp.now(),
  },
  {
    type: 'found',
    title: 'Headphones',
    category: 'Others',
    description: 'Black wireless headphones (Sony). Found in canteen.',
    building: 'CANTEEN',
    room: '',
    occurredAt: new Date('2024-11-02T17:30:00'),
    postedBy: DUMMY_USER_ID,
    status: 'pending',
    photos: [],
    createdAt: admin.firestore.Timestamp.now(),
  },
  {
    type: 'found',
    title: 'Umbrella',
    category: 'Others',
    description: 'Black umbrella with wooden handle. Found near admin block.',
    building: 'ADMIN',
    room: '',
    occurredAt: new Date('2024-11-01T16:00:00'),
    postedBy: DUMMY_USER_ID,
    status: 'pending',
    photos: [],
    createdAt: admin.firestore.Timestamp.now(),
  },
  {
    type: 'found',
    title: 'Glasses',
    category: 'Others',
    description: 'Black frame prescription glasses in brown case. Found in workshop.',
    building: 'WORKSHOP',
    room: '',
    occurredAt: new Date('2024-10-31T14:20:00'),
    postedBy: DUMMY_USER_ID,
    status: 'pending',
    photos: [],
    createdAt: admin.firestore.Timestamp.now(),
  },
];

async function seedDummyItems() {
  try {
    console.log('Seeding dummy items...\n');

    let lostCount = 0;
    let foundCount = 0;

    for (const item of dummyItems) {
      const docRef = await db.collection('items').add(item);
      
      if (item.type === 'lost') {
        lostCount++;
        console.log(`✓ Lost: ${item.title} (${item.building})`);
      } else {
        foundCount++;
        console.log(`✓ Found: ${item.title} (${item.building})`);
      }
    }

    console.log(`\n✅ Successfully seeded ${dummyItems.length} items!`);
    console.log(`   - Lost items: ${lostCount}`);
    console.log(`   - Found items: ${foundCount}`);
    console.log('\nYou can now view these items in the dashboard.');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding items:', error);
    process.exit(1);
  }
}

seedDummyItems();
