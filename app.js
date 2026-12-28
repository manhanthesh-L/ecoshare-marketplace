// EcoShare — Smart Reuse, Recycle & Donation Marketplace
const STORAGE_KEY = 'ecoshare_state_v1';

const I18N = {
  en: {
    nav_marketplace: 'Marketplace',
    nav_recycle: 'Recycle Pickup',
    nav_activity: 'My Activity',
    nav_admin: 'Admin',
    notifications: 'Notifications',
    mark_read: 'Mark all read',
    post_item: 'Post Item',
    hero_title: 'Give unused items a second life in your community.',
    hero_subtitle: 'Sell pre-loved goods, donate to neighbours in need, swap what you don’t use, or schedule doorstep recycling—all in one sustainable marketplace.',
    explore_items: 'Explore Items',
    schedule_pickup: 'Schedule Recycling',
    stat_reused: 'Items Reused',
    stat_waste: 'Waste Diverted',
    stat_co2: 'CO₂ Saved',
    type_all: 'All',
    type_sell: 'Sell / Buy',
    type_donate: 'Donate (Free)',
    type_exchange: 'Exchange',
    type_recycle: 'Recycle',
    recycle_title: 'Schedule Doorstep Recycling Pickup',
    recycle_desc: 'Have damaged electronics, old newspapers, glass, or scrap metal? Schedule a verified collector pickup and earn Eco-Points.',
    your_eco_points: 'Your Eco-Points',
    book_pickup: 'Book a Pickup',
    confirm_pickup: 'Confirm Pickup',
    scheduled_pickups: 'Your Scheduled Pickups',
    activity_title: 'My Activity & Eco-Impact',
    activity_desc: 'Manage your posted items, track donation/exchange requests, and view your sustainability badge.',
    my_listings: 'My Listings',
    my_requests: 'Requests & Transactions',
    admin_title: 'Admin & Moderation Panel',
    admin_desc: 'Review marketplace listings, verify recycling pickups, and monitor platform health.'
  },
  kn: {
    nav_marketplace: 'ಮಾರುಕಟ್ಟೆ',
    nav_recycle: 'ರೀಸೈಕಲ್ ಪಿಕಪ್',
    nav_activity: 'ನನ್ನ ಚಟುವಟಿಕೆ',
    nav_admin: 'ಅಡ್ಮಿನ್',
    notifications: 'ಅಧಿಸೂಚನೆಗಳು',
    mark_read: 'ಎಲ್ಲವನ್ನೂ ಓದಿದೆ',
    post_item: 'ವಸ್ತು ಪೋಸ್ಟ್ ಮಾಡಿ',
    hero_title: 'ಬಳಕೆಯಲ್ಲಿಲ್ಲದ ವಸ್ತುಗಳಿಗೆ ನಿಮ್ಮ ಸಮುದಾಯದಲ್ಲಿ ಹೊಸ ಜೀವ ನೀಡಿ.',
    hero_subtitle: 'ಬಳಸಿದ ವಸ್ತುಗಳನ್ನು ಮಾರಾಟ ಮಾಡಿ, ಅಗತ್ಯವಿರುವವರಿಗೆ ದಾನ ಮಾಡಿ, ವಿನಿಮಯ ಮಾಡಿಕೊಳ್ಳಿ ಅಥವಾ ಮನೆ ಬಾಗಿಲಿನ ರೀಸೈಕ್ಲಿಂಗ್ ನಿಗದಿಪಡಿಸಿ.',
    explore_items: 'ವಸ್ತುಗಳನ್ನು ನೋಡಿ',
    schedule_pickup: 'ರೀಸೈಕಲ್ ನಿಗದಿಪಡಿಸಿ',
    stat_reused: 'ಮರುಬಳಕೆ ವಸ್ತುಗಳು',
    stat_waste: 'ತ್ಯಾಜ್ಯ ಕಡಿತ',
    stat_co2: 'CO₂ ಉಳಿತಾಯ',
    type_all: 'ಎಲ್ಲಾ',
    type_sell: 'ಮಾರಾಟ / ಖರೀದಿ',
    type_donate: 'ದಾನ (ಉಚಿತ)',
    type_exchange: 'ವಿನಿಮಯ',
    type_recycle: 'ರೀಸೈಕಲ್',
    recycle_title: 'ಮನೆ ಬಾಗಿಲಿಗೆ ರೀಸೈಕಲ್ ಪಿಕಪ್ ನಿಗದಿಪಡಿಸಿ',
    recycle_desc: 'ಹಳೆಯ ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್, ಪೇಪರ್, ಗಾಜು ಅಥವಾ ಸ್ಕ್ರ್ಯಾಪ್ ಇದೆಯೇ? ಅಧಿಕೃತ ಸಂಗ್ರಹಕಾರರನ್ನು ಬುಕ್ ಮಾಡಿ ಮತ್ತು ಇಕೋ-ಪಾಯಿಂಟ್ಸ್ ಗಳಿಸಿ.',
    your_eco_points: 'ನಿಮ್ಮ ಇಕೋ-ಪಾಯಿಂಟ್ಸ್',
    book_pickup: 'ಪಿಕಪ್ ಬುಕ್ ಮಾಡಿ',
    confirm_pickup: 'ಪಿಕಪ್ ದೃಢೀಕರಿಸಿ',
    scheduled_pickups: 'ನಿಮ್ಮ ನಿಗದಿತ ಪಿಕಪ್‌ಗಳು',
    activity_title: 'ನನ್ನ ಚಟುವಟಿಕೆ ಮತ್ತು ಪರಿಸರ ಪ್ರಭಾವ',
    activity_desc: 'ನಿಮ್ಮ ಪೋಸ್ಟ್‌ಗಳು, ದಾನ/ವಿನಿಮಯ ವಿನಂತಿಗಳು ಮತ್ತು ಪರಿಸರ ಬ್ಯಾಡ್ಜ್ ಅನ್ನು ಇಲ್ಲಿ ನೋಡಿ.',
    my_listings: 'ನನ್ನ ಲಿಸ್ಟಿಂಗ್‌ಗಳು',
    my_requests: 'ವಿನಂತಿಗಳು ಮತ್ತು ವಹಿವಾಟುಗಳು',
    admin_title: 'ಅಡ್ಮಿನ್ ಮತ್ತು ನಿಯಂತ್ರಣ ಫಲಕ',
    admin_desc: 'ಮಾರುಕಟ್ಟೆ ಪೋಸ್ಟ್‌ಗಳು, ರೀಸೈಕಲ್ ಪಿಕಪ್‌ಗಳು ಮತ್ತು ವೇದಿಕೆಯ ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.'
  }
};

const DEFAULT_STATE = {
  lang: 'en',
  user: {
    name: 'Ananya R.',
    email: 'ananya@ecoshare.in',
    city: 'Indiranagar, Bengaluru',
    role: 'Individual',
    ecoPoints: 240
  },
  listings: [
    {
      id: 1,
      title: 'Solid Oak Mid-Century Dining Chair',
      type: 'sell',
      category: 'Furniture',
      price: 1850,
      condition: 'Like New',
      location: 'Indiranagar, Bengaluru',
      owner: 'Karthik M.',
      rating: 4.9,
      reviews: 12,
      status: 'Approved',
      image: 'assets/chair.jpg',
      description: 'Sturdy solid oak dining chair with natural finish. Barely used, ideal for study desk or dining corner.',
      createdAt: Date.now() - 3600000 * 2
    },
    {
      id: 2,
      title: 'Engineering & Literature Hardcover Bundle',
      type: 'donate',
      category: 'Books',
      price: 0,
      condition: 'Good',
      location: 'Jayanagar, Bengaluru',
      owner: 'Meera S.',
      rating: 5.0,
      reviews: 19,
      status: 'Approved',
      image: 'assets/books.jpg',
      description: 'Set of 5 clean hardcover textbooks and classic novels. Free for students, community libraries, or NGOs.',
      createdAt: Date.now() - 3600000 * 5
    },
    {
      id: 3,
      title: 'Silver Wireless Headphones + Compact Camera',
      type: 'exchange',
      category: 'Electronics',
      price: 0,
      condition: 'Good',
      location: 'Koramangala, Bengaluru',
      owner: 'Rohan V.',
      rating: 4.7,
      reviews: 8,
      status: 'Approved',
      image: 'assets/electronics.jpg',
      description: 'Looking to swap these lightly used wireless headphones for an indoor plant stand, acoustic guitar, or study lamp.',
      createdAt: Date.now() - 3600000 * 10
    },
    {
      id: 4,
      title: 'Sorted Glass Jars, Cardboard & USB Cables',
      type: 'recycle',
      category: 'Recyclables',
      price: 0,
      condition: 'For Recycling',
      location: 'HSR Layout, Bengaluru',
      owner: 'Ananya R.',
      rating: 4.8,
      reviews: 5,
      status: 'Approved',
      image: 'assets/recycle.jpg',
      description: 'Approx. 6 kg of clean glass jars, flattened cardboard boxes, and old copper charging cables ready for pickup.',
      createdAt: Date.now() - 3600000 * 14
    },
    {
      id: 5,
      title: 'Vintage Study Table & Ceramic Vase Set',
      type: 'sell',
      category: 'Home & Garden',
      price: 2400,
      condition: 'Good',
      location: 'Malleshwaram, Bengaluru',
      owner: 'Deepak K.',
      rating: 4.6,
      reviews: 6,
      status: 'Pending',
      image: 'assets/hero.jpg',
      description: 'Warm oak work desk with plenty of surface space. Pickup available this weekend.',
      createdAt: Date.now() - 3600000 * 20
    }
  ],
  pickups: [
    {
      id: 'PK-101',
      material: 'Paper & Cardboard',
      weight: 8,
      date: '2026-12-30',
      address: '12th Main, Indiranagar, Bengaluru',
      status: 'Scheduled',
      points: 80
    }
  ],
  requests: [
    {
      id: 'REQ-201',
      itemId: 2,
      itemTitle: 'Engineering & Literature Hardcover Bundle',
      type: 'donate',
      status: 'Approved',
      note: 'Requested for neighbourhood reading circle',
      rated: false
    }
  ],
  notifications: [
    { id: 1, text: 'Welcome to EcoShare! You earned +50 Eco-Points for joining.', time: 'Just now', unread: true },
    { id: 2, text: 'Your Paper & Cardboard pickup (PK-101) is confirmed for Dec 30.', time: '2h ago', unread: true }
  ],
  chats: [
    {
      id: 'chat-1',
      person: 'Karthik M.',
      itemTitle: 'Solid Oak Mid-Century Dining Chair',
      messages: [
        { sender: 'them', text: 'Hi! Yes, the oak chair is still available for pickup in Indiranagar.' }
      ]
    }
  ]
};

let state = loadState();
let activeTypeFilter = 'all';
let activeChatId = state.chats[0]?.id || null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn('Could not load saved state:', e);
  }
  return structuredClone(DEFAULT_STATE);
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.add('hidden'), 3200);
}

// Language Translation
function applyLanguage() {
  const dict = I18N[state.lang] || I18N.en;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  document.getElementById('lang-label').textContent = state.lang === 'en' ? 'ಕನ್ನಡ' : 'English';
}

// Navigation
function switchView(viewName) {
  document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === viewName);
  });
  document.querySelectorAll('.view-section').forEach(sec => {
    sec.classList.toggle('active', sec.id === `view-${viewName}`);
  });
  if (viewName === 'recycle') renderPickups();
  if (viewName === 'activity') renderActivity();
  if (viewName === 'admin') renderAdmin();
}

// Marketplace Rendering
function renderListings() {
  const grid = document.getElementById('items-grid');
  const search = document.getElementById('search-input').value.trim().toLowerCase();
  const category = document.getElementById('category-filter').value;
  const sort = document.getElementById('sort-filter').value;

  let items = state.listings.filter(item => item.status !== 'Removed');

  if (activeTypeFilter !== 'all') {
    items = items.filter(i => i.type === activeTypeFilter);
  }
  if (category !== 'all') {
    items = items.filter(i => i.category === category);
  }
  if (search) {
    items = items.filter(i =>
      i.title.toLowerCase().includes(search) ||
      i.location.toLowerCase().includes(search) ||
      i.description.toLowerCase().includes(search) ||
      i.category.toLowerCase().includes(search)
    );
  }

  if (sort === 'newest') items.sort((a, b) => b.createdAt - a.createdAt);
  if (sort === 'price-low') items.sort((a, b) => a.price - b.price);
  if (sort === 'rating') items.sort((a, b) => b.rating - a.rating);

  document.getElementById('results-count').textContent = `Showing ${items.length} item${items.length === 1 ? '' : 's'}`;

  if (items.length === 0) {
    grid.innerHTML = `<div class="card-panel" style="grid-column: 1 / -1; text-align:center;">
      <p style="margin:0; color:var(--text-muted);">No items match your current filters. Try clearing your search or post a new item!</p>
    </div>`;
    return;
  }

  grid.innerHTML = items.map(item => {
    const priceLabel = item.type === 'sell' ? `₹${item.price.toLocaleString('en-IN')}`
      : item.type === 'donate' ? 'Free Donation'
      : item.type === 'exchange' ? 'Open to Swap'
      : 'For Recycling';

    return `
      <article class="item-card" data-id="${item.id}" tabindex="0">
        <div class="item-card-media">
          <img src="${item.image}" alt="${item.title}" loading="lazy" />
          <span class="type-tag ${item.type}">${item.type}</span>
        </div>
        <div class="item-card-body">
          <div class="item-card-top">
            <h3 class="item-title">${item.title}</h3>
            <span class="item-price">${priceLabel}</span>
          </div>
          <div class="item-meta">${item.category} · ${item.condition} · ${item.location}</div>
          <p class="item-desc-short">${item.description}</p>
          <div class="item-card-footer">
            <span>By ${item.owner}</span>
            <span class="seller-rating">★ ${item.rating.toFixed(1)} (${item.reviews})</span>
          </div>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('.item-card').forEach(card => {
    card.addEventListener('click', () => openItemModal(Number(card.dataset.id)));
  });
}

// Item Detail Modal (Buy / Donate / Exchange / Recycle / Chat)
function openItemModal(id) {
  const item = state.listings.find(i => i.id === id);
  if (!item) return;

  const modal = document.getElementById('item-modal');
  const container = document.getElementById('item-detail-content');

  const priceText = item.type === 'sell' ? `₹${item.price.toLocaleString('en-IN')}`
    : item.type === 'donate' ? 'Free (Donation)'
    : item.type === 'exchange' ? 'Item Swap / Exchange'
    : 'Recyclable Material';

  let actionLabel = 'Reserve / Buy Now';
  if (item.type === 'donate') actionLabel = 'Request Donation';
  if (item.type === 'exchange') actionLabel = 'Propose Exchange';
  if (item.type === 'recycle') actionLabel = 'Claim for Recycling';

  container.innerHTML = `
    <div>
      <img class="item-detail-img" src="${item.image}" alt="${item.title}" />
      <p style="margin-top:0.75rem; font-size:0.85rem; color:var(--text-muted);">
        Posted by <strong>${item.owner}</strong> · ★ ${item.rating.toFixed(1)} (${item.reviews} reviews)
      </p>
    </div>
    <div>
      <span class="type-tag ${item.type}" style="position:static; display:inline-block; margin-bottom:0.6rem;">${item.type}</span>
      <h2 id="modal-item-title" style="margin-bottom:0.35rem;">${item.title}</h2>
      <p style="font-size:1.2rem; font-weight:700; color:var(--primary); margin:0 0 0.75rem;">${priceText}</p>
      <p style="font-size:0.88rem; color:var(--text-muted); margin:0 0 0.85rem;">
        ${item.category} · Condition: ${item.condition} · ${item.location}
      </p>
      <p style="margin:0 0 1rem;">${item.description}</p>

      ${item.type === 'exchange' || item.type === 'donate' ? `
        <div class="form-group">
          <label for="action-note">${item.type === 'exchange' ? 'What item would you like to offer in exchange?' : 'Short note for the donor (optional)'}</label>
          <input type="text" id="action-note" placeholder="${item.type === 'exchange' ? 'e.g., Wooden bookshelf in good condition' : 'e.g., Needed for community study center'}" />
        </div>
      ` : ''}

      <div class="detail-actions">
        <button class="btn btn-primary" id="modal-primary-action">${actionLabel}</button>
        <button class="btn btn-secondary" id="modal-message-btn">Message ${item.owner}</button>
      </div>
    </div>
  `;

  modal.classList.remove('hidden');

  document.getElementById('modal-primary-action').onclick = () => {
    const noteEl = document.getElementById('action-note');
    const note = noteEl ? noteEl.value.trim() : 'Direct reservation';
    state.requests.unshift({
      id: `REQ-${Math.floor(100 + Math.random() * 900)}`,
      itemId: item.id,
      itemTitle: item.title,
      type: item.type,
      status: 'Requested',
      note: note || 'Interested in this item',
      rated: false
    });
    state.user.ecoPoints += 25;
    addNotification(`You submitted a ${item.type} request for "${item.title}" (+25 Eco-Points).`);
    saveState();
    updateHeaderUser();
    modal.classList.add('hidden');
    showToast(`Request sent for "${item.title}"!`);
  };

  document.getElementById('modal-message-btn').onclick = () => {
    modal.classList.add('hidden');
    openChatForItem(item);
  };
}

// Chat Module
function openChatForItem(item) {
  let thread = state.chats.find(c => c.person === item.owner && c.itemTitle === item.title);
  if (!thread) {
    thread = {
      id: `chat-${Date.now()}`,
      person: item.owner,
      itemTitle: item.title,
      messages: [
        { sender: 'them', text: `Hi ${state.user.name}, feel free to ask any questions about "${item.title}".` }
      ]
    };
    state.chats.unshift(thread);
    saveState();
  }
  activeChatId = thread.id;
  openChatModal();
}

function openChatModal() {
  document.getElementById('chat-modal').classList.remove('hidden');
  renderChat();
}

function renderChat() {
  const threadsEl = document.getElementById('chat-threads');
  const msgsEl = document.getElementById('chat-messages');

  threadsEl.innerHTML = state.chats.map(c => `
    <button class="chat-thread-btn ${c.id === activeChatId ? 'active' : ''}" data-id="${c.id}">
      <strong style="display:block; font-size:0.88rem;">${c.person}</strong>
      <small style="color:var(--text-muted); font-size:0.75rem;">${c.itemTitle}</small>
    </button>
  `).join('');

  threadsEl.querySelectorAll('.chat-thread-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      activeChatId = btn.dataset.id;
      renderChat();
    });
  });

  const current = state.chats.find(c => c.id === activeChatId);
  if (!current) {
    msgsEl.innerHTML = '<p style="color:var(--text-muted);">No active conversations.</p>';
    return;
  }
  msgsEl.innerHTML = current.messages.map(m => `
    <div class="chat-bubble ${m.sender}">${m.text}</div>
  `).join('');
  msgsEl.scrollTop = msgsEl.scrollHeight;
}

// Recycle Pickup Module
function renderPickups() {
  document.getElementById('recycle-eco-points').textContent = `${state.user.ecoPoints} pts`;
  const list = document.getElementById('pickup-list');
  if (state.pickups.length === 0) {
    list.innerHTML = '<p style="color:var(--text-muted);">No pickups scheduled yet.</p>';
    return;
  }
  list.innerHTML = state.pickups.map(p => `
    <div class="list-row-card">
      <div>
        <strong>${p.material} (${p.weight} kg)</strong>
        <small>${p.date} · ${p.address}</small>
      </div>
      <div style="text-align:right;">
        <span class="status-pill">${p.status}</span>
        <small style="display:block; margin-top:4px; color:var(--primary); font-weight:600;">+${p.points} pts</small>
      </div>
    </div>
  `).join('');
}

// My Activity & Rating Module
function renderActivity() {
  const pts = state.user.ecoPoints;
  document.getElementById('activity-eco-points').textContent = `${pts} Eco-Points`;
  document.getElementById('user-badge-tier').textContent = pts >= 300 ? 'Planet Guardian' : pts >= 150 ? 'Eco Champion' : 'Green Starter';

  const myListings = state.listings.filter(i => i.owner === state.user.name && i.status !== 'Removed');
  const listingsEl = document.getElementById('my-listings-list');
  listingsEl.innerHTML = myListings.length ? myListings.map(i => `
    <div class="list-row-card">
      <div>
        <strong>${i.title}</strong>
        <small>${i.type.toUpperCase()} · ${i.status}</small>
      </div>
      <button class="btn btn-sm btn-danger" onclick="deleteListing(${i.id})">Remove</button>
    </div>
  `).join('') : '<p style="color:var(--text-muted);">You haven’t posted any items yet.</p>';

  const reqEl = document.getElementById('my-requests-list');
  reqEl.innerHTML = state.requests.length ? state.requests.map(r => `
    <div class="list-row-card">
      <div>
        <strong>${r.itemTitle}</strong>
        <small>${r.type.toUpperCase()} · ${r.note}</small>
      </div>
      <div style="display:flex; align-items:center; gap:0.5rem;">
        <span class="status-pill">${r.status}</span>
        ${!r.rated ? `<button class="btn btn-sm btn-secondary" onclick="rateTransaction('${r.id}')">★ Rate</button>` : '<small>Rated ★5</small>'}
      </div>
    </div>
  `).join('') : '<p style="color:var(--text-muted);">No requests or transactions yet.</p>';
}

window.deleteListing = function(id) {
  const item = state.listings.find(i => i.id === id);
  if (item) item.status = 'Removed';
  saveState();
  renderActivity();
  renderListings();
  showToast('Listing removed.');
};

window.rateTransaction = function(reqId) {
  const req = state.requests.find(r => r.id === reqId);
  if (!req) return;
  req.rated = true;
  req.status = 'Completed';
  state.user.ecoPoints += 15;
  saveState();
  updateHeaderUser();
  renderActivity();
  showToast('Thank you for rating! +15 Eco-Points awarded.');
};

// Admin Module
function renderAdmin() {
  const active = state.listings.filter(i => i.status !== 'Removed');
  const pending = active.filter(i => i.status === 'Pending');
  document.getElementById('admin-total-listings').textContent = active.length;
  document.getElementById('admin-pending-count').textContent = pending.length;
  document.getElementById('admin-pickups-count').textContent = state.pickups.length;
  document.getElementById('admin-tx-count').textContent = state.requests.length;

  const tbody = document.getElementById('admin-listings-body');
  tbody.innerHTML = active.map(i => `
    <tr>
      <td><strong>${i.title}</strong></td>
      <td>${i.type.toUpperCase()}</td>
      <td>${i.owner}</td>
      <td><span class="status-pill ${i.status === 'Pending' ? 'pending' : ''}">${i.status}</span></td>
      <td>
        ${i.status === 'Pending' ? `<button class="btn btn-sm btn-primary" onclick="adminApprove(${i.id})">Approve</button>` : ''}
        <button class="btn btn-sm btn-danger" onclick="adminRemove(${i.id})">Remove</button>
      </td>
    </tr>
  `).join('');
}

window.adminApprove = function(id) {
  const item = state.listings.find(i => i.id === id);
  if (item) item.status = 'Approved';
  saveState();
  renderAdmin();
  renderListings();
  showToast('Listing approved.');
};

window.adminRemove = function(id) {
  const item = state.listings.find(i => i.id === id);
  if (item) item.status = 'Removed';
  saveState();
  renderAdmin();
  renderListings();
  showToast('Listing removed by admin.');
};

// Notifications & User Header
function addNotification(text) {
  state.notifications.unshift({ id: Date.now(), text, time: 'Just now', unread: true });
  renderNotifications();
}

function renderNotifications() {
  const unreadCount = state.notifications.filter(n => n.unread).length;
  const badge = document.getElementById('notif-badge');
  badge.textContent = unreadCount;
  badge.classList.toggle('hidden', unreadCount === 0);

  const list = document.getElementById('notif-list');
  list.innerHTML = state.notifications.map(n => `
    <li class="notif-item ${n.unread ? 'unread' : ''}">
      ${n.text}
      <span class="notif-time">${n.time}</span>
    </li>
  `).join('');
}

function updateHeaderUser() {
  document.getElementById('user-name-label').textContent = state.user.name;
  document.getElementById('user-avatar').textContent = state.user.name.charAt(0).toUpperCase();
  document.getElementById('recycle-eco-points').textContent = `${state.user.ecoPoints} pts`;
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
  applyLanguage();
  updateHeaderUser();
  renderNotifications();
  renderListings();

  // Default recycle date to tomorrow
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
  document.getElementById('recycle-date').value = tomorrow;

  // Nav tabs
  document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  document.getElementById('hero-explore-btn').addEventListener('click', () => {
    document.getElementById('marketplace-catalog').scrollIntoView({ behavior: 'smooth' });
  });
  document.getElementById('hero-recycle-btn').addEventListener('click', () => switchView('recycle'));

  // Language toggle
  document.getElementById('lang-toggle-btn').addEventListener('click', () => {
    state.lang = state.lang === 'en' ? 'kn' : 'en';
    saveState();
    applyLanguage();
  });

  // Type filter pills
  document.querySelectorAll('.type-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.type-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activeTypeFilter = pill.dataset.type;
      renderListings();
    });
  });

  document.getElementById('search-input').addEventListener('input', renderListings);
  document.getElementById('category-filter').addEventListener('change', renderListings);
  document.getElementById('sort-filter').addEventListener('change', renderListings);

  // Notifications dropdown
  document.getElementById('notif-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    document.getElementById('notif-panel').classList.toggle('hidden');
  });
  document.getElementById('mark-read-btn').addEventListener('click', () => {
    state.notifications.forEach(n => n.unread = false);
    saveState();
    renderNotifications();
  });
  document.addEventListener('click', () => {
    document.getElementById('notif-panel').classList.add('hidden');
  });

  // Post Item Modal
  const openPostModal = () => document.getElementById('post-modal').classList.remove('hidden');
  document.getElementById('post-item-btn').addEventListener('click', openPostModal);
  document.getElementById('activity-post-btn').addEventListener('click', openPostModal);
  document.getElementById('close-post-modal').addEventListener('click', () => document.getElementById('post-modal').classList.add('hidden'));
  document.getElementById('cancel-post-btn').addEventListener('click', () => document.getElementById('post-modal').classList.add('hidden'));

  document.getElementById('post-type').addEventListener('change', (e) => {
    document.getElementById('post-price-group').style.display = e.target.value === 'sell' ? 'block' : 'none';
  });

  document.getElementById('post-item-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const type = document.getElementById('post-type').value;
    const newItem = {
      id: Date.now(),
      title: document.getElementById('post-title').value.trim(),
      type,
      category: document.getElementById('post-category').value,
      price: type === 'sell' ? Number(document.getElementById('post-price').value) || 0 : 0,
      condition: document.getElementById('post-condition').value,
      location: document.getElementById('post-location').value.trim(),
      owner: state.user.name,
      rating: 5.0,
      reviews: 1,
      status: 'Approved',
      image: document.getElementById('post-image-select').value,
      description: document.getElementById('post-description').value.trim(),
      createdAt: Date.now()
    };
    state.listings.unshift(newItem);
    state.user.ecoPoints += 30;
    addNotification(`Your listing "${newItem.title}" is live! (+30 Eco-Points)`);
    saveState();
    updateHeaderUser();
    renderListings();
    e.target.reset();
    document.getElementById('post-modal').classList.add('hidden');
    showToast('Item published to EcoShare!');
  });

  // Recycle Pickup Form
  document.getElementById('recycle-weight').addEventListener('input', (e) => {
    const pts = Math.max(10, (Number(e.target.value) || 1) * 10);
    document.getElementById('estimated-pts').textContent = `+${pts} Eco-Points`;
  });

  document.getElementById('recycle-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const weight = Number(document.getElementById('recycle-weight').value) || 1;
    const pts = weight * 10;
    const pickup = {
      id: `PK-${Math.floor(100 + Math.random() * 900)}`,
      material: document.getElementById('recycle-material').value,
      weight,
      date: document.getElementById('recycle-date').value,
      address: document.getElementById('recycle-address').value.trim(),
      status: 'Scheduled',
      points: pts
    };
    state.pickups.unshift(pickup);
    state.user.ecoPoints += pts;
    addNotification(`Recycling pickup ${pickup.id} scheduled (+${pts} Eco-Points).`);
    saveState();
    updateHeaderUser();
    renderPickups();
    e.target.reset();
    document.getElementById('recycle-date').value = tomorrow;
    showToast(`Pickup scheduled! Earned +${pts} Eco-Points.`);
  });

  // Auth / Profile Modal
  document.getElementById('user-profile-btn').addEventListener('click', () => {
    document.getElementById('auth-name').value = state.user.name;
    document.getElementById('auth-email').value = state.user.email;
    document.getElementById('auth-city').value = state.user.city;
    document.getElementById('auth-role').value = state.user.role;
    document.getElementById('auth-modal').classList.remove('hidden');
  });
  document.getElementById('close-auth-modal').addEventListener('click', () => document.getElementById('auth-modal').classList.add('hidden'));
  document.getElementById('auth-form').addEventListener('submit', (e) => {
    e.preventDefault();
    state.user.name = document.getElementById('auth-name').value.trim();
    state.user.email = document.getElementById('auth-email').value.trim();
    state.user.city = document.getElementById('auth-city').value.trim();
    state.user.role = document.getElementById('auth-role').value;
    saveState();
    updateHeaderUser();
    document.getElementById('auth-modal').classList.add('hidden');
    showToast('Profile updated!');
  });

  // Chat Modal
  document.getElementById('messages-btn').addEventListener('click', openChatModal);
  document.getElementById('close-chat-modal').addEventListener('click', () => document.getElementById('chat-modal').classList.add('hidden'));
  document.getElementById('chat-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('chat-input');
    const text = input.value.trim();
    const current = state.chats.find(c => c.id === activeChatId);
    if (!text || !current) return;
    current.messages.push({ sender: 'me', text });
    input.value = '';
    saveState();
    renderChat();

    setTimeout(() => {
      current.messages.push({ sender: 'them', text: 'Thanks for reaching out! Would tomorrow evening work for pickup?' });
      saveState();
      renderChat();
    }, 600);
  });

  // Item Modal Close
  document.getElementById('close-item-modal').addEventListener('click', () => {
    document.getElementById('item-modal').classList.add('hidden');
  });
});
