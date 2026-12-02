/**
 * U2hand Application Controller
 */

import { AREAS, CATEGORIES, GREEN_BINS } from './data.js';
import {
  loadState,
  saveState,
  addToCart,
  removeFromCart,
  toggleWishlist,
  createMeetupOrder,
  recycleBottles,
  redeemGreenReward,
  publishProduct
} from './state.js';
import {
  renderCategoryStrip,
  renderMarketGrid,
  renderSwapView,
  renderGreenView,
  renderShopsAndProjectView,
  renderHeaderCounters,
  renderCartDrawer,
  renderProductDetailModal,
  showToast,
  escapeHtml
} from './ui.js';
import { initChatbot } from './chatbot.js';

let state = loadState();
let currentDrawerTab = 'cart';

function syncTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  const btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.setAttribute('aria-label', state.theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối');
    btn.innerHTML = state.theme === 'dark'
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }
}

function switchView(viewId) {
  state.activeView = viewId;
  saveState(state);

  document.querySelectorAll('.nav-tab').forEach((tab) => {
    tab.classList.toggle('is-active', tab.dataset.view === viewId);
  });
  document.querySelectorAll('.view-section').forEach((sec) => {
    sec.classList.toggle('is-active', sec.id === `view-${viewId}`);
  });

  if (viewId === 'swap') renderSwapView(state);
  if (viewId === 'green') renderGreenView(state);
  if (viewId === 'shops') renderShopsAndProjectView(state);
}

function renderAll() {
  syncTheme();
  renderHeaderCounters(state);
  renderCategoryStrip(state);
  renderMarketGrid(state);
  renderSwapView(state);
  renderGreenView(state);
  renderShopsAndProjectView(state);
  if (document.getElementById('cart-drawer')?.classList.contains('is-open')) {
    renderCartDrawer(state, currentDrawerTab);
  }
}

function openBackdrop() {
  document.getElementById('backdrop')?.classList.add('is-open');
}

function closeAllOverlays() {
  document.getElementById('backdrop')?.classList.remove('is-open');
  document.getElementById('detail-modal')?.classList.remove('is-open');
  document.getElementById('sell-modal')?.classList.remove('is-open');
  document.getElementById('cart-drawer')?.classList.remove('is-open');
}

function openDrawer(tab = 'cart') {
  currentDrawerTab = tab;
  document.querySelectorAll('[data-drawer-tab]').forEach((btn) => {
    btn.classList.toggle('btn-primary', btn.dataset.drawerTab === tab);
    btn.classList.toggle('btn-secondary', btn.dataset.drawerTab !== tab);
  });
  renderCartDrawer(state, tab);
  openBackdrop();
  document.getElementById('cart-drawer')?.classList.add('is-open');
}

function openDetailModal(productId) {
  const product = state.products.find((p) => p.id === productId);
  if (!product) return;
  renderProductDetailModal(product);
  openBackdrop();
  document.getElementById('detail-modal')?.classList.add('is-open');
}

function openSellModal() {
  openBackdrop();
  document.getElementById('sell-modal')?.classList.add('is-open');
}

function populateSelects() {
  const heroArea = document.getElementById('hero-area-select');
  const sellArea = document.getElementById('sell-area');
  const sellCat = document.getElementById('sell-category');
  const swapArea = document.getElementById('swap-area');
  const binSelect = document.getElementById('bin-select');

  if (heroArea) {
    heroArea.innerHTML = AREAS.map((a) => `<option value="${escapeHtml(a)}">${escapeHtml(a)}</option>`).join('');
    heroArea.value = state.filters.area;
  }
  if (sellArea) {
    sellArea.innerHTML = AREAS.filter((a) => a !== 'Tất cả khu vực')
      .map((a) => `<option value="${escapeHtml(a)}">${escapeHtml(a)}</option>`).join('');
  }
  if (swapArea) {
    swapArea.innerHTML = AREAS.filter((a) => a !== 'Tất cả khu vực')
      .map((a) => `<option value="${escapeHtml(a)}">${escapeHtml(a)}</option>`).join('');
  }
  if (sellCat) {
    sellCat.innerHTML = CATEGORIES.filter((c) => c.id !== 'all')
      .map((c) => `<option value="${c.id}">${escapeHtml(c.label)}</option>`).join('');
  }
  if (binSelect) {
    binSelect.innerHTML = GREEN_BINS.map((b) => `<option value="${escapeHtml(b.name)}">${escapeHtml(b.name)}</option>`).join('');
  }
}

function drawQRCanvas() {
  const canvas = document.getElementById('u2hand-qr-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const size = 144;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = '#111827';
  const cell = 6;
  const grid = size / cell;
  // Deterministic clean QR-like matrix for U2hand landing page demo
  const seed = 'U2HAND-ULIS-2026-GREEN-MARKET';
  for (let r = 0; r < grid; r++) {
    for (let c = 0; c < grid; c++) {
      const inTL = r < 7 && c < 7;
      const inTR = r < 7 && c >= grid - 7;
      const inBL = r >= grid - 7 && c < 7;
      if (inTL || inTR || inBL) {
        const lr = r < 7 ? r : r - (grid - 7);
        const lc = c < 7 ? c : c - (grid - 7);
        const border = lr === 0 || lr === 6 || lc === 0 || lc === 6;
        const center = lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4;
        if (border || center) ctx.fillRect(c * cell, r * cell, cell, cell);
      } else {
        const h = (r * 31 + c * 17 + seed.charCodeAt((r + c) % seed.length)) % 7;
        if (h < 3) ctx.fillRect(c * cell, r * cell, cell, cell);
      }
    }
  }
}

function bindEvents() {
  // Navigation
  document.addEventListener('click', (e) => {
    const navBtn = e.target.closest('.nav-tab[data-view]');
    if (navBtn) {
      switchView(navBtn.dataset.view);
      return;
    }

    const catBtn = e.target.closest('.cat-chip[data-cat]');
    if (catBtn) {
      state.filters.category = catBtn.dataset.cat;
      saveState(state);
      renderCategoryStrip(state);
      renderMarketGrid(state);
      return;
    }

    const actionEl = e.target.closest('[data-action]');
    if (actionEl) {
      const { action, id } = actionEl.dataset;
      if (action === 'open-detail') {
        openDetailModal(id);
      } else if (action === 'toggle-wish') {
        const liked = toggleWishlist(state, id);
        saveState(state);
        renderAll();
        showToast(liked ? 'Đã lưu vào danh sách yêu thích' : 'Đã bỏ khỏi danh sách yêu thích');
      } else if (action === 'add-cart') {
        const res = addToCart(state, id);
        if (res.ok) {
          saveState(state);
          renderAll();
          showToast('Đã thêm vào Giỏ hẹn mua trực tiếp');
        } else {
          openDrawer('cart');
          showToast(res.reason);
        }
      } else if (action === 'remove-cart') {
        removeFromCart(state, id);
        saveState(state);
        renderAll();
        showToast('Đã xóa khỏi giỏ hẹn');
      } else if (action === 'redeem-reward') {
        const res = redeemGreenReward(state, id);
        if (res.ok) {
          saveState(state);
          renderAll();
          showToast(`Đổi thành công: ${res.reward.title}`);
        } else {
          showToast(res.reason);
        }
      } else if (action === 'propose-swap') {
        const sw = state.swaps.find((s) => s.id === id);
        if (sw) {
          sw.status = 'Đã gửi đề nghị đổi';
          saveState(state);
          renderSwapView(state);
          showToast(`Đã gửi đề nghị đổi đồ tới ${sw.owner}!`);
        }
      }
      return;
    }

    if (e.target.id === 'reset-filters-btn') {
      state.filters = { query: '', category: 'all', area: 'Tất cả khu vực', maxPrice: 'all', swapOnly: false, sort: 'featured' };
      document.getElementById('hero-search-input').value = '';
      document.getElementById('hero-area-select').value = 'Tất cả khu vực';
      document.getElementById('filter-price').value = 'all';
      document.getElementById('filter-sort').value = 'featured';
      document.getElementById('filter-swap-only').checked = false;
      saveState(state);
      renderAll();
    }

    if (e.target.id === 'detail-contact-btn') {
      showToast('Đã mở kênh liên hệ trực tiếp (Zalo/SĐT sinh viên đã xác thực).');
    }

    if (e.target.id === 'detail-boost-btn') {
      const pid = e.target.dataset.id;
      const res = redeemGreenReward(state, 'rw-boost', pid);
      if (res.ok) {
        saveState(state);
        renderAll();
        openDetailModal(pid);
        showToast('Đã dùng 20 Điểm xanh đẩy tin lên đầu chợ!');
      } else {
        showToast(res.reason);
      }
    }

    const drawerTab = e.target.closest('[data-drawer-tab]');
    if (drawerTab) {
      openDrawer(drawerTab.dataset.drawerTab);
    }
  });

  // Search & Filter inputs
  document.getElementById('hero-search-input')?.addEventListener('input', (e) => {
    state.filters.query = e.target.value;
    saveState(state);
    renderMarketGrid(state);
  });

  document.getElementById('hero-search-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    switchView('market');
    document.getElementById('product-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  document.getElementById('hero-area-select')?.addEventListener('change', (e) => {
    state.filters.area = e.target.value;
    saveState(state);
    renderMarketGrid(state);
  });

  document.getElementById('filter-price')?.addEventListener('change', (e) => {
    state.filters.maxPrice = e.target.value;
    saveState(state);
    renderMarketGrid(state);
  });

  document.getElementById('filter-sort')?.addEventListener('change', (e) => {
    state.filters.sort = e.target.value;
    saveState(state);
    renderMarketGrid(state);
  });

  document.getElementById('filter-swap-only')?.addEventListener('change', (e) => {
    state.filters.swapOnly = e.target.checked;
    saveState(state);
    renderMarketGrid(state);
  });

  // Theme & Header buttons
  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState(state);
    syncTheme();
  });

  document.getElementById('open-cart-btn')?.addEventListener('click', () => openDrawer('cart'));
  document.getElementById('open-wish-btn')?.addEventListener('click', () => openDrawer('wishlist'));
  document.getElementById('open-points-btn')?.addEventListener('click', () => switchView('green'));
  document.getElementById('open-sell-btn')?.addEventListener('click', openSellModal);
  document.getElementById('hero-sell-btn')?.addEventListener('click', openSellModal);

  document.getElementById('backdrop')?.addEventListener('click', closeAllOverlays);
  document.querySelectorAll('[data-close-overlay]').forEach((btn) => {
    btn.addEventListener('click', closeAllOverlays);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllOverlays();
  });

  // Cart Meetup Form
  document.addEventListener('submit', (e) => {
    if (e.target.id === 'meetup-order-form') {
      e.preventDefault();
      const res = createMeetupOrder(state, {
        buyerName: document.getElementById('ord-name').value,
        phone: document.getElementById('ord-phone').value,
        meetupSpot: document.getElementById('ord-spot').value,
        meetupTime: document.getElementById('ord-time').value,
        note: document.getElementById('ord-note').value
      });
      if (res.ok) {
        saveState(state);
        renderAll();
        openDrawer('orders');
        showToast(`Đã tạo lịch hẹn ${res.order.id} thành công!`);
      } else {
        showToast(res.reason);
      }
    }
  });

  // Sell Product Form (supports local image upload via FileReader or curated presets)
  let uploadedDataUrl = '';
  document.getElementById('sell-file')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      uploadedDataUrl = String(reader.result || '');
      showToast('Đã tải ảnh sản phẩm từ thiết bị.');
    };
    reader.readAsDataURL(file);
  });

  document.getElementById('sell-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const res = publishProduct(state, {
      title: document.getElementById('sell-title').value,
      category: document.getElementById('sell-category').value,
      price: document.getElementById('sell-price').value,
      originalPrice: document.getElementById('sell-original-price').value,
      conditionPct: document.getElementById('sell-condition').value,
      area: document.getElementById('sell-area').value,
      seller: document.getElementById('sell-seller').value,
      description: document.getElementById('sell-desc').value,
      swapAccepted: document.getElementById('sell-swap').checked,
      swapWant: document.getElementById('sell-swap-want').value,
      boostWithPoints: document.getElementById('sell-boost').checked,
      image: uploadedDataUrl || document.getElementById('sell-image-preset').value
    });
    if (res.ok) {
      uploadedDataUrl = '';
      e.target.reset();
      saveState(state);
      closeAllOverlays();
      switchView('market');
      renderAll();
      showToast('Đăng tin thành công lên Chợ U2hand!');
    } else {
      showToast(res.reason);
    }
  });

  // Moving-out Swap Form
  document.getElementById('swap-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const newSwap = {
      id: 'sw-' + Date.now(),
      owner: document.getElementById('swap-owner').value.trim(),
      area: document.getElementById('swap-area').value,
      moveDate: document.getElementById('swap-date').value,
      haveItem: document.getElementById('swap-have').value.trim(),
      wantItem: document.getElementById('swap-want').value.trim(),
      note: document.getElementById('swap-note').value.trim(),
      status: 'Đang tìm đổi'
    };
    state.swaps.unshift(newSwap);
    saveState(state);
    e.target.reset();
    renderSwapView(state);
    showToast('Đã đăng tin trao đổi chuyển trọ!');
  });

  // Recycle Plastic Bottles Form
  document.getElementById('recycle-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const count = document.getElementById('bottle-count').value;
    const binName = document.getElementById('bin-select').value;
    const res = recycleBottles(state, count, binName);
    if (res.ok) {
      saveState(state);
      renderAll();
      showToast(`Check-in thành công! Bạn nhận +${res.earned} Điểm xanh.`);
    } else {
      showToast(res.reason);
    }
  });

  // Shop 2hand Registration Form
  document.getElementById('shop-register-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    state.shops.unshift({
      id: 'shop-' + Date.now(),
      name: document.getElementById('shop-name').value.trim(),
      owner: document.getElementById('shop-owner').value.trim(),
      specialty: document.getElementById('shop-spec').value.trim(),
      area: document.getElementById('shop-area').value.trim(),
      status: 'Chờ duyệt thủ công (PA2)',
      priority: false,
      itemsCount: 0
    });
    saveState(state);
    e.target.reset();
    renderShopsAndProjectView(state);
    showToast('Đã gửi hồ sơ đăng ký Shop 2hand! Ban quản trị sẽ duyệt thủ công.');
  });

  // Feedback Survey Form (Section 8 Communication Plan)
  document.getElementById('survey-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    state.surveys.push({
      rating: document.getElementById('survey-rating').value,
      comment: document.getElementById('survey-comment').value.trim(),
      at: new Date().toISOString()
    });
    state.greenPoints += 10;
    state.pointHistory.unshift({
      id: 'ph-' + Date.now(),
      time: new Date().toLocaleDateString('vi-VN'),
      action: 'Góp ý khảo sát trải nghiệm landing page U2hand',
      delta: +10
    });
    saveState(state);
    e.target.reset();
    renderAll();
    showToast('Cảm ơn bạn đã góp ý! Bạn được tặng +10 Điểm xanh.');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  populateSelects();
  bindEvents();
  drawQRCanvas();
  switchView(state.activeView || 'market');
  renderAll();
  initChatbot({
    getState: () => state,
    onNavigate: (viewId) => switchView(viewId),
    onOpenSell: openSellModal
  });
});
