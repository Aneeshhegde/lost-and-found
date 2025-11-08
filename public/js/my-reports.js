// My reports page module
import { requireAuth, getCurrentUser } from './auth.js';
import { getItemsByUser } from './api.js';
import { auth } from './firebase.js';
import { onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js';

requireAuth();

const lostContainer = document.getElementById('lostContainer');
const foundContainer = document.getElementById('foundContainer');

async function init() {
  // Wait for auth to be ready
  const user = await new Promise((resolve) => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      unsubscribe();
      resolve(user);
    });
  });

  if (!user) {
    console.error('No user logged in');
    lostContainer.innerHTML = '<div class="alert alert-danger">Please log in to view your reports</div>';
    return;
  }

  try {
    const items = await getItemsByUser(user.uid);
    
    const lost = items.filter(i => i.type === 'lost');
    const found = items.filter(i => i.type === 'found');

    renderItems(lostContainer, lost, 'lost');
    renderItems(foundContainer, found, 'found');
  } catch (error) {
    console.error('Error loading reports:', error);
    lostContainer.innerHTML = '<div class="alert alert-danger">Error loading reports</div>';
  }
}

function renderItems(container, items, type) {
  if (items.length === 0) {
    container.innerHTML = `<div class="alert alert-info">No ${type} items reported</div>`;
    return;
  }

  container.innerHTML = '';
  items.forEach(item => {
    const card = document.createElement('div');
    card.className = 'card';

    const statusBadge = {
      'pending': 'badge-warning',
      'approved': 'badge-success',
      'at_desk': 'badge-primary',
      'matched': 'badge-primary',
      'returned': 'badge-success',
      'closed': 'badge-danger',
    }[item.status] || 'badge-primary';

    card.innerHTML = `
      <div class="card-header flex-between">
        <div>
          <h3 class="card-title">${item.title}</h3>
          <p class="text-light">${item.category} • ${item.building}</p>
        </div>
        <span class="badge ${statusBadge}">${item.status}</span>
      </div>
      <div class="card-body">
        <p>${item.description}</p>
        <p class="text-light">Reported: ${new Date(item.createdAt.toDate()).toLocaleString()}</p>
      </div>
      <div class="card-footer">
        <a href="/item.html?id=${item.id}" class="btn btn-primary btn-small">View Details</a>
        <a href="/report.html?type=${type}&edit=${item.id}" class="btn btn-secondary btn-small">Edit</a>
      </div>
    `;
    container.appendChild(card);
  });
}

init();
