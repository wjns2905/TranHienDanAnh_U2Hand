/**
 * U2hand Application Controller — 7 Sections & Interactive Marketplace
 */

import {
  AREAS,
  CATEGORIES,
  GREEN_BINS,
  SHIPPING_PARTNERS,
  COMMUNITY_EVENTS
} from './data.js?v=10';
import {
  TESTER_ACCOUNT,
  loadState,
  saveState,
  registerAccount,
  loginAccount,
  logoutAccount,
  addToCart,
  removeFromCart,
  toggleWishlist,
  toggleCompare,
  trackRecentlyViewed,
  sendSellerMessage,
  createIntermediaryOrder,
  advanceOrderStep,
  openOrderDispute,
  rateOrder,
  recycleBottles,
  redeemGreenReward,
  publishProduct,
  toggleProductSold,
  addFeedback
} from './state.js?v=11';
import {
  renderAccountStatus,
  renderHomeCategoryGrid,
  renderHomeMallShops,
  renderHomeDiscoverGrid,
  renderHeroSpotlight,
  renderCategoryStrip,
  renderMarketGrid,
  loadMoreMarketProducts,
  renderContactSellerModal,
  renderCompareBar,
  renderCompareModal,
  renderOrdersView,
  renderShippingEstimatorResult,
  renderCommunityView,
  renderGreenView,
  renderFeedbackView,
  renderContactView,
  renderHeaderCounters,
  renderCartDrawer,
  renderProductDetailModal,
  showToast,
  escapeHtml
} from './ui.js?v=11';
import { initChatbot } from './chatbot.js?v=9';

let state = loadState();
let currentDrawerTab = 'cart';
let selectedCheckoutShip = 'pickup';
let currentDiscoverMode = 'all';
let currentSlideIndex = 0;
let syncHeroVideoPlayback = null;
let pendingPostAuthAction = null;

function syncTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  const btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.setAttribute('aria-label', state.theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối');
    btn.innerHTML = state.theme === 'dark'
      ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
      : '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }
}

function switchView(viewId, scrollToTop = true) {
  const validViews = ['home', 'about', 'market', 'green', 'community', 'feedback', 'contact', 'orders'];
  const targetView = validViews.includes(viewId) ? viewId : 'home';
  state.activeView = targetView;
  saveState(state);

  document.querySelectorAll('.nav-tab').forEach((tab) => {
    tab.classList.toggle('is-active', tab.dataset.view === targetView);
  });
  document.querySelectorAll('.view-section').forEach((sec) => {
    sec.classList.toggle('is-active', sec.id === `view-${targetView}`);
  });

  if (targetView === 'home') {
    renderAccountStatus(state);
    renderHomeCategoryGrid(state);
    renderHeroSpotlight(state);
    renderHomeMallShops(state);
    renderHomeDiscoverGrid(state, currentDiscoverMode);
    syncHeroVideoPlayback?.();
  } else {
    syncHeroVideoPlayback?.();
  }
  if (targetView === 'market') {
    renderCategoryStrip(state);
    renderMarketGrid(state);
  }
  if (targetView === 'green') renderGreenView(state);
  if (targetView === 'community') renderCommunityView(state);
  if (targetView === 'feedback') renderFeedbackView(state);
  if (targetView === 'contact') renderContactView(state);
  if (targetView === 'orders') {
    renderOrdersView(state);
    const estArea = document.getElementById('est-area')?.value || 'KTX Ngoại ngữ (ULIS)';
    const estPartner = document.getElementById('est-partner')?.value || 'ahamove';
    renderShippingEstimatorResult(estArea, estPartner);
  }
  renderCompareBar(state);
  if (scrollToTop) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function renderAll() {
  syncTheme();
  renderHeaderCounters(state);
  renderAccountStatus(state);
  renderHomeCategoryGrid(state);
  renderHeroSpotlight(state);
  renderHomeMallShops(state);
  renderHomeDiscoverGrid(state, currentDiscoverMode);
  renderCategoryStrip(state);
  renderMarketGrid(state);
  renderCompareBar(state);
  renderOrdersView(state);
  renderCommunityView(state);
  renderGreenView(state);
  renderFeedbackView(state);
  renderContactView(state);
  if (document.getElementById('cart-drawer')?.classList.contains('is-open')) {
    renderCartDrawer(state, currentDrawerTab, selectedCheckoutShip);
  }
}

function openBackdrop() {
  document.getElementById('backdrop')?.classList.add('is-open');
}

function closeAllOverlays() {
  pendingPostAuthAction = null;
  document.getElementById('backdrop')?.classList.remove('is-open');
  document.getElementById('detail-modal')?.classList.remove('is-open');
  document.getElementById('contact-seller-modal')?.classList.remove('is-open');
  document.getElementById('auth-modal')?.classList.remove('is-open');
  document.getElementById('sell-modal')?.classList.remove('is-open');
  document.getElementById('compare-modal')?.classList.remove('is-open');
  document.getElementById('community-modal')?.classList.remove('is-open');
  document.getElementById('cart-drawer')?.classList.remove('is-open');
}

function setAuthModalTab(tab = 'login') {
  const isLogin = tab === 'login';
  document.getElementById('auth-tab-login')?.classList.toggle('is-active', isLogin);
  document.getElementById('auth-tab-register')?.classList.toggle('is-active', !isLogin);
  document.getElementById('auth-tab-login')?.setAttribute('aria-selected', String(isLogin));
  document.getElementById('auth-tab-register')?.setAttribute('aria-selected', String(!isLogin));
  const loginPanel = document.getElementById('auth-login-panel');
  const regPanel = document.getElementById('auth-register-panel');
  if (loginPanel) loginPanel.style.display = isLogin ? 'block' : 'none';
  if (regPanel) regPanel.style.display = isLogin ? 'none' : 'block';
}

function fillTesterLoginInputs() {
  const emailEl = document.getElementById('login-email');
  const passEl = document.getElementById('login-password');
  if (emailEl) emailEl.value = TESTER_ACCOUNT.email;
  if (passEl) passEl.value = TESTER_ACCOUNT.password;
}

function openAuthModal(tab = 'login', { gateReason = '' } = {}) {
  const nextPending = gateReason === 'sell' ? 'openSell' : null;
  closeAllOverlays();
  pendingPostAuthAction = nextPending;
  const notice = document.getElementById('auth-gate-notice');
  if (notice) notice.style.display = gateReason === 'sell' ? 'flex' : 'none';
  setAuthModalTab(tab);
  fillTesterLoginInputs();
  openBackdrop();
  document.getElementById('auth-modal')?.classList.add('is-open');
}

function openDrawer(tab = 'cart') {
  currentDrawerTab = tab;
  document.querySelectorAll('[data-drawer-tab]').forEach((btn) => {
    btn.classList.toggle('btn-primary', btn.dataset.drawerTab === tab);
    btn.classList.toggle('btn-secondary', btn.dataset.drawerTab !== tab);
  });
  renderCartDrawer(state, tab, selectedCheckoutShip);
  openBackdrop();
  document.getElementById('cart-drawer')?.classList.add('is-open');
}

function openDetailModal(productId) {
  closeAllOverlays();
  trackRecentlyViewed(state, productId);
  saveState(state);
  renderMarketGrid(state);
  renderProductDetailModal(state, productId);
  openBackdrop();
  document.getElementById('detail-modal')?.classList.add('is-open');
}

function openContactSellerModal(productId) {
  closeAllOverlays();
  renderContactSellerModal(state, productId);
  openBackdrop();
  document.getElementById('contact-seller-modal')?.classList.add('is-open');
}

function openSellModal() {
  if (!state.account) {
    openAuthModal('login', { gateReason: 'sell' });
    return;
  }
  closeAllOverlays();
  const sellerInput = document.getElementById('sell-seller');
  const contactInput = document.getElementById('sell-contact');
  if (sellerInput && !sellerInput.value.trim()) {
    sellerInput.value = state.account.fullName;
  }
  if (contactInput && !contactInput.value.trim()) {
    contactInput.value = state.account.phone || state.account.email || state.account.address || '';
  }
  openBackdrop();
  document.getElementById('sell-modal')?.classList.add('is-open');
}

function openCompareModal() {
  closeAllOverlays();
  renderCompareModal(state);
  openBackdrop();
  document.getElementById('compare-modal')?.classList.add('is-open');
}

function openCommunityModal(mode = 'student') {
  closeAllOverlays();
  const modeInput = document.getElementById('comm-mode');
  const titleEl = document.getElementById('community-modal-title');
  if (modeInput) modeInput.value = mode;
  if (titleEl) {
    titleEl.textContent = mode === 'org'
      ? 'Đăng ký đồng tổ chức cùng U2HAND (CLB / Đoàn thể)'
      : 'Đăng ký tham gia sự kiện cộng đồng U2HAND';
  }
  openBackdrop();
  document.getElementById('community-modal')?.classList.add('is-open');
}

function populateSelects() {
  const sidebarArea = document.getElementById('sidebar-area');
  const sellArea = document.getElementById('sell-area');
  const sellCat = document.getElementById('sell-category');
  const swapArea = document.getElementById('swap-area');
  const binSelect = document.getElementById('bin-select');
  const estArea = document.getElementById('est-area');
  const estPartner = document.getElementById('est-partner');
  const commEvent = document.getElementById('comm-event');

  if (sidebarArea) {
    sidebarArea.innerHTML = AREAS.map((a) => `<option value="${escapeHtml(a)}">${escapeHtml(a)}</option>`).join('');
    sidebarArea.value = state.filters.area;
  }
  const areasNoAll = AREAS.filter((a) => a !== 'Tất cả khu vực');
  if (sellArea) sellArea.innerHTML = areasNoAll.map((a) => `<option value="${escapeHtml(a)}">${escapeHtml(a)}</option>`).join('');
  if (swapArea) swapArea.innerHTML = areasNoAll.map((a) => `<option value="${escapeHtml(a)}">${escapeHtml(a)}</option>`).join('');
  if (estArea) estArea.innerHTML = areasNoAll.map((a) => `<option value="${escapeHtml(a)}">${escapeHtml(a)}</option>`).join('');
  if (estPartner) estPartner.innerHTML = SHIPPING_PARTNERS.map((s) => `<option value="${s.id}">${escapeHtml(s.name)}</option>`).join('');
  if (sellCat) {
    sellCat.innerHTML = CATEGORIES.filter((c) => c.id !== 'all')
      .map((c) => `<option value="${c.id}">${escapeHtml(c.label)}</option>`).join('');
  }
  if (binSelect) {
    binSelect.innerHTML = GREEN_BINS.map((b) => `<option value="${escapeHtml(b.name)}">${escapeHtml(b.name)}</option>`).join('');
  }
  if (commEvent) {
    commEvent.innerHTML = COMMUNITY_EVENTS.map((ev) => `<option value="${ev.id}">${escapeHtml(ev.title)}</option>`).join('');
  }
}

function drawQRCanvas() {
  const canvas = document.getElementById('u2hand-qr-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const size = 144;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = '#111311';
  const cell = 6;
  const grid = size / cell;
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

function syncSearchInputs(val) {
  state.filters.query = val;
  const h = document.getElementById('header-search-input');
  if (h && h.value !== val) h.value = val;
  saveState(state);
  renderMarketGrid(state);
}

function resetAllFilters() {
  state.filters = {
    query: '',
    category: 'all',
    area: 'Tất cả khu vực',
    maxPrice: 'all',
    minCondition: 0,
    sellerType: 'all',
    swapOnly: false,
    shopOnly: false,
    shippableOnly: false,
    ugreenOnly: false,
    sort: 'featured'
  };
  const h = document.getElementById('header-search-input');
  if (h) h.value = '';
  const areaEl = document.getElementById('sidebar-area');
  const priceEl = document.getElementById('filter-price');
  const condEl = document.getElementById('filter-condition');
  if (areaEl) areaEl.value = 'Tất cả khu vực';
  if (priceEl) priceEl.value = 'all';
  if (condEl) condEl.value = '0';
  document.querySelectorAll('input[name="seller-type"]').forEach((r) => { r.checked = r.value === 'all'; });
  ['filter-under-100k', 'filter-swap-only', 'filter-ugreen-only', 'filter-ship-only'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.checked = false;
  });
  document.querySelectorAll('.sort-pill-btn').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.sort === 'featured');
  });
  saveState(state);
  renderAll();
}

function bindEvents() {
  document.addEventListener('click', (e) => {
    if (e.target.closest('#open-auth-btn') || e.target.closest('#home-open-login-btn')) {
      openAuthModal('login');
      return;
    }

    if (e.target.closest('#open-auth-mobile-btn')) {
      if (state.account) {
        logoutAccount(state);
        saveState(state);
        renderAccountStatus(state);
        renderGreenView(state);
        showToast('Đã đăng xuất tài khoản.');
      } else {
        openAuthModal('login');
      }
      return;
    }

    if (e.target.closest('#logout-btn') || e.target.closest('[data-action="logout-account"]')) {
      logoutAccount(state);
      saveState(state);
      renderAccountStatus(state);
      renderGreenView(state);
      showToast('Đã đăng xuất tài khoản.');
      return;
    }

    const authTabBtn = e.target.closest('[data-auth-tab]');
    if (authTabBtn) {
      setAuthModalTab(authTabBtn.dataset.authTab);
      return;
    }

    if (e.target.closest('#switch-to-register-btn')) {
      setAuthModalTab('register');
      return;
    }

    if (e.target.closest('#switch-to-login-btn')) {
      setAuthModalTab('login');
      return;
    }

    if (e.target.closest('#fill-tester-btn')) {
      fillTesterLoginInputs();
      showToast('Đã điền sẵn tài khoản Tester demo!');
      return;
    }

    if (e.target.closest('#market-load-more-btn')) {
      loadMoreMarketProducts(state);
      return;
    }

    const navBtn = e.target.closest('.nav-tab[data-view], [data-jump-view]');
    if (navBtn) {
      e.preventDefault();
      switchView(navBtn.dataset.view || navBtn.dataset.jumpView);
      return;
    }

    const kwBtn = e.target.closest('.quick-kw-btn[data-kw]');
    if (kwBtn) {
      switchView('market');
      syncSearchInputs(kwBtn.dataset.kw);
      return;
    }

    const sortBtn = e.target.closest('.sort-pill-btn[data-sort]');
    if (sortBtn) {
      state.filters.sort = sortBtn.dataset.sort;
      document.querySelectorAll('.sort-pill-btn').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.sort === state.filters.sort);
      });
      saveState(state);
      renderMarketGrid(state);
      return;
    }

    const catBtn = e.target.closest('.shortcut-item[data-cat]');
    if (catBtn) {
      state.filters.category = catBtn.dataset.cat;
      saveState(state);
      renderCategoryStrip(state);
      renderMarketGrid(state);
      return;
    }

    const homeCatBtn = e.target.closest('[data-home-cat]');
    if (homeCatBtn) {
      state.filters.category = homeCatBtn.dataset.homeCat;
      saveState(state);
      switchView('market');
      return;
    }

    const discoverTab = e.target.closest('[data-discover]');
    if (discoverTab) {
      currentDiscoverMode = discoverTab.dataset.discover;
      document.querySelectorAll('.discover-tab-btn').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.discover === currentDiscoverMode);
      });
      renderHomeDiscoverGrid(state, currentDiscoverMode);
      return;
    }

    const scrollTrigger = e.target.closest('[data-scroll-target]');
    if (scrollTrigger) {
      document.getElementById(scrollTrigger.dataset.scrollTarget)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    const discoverJump = e.target.closest('[data-discover-jump]');
    if (discoverJump) {
      currentDiscoverMode = discoverJump.dataset.discoverJump;
      document.querySelectorAll('.discover-tab-btn').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.discover === currentDiscoverMode);
      });
      renderHomeDiscoverGrid(state, currentDiscoverMode);
      document.getElementById('home-discover-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    const quickOffer = e.target.closest('[data-quick-offer]');
    if (quickOffer) {
      const pid = quickOffer.dataset.id;
      sendSellerMessage(state, pid, quickOffer.dataset.quickOffer);
      saveState(state);
      renderProductDetailModal(state, pid);
      return;
    }

    const actionEl = e.target.closest('[data-action]');
    if (actionEl) {
      const { action, id } = actionEl.dataset;
      if (action === 'open-detail') {
        openDetailModal(id);
      } else if (action === 'contact-seller') {
        openContactSellerModal(id);
      } else if (action === 'toggle-wish') {
        const liked = toggleWishlist(state, id);
        saveState(state);
        renderAll();
        showToast(liked ? 'Đã lưu vào danh sách yêu thích' : 'Đã bỏ khỏi danh sách yêu thích');
      } else if (action === 'toggle-compare') {
        const res = toggleCompare(state, id);
        if (res.ok) {
          saveState(state);
          renderAll();
          showToast(res.added ? 'Đã thêm vào bảng so sánh' : 'Đã bỏ khỏi bảng so sánh');
        } else {
          showToast(res.reason);
        }
      } else if (action === 'add-cart') {
        const res = addToCart(state, id);
        if (res.ok) {
          saveState(state);
          renderAll();
          showToast('Đã thêm vào giỏ hàng — mở giỏ để chọn Đối tác ship');
        } else {
          closeAllOverlays();
          openDrawer('cart');
          showToast(res.reason);
        }
      } else if (action === 'remove-cart') {
        removeFromCart(state, id);
        saveState(state);
        renderAll();
      } else if (action === 'toggle-sold') {
        const isSold = toggleProductSold(state, id);
        saveState(state);
        renderAll();
        showToast(isSold ? 'Đã đánh dấu tin là Đã bán' : 'Đã mở bán lại sản phẩm');
      } else if (action === 'advance-order') {
        advanceOrderStep(state, id);
        saveState(state);
        renderOrdersView(state);
        showToast('Đã cập nhật tiến trình vận đơn');
      } else if (action === 'confirm-receipt') {
        rateOrder(state, id, 5);
        saveState(state);
        renderOrdersView(state);
        showToast('Đã xác nhận nhận đúng mô tả & đánh giá 5★!');
      } else if (action === 'dispute-order') {
        openOrderDispute(state, id, 'Đồ nhận được chưa đúng mô tả — yêu cầu bảo vệ 24h');
        saveState(state);
        renderOrdersView(state);
        showToast('Đã khóa giải ngân & mở yêu cầu bảo vệ người mua.');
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
          renderCommunityView(state);
          showToast(`Đã gửi đề nghị đổi đồ tới ${sw.owner}!`);
        }
      } else if (action === 'join-event') {
        if (!state.joinedEvents.includes(id)) {
          state.joinedEvents.push(id);
          saveState(state);
          renderCommunityView(state);
          showToast('Đã đăng ký tham gia sự kiện cùng cộng đồng ULIS!');
        } else {
          showToast('Bạn đã đăng ký sự kiện này rồi.');
        }
      }
      return;
    }

    if (e.target.id === 'reset-filters-btn' || e.target.id === 'sidebar-reset-btn') {
      resetAllFilters();
    }
    if (e.target.id === 'drawer-open-sell') {
      closeAllOverlays();
      openSellModal();
    }
    if (e.target.id === 'detail-boost-btn') {
      const pid = e.target.dataset.id;
      const res = redeemGreenReward(state, 'rw-boost', pid);
      if (res.ok) {
        saveState(state);
        renderAll();
        renderProductDetailModal(state, pid);
        showToast('Đã dùng 20 Điểm xanh đẩy tin lên đầu chợ!');
      } else {
        showToast(res.reason);
      }
    }

    const drawerTab = e.target.closest('[data-drawer-tab]');
    if (drawerTab) openDrawer(drawerTab.dataset.drawerTab);
  });

  // Hero & CTA Jumps
  document.getElementById('hero-join-btn')?.addEventListener('click', () => {
    document.getElementById('home-register-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => document.getElementById('reg-fullname')?.focus(), 250);
  });
  document.getElementById('market-sell-btn')?.addEventListener('click', openSellModal);
  document.getElementById('slide-sell-btn')?.addEventListener('click', openSellModal);
  document.getElementById('guide-sell-btn')?.addEventListener('click', openSellModal);
  document.getElementById('open-sell-btn')?.addEventListener('click', openSellModal);

  const jumpToShopPortal = () => {
    switchView('contact', false);
    setTimeout(() => {
      document.getElementById('shop-portal-box')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };
  document.getElementById('market-shop-btn')?.addEventListener('click', jumpToShopPortal);
  document.getElementById('partner-shop-cta')?.addEventListener('click', jumpToShopPortal);
  document.getElementById('slide-shop-btn')?.addEventListener('click', jumpToShopPortal);
  document.getElementById('home-partner-see-all')?.addEventListener('click', jumpToShopPortal);
  document.getElementById('home-open-shop-portal')?.addEventListener('click', jumpToShopPortal);
  document.getElementById('footer-shop-link')?.addEventListener('click', jumpToShopPortal);

  document.getElementById('ugreen-join-cta')?.addEventListener('click', () => {
    document.getElementById('ugreen-checkin-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => document.getElementById('bottle-count')?.focus(), 250);
  });

  document.getElementById('open-event-join-btn')?.addEventListener('click', () => openCommunityModal('student'));
  document.getElementById('open-co-org-btn')?.addEventListener('click', () => openCommunityModal('org'));

  // Search inputs
  document.getElementById('header-search-input')?.addEventListener('input', (e) => syncSearchInputs(e.target.value));
  document.getElementById('header-search-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    switchView('market');
    document.getElementById('product-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Sidebar Filters
  document.querySelectorAll('input[name="seller-type"]').forEach((radio) => {
    radio.addEventListener('change', (e) => {
      state.filters.sellerType = e.target.value;
      saveState(state);
      renderMarketGrid(state);
    });
  });
  document.getElementById('sidebar-area')?.addEventListener('change', (e) => {
    state.filters.area = e.target.value;
    saveState(state);
    renderMarketGrid(state);
  });
  document.getElementById('filter-price')?.addEventListener('change', (e) => {
    state.filters.maxPrice = e.target.value;
    const under100 = document.getElementById('filter-under-100k');
    if (under100) under100.checked = e.target.value === '100000';
    saveState(state);
    renderMarketGrid(state);
  });
  document.getElementById('filter-under-100k')?.addEventListener('change', (e) => {
    state.filters.maxPrice = e.target.checked ? '100000' : 'all';
    const priceSelect = document.getElementById('filter-price');
    if (priceSelect) priceSelect.value = state.filters.maxPrice;
    saveState(state);
    renderMarketGrid(state);
  });
  document.getElementById('filter-condition')?.addEventListener('change', (e) => {
    state.filters.minCondition = Number(e.target.value);
    saveState(state);
    renderMarketGrid(state);
  });
  document.getElementById('filter-swap-only')?.addEventListener('change', (e) => {
    state.filters.swapOnly = e.target.checked;
    saveState(state);
    renderMarketGrid(state);
  });
  document.getElementById('filter-ugreen-only')?.addEventListener('change', (e) => {
    state.filters.ugreenOnly = e.target.checked;
    saveState(state);
    renderMarketGrid(state);
  });
  document.getElementById('filter-ship-only')?.addEventListener('change', (e) => {
    state.filters.shippableOnly = e.target.checked;
    saveState(state);
    renderMarketGrid(state);
  });

  // Shipping Estimator
  const updateEst = () => {
    renderShippingEstimatorResult(
      document.getElementById('est-area')?.value || 'KTX Ngoại ngữ (ULIS)',
      document.getElementById('est-partner')?.value || 'ahamove'
    );
  };
  document.getElementById('est-area')?.addEventListener('change', updateEst);
  document.getElementById('est-partner')?.addEventListener('change', updateEst);

  // Header & Floating Bar Buttons
  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState(state);
    syncTheme();
  });
  document.getElementById('open-cart-btn')?.addEventListener('click', () => openDrawer('cart'));
  document.getElementById('open-wish-btn')?.addEventListener('click', () => openDrawer('wishlist'));
  document.getElementById('open-points-btn')?.addEventListener('click', () => switchView('green'));
  document.getElementById('open-orders-header-btn')?.addEventListener('click', () => switchView('orders'));

  document.getElementById('open-compare-btn')?.addEventListener('click', openCompareModal);
  document.getElementById('clear-compare-btn')?.addEventListener('click', () => {
    state.compareIds = [];
    saveState(state);
    renderAll();
  });

  document.getElementById('backdrop')?.addEventListener('click', closeAllOverlays);
  document.querySelectorAll('[data-close-overlay]').forEach((btn) => btn.addEventListener('click', closeAllOverlays));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllOverlays();
  });

  document.addEventListener('change', (e) => {
    if (e.target.id === 'chk-ship-partner') {
      selectedCheckoutShip = e.target.value;
      renderCartDrawer(state, 'cart', selectedCheckoutShip);
    }
  });

  // Upload real product photo in sell modal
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

  // Registration Form (Section 1)
  document.getElementById('register-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const res = registerAccount(state, {
      fullName: document.getElementById('reg-fullname').value,
      dob: document.getElementById('reg-dob').value,
      gender: document.getElementById('reg-gender').value,
      major: document.getElementById('reg-major').value,
      phone: document.getElementById('reg-phone').value,
      email: document.getElementById('reg-email').value,
      address: document.getElementById('reg-address').value,
      password: document.getElementById('reg-password').value,
      role: document.getElementById('reg-role').value
    });
    if (res.ok) {
      saveState(state);
      renderAccountStatus(state);
      renderGreenView(state);
      showToast(`Chào mừng ${res.account.fullName} đã tham gia U2HAND!`);
    } else {
      showToast(res.reason);
    }
  });

  // Pop-up Auth Modal Forms (Login & Register)
  const completeAuthSuccess = (msg) => {
    saveState(state);
    renderAccountStatus(state);
    renderGreenView(state);
    const shouldOpenSell = pendingPostAuthAction === 'openSell';
    pendingPostAuthAction = null;
    closeAllOverlays();
    showToast(msg);
    if (shouldOpenSell) {
      setTimeout(() => openSellModal(), 120);
    }
  };

  document.getElementById('auth-login-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const res = loginAccount(state, {
      email: document.getElementById('login-email').value,
      password: document.getElementById('login-password').value
    });
    if (res.ok) {
      completeAuthSuccess(`Đăng nhập thành công: ${res.account.fullName}`);
    } else {
      showToast(res.reason);
    }
  });

  document.getElementById('auth-register-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const res = registerAccount(state, {
      fullName: document.getElementById('auth-reg-fullname').value,
      major: document.getElementById('auth-reg-major').value,
      phone: document.getElementById('auth-reg-phone').value,
      email: document.getElementById('auth-reg-email').value,
      address: document.getElementById('auth-reg-address').value,
      password: document.getElementById('auth-reg-password').value,
      role: document.getElementById('auth-reg-role').value
    });
    if (res.ok) {
      e.target.reset();
      completeAuthSuccess(`Đăng ký thành công! Chào mừng ${res.account.fullName}`);
    } else {
      showToast(res.reason);
    }
  });

  // Delegated forms (Checkout & Negotiation Chat)
  document.addEventListener('submit', (e) => {
    if (e.target.id === 'intermediary-checkout-form') {
      e.preventDefault();
      const firstItem = state.products.find((p) => p.id === state.cart[0]?.productId);
      const res = createIntermediaryOrder(state, {
        buyerName: document.getElementById('chk-name').value,
        phone: document.getElementById('chk-phone').value,
        deliveryMode: document.getElementById('chk-ship-partner').value,
        paymentMethod: document.getElementById('chk-payment').value,
        destination: document.getElementById('chk-dest').value,
        area: firstItem?.area || 'KTX Ngoại ngữ (ULIS)',
        note: document.getElementById('chk-note').value
      });
      if (res.ok) {
        saveState(state);
        closeAllOverlays();
        switchView('orders');
        renderAll();
        showToast(`Đã tạo đơn #${res.order.id} · Mã vận đơn ${res.order.trackingCode}`);
      } else {
        showToast(res.reason);
      }
      return;
    }

    if (e.target.id === 'seller-chat-form') {
      e.preventDefault();
      const pid = e.target.dataset.id;
      const inp = document.getElementById('seller-chat-input');
      if (sendSellerMessage(state, pid, inp.value).ok) {
        saveState(state);
        renderProductDetailModal(state, pid);
      }
    }
  });

  document.getElementById('sell-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const res = publishProduct(state, {
      title: document.getElementById('sell-title').value,
      category: document.getElementById('sell-category').value,
      sellerRole: document.getElementById('sell-role').value,
      price: document.getElementById('sell-price').value,
      originalPrice: document.getElementById('sell-original-price').value,
      conditionPct: document.getElementById('sell-condition').value,
      area: document.getElementById('sell-area').value,
      seller: document.getElementById('sell-seller').value,
      contact: document.getElementById('sell-contact').value,
      description: document.getElementById('sell-desc').value,
      ugreenEligible: document.getElementById('sell-ugreen').checked,
      shippable: document.getElementById('sell-shippable').checked,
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
      showToast('Đăng tin thành công lên U2HAND Marketplace!');
    } else {
      showToast(res.reason);
    }
  });

  document.getElementById('community-register-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const evId = document.getElementById('comm-event').value;
    const mode = document.getElementById('comm-mode').value;
    const name = document.getElementById('comm-name').value.trim();
    if (mode === 'org') {
      state.coOrganizeRequests.push({
        eventId: evId,
        orgName: name,
        unit: document.getElementById('comm-unit').value.trim(),
        contact: document.getElementById('comm-contact').value.trim(),
        note: document.getElementById('comm-note').value.trim(),
        at: new Date().toISOString()
      });
      showToast(`Đã gửi đề nghị đồng tổ chức từ ${name}!`);
    } else {
      if (!state.joinedEvents.includes(evId)) state.joinedEvents.push(evId);
      showToast(`Đã xác nhận ${name} tham gia sự kiện!`);
    }
    saveState(state);
    e.target.reset();
    closeAllOverlays();
    renderCommunityView(state);
  });

  document.getElementById('swap-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    state.swaps.unshift({
      id: 'sw-' + Date.now(),
      owner: document.getElementById('swap-owner').value.trim(),
      area: document.getElementById('swap-area').value,
      moveDate: document.getElementById('swap-date').value,
      haveItem: document.getElementById('swap-have').value.trim(),
      wantItem: document.getElementById('swap-want').value.trim(),
      note: document.getElementById('swap-note').value.trim(),
      status: 'Đang tìm đổi'
    });
    saveState(state);
    e.target.reset();
    renderCommunityView(state);
    showToast('Đã đăng tin trao đổi chuyển trọ!');
  });

  document.getElementById('recycle-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const res = recycleBottles(state, document.getElementById('bottle-count').value, document.getElementById('bin-select').value);
    if (res.ok) {
      saveState(state);
      renderAll();
      showToast(`Check-in thành công! Bạn nhận +${res.earned} Điểm xanh.`);
    } else {
      showToast(res.reason);
    }
  });

  document.getElementById('shop-register-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    state.shops.unshift({
      id: 'shop-' + Date.now(),
      name: document.getElementById('shop-name').value.trim(),
      owner: document.getElementById('shop-owner').value.trim(),
      specialty: document.getElementById('shop-spec').value.trim(),
      area: document.getElementById('shop-area').value.trim(),
      status: 'Đã ghi nhận hồ sơ',
      priority: false,
      itemsCount: 0
    });
    saveState(state);
    e.target.reset();
    renderContactView(state);
    showToast('Đã gửi hồ sơ đăng ký Shop 2nd-hand!');
  });

  document.getElementById('survey-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const res = addFeedback(state, {
      name: document.getElementById('survey-name').value,
      faculty: document.getElementById('survey-faculty').value,
      quote: document.getElementById('survey-comment').value
    });
    if (res.ok) {
      state.surveys.push({
        rating: document.getElementById('survey-rating').value,
        comment: res.entry.quote,
        at: new Date().toISOString()
      });
      saveState(state);
      e.target.reset();
      renderAll();
      showToast('Cảm ơn bạn đã góp ý! Bạn được tặng +10 Điểm xanh.');
    } else {
      showToast(res.reason);
    }
  });
}

function initCarouselAndCountdown() {
  const track = document.getElementById('hero-carousel-track');
  const dots = document.querySelectorAll('#carousel-dots .carousel-dot');
  const heroVideo = document.getElementById('hero-intro-video');
  const soundBtn = document.getElementById('hero-sound-btn');
  const totalSlides = track ? track.querySelectorAll('.carousel-slide').length : 4;

  let hasStartedOnFirstClick = false;
  let hasVideoPlayedOnce = false;
  let userMuted = false;
  let justStartedOnFirstClick = false;
  let paused = false;
  let autoSlideTimer = null;

  const syncSoundIcon = () => {
    if (!soundBtn || !heroVideo) return;
    const isMuted = heroVideo.muted || heroVideo.volume === 0;
    soundBtn.setAttribute('aria-label', isMuted ? 'Bật tiếng video' : 'Tắt tiếng video');
    soundBtn.title = isMuted ? 'Bật tiếng video' : 'Tắt tiếng video';
    soundBtn.innerHTML = isMuted
      ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>'
      : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
  };

  const syncPlaybackState = () => {
    if (!heroVideo) return;
    if (!hasStartedOnFirstClick) {
      if (!heroVideo.paused) heroVideo.pause();
      syncSoundIcon();
      return;
    }
    const shouldBePlaying = (state.activeView || 'home') === 'home' && currentSlideIndex === 0;
    if (!shouldBePlaying) {
      if (!heroVideo.paused) heroVideo.pause();
      return;
    }
    if (heroVideo.ended && hasVideoPlayedOnce) {
      heroVideo.currentTime = 0;
    }
    if (!userMuted) {
      heroVideo.muted = false;
      heroVideo.volume = 1;
    }
    heroVideo.play().catch(() => {});
    syncSoundIcon();
  };

  const handleFirstClickStart = (e) => {
    if (hasStartedOnFirstClick) return;
    hasStartedOnFirstClick = true;
    justStartedOnFirstClick = true;
    setTimeout(() => { justStartedOnFirstClick = false; }, 250);
    document.removeEventListener('click', handleFirstClickStart, true);

    const target = e.target instanceof Element ? e.target : null;
    const isLeavingSlide1 = Boolean(
      target?.closest('.nav-tab:not([data-view="home"]), [data-jump-view]:not([data-jump-view="home"]), #carousel-prev, #carousel-next, .carousel-dot:not([data-slide="0"])')
    );
    if (!isLeavingSlide1) {
      syncPlaybackState();
    }
  };

  syncHeroVideoPlayback = () => {
    syncPlaybackState();
  };

  const setSlide = (idx) => {
    currentSlideIndex = ((idx % totalSlides) + totalSlides) % totalSlides;
    if (track) track.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('is-active', i === currentSlideIndex));
    syncPlaybackState();
  };

  const startAutoSlideTimer = () => {
    if (!hasVideoPlayedOnce || autoSlideTimer) return;
    // Auto-sliding stays completely disabled until the intro video finishes playing once
    autoSlideTimer = setInterval(() => {
      if (!hasVideoPlayedOnce || paused || state.activeView !== 'home') return;
      setSlide(currentSlideIndex + 1);
    }, 7000);
  };

  const toggleSoundIntentional = () => {
    if (!heroVideo || justStartedOnFirstClick) return;
    userMuted = !heroVideo.muted;
    heroVideo.muted = userMuted;
    if (!userMuted) heroVideo.volume = 1;
    if (hasStartedOnFirstClick && heroVideo.paused && currentSlideIndex === 0 && state.activeView === 'home') {
      heroVideo.play().catch(() => {});
    }
    syncSoundIcon();
  };

  if (heroVideo) {
    heroVideo.muted = false;
    heroVideo.volume = 1;
    heroVideo.pause();
    syncSoundIcon();
    document.addEventListener('click', handleFirstClickStart, true);
    heroVideo.addEventListener('ended', () => {
      const firstCompletion = !hasVideoPlayedOnce;
      hasVideoPlayedOnce = true;
      if (firstCompletion) {
        startAutoSlideTimer();
      }
      if (currentSlideIndex === 0 && state.activeView === 'home') {
        setSlide(1);
      }
    });
    heroVideo.addEventListener('click', toggleSoundIntentional);
  }

  soundBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleSoundIntentional();
  });

  document.getElementById('carousel-prev')?.addEventListener('click', () => setSlide(currentSlideIndex - 1));
  document.getElementById('carousel-next')?.addEventListener('click', () => setSlide(currentSlideIndex + 1));
  dots.forEach((d) => {
    d.addEventListener('click', () => setSlide(Number(d.dataset.slide || 0)));
  });

  const carousel = document.getElementById('hero-carousel');
  carousel?.addEventListener('mouseenter', () => { paused = true; });
  carousel?.addEventListener('mouseleave', () => { paused = false; });

  let remainingSec = 2 * 3600 + 45 * 60 + 18;
  const hhEl = document.getElementById('flash-hh');
  const mmEl = document.getElementById('flash-mm');
  const ssEl = document.getElementById('flash-ss');
  const tick = () => {
    if (!hhEl || !mmEl || !ssEl) return;
    const h = String(Math.floor(remainingSec / 3600)).padStart(2, '0');
    const m = String(Math.floor((remainingSec % 3600) / 60)).padStart(2, '0');
    const s = String(remainingSec % 60).padStart(2, '0');
    hhEl.textContent = h;
    mmEl.textContent = m;
    ssEl.textContent = s;
    remainingSec = remainingSec > 0 ? remainingSec - 1 : 2 * 3600 + 59 * 60 + 59;
  };
  tick();
  setInterval(tick, 1000);
}

document.addEventListener('DOMContentLoaded', () => {
  populateSelects();
  bindEvents();
  drawQRCanvas();
  initCarouselAndCountdown();
  switchView(state.activeView || 'home', false);
  renderAll();
  initChatbot({
    getState: () => state,
    onNavigate: (viewId) => switchView(viewId),
    onOpenSell: openSellModal
  });
});
