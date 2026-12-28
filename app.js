// EcoShare — Reuse, Sell, Exchange & Donate Marketplace
const STORAGE_KEY = 'ecoshare_state_v3';

const I18N = {
  en: {
    login_heading: 'Buy, Sell, Exchange & Reuse Smarter.',
    login_sub: 'Connect with people nearby to give second-hand items a new home, swap what you don’t need, or donate freely.',
    login_tab: 'Login',
    register_tab: 'Create Account',
    login_btn: 'Login to EcoShare',
    nav_home: 'Home',
    add_item: 'Add Item',
    my_requests: 'My Requests',
    my_requests_tracking: 'My Requests & Live Tracking',
    manage_profile: 'Manage Profile',
    my_listings: 'My Listings',
    nav_recycle: 'Recycle Pickup',
    logout: 'Logout',
    hero_title: 'Smart Second-Hand & Reuse Marketplace',
    hero_subtitle: 'Browse items shared by people nearby — buy at fair prices, exchange, or request free donations.',
    track_requests: 'Track My Requests',
    type_all: 'All',
    type_sell: 'Price (Sell)',
    type_exchange: 'Exchange',
    type_donate: 'Free (Donate)',
    type_recycle: 'Recycle',
    recycle_title: 'Schedule Doorstep Recycling Pickup',
    recycle_desc: 'Book a verified collector for e-waste, paper, glass, or scrap metal.',
    book_pickup: 'Book a Pickup',
    confirm_pickup: 'Confirm Pickup',
    scheduled_pickups: 'Scheduled Pickups'
  },
  kn: {
    login_heading: 'ಬಳಸಿದ ವಸ್ತುಗಳನ್ನು ಖರೀದಿಸಿ, ಮಾರಾಟ ಮಾಡಿ ಮತ್ತು ವಿನಿಮಯ ಮಾಡಿ.',
    login_sub: 'ಸಮೀಪದ ಜನರೊಂದಿಗೆ ಸೇರಿ ಹಳೆಯ ವಸ್ತುಗಳಿಗೆ ಹೊಸ ಜೀವ ನೀಡಿ, ವಿನಿಮಯ ಮಾಡಿಕೊಳ್ಳಿ ಅಥವಾ ಉಚಿತವಾಗಿ ದಾನ ಮಾಡಿ.',
    login_tab: 'ಲಾಗಿನ್',
    register_tab: 'ಹೊಸ ಖಾತೆ',
    login_btn: 'EcoShare ಗೆ ಲಾಗಿನ್ ಆಗಿ',
    nav_home: 'ಹೋಮ್',
    add_item: 'ವಸ್ತು ಸೇರಿಸಿ',
    my_requests: 'ನನ್ನ ವಿನಂತಿಗಳು',
    my_requests_tracking: 'ನನ್ನ ವಿನಂತಿಗಳು ಮತ್ತು ಟ್ರ್ಯಾಕಿಂಗ್',
    manage_profile: 'ಪ್ರೊಫೈಲ್ ನಿರ್ವಹಿಸಿ',
    my_listings: 'ನನ್ನ ಲಿಸ್ಟಿಂಗ್‌ಗಳು',
    nav_recycle: 'ರೀಸೈಕಲ್ ಪಿಕಪ್',
    logout: 'ಲಾಗೌಟ್',
    hero_title: 'ಸ್ಮಾರ್ಟ್ ಸೆಕೆಂಡ್ ಹ್ಯಾಂಡ್ ಮತ್ತು ಮರುಬಳಕೆ ಮಾರುಕಟ್ಟೆ',
    hero_subtitle: 'ಬೇರೆಯವರು ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ವಸ್ತುಗಳನ್ನು ನೋಡಿ — ಖರೀದಿಸಿ, ವಿನಿಮಯ ಮಾಡಿ ಅಥವಾ ಉಚಿತವಾಗಿ ಪಡೆಯಿರಿ.',
    track_requests: 'ವಿನಂತಿಗಳನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ',
    type_all: 'ಎಲ್ಲಾ',
    type_sell: 'ಬೆಲೆ (ಮಾರಾಟ)',
    type_exchange: 'ವಿನಿಮಯ',
    type_donate: 'ಉಚಿತ (ದಾನ)',
    type_recycle: 'ರೀಸೈಕಲ್',
    recycle_title: 'ಮನೆ ಬಾಗಿಲಿಗೆ ರೀಸೈಕಲ್ ಪಿಕಪ್ ನಿಗದಿಪಡಿಸಿ',
    recycle_desc: 'ಇ-ತ್ಯಾಜ್ಯ, ಪೇಪರ್, ಗಾಜು ಅಥವಾ ಸ್ಕ್ರ್ಯಾಪ್ ಸಂಗ್ರಹಿಸಲು ಬುಕ್ ಮಾಡಿ.',
    book_pickup: 'ಪಿಕಪ್ ಬುಕ್ ಮಾಡಿ',
    confirm_pickup: 'ಪಿಕಪ್ ದೃಢೀಕರಿಸಿ',
    scheduled_pickups: 'ನಿಗದಿತ ಪಿಕಪ್‌ಗಳು'
  }
};

const TRACKING_STEPS = ['Requested', 'Accepted by Owner', 'Pickup Scheduled', 'Completed'];

const DEFAULT_STATE = {
  loggedIn: true,
  lang: 'en',
  user: {
    name: 'Ananya R.',
    email: 'ananya@ecoshare.in',
    phone: '+91 98765 43210',
    city: 'Indiranagar, Bengaluru'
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
      image: 'assets/books.jpg',
      description: 'Set of 5 clean hardcover textbooks and classic novels. Free for students or community libraries.',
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
      image: 'assets/electronics.jpg',
      description: 'Looking to swap these lightly used wireless headphones for a study lamp, guitar, or bookshelf.',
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
      image: 'assets/recycle.jpg',
      description: 'Approx. 6 kg of clean glass jars, flattened cardboard boxes, and old copper charging cables.',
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
      status: 'Pickup Scheduled'
    }
  ],
  requests: [
    {
      id: 'REQ-201',
      direction: 'sent',
      itemId: 2,
      itemTitle: 'Engineering & Literature Hardcover Bundle',
      requester: 'Ananya R.',
      owner: 'Meera S.',
      type: 'donate',
      stepIndex: 2,
      rejected: false,
      pickupDate: '2026-12-30',
      pickupPlace: 'Jayanagar 4th Block Metro Gate',
      ownerMessage: 'Accepted! Please collect on 2026-12-30 at Jayanagar 4th Block Metro Gate.',
      note: 'Requested for neighbourhood study circle',
      date: 'Today, 2:15 PM'
    },
    {
      id: 'REQ-202',
      direction: 'incoming',
      itemId: 4,
      itemTitle: 'Sorted Glass Jars, Cardboard & USB Cables',
      requester: 'Vikram N.',
      owner: 'Ananya R.',
      type: 'recycle',
      stepIndex: 0,
      rejected: false,
      pickupDate: '',
      pickupPlace: '',
      ownerMessage: '',
      note: 'Can pick up tomorrow morning',
      date: 'Just now'
    }
  ],
  chats: [
    {
      id: 'chat-1',
      person: 'Meera S.',
      itemTitle: 'Engineering & Literature Hardcover Bundle',
      messages: [
        { sender: 'them', text: 'Accepted! Please collect on 2026-12-30 at Jayanagar 4th Block Metro Gate.' }
      ]
    }
  ]
};

let state = loadState();
let activeTypeFilter = 'all';
let activeRequestTab = 'sent';
let activeChatId = state.chats[0]?.id || null;
let pendingUploadedImage = '';
let pendingScheduleReqId = null;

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

function applyLanguage() {
  const dict = I18N[state.lang] || I18N.en;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  document.getElementById('lang-label').textContent = state.lang === 'en' ? 'ಕನ್ನಡ' : 'English';
}

function renderAuthVisibility() {
  const authScreen = document.getElementById('auth-screen');
  const appShell = document.getElementById('app-shell');
  if (state.loggedIn) {
    authScreen.classList.add('hidden');
    appShell.classList.remove('hidden');
  } else {
    authScreen.classList.remove('hidden');
    appShell.classList.add('hidden');
  }
}

function switchView(viewName) {
  document.querySelectorAll('.sub-nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === viewName);
  });
  document.querySelectorAll('.view-section').forEach(sec => {
    sec.classList.toggle('active', sec.id === `view-${viewName}`);
  });
  if (viewName === 'requests') renderTracking();
  if (viewName === 'recycle') renderPickups();
  if (viewName === 'listings') renderMyListings();
}

function updateHeaderUser() {
  document.getElementById('user-name-label').textContent = state.user.name;
  document.getElementById('user-avatar').textContent = state.user.name.charAt(0).toUpperCase();
  document.getElementById('req-count-badge').textContent = state.requests.length;
}

// Marketplace Rendering (Price / Free / Exchange / Recycle — NO Ratings)
function renderListings() {
  const grid = document.getElementById('items-grid');
  const search = document.getElementById('search-input').value.trim().toLowerCase();
  const category = document.getElementById('category-filter').value;
  const sort = document.getElementById('sort-filter').value;

  let items = [...state.listings];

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

  document.getElementById('results-count').textContent = `Showing ${items.length} item${items.length === 1 ? '' : 's'}`;

  if (items.length === 0) {
    grid.innerHTML = `<div class="card-panel" style="grid-column: 1 / -1; text-align:center;">
      <p style="margin:0; color:var(--text-muted);">No items match your search or filter.</p>
    </div>`;
    return;
  }

  grid.innerHTML = items.map(item => {
    const priceLabel = item.type === 'sell' ? `₹${item.price.toLocaleString('en-IN')}`
      : item.type === 'donate' ? 'Free (Donate)'
      : item.type === 'exchange' ? 'Exchange'
      : 'Recycle';

    return `
      <article class="item-card" data-id="${item.id}" tabindex="0">
        <div class="item-card-media">
          <img src="${item.image}" alt="${item.title}" loading="lazy" />
          <span class="type-tag ${item.type}">${item.type}</span>
        </div>
        <div class="item-card-body">
          <h3 class="item-title">${item.title}</h3>
          <div class="item-price-row">
            <span class="item-price">${priceLabel}</span>
          </div>
          <div class="item-meta">${item.category} · ${item.condition}</div>
          <p class="item-desc-short">${item.description}</p>
          <div class="item-card-footer">
            <span>${item.location}</span>
            <span>By ${item.owner}</span>
          </div>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('.item-card').forEach(card => {
    card.addEventListener('click', () => openItemModal(Number(card.dataset.id)));
  });
}

// Item Detail Modal
function openItemModal(id) {
  const item = state.listings.find(i => i.id === id);
  if (!item) return;

  const modal = document.getElementById('item-modal');
  const container = document.getElementById('item-detail-content');

  const priceText = item.type === 'sell' ? `₹${item.price.toLocaleString('en-IN')}`
    : item.type === 'donate' ? 'Free (Donation)'
    : item.type === 'exchange' ? 'Exchange / Swap'
    : 'Recyclable Material';

  let actionLabel = 'Send Buy Request';
  if (item.type === 'donate') actionLabel = 'Send Donation Request';
  if (item.type === 'exchange') actionLabel = 'Send Exchange Request';
  if (item.type === 'recycle') actionLabel = 'Send Recycle Request';

  container.innerHTML = `
    <div>
      <img class="item-detail-img" src="${item.image}" alt="${item.title}" />
      <p style="margin-top:0.75rem; font-size:0.86rem; color:var(--text-muted);">
        Uploaded by <strong>${item.owner}</strong> · ${item.location}
      </p>
    </div>
    <div>
      <span class="type-tag ${item.type}" style="position:static; display:inline-block; margin-bottom:0.55rem;">${item.type}</span>
      <h2 style="margin:0 0 0.35rem;">${item.title}</h2>
      <p style="font-size:1.25rem; font-weight:800; color:var(--primary); margin:0 0 0.65rem;">${priceText}</p>
      <p style="font-size:0.86rem; color:var(--text-muted); margin:0 0 0.85rem;">
        ${item.category} · Condition: ${item.condition}
      </p>
      <p style="margin:0 0 1rem;">${item.description}</p>

      <div class="form-group">
        <label for="action-note">${item.type === 'exchange' ? 'What item do you want to exchange?' : 'Short note for owner (optional)'}</label>
        <input type="text" id="action-note" placeholder="${item.type === 'exchange' ? 'e.g., Wooden study table in good condition' : 'e.g., Interested! When can I pick this up?'}" />
      </div>

      <div class="detail-actions">
        <button class="btn btn-accent" id="modal-primary-action">${actionLabel}</button>
        <button class="btn btn-secondary" id="modal-message-btn">Message ${item.owner}</button>
      </div>
    </div>
  `;

  modal.classList.remove('hidden');

  document.getElementById('modal-primary-action').onclick = () => {
    const note = document.getElementById('action-note').value.trim();
    const newReq = {
      id: `REQ-${Math.floor(100 + Math.random() * 900)}`,
      direction: 'sent',
      itemId: item.id,
      itemTitle: item.title,
      requester: state.user.name,
      owner: item.owner,
      type: item.type,
      stepIndex: 0,
      rejected: false,
      pickupDate: '',
      pickupPlace: '',
      ownerMessage: '',
      note: note || 'Interested in this item',
      date: 'Just now'
    };
    state.requests.unshift(newReq);
    saveState();
    updateHeaderUser();
    modal.classList.add('hidden');
    showToast('Request sent! Waiting for owner to Accept or Reject.');
  };

  document.getElementById('modal-message-btn').onclick = () => {
    modal.classList.add('hidden');
    openChatForItem(item);
  };
}

// Two-Way Tracking & Owner Accept/Reject Flow
function renderTracking() {
  const sentReqs = state.requests.filter(r => r.direction === 'sent');
  const incomingReqs = state.requests.filter(r => r.direction === 'incoming');

  document.getElementById('sent-count').textContent = sentReqs.length;
  document.getElementById('incoming-count').textContent = incomingReqs.length;

  const list = activeRequestTab === 'sent' ? sentReqs : incomingReqs;
  const container = document.getElementById('tracking-list');

  if (list.length === 0) {
    container.innerHTML = `<div class="card-panel"><p style="margin:0; color:var(--text-muted);">No ${activeRequestTab} requests yet.</p></div>`;
    return;
  }

  container.innerHTML = list.map(req => {
    const statusText = req.rejected ? 'Rejected' : TRACKING_STEPS[req.stepIndex];
    const stepsHtml = req.rejected ? '' : TRACKING_STEPS.map((label, idx) => {
      const cls = idx < req.stepIndex ? 'done' : idx === req.stepIndex ? 'current' : '';
      return `
        <div class="track-step ${cls}">
          <div class="step-dot">${idx < req.stepIndex ? '✓' : idx + 1}</div>
          <span class="step-label">${label}</span>
        </div>
      `;
    }).join('');

    let ownerMsgHtml = '';
    if (req.ownerMessage && !req.rejected) {
      ownerMsgHtml = `
        <div class="owner-msg-banner">
          <strong>Message from ${req.owner}:</strong> ${req.ownerMessage}
        </div>
      `;
    }

    let actionButtons = '';
    if (!req.rejected) {
      if (activeRequestTab === 'incoming' || req.stepIndex === 0) {
        // Owner can Accept or Reject when stepIndex === 0
        if (req.stepIndex === 0) {
          actionButtons += `
            <button class="btn btn-primary btn-sm" onclick="ownerAccept('${req.id}')">Accept Request</button>
            <button class="btn btn-danger btn-sm" onclick="ownerReject('${req.id}')">Reject</button>
          `;
        }
      }
      // Requester sees "Will Take" once Pickup is Scheduled (stepIndex === 2)
      if (req.stepIndex === 2 && activeRequestTab === 'sent') {
        actionButtons += `
          <button class="btn btn-accent btn-sm" onclick="confirmWillTake('${req.id}')">Will Take (Confirm Complete)</button>
        `;
      }
      // Also allow quick demo button on incoming tab when scheduled
      if (req.stepIndex === 2 && activeRequestTab === 'incoming') {
        actionButtons += `<span class="status-pill">Waiting for ${req.requester} to click "Will Take"</span>`;
      }
    }

    return `
      <div class="track-card">
        <div class="track-card-top">
          <div>
            <span class="track-id">ID: ${req.id} · ${req.type.toUpperCase()} · ${req.date}</span>
            <h3 style="margin:0.25rem 0 0.2rem;">${req.itemTitle}</h3>
            <small style="color:var(--text-muted);">
              ${activeRequestTab === 'sent' ? `Owner: ${req.owner}` : `Requested by: ${req.requester}`} · Note: ${req.note}
            </small>
          </div>
          <span class="status-pill ${req.rejected ? 'rejected' : ''}">${statusText}</span>
        </div>

        ${stepsHtml ? `<div class="track-stepper">${stepsHtml}</div>` : ''}
        ${ownerMsgHtml}

        ${actionButtons ? `<div class="track-actions">${actionButtons}</div>` : ''}
      </div>
    `;
  }).join('');
}

// Owner clicks Accept -> Step becomes Accepted by Owner (1), opens Date & Place modal
window.ownerAccept = function(reqId) {
  const req = state.requests.find(r => r.id === reqId);
  if (!req) return;
  req.stepIndex = 1; // Accepted by Owner
  saveState();
  renderTracking();

  pendingScheduleReqId = reqId;
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
  document.getElementById('sched-date').value = tomorrow;
  document.getElementById('sched-place').value = '';
  document.getElementById('schedule-modal').classList.remove('hidden');
};

window.ownerReject = function(reqId) {
  const req = state.requests.find(r => r.id === reqId);
  if (!req) return;
  req.rejected = true;
  saveState();
  renderTracking();
  showToast('Request rejected.');
};

// Requester clicks "Will Take" -> Completed!
window.confirmWillTake = function(reqId) {
  const req = state.requests.find(r => r.id === reqId);
  if (!req) return;
  req.stepIndex = 3; // Completed
  saveState();
  renderTracking();
  showToast('Marked as Completed! Enjoy your item.');
};

// My Listings
function renderMyListings() {
  const myListings = state.listings.filter(i => i.owner === state.user.name);
  const el = document.getElementById('my-listings-list');
  el.innerHTML = myListings.length ? myListings.map(i => `
    <div class="list-row-card">
      <div>
        <strong>${i.title}</strong>
        <small>${i.type.toUpperCase()} · ${i.category}</small>
      </div>
      <button class="btn btn-sm btn-danger" onclick="deleteListing(${i.id})">Remove</button>
    </div>
  `).join('') : '<p style="color:var(--text-muted); margin:0;">You haven’t posted any items yet. Click "+ Add Item" to post one!</p>';
}

window.deleteListing = function(id) {
  state.listings = state.listings.filter(i => i.id !== id);
  saveState();
  renderMyListings();
  renderListings();
  showToast('Listing removed.');
};

// Recycle Pickups
function renderPickups() {
  const list = document.getElementById('pickup-list');
  list.innerHTML = state.pickups.length ? state.pickups.map(p => `
    <div class="list-row-card">
      <div>
        <strong>${p.material} (${p.weight} kg)</strong>
        <small>${p.date} · ${p.address}</small>
      </div>
      <span class="status-pill">${p.status}</span>
    </div>
  `).join('') : '<p style="color:var(--text-muted);">No pickups scheduled yet.</p>';
}

// Chat
function openChatForItem(item) {
  let thread = state.chats.find(c => c.person === item.owner && c.itemTitle === item.title);
  if (!thread) {
    thread = {
      id: `chat-${Date.now()}`,
      person: item.owner,
      itemTitle: item.title,
      messages: [{ sender: 'them', text: `Hi ${state.user.name}, ask me anything about "${item.title}".` }]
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
      <strong style="display:block; font-size:0.86rem;">${c.person}</strong>
      <small style="color:var(--text-muted); font-size:0.74rem;">${c.itemTitle}</small>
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
    msgsEl.innerHTML = '<p style="color:var(--text-muted);">No active messages.</p>';
    return;
  }
  msgsEl.innerHTML = current.messages.map(m => `<div class="chat-bubble ${m.sender}">${m.text}</div>`).join('');
  msgsEl.scrollTop = msgsEl.scrollHeight;
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  applyLanguage();
  renderAuthVisibility();
  updateHeaderUser();
  renderListings();

  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
  document.getElementById('recycle-date').value = tomorrow;

  // Auth Tabs & Forms
  document.getElementById('tab-login').addEventListener('click', () => {
    document.getElementById('tab-login').classList.add('active');
    document.getElementById('tab-register').classList.remove('active');
    document.getElementById('login-form').classList.remove('hidden');
    document.getElementById('register-form').classList.add('hidden');
  });

  document.getElementById('tab-register').addEventListener('click', () => {
    document.getElementById('tab-register').classList.add('active');
    document.getElementById('tab-login').classList.remove('active');
    document.getElementById('register-form').classList.remove('hidden');
    document.getElementById('login-form').classList.add('hidden');
  });

  const completeLogin = () => {
    state.loggedIn = true;
    saveState();
    renderAuthVisibility();
    updateHeaderUser();
    renderListings();
    showToast(`Welcome, ${state.user.name}!`);
  };

  document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('login-email').value.trim();
    if (emailInput && !emailInput.includes('ananya')) {
      state.user.email = emailInput;
      state.user.name = emailInput.split('@')[0];
    }
    completeLogin();
  });

  document.getElementById('demo-login-btn').addEventListener('click', completeLogin);

  document.getElementById('register-form').addEventListener('submit', (e) => {
    e.preventDefault();
    state.user.name = document.getElementById('reg-name').value.trim();
    state.user.email = document.getElementById('reg-email').value.trim();
    state.user.city = document.getElementById('reg-city').value.trim();
    completeLogin();
  });

  // Logout
  const doLogout = () => {
    state.loggedIn = false;
    saveState();
    document.getElementById('profile-dropdown').classList.add('hidden');
    document.getElementById('profile-modal').classList.add('hidden');
    renderAuthVisibility();
    showToast('Logged out successfully.');
  };
  document.getElementById('menu-logout').addEventListener('click', doLogout);
  document.getElementById('modal-logout-btn').addEventListener('click', doLogout);

  // Navigation
  document.querySelectorAll('.sub-nav-btn').forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });
  document.getElementById('brand-logo').addEventListener('click', (e) => {
    e.preventDefault();
    switchView('marketplace');
  });
  document.getElementById('nav-requests-btn').addEventListener('click', () => switchView('requests'));
  document.getElementById('banner-track-btn').addEventListener('click', () => switchView('requests'));

  // Sent vs Incoming Request Tabs
  document.getElementById('tab-sent-requests').addEventListener('click', () => {
    activeRequestTab = 'sent';
    document.getElementById('tab-sent-requests').classList.add('active');
    document.getElementById('tab-incoming-requests').classList.remove('active');
    renderTracking();
  });
  document.getElementById('tab-incoming-requests').addEventListener('click', () => {
    activeRequestTab = 'incoming';
    document.getElementById('tab-incoming-requests').classList.add('active');
    document.getElementById('tab-sent-requests').classList.remove('active');
    renderTracking();
  });

  // Owner Schedule Pickup Form (Date & Place)
  document.getElementById('close-schedule-modal').addEventListener('click', () => document.getElementById('schedule-modal').classList.add('hidden'));
  document.getElementById('cancel-schedule-btn').addEventListener('click', () => document.getElementById('schedule-modal').classList.add('hidden'));
  document.getElementById('schedule-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const req = state.requests.find(r => r.id === pendingScheduleReqId);
    if (!req) return;
    const pDate = document.getElementById('sched-date').value;
    const pPlace = document.getElementById('sched-place').value.trim();
    req.pickupDate = pDate;
    req.pickupPlace = pPlace;
    req.stepIndex = 2; // Pickup Scheduled
    req.ownerMessage = `Your request is accepted! Please collect on ${pDate} at ${pPlace}.`;

    // Also push into Chat
    state.chats.unshift({
      id: `chat-${Date.now()}`,
      person: req.requester,
      itemTitle: req.itemTitle,
      messages: [{ sender: 'me', text: req.ownerMessage }]
    });

    saveState();
    document.getElementById('schedule-modal').classList.add('hidden');
    renderTracking();
    showToast(`Pickup scheduled for ${pDate} at ${pPlace}!`);
  });

  // Type Pills, Category Dropdown, Search & Sort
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

  // Language Toggle
  document.getElementById('lang-toggle-btn').addEventListener('click', () => {
    state.lang = state.lang === 'en' ? 'kn' : 'en';
    saveState();
    applyLanguage();
  });

  // Profile Dropdown
  document.getElementById('profile-menu-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    document.getElementById('profile-dropdown').classList.toggle('hidden');
  });
  document.addEventListener('click', () => document.getElementById('profile-dropdown').classList.add('hidden'));

  document.getElementById('menu-my-listings').addEventListener('click', () => switchView('listings'));
  document.getElementById('menu-recycle').addEventListener('click', () => switchView('recycle'));

  // Manage Profile Modal
  document.getElementById('menu-manage-profile').addEventListener('click', () => {
    document.getElementById('prof-name').value = state.user.name;
    document.getElementById('prof-email').value = state.user.email;
    document.getElementById('prof-phone').value = state.user.phone || '';
    document.getElementById('prof-city').value = state.user.city;
    document.getElementById('profile-modal').classList.remove('hidden');
  });
  document.getElementById('close-profile-modal').addEventListener('click', () => document.getElementById('profile-modal').classList.add('hidden'));
  document.getElementById('profile-form').addEventListener('submit', (e) => {
    e.preventDefault();
    state.user.name = document.getElementById('prof-name').value.trim();
    state.user.email = document.getElementById('prof-email').value.trim();
    state.user.phone = document.getElementById('prof-phone').value.trim();
    state.user.city = document.getElementById('prof-city').value.trim();
    saveState();
    updateHeaderUser();
    document.getElementById('profile-modal').classList.add('hidden');
    showToast('Profile updated!');
  });

  // Add Item Modal + Real File Photo Upload
  const openPost = () => {
    pendingUploadedImage = '';
    document.getElementById('post-image-preview').classList.add('hidden');
    document.getElementById('post-modal').classList.remove('hidden');
  };
  document.getElementById('post-item-btn').addEventListener('click', openPost);
  document.getElementById('banner-add-btn').addEventListener('click', openPost);
  document.getElementById('listings-add-btn').addEventListener('click', openPost);
  document.getElementById('close-post-modal').addEventListener('click', () => document.getElementById('post-modal').classList.add('hidden'));
  document.getElementById('cancel-post-btn').addEventListener('click', () => document.getElementById('post-modal').classList.add('hidden'));

  document.getElementById('post-type').addEventListener('change', (e) => {
    document.getElementById('post-price-group').style.display = e.target.value === 'sell' ? 'block' : 'none';
  });

  document.getElementById('post-image-file').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      pendingUploadedImage = ev.target.result;
      const preview = document.getElementById('post-image-preview');
      preview.src = pendingUploadedImage;
      preview.classList.remove('hidden');
    };
    reader.readAsDataURL(file);
  });

  document.getElementById('post-item-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const type = document.getElementById('post-type').value;
    const category = document.getElementById('post-category').value;
    const fallbackImg = category === 'Furniture' ? 'assets/chair.jpg'
      : category === 'Electronics' ? 'assets/electronics.jpg'
      : category === 'Books' ? 'assets/books.jpg'
      : category === 'Recyclables' ? 'assets/recycle.jpg'
      : 'assets/hero.jpg';

    const newItem = {
      id: Date.now(),
      title: document.getElementById('post-title').value.trim(),
      type,
      category,
      price: type === 'sell' ? Number(document.getElementById('post-price').value) || 0 : 0,
      condition: document.getElementById('post-condition').value,
      location: document.getElementById('post-location').value.trim(),
      owner: state.user.name,
      image: pendingUploadedImage || fallbackImg,
      description: document.getElementById('post-description').value.trim(),
      createdAt: Date.now()
    };
    state.listings.unshift(newItem);
    saveState();
    renderListings();
    e.target.reset();
    document.getElementById('post-modal').classList.add('hidden');
    showToast('Item published to EcoShare!');
  });

  // Recycle Pickup Form
  document.getElementById('recycle-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const pickup = {
      id: `PK-${Math.floor(100 + Math.random() * 900)}`,
      material: document.getElementById('recycle-material').value,
      weight: Number(document.getElementById('recycle-weight').value) || 1,
      date: document.getElementById('recycle-date').value,
      address: document.getElementById('recycle-address').value.trim(),
      status: 'Pickup Scheduled'
    };
    state.pickups.unshift(pickup);
    saveState();
    renderPickups();
    e.target.reset();
    document.getElementById('recycle-date').value = tomorrow;
    showToast('Recycling pickup scheduled!');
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
      current.messages.push({ sender: 'them', text: 'Sure! Let me know what time works for pickup.' });
      saveState();
      renderChat();
    }, 500);
  });

  // Item Modal Close
  document.getElementById('close-item-modal').addEventListener('click', () => {
    document.getElementById('item-modal').classList.add('hidden');
  });
});
