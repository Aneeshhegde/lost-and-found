// Report page module
import { getCurrentUser, requireAuth } from './auth.js';
import { createItem, uploadItemPhoto, getBuildings } from './api.js';

requireAuth();

const form = document.getElementById('reportForm');
const typeSelect = document.getElementById('type');
const photoGallery = document.getElementById('photoGallery');
const photoInput = document.getElementById('photos');
const photoUploadArea = document.getElementById('photoUploadArea');
const submitBtn = document.getElementById('submitBtn');

let uploadedPhotos = [];
let buildings = [];

// Fallback buildings if Firestore fetch fails
const fallbackBuildings = [
  { code: 'ADMIN', name: 'Admin Block' },
  { code: 'LIB', name: 'Central Library' },
  { code: 'CS', name: 'CS/IS Block' },
  { code: 'ECE', name: 'ECE Block' },
  { code: 'MECH', name: 'Mechanical Block' },
  { code: 'CIVIL', name: 'Civil Block' },
  { code: 'WORKSHOP', name: 'Workshop' },
  { code: 'AUDIT', name: 'Auditorium' },
  { code: 'CANTEEN', name: 'Canteen' },
  { code: 'PARKING', name: 'Parking (Main)' },
  { code: 'SPORTS', name: 'Sports Complex' },
  { code: 'HOSTEL_A', name: 'Hostel A' },
  { code: 'HOSTEL_B', name: 'Hostel B' },
  { code: 'EXAM', name: 'Exam Section' },
];

// Initialize
async function init() {
  try {
    buildings = await getBuildings();
    if (!buildings || buildings.length === 0) {
      console.warn('No buildings from Firestore, using fallback');
      buildings = fallbackBuildings;
    }
  } catch (error) {
    console.error('Error fetching buildings:', error);
    console.log('Using fallback buildings');
    buildings = fallbackBuildings;
  }
  populateBuildingSelect();
  setupPhotoUpload();
  setupFormSubmit();
}

function populateBuildingSelect() {
  const buildingSelect = document.getElementById('building');
  // Clear existing options except the first one
  buildingSelect.innerHTML = '<option value="">Select building...</option>';
  
  buildings.forEach(building => {
    const option = document.createElement('option');
    option.value = building.code;
    option.textContent = building.name;
    buildingSelect.appendChild(option);
  });
  
  console.log(`Populated ${buildings.length} buildings`);
}

function setupPhotoUpload() {
  photoUploadArea.addEventListener('click', () => photoInput.click());
  
  photoUploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    photoUploadArea.classList.add('dragover');
  });

  photoUploadArea.addEventListener('dragleave', () => {
    photoUploadArea.classList.remove('dragover');
  });

  photoUploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    photoUploadArea.classList.remove('dragover');
    handlePhotoFiles(e.dataTransfer.files);
  });

  photoInput.addEventListener('change', (e) => {
    handlePhotoFiles(e.target.files);
  });
}

function handlePhotoFiles(files) {
  for (const file of files) {
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        uploadedPhotos.push({
          file: file,
          preview: e.target.result,
        });
        renderPhotoGallery();
      };
      reader.readAsDataURL(file);
    }
  }
}

function renderPhotoGallery() {
  photoGallery.innerHTML = '';
  uploadedPhotos.forEach((photo, index) => {
    const div = document.createElement('div');
    div.className = 'photo-item';
    div.innerHTML = `
      <img src="${photo.preview}" alt="Photo">
      <button type="button" class="photo-remove" data-index="${index}">×</button>
    `;
    photoGallery.appendChild(div);
  });

  document.querySelectorAll('.photo-remove').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const index = parseInt(btn.dataset.index);
      uploadedPhotos.splice(index, 1);
      renderPhotoGallery();
    });
  });
}

async function setupFormSubmit() {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    try {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span class="spinner"></span> Submitting...';

      const user = getCurrentUser();
      if (!user) {
        throw new Error('You must be logged in to submit a report');
      }

      const formData = new FormData(form);

      // Validate required fields
      const type = formData.get('type');
      const title = formData.get('title');
      const category = formData.get('category');
      const description = formData.get('description');
      const building = formData.get('building');
      const occurredAt = formData.get('occurredAt');

      if (!type || !title || !category || !description || !building || !occurredAt) {
        throw new Error('Please fill in all required fields');
      }

      console.log('Submitting item:', { type, title, category, building });

      // Create item
      const itemData = {
        type: type,
        title: title,
        category: category,
        description: description,
        building: building,
        room: formData.get('room') || '',
        occurredAt: new Date(occurredAt),
        postedBy: user.uid,
        status: 'pending',
        photos: [],
      };

      console.log('Creating item with data:', itemData);
      const itemId = await createItem(itemData);
      console.log('Item created with ID:', itemId);

      // Upload photos
      if (uploadedPhotos.length > 0) {
        console.log(`Uploading ${uploadedPhotos.length} photos...`);
        for (const photo of uploadedPhotos) {
          try {
            const url = await uploadItemPhoto(itemId, photo.file);
            itemData.photos.push(url);
            console.log('Photo uploaded:', url);
          } catch (photoError) {
            console.error('Error uploading photo:', photoError);
            // Continue with other photos
          }
        }

        // Update item with photo URLs
        if (itemData.photos.length > 0) {
          console.log('Updating item with photos...');
          const { updateItem } = await import('./api.js');
          await updateItem(itemId, { photos: itemData.photos });
        }
      }

      // Show success
      console.log('Item submitted successfully!');
      alert('Item reported successfully!');
      window.location.href = `/dashboard.html`;
    } catch (error) {
      console.error('Error submitting report:', error);
      alert('Error submitting report: ' + error.message + '\n\nPlease check the console for more details.');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'Submit Report';
    }
  });
}

// Get type from URL
const urlParams = new URLSearchParams(window.location.search);
const type = urlParams.get('type');
if (type === 'lost' || type === 'found') {
  typeSelect.value = type;
}

init();
