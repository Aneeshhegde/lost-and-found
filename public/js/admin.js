// Admin page module
import { requireAuth, isAdmin } from './auth.js';
import { getItems, getMatches, updateMatch, getAuditLogs } from './api.js';

requireAuth();

// Redirect if not admin
(async () => {
  const admin = await isAdmin();
  if (!admin) {
    window.location.href = '/dashboard.html';
  }
})();

const statsContainer = document.getElementById('statsContainer');
const itemsContainer = document.getElementById('itemsContainer');
const matchesContainer = document.getElementById('matchesContainer');
const logsContainer = document.getElementById('logsContainer');

async function init() {
  try {
    await loadStats();
    await loadPendingItems();
    await loadSuggestedMatches();
    await loadAuditLogs();
  } catch (error) {
    console.error('Error initializing admin:', error);
  }
}

async function loadStats() {
  try {
    const items = await getItems({}, 1000);
    const matches = await getMatches({});

    const returned = items.items.filter(i => i.status === 'returned').length;
    const pending = items.items.filter(i => i.status === 'pending').length;
    const matched = matches.filter(m => m.state === 'returned').length;

    const avgDays = calculateAvgDays(items.items);
    const topBuilding = getTopBuilding(items.items);

    statsContainer.innerHTML = `
      <div class="stat-card">
        <div class="stat-label">Items Returned</div>
        <div class="stat-value">${returned}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Pending Items</div>
        <div class="stat-value">${pending}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Avg Days to Return</div>
        <div class="stat-value">${avgDays.toFixed(1)}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Top Building</div>
        <div class="stat-value">${topBuilding}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Successful Matches</div>
        <div class="stat-value">${matched}</div>
      </div>
    `;
  } catch (error) {
    console.error('Error loading stats:', error);
  }
}

async function loadPendingItems() {
  try {
    const result = await getItems({ status: 'pending' }, 20);
    const items = result.items;

    if (items.length === 0) {
      itemsContainer.innerHTML = '<div class="alert alert-info">No pending items</div>';
      return;
    }

    itemsContainer.innerHTML = '';
    items.forEach(item => {
      const card = document.createElement('div');
      card.className = 'card';

      card.innerHTML = `
        <div class="card-header flex-between">
          <h3 class="card-title">${item.title}</h3>
          <span class="badge badge-warning">pending</span>
        </div>
        <div class="card-body">
          <p><strong>${item.type === 'lost' ? '❌ Lost' : '✅ Found'}</strong> • ${item.category}</p>
          <p>${item.building}</p>
          <p class="text-light">${item.description}</p>
        </div>
        <div class="card-footer">
          <a href="/item.html?id=${item.id}" class="btn btn-primary btn-small">View</a>
          <button onclick="approveItem('${item.id}')" class="btn btn-success btn-small">Approve</button>
        </div>
      `;
      itemsContainer.appendChild(card);
    });
  } catch (error) {
    console.error('Error loading pending items:', error);
  }
}

async function loadSuggestedMatches() {
  try {
    const matches = await getMatches({ state: 'suggested' });

    if (matches.length === 0) {
      matchesContainer.innerHTML = '<div class="alert alert-info">No suggested matches</div>';
      return;
    }

    matchesContainer.innerHTML = '';
    matches.slice(0, 10).forEach(match => {
      const card = document.createElement('div');
      card.className = 'card';

      const scorePercent = Math.round(match.score * 100);

      card.innerHTML = `
        <div class="card-header flex-between">
          <h3 class="card-title">Match #${match.id}</h3>
          <span class="badge badge-primary">${scorePercent}%</span>
        </div>
        <div class="card-body">
          <p><strong>Lost:</strong> ${match.lostId}</p>
          <p><strong>Found:</strong> ${match.foundId}</p>
        </div>
        <div class="card-footer">
          <a href="/match.html?id=${match.id}" class="btn btn-primary btn-small">View</a>
          <button onclick="approveMatch('${match.id}')" class="btn btn-success btn-small">Approve</button>
        </div>
      `;
      matchesContainer.appendChild(card);
    });
  } catch (error) {
    console.error('Error loading suggested matches:', error);
  }
}

async function loadAuditLogs() {
  try {
    const logs = await getAuditLogs(20);

    if (logs.length === 0) {
      logsContainer.innerHTML = '<div class="alert alert-info">No audit logs</div>';
      return;
    }

    logsContainer.innerHTML = '';
    logs.forEach(log => {
      const div = document.createElement('div');
      div.className = 'card';
      div.style.marginBottom = '0.5rem';

      div.innerHTML = `
        <p style="margin: 0;">
          <strong>${log.action}</strong> on ${log.targetType} ${log.targetId}
          <br/>
          <span class="text-light">${new Date(log.at.toDate()).toLocaleString()}</span>
        </p>
      `;
      logsContainer.appendChild(div);
    });
  } catch (error) {
    console.error('Error loading audit logs:', error);
  }
}

function calculateAvgDays(items) {
  const returned = items.filter(i => i.status === 'returned');
  if (returned.length === 0) return 0;

  const totalDays = returned.reduce((sum, item) => {
    const created = new Date(item.createdAt.toDate());
    const now = new Date();
    return sum + (now - created) / (1000 * 60 * 60 * 24);
  }, 0);

  return totalDays / returned.length;
}

function getTopBuilding(items) {
  const buildings = {};
  items.forEach(item => {
    buildings[item.building] = (buildings[item.building] || 0) + 1;
  });

  return Object.entries(buildings).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';
}

window.approveItem = async function(itemId) {
  if (!confirm('Approve this item?')) return;

  try {
    const { updateItem } = await import('./api.js');
    await updateItem(itemId, { status: 'approved' });
    alert('Item approved!');
    await loadPendingItems();
  } catch (error) {
    console.error('Error approving item:', error);
    alert('Error: ' + error.message);
  }
};

window.approveMatch = async function(matchId) {
  if (!confirm('Approve this match?')) return;

  try {
    const { getCurrentUser } = await import('./auth.js');
    const user = getCurrentUser();
    await updateMatch(matchId, {
      state: 'approved',
      approvedBy: user.uid,
      approvedAt: new Date(),
    });
    alert('Match approved!');
    await loadSuggestedMatches();
  } catch (error) {
    console.error('Error approving match:', error);
    alert('Error: ' + error.message);
  }
};

init();
