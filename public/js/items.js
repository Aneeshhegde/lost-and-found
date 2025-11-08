// Items list page module
import { requireAuth } from './auth.js';
import { getItems, getBuildings } from './api.js';

requireAuth();

const itemsContainer = document.getElementById('itemsContainer');
const typeFilter = document.getElementById('typeFilter');
const buildingFilter = document.getElementById('buildingFilter');
const categoryFilter = document.getElementById('categoryFilter');
const searchInput = document.getElementById('searchInput');

let buildings = [];
let allItems = [];

const CATEGORIES = ['ID Card', 'Book', 'Bag', 'Phone', 'Laptop', 'Wallet', 'Keys', 'Others'];

async function init() {
  buildings = await getBuildings();
  populateFilters();
  await loadItems();
  setupEventListeners();
}

function populateFilters() {
  buildingFilter.innerHTML = '<option value="">All Buildings</option>';
  buildings.forEach(building => {
    const option = document.createElement('option');
    option.value = building.code;
    option.textContent = building.name;
    buildingFilter.appendChild(option);
  });

  categoryFilter.innerHTML = '<option value="">All Categories</option>';
  CATEGORIES.forEach(cat => {
    const option = document.createElement('option');
    option.value = cat;
    option.textContent = cat;
    categoryFilter.appendChild(option);
  });
}

async function loadItems() {
  try {
    itemsContainer.innerHTML = '<div class="loading"><div class="spinner"></div></div>';

    const filters = {
      type: typeFilter.value || undefined,
      building: buildingFilter.value || undefined,
      category: categoryFilter.value || undefined,
    };

    const result = await getItems(filters, 50);
    allItems = result.items;

    renderItems();
  } catch (error) {
    console.error('Error loading items:', error);
    itemsContainer.innerHTML = '<div class="alert alert-danger">Error loading items</div>';
  }
}

function renderItems() {
  const searchTerm = searchInput.value.toLowerCase();
  const filtered = allItems.filter(item => {
    const text = `${item.title} ${item.description}`.toLowerCase();
    return text.includes(searchTerm);
  });

  if (filtered.length === 0) {
    itemsContainer.innerHTML = '<div class="alert alert-info">No items found</div>';
    return;
  }

  itemsContainer.innerHTML = '';
  filtered.forEach(item => {
    const card = document.createElement('div');
    card.className = 'card item-card';
    
    const photoUrl = item.photos && item.photos.length > 0 ? item.photos[0] : 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect fill="%23ecf0f1" width="200" height="200"/%3E%3Ctext x="50%" y="50%" text-anchor="middle" dy=".3em" fill="%2395a5a6" font-size="14"%3ENo Image%3C/text%3E%3C/svg%3E';

    const statusBadge = {
      'pending': 'badge-warning',
      'approved': 'badge-success',
      'at_desk': 'badge-primary',
      'matched': 'badge-primary',
      'returned': 'badge-success',
      'closed': 'badge-danger',
    }[item.status] || 'badge-primary';

    card.innerHTML = `
      <img src="${photoUrl}" alt="${item.title}" class="item-image" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22%3E%3Crect fill=%22%23ecf0f1%22 width=%22200%22 height=%22200%22/%3E%3C/svg%3E'">
      <div class="item-info">
        <div class="item-title">${item.title}</div>
        <div class="item-meta">
          <span>📍 ${item.building}</span>
          <span>${item.type === 'lost' ? '❌ Lost' : '✅ Found'}</span>
        </div>
        <div class="item-meta">
          <span>${item.category}</span>
          <span>${new Date(item.occurredAt.toDate()).toLocaleDateString()}</span>
        </div>
        <div class="item-status">
          <span class="badge ${statusBadge}">${item.status}</span>
        </div>
        <a href="/item.html?id=${item.id}" class="btn btn-primary btn-small mt-2">View Details</a>
      </div>
    `;
    itemsContainer.appendChild(card);
  });
}

function setupEventListeners() {
  typeFilter.addEventListener('change', loadItems);
  buildingFilter.addEventListener('change', loadItems);
  categoryFilter.addEventListener('change', loadItems);
  searchInput.addEventListener('input', renderItems);
}

init();
