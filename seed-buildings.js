// Seed buildings into Firestore
// Run with: node seed-buildings.js

const admin = require('firebase-admin');

// Initialize Firebase Admin
const serviceAccount = require('./serviceAccountKey.json');
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();

const buildings = [
  {
    code: 'ADMIN',
    name: 'Admin Block',
    lat: 13.1939,
    lng: 77.7064,
    neighbors: ['LIB', 'CS'],
  },
  {
    code: 'LIB',
    name: 'Central Library',
    lat: 13.1940,
    lng: 77.7065,
    neighbors: ['ADMIN', 'CS', 'ECE'],
  },
  {
    code: 'CS',
    name: 'CS/IS Block',
    lat: 13.1941,
    lng: 77.7066,
    neighbors: ['ADMIN', 'LIB', 'ECE'],
  },
  {
    code: 'ECE',
    name: 'ECE Block',
    lat: 13.1942,
    lng: 77.7067,
    neighbors: ['LIB', 'CS', 'MECH'],
  },
  {
    code: 'MECH',
    name: 'Mechanical Block',
    lat: 13.1943,
    lng: 77.7068,
    neighbors: ['ECE', 'CIVIL'],
  },
  {
    code: 'CIVIL',
    name: 'Civil Block',
    lat: 13.1944,
    lng: 77.7069,
    neighbors: ['MECH', 'WORKSHOP'],
  },
  {
    code: 'WORKSHOP',
    name: 'Workshop',
    lat: 13.1945,
    lng: 77.7070,
    neighbors: ['CIVIL'],
  },
  {
    code: 'AUDIT',
    name: 'Auditorium',
    lat: 13.1936,
    lng: 77.7060,
    neighbors: ['CANTEEN', 'PARKING'],
  },
  {
    code: 'CANTEEN',
    name: 'Canteen',
    lat: 13.1937,
    lng: 77.7061,
    neighbors: ['AUDIT', 'PARKING'],
  },
  {
    code: 'PARKING',
    name: 'Parking (Main)',
    lat: 13.1935,
    lng: 77.7059,
    neighbors: ['AUDIT', 'CANTEEN', 'SPORTS'],
  },
  {
    code: 'SPORTS',
    name: 'Sports Complex',
    lat: 13.1934,
    lng: 77.7058,
    neighbors: ['PARKING'],
  },
  {
    code: 'HOSTEL_A',
    name: 'Hostel A',
    lat: 13.1950,
    lng: 77.7075,
    neighbors: ['HOSTEL_B'],
  },
  {
    code: 'HOSTEL_B',
    name: 'Hostel B',
    lat: 13.1951,
    lng: 77.7076,
    neighbors: ['HOSTEL_A'],
  },
  {
    code: 'EXAM',
    name: 'Exam Section',
    lat: 13.1946,
    lng: 77.7071,
    neighbors: [],
  },
];

async function seedBuildings() {
  try {
    console.log('Seeding buildings...');

    for (const building of buildings) {
      await db.collection('buildings').doc(building.code).set(building);
      console.log(`✓ Created ${building.name}`);
    }

    console.log('\n✓ All buildings seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding buildings:', error);
    process.exit(1);
  }
}

seedBuildings();
