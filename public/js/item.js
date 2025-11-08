// Item detail page module
import { requireAuth, getCurrentUser } from './auth.js';
import { getItem, computeMatches, getMatch, updateMatch } from './api.js';

requireAuth();

const itemContainer = document.getElementById('itemContainer');
const matchesContainer = document.getElementById('matchesContainer');

async function init() {
  const urlParams = new URLSearchParams(window.location.search);
  const itemId = urlParams.get('id');

  if (!itemId) {
    itemContainer.innerHTML = '<div class="alert alert-danger">Item not found</div>';
    return;
  }

  try {
    const item = await getItem(itemId);
    if (!item) {
      itemContainer.innerHTML = '<div class="alert alert-danger">Item not found</div>';
      return;
    }

    renderItem(item);
    await loadMatches(itemId);
  } catch (error) {
    console.error('Error loading item:', error);
    itemContainer.innerHTML = '<div class="alert alert-danger">Error loading item</div>';
  }
}

function renderItem(item) {
  const user = getCurrentUser();
  const isOwner = user.uid === item.postedBy;

  const photoGallery = item.photos && item.photos.length > 0
    ? item.photos.map(url => `<img src="${url}" alt="Item photo" style="max-width: 100%; margin: 0.5rem 0; border-radius: 4px;">`).join('')
    : '<p class="text-light">No photos</p>';

  const statusBadge = {
    'pending': 'badge-warning',
    'approved': 'badge-success',
    'at_desk': 'badge-primary',
    'matched': 'badge-primary',
    'returned': 'badge-success',
    'closed': 'badge-danger',
  }[item.status] || 'badge-primary';

  itemContainer.innerHTML = `
    <div class="card">
      <div class="card-header">
        <h1 class="card-title">${item.title}</h1>
        <span class="badge ${statusBadge}">${item.status}</span>
      </div>
      <div class="card-body">
        <div class="grid grid-2">
          <div>
            <h3>Details</h3>
            <p><strong>Type:</strong> ${item.type === 'lost' ? '❌ Lost' : '✅ Found'}</p>
            <p><strong>Category:</strong> ${item.category}</p>
            <p><strong>Building:</strong> ${item.building}</p>
            ${item.room ? `<p><strong>Room:</strong> ${item.room}</p>` : ''}
            <p><strong>Date:</strong> ${new Date(item.occurredAt.toDate()).toLocaleString()}</p>
            <p><strong>Description:</strong></p>
            <p>${item.description}</p>
          </div>
          <div>
            <h3>Photos</h3>
            ${photoGallery}
          </div>
        </div>
      </div>
      ${isOwner ? `
        <div class="card-footer">
          <a href="/report.html?type=${item.type}&edit=${item.id}" class="btn btn-secondary">Edit</a>
          <button onclick="deleteItem('${item.id}')" class="btn btn-danger">Delete</button>
        </div>
      ` : ''}
    </div>
  `;
}

async function loadMatches(itemId) {
  try {
    matchesContainer.innerHTML = '<div class="loading"><div class="spinner"></div></div>';

    const result = await computeMatches(itemId);
    const matches = result.matches || [];

    if (matches.length === 0) {
      matchesContainer.innerHTML = '<div class="alert alert-info">No matches found yet</div>';
      return;
    }

    matchesContainer.innerHTML = '';
    matches.forEach(match => {
      const card = document.createElement('div');
      card.className = 'card';
      
      const scorePercent = Math.round(match.score * 100);
      const breakdown = match.scoreBreakdown;

      card.innerHTML = `
        <div class="card-header">
          <h3 class="card-title">Match Score: ${scorePercent}%</h3>
        </div>
        <div class="card-body">
          <div class="score-breakdown">
            <div class="score-item">
              <div class="score-label">Text</div>
              <div class="score-value">${Math.round(breakdown.text * 100)}%</div>
            </div>
            <div class="score-item">
              <div class="score-label">Category</div>
              <div class="score-value">${Math.round(breakdown.category * 100)}%</div>
            </div>
            <div class="score-item">
              <div class="score-label">Building</div>
              <div class="score-value">${Math.round(breakdown.building * 100)}%</div>
            </div>
            <div class="score-item">
              <div class="score-label">Time</div>
              <div class="score-value">${Math.round(breakdown.time * 100)}%</div>
            </div>
            <div class="score-item">
              <div class="score-label">Image</div>
              <div class="score-value">${Math.round(breakdown.image * 100)}%</div>
            </div>
          </div>
          <p style="margin-top: 1rem;">
            <a href="/match.html?id=${match.lostId}_${match.foundId}" class="btn btn-primary">View Match</a>
          </p>
        </div>
      `;
      matchesContainer.appendChild(card);
    });
  } catch (error) {
    console.error('Error loading matches:', error);
    matchesContainer.innerHTML = '<div class="alert alert-danger">Error loading matches</div>';
  }
}

window.deleteItem = async function(itemId) {
  if (!confirm('Are you sure you want to delete this item?')) return;

  try {
    const { deleteItem: deleteItemApi } = await import('./api.js');
    await deleteItemApi(itemId);
    alert('Item deleted');
    window.location.href = '/items.html';
  } catch (error) {
    console.error('Error deleting item:', error);
    alert('Error deleting item: ' + error.message);
  }
};

init();
