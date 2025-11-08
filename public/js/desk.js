// Desk page module
import { requireAuth, isDesk, isAdmin } from './auth.js';
import { getMatches, deskHandover } from './api.js';

requireAuth();

// Redirect if not desk or admin
(async () => {
  const desk = await isDesk();
  const admin = await isAdmin();
  if (!desk && !admin) {
    window.location.href = '/dashboard.html';
  }
})();

const matchesContainer = document.getElementById('matchesContainer');
const searchInput = document.getElementById('searchInput');

async function init() {
  try {
    await loadMatches();
    setupEventListeners();
  } catch (error) {
    console.error('Error initializing desk:', error);
    matchesContainer.innerHTML = '<div class="alert alert-danger">Error loading matches</div>';
  }
}

async function loadMatches() {
  try {
    matchesContainer.innerHTML = '<div class="loading"><div class="spinner"></div></div>';

    const matches = await getMatches({ state: 'approved' });

    if (matches.length === 0) {
      matchesContainer.innerHTML = '<div class="alert alert-info">No pending handovers</div>';
      return;
    }

    renderMatches(matches);
  } catch (error) {
    console.error('Error loading matches:', error);
    matchesContainer.innerHTML = '<div class="alert alert-danger">Error loading matches</div>';
  }
}

function renderMatches(matches) {
  matchesContainer.innerHTML = '';

  matches.forEach(match => {
    const card = document.createElement('div');
    card.className = 'card';

    const scorePercent = Math.round(match.score * 100);

    card.innerHTML = `
      <div class="card-header flex-between">
        <div>
          <h3 class="card-title">Match #${match.id}</h3>
          <p class="text-light">Score: ${scorePercent}%</p>
        </div>
        <span class="badge badge-primary">${match.state}</span>
      </div>
      <div class="card-body">
        <p><strong>Lost Item ID:</strong> ${match.lostId}</p>
        <p><strong>Found Item ID:</strong> ${match.foundId}</p>
        <p><strong>Approved:</strong> ${new Date(match.approvedAt.toDate()).toLocaleString()}</p>
      </div>
      <div class="card-footer">
        <button onclick="completeHandover('${match.id}')" class="btn btn-success">Complete Handover</button>
      </div>
    `;
    matchesContainer.appendChild(card);
  });
}

function setupEventListeners() {
  searchInput.addEventListener('input', async () => {
    const term = searchInput.value.toLowerCase();
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      card.style.display = text.includes(term) ? 'block' : 'none';
    });
  });
}

window.completeHandover = async function(matchId) {
  if (!confirm('Mark this handover as complete?')) return;

  try {
    await deskHandover(matchId);
    alert('Handover completed!');
    await loadMatches();
  } catch (error) {
    console.error('Error completing handover:', error);
    alert('Error: ' + error.message);
  }
};

init();
