// Match detail page module
import { requireAuth, getCurrentUser } from './auth.js';
import { getMatch, getItem, getMessages, sendMessage, updateMatch } from './api.js';

requireAuth();

const matchContainer = document.getElementById('matchContainer');
const chatContainer = document.getElementById('chatContainer');

async function init() {
  const urlParams = new URLSearchParams(window.location.search);
  const matchId = urlParams.get('id');

  if (!matchId) {
    matchContainer.innerHTML = '<div class="alert alert-danger">Match not found</div>';
    return;
  }

  try {
    const match = await getMatch(matchId);
    if (!match) {
      matchContainer.innerHTML = '<div class="alert alert-danger">Match not found</div>';
      return;
    }

    const lostItem = await getItem(match.lostId);
    const foundItem = await getItem(match.foundId);

    renderMatch(match, lostItem, foundItem);
    
    if (match.state === 'approved' || match.state === 'notified') {
      await loadChat(matchId);
      setupChatInput(matchId);
    }
  } catch (error) {
    console.error('Error loading match:', error);
    matchContainer.innerHTML = '<div class="alert alert-danger">Error loading match</div>';
  }
}

function renderMatch(match, lostItem, foundItem) {
  const user = getCurrentUser();
  const isParty = user.uid === lostItem.postedBy || user.uid === foundItem.postedBy;
  const scorePercent = Math.round(match.score * 100);
  const breakdown = match.scoreBreakdown;

  const stateLabel = {
    'suggested': 'Suggested',
    'approved': 'Approved',
    'notified': 'Notified',
    'handover_pending': 'Handover Pending',
    'returned': 'Returned',
    'closed': 'Closed',
  }[match.state] || match.state;

  const stateBadge = {
    'suggested': 'badge-warning',
    'approved': 'badge-success',
    'notified': 'badge-success',
    'handover_pending': 'badge-primary',
    'returned': 'badge-success',
    'closed': 'badge-danger',
  }[match.state] || 'badge-primary';

  matchContainer.innerHTML = `
    <div class="card">
      <div class="card-header flex-between">
        <h1 class="card-title">Match #${match.id}</h1>
        <span class="badge ${stateBadge}">${stateLabel}</span>
      </div>
      <div class="card-body">
        <h3>Match Score: ${scorePercent}%</h3>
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

        <div class="grid grid-2" style="margin-top: 2rem;">
          <div>
            <h4>Lost Item</h4>
            <p><strong>${lostItem.title}</strong></p>
            <p>${lostItem.category}</p>
            <p>${lostItem.building}</p>
            <p class="text-light">${lostItem.description}</p>
          </div>
          <div>
            <h4>Found Item</h4>
            <p><strong>${foundItem.title}</strong></p>
            <p>${foundItem.category}</p>
            <p>${foundItem.building}</p>
            <p class="text-light">${foundItem.description}</p>
          </div>
        </div>

        ${match.state === 'approved' || match.state === 'notified' ? `
          <div style="margin-top: 2rem; padding: 1rem; background: var(--bg-light); border-radius: 4px;">
            <h4>Pickup Location</h4>
            <p><strong>Admin Block – Room 108</strong></p>
            <p>10:00–17:00 (Mon–Fri)</p>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

async function loadChat(matchId) {
  try {
    const messages = await getMessages(matchId);
    const user = getCurrentUser();

    if (messages.length === 0) {
      chatContainer.innerHTML = '<p class="text-light">No messages yet</p>';
      return;
    }

    const messagesDiv = document.getElementById('messages');
    messagesDiv.innerHTML = '';

    messages.forEach(msg => {
      const msgDiv = document.createElement('div');
      msgDiv.className = `message ${msg.by === user.uid ? 'own' : 'other'}`;
      msgDiv.innerHTML = `
        <div class="message-bubble">${msg.text}</div>
        <div class="message-time">${new Date(msg.at.toDate()).toLocaleTimeString()}</div>
      `;
      messagesDiv.appendChild(msgDiv);
    });

    messagesDiv.scrollTop = messagesDiv.scrollHeight;
  } catch (error) {
    console.error('Error loading chat:', error);
  }
}

function setupChatInput(matchId) {
  const chatInput = document.getElementById('chatInput');
  const sendBtn = document.getElementById('sendBtn');

  if (!chatInput || !sendBtn) return;

  sendBtn.addEventListener('click', async () => {
    const text = chatInput.value.trim();
    if (!text) return;

    try {
      const user = getCurrentUser();
      await sendMessage(matchId, text, user.uid);
      chatInput.value = '';
      await loadChat(matchId);
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Error sending message');
    }
  });

  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendBtn.click();
    }
  });
}

init();
