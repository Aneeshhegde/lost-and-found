// Seed demo data into Firestore
// Run with: node seed-demo-data.js

const admin = require('firebase-admin');

// Initialize Firebase Admin
const serviceAccount = require('./serviceAccountKey.json');
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();
const auth = admin.auth();

// Demo users
const demoUsers = [
  {
    uid: 'user_student1',
    email: 'student1@drait.edu.in',
    displayName: 'Rahul Kumar',
    role: 'student',
  },
  {
    uid: 'user_student2',
    email: 'student2@drait.edu.in',
    displayName: 'Priya Singh',
    role: 'student',
  },
  {
    uid: 'user_admin',
    email: 'admin@drait.edu.in',
    displayName: 'Admin User',
    role: 'admin',
  },
  {
    uid: 'user_desk',
    email: 'desk@drait.edu.in',
    displayName: 'Desk Staff',
    role: 'desk',
  },
];

// Demo items
const demoItems = [
  {
    type: 'lost',
    title: 'Blue Backpack',
    category: 'Bag',
    description: 'Blue Decathlon backpack with laptop compartment. Lost near CS Block.',
    building: 'CS',
    room: '201',
    occurredAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    postedBy: 'user_student1',
    status: 'pending',
    photos: [],
  },
  {
    type: 'found',
    title: 'Blue Backpack',
    category: 'Bag',
    description: 'Found a blue backpack near the library. Has some books inside.',
    building: 'CS',
    room: '105',
    occurredAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    postedBy: 'user_student2',
    status: 'pending',
    photos: [],
  },
  {
    type: 'lost',
    title: 'iPhone 14 Pro',
    category: 'Phone',
    description: 'Silver iPhone 14 Pro with blue case. Lost in Admin Block.',
    building: 'ADMIN',
    room: '108',
    occurredAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    postedBy: 'user_student1',
    status: 'pending',
    photos: [],
  },
  {
    type: 'found',
    title: 'Apple iPhone',
    category: 'Phone',
    description: 'Found an iPhone in the admin block parking area.',
    building: 'ADMIN',
    room: null,
    occurredAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    postedBy: 'user_student2',
    status: 'pending',
    photos: [],
  },
  {
    type: 'lost',
    title: 'Student ID Card',
    category: 'ID Card',
    description: 'Lost my student ID card. Name: Rahul Kumar. Lost in library.',
    building: 'LIB',
    room: null,
    occurredAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
    postedBy: 'user_student1',
    status: 'pending',
    photos: [],
  },
  {
    type: 'found',
    title: 'ID Card',
    category: 'ID Card',
    description: 'Found an ID card in the library. Name on it: Rahul Kumar.',
    building: 'LIB',
    room: '3rd Floor',
    occurredAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), // 4 days ago
    postedBy: 'user_student2',
    status: 'pending',
    photos: [],
  },
  {
    type: 'lost',
    title: 'Dell Laptop',
    category: 'Laptop',
    description: 'Dell XPS 13 laptop with stickers. Lost in ECE Block.',
    building: 'ECE',
    room: '301',
    occurredAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
    postedBy: 'user_student1',
    status: 'pending',
    photos: [],
  },
  {
    type: 'found',
    title: 'Laptop',
    category: 'Laptop',
    description: 'Found a Dell laptop in the ECE block computer lab.',
    building: 'ECE',
    room: 'Lab',
    occurredAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000), // 6 days ago
    postedBy: 'user_student2',
    status: 'pending',
    photos: [],
  },
];

async function seedDemoData() {
  try {
    console.log('🌱 Seeding demo data...\n');

    // Create demo users
    console.log('Creating demo users...');
    for (const user of demoUsers) {
      try {
        // Create auth user
        await auth.createUser({
          uid: user.uid,
          email: user.email,
          displayName: user.displayName,
          emailVerified: true,
        });

        // Set custom claims
        await auth.setCustomUserClaims(user.uid, { role: user.role });

        // Create user document
        await db.collection('users').doc(user.uid).set({
          name: user.displayName,
          email: user.email,
          role: user.role,
          photoUrl: '',
          createdAt: admin.firestore.Timestamp.now(),
        });

        console.log(`✓ Created ${user.email} (${user.role})`);
      } catch (error) {
        if (error.code === 'auth/uid-already-exists') {
          console.log(`⚠ ${user.email} already exists`);
        } else {
          throw error;
        }
      }
    }

    // Create demo items
    console.log('\nCreating demo items...');
    for (const item of demoItems) {
      const docRef = await db.collection('items').add({
        ...item,
        occurredAt: admin.firestore.Timestamp.fromDate(item.occurredAt),
        createdAt: admin.firestore.Timestamp.now(),
      });
      console.log(`✓ Created item: ${item.title} (${item.type})`);
    }

    console.log('\n✅ Demo data seeded successfully!');
    console.log('\nDemo Users:');
    console.log('  Admin: admin@drait.edu.in');
    console.log('  Desk: desk@drait.edu.in');
    console.log('  Student 1: student1@drait.edu.in');
    console.log('  Student 2: student2@drait.edu.in');
    console.log('\nDemo Items:');
    console.log('  - Blue Backpack (lost & found)');
    console.log('  - iPhone 14 Pro (lost & found)');
    console.log('  - Student ID Card (lost & found)');
    console.log('  - Dell Laptop (lost & found)');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding demo data:', error);
    process.exit(1);
  }
}

seedDemoData();
