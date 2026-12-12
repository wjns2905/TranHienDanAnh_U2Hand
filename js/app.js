/**
 * U2hand Application Controller
 */

import { AREAS, CATEGORIES, GREEN_BINS, SHIPPING_PARTNERS } from './data.js';
import {
  loadState,
  saveState,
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
  toggleProductSold
} from './state.js';
import {
  renderHeroSpotlight,
  renderCategoryStrip,
  renderMarketGrid,
  renderCompareBar,
  renderCompareModal,
  renderOrdersView,
  renderShippingEstimatorResult,
  renderSwapView,
  renderGreenView,
  renderShopsView,
  renderHeaderCounters,
  renderCartDrawer,
  renderProductDetailModal,
  showToast,
  escapeHtml
} from './ui.js?v=3';
import { initChatbot } from './chatbot.js';

let state = loadState();
let currentDrawerTab = 'cart';
let selectedCheckoutShip = 'pickup';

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
  if (viewId === 'orders') {
    renderOrdersView(state);
    const estArea = document.getElementById('est-area')?.value || 'KTX Ngoại ngữ (ULIS)';
    const estPartner = document.getElementById('est-partner')?.value || 'ahamove';
    renderShippingEstimatorResult(estArea, estPartner);
  }
  if (viewId === 'shops') renderShopsView(state);
  renderCompareBar(state);
}

function renderAll() {
  syncTheme();
  renderHeaderCounters(state);
  renderHeroSpotlight(state);
  renderCategoryStrip(state);
  renderMarketGrid(state);
  renderCompareBar(state);
  renderOrdersView(state);
  renderSwapView(state);
  renderGreenView(state);
  renderShopsView(state);
  if (document.getElementById('cart-drawer')?.classList.contains('is-open')) {
    renderCartDrawer(state, currentDrawerTab, selectedCheckoutShip);
  }
}

function openBackdrop() {
  document.getElementById('backdrop')?.classList.add('is-open');
}

function closeAllOverlays() {
  document.getElementById('backdrop')?.classList.remove('is-open');
  document.getElementById('detail-modal')?.classList.remove('is-open');
  document.getElementById('sell-modal')?.classList.remove('is-open');
  document.getElementById('compare-modal')?.classList.remove('is-open');
  document.getElementById('cart-drawer')?.classList.remove('is-open');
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
  trackRecentlyViewed(state, productId);
  saveState(state);
  renderMarketGrid(state);
  renderProductDetailModal(state, productId);
  openBackdrop();
  document.getElementById('detail-modal')?.classList.add('is-open');
}

function openSellModal() {
  openBackdrop();
  document.getElementById('sell-modal')?.classList.add('is-open');
}

function openCompareModal() {
  renderCompareModal(state);
  openBackdrop();
  document.getElementById('compare-modal')?.classList.add('is-open');
}

function populateSelects() {
  const sidebarArea = document.getElementById('sidebar-area');
  const sellArea = document.getElementById('sell-area');
  const sellCat = document.getElementById('sell-category');
  const swapArea = document.getElementById('swap-area');
  const binSelect = document.getElementById('bin-select');
  const estArea = document.getElementById('est-area');
  const estPartner = document.getElementById('est-partner');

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
}

function drawQRCanvas() {
  const canvas = document.getElementById('u2hand-qr-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const size = 144;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = '#141413';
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
  const m = document.getElementById('mobile-search-input');
  if (h && h.value !== val) h.value = val;
  if (m && m.value !== val) m.value = val;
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
    swapOnly: false,
    shopOnly: false,
    shippableOnly: false,
    sort: 'featured'
  };
  const h = document.getElementById('header-search-input');
  const m = document.getElementById('mobile-search-input');
  if (h) h.value = '';
  if (m) m.value = '';
  document.getElementById('sidebar-area').value = 'Tất cả khu vực';
  document.getElementById('filter-price').value = 'all';
  document.getElementById('filter-condition').value = '0';
  document.getElementById('filter-swap-only').checked = false;
  document.getElementById('filter-shop-only').checked = false;
  document.getElementById('filter-ship-only').checked = false;
  document.querySelectorAll('.sort-pill-btn').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.sort === 'featured');
  });
  saveState(state);
  renderAll();
}

function bindEvents() {
  document.addEventListener('click', (e) => {
    const navBtn = e.target.closest('.nav-tab[data-view], [data-jump-view]');
    if (navBtn) {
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
          renderSwapView(state);
          showToast(`Đã gửi đề nghị đổi đồ tới ${sw.owner}!`);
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

  // Search inputs (Header + Mobile)
  document.getElementById('header-search-input')?.addEventListener('input', (e) => syncSearchInputs(e.target.value));
  document.getElementById('mobile-search-input')?.addEventListener('input', (e) => syncSearchInputs(e.target.value));
  document.getElementById('header-search-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    switchView('market');
    document.getElementById('product-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Sidebar Filters
  document.getElementById('sidebar-area')?.addEventListener('change', (e) => {
    state.filters.area = e.target.value;
    saveState(state);
    renderMarketGrid(state);
  });
  document.getElementById('filter-price')?.addEventListener('change', (e) => {
    state.filters.maxPrice = e.target.value;
    saveState(state);
    renderMarketGrid(state);
  });
  document.getElementById('filter-condition')?.addEventListener('change', (e) => {
    state.filters.minCondition = Number(e.target.value);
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
  document.getElementById('filter-shop-only')?.addEventListener('change', (e) => {
    state.filters.shopOnly = e.target.checked;
    saveState(state);
    renderMarketGrid(state);
  });
  document.getElementById('filter-ship-only')?.addEventListener('change', (e) => {
    state.filters.shippableOnly = e.target.checked;
    saveState(state);
    renderMarketGrid(state);
  });

  // Shipping Estimator in Orders View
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
  document.getElementById('open-sell-btn')?.addEventListener('click', openSellModal);
  document.getElementById('hero-sell-btn')?.addEventListener('click', openSellModal);
  document.getElementById('hero-explore-btn')?.addEventListener('click', () => {
    switchView('orders');
  });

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

  // Checkout ship partner live change inside drawer
  document.addEventListener('change', (e) => {
    if (e.target.id === 'chk-ship-partner') {
      selectedCheckoutShip = e.target.value;
      renderCartDrawer(state, 'cart', selectedCheckoutShip);
    }
  });

  // Forms (Checkout, Negotiation Chat, Sell, Swap, Recycle, Shop, Survey)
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
      return;
    }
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
      showToast('Đăng tin thành công lên Chợ U2hand!');
    } else {
      showToast(res.reason);
    }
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
    renderSwapView(state);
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
      status: 'Đang chờ xét duyệt',
      priority: false,
      itemsCount: 0
    });
    saveState(state);
    e.target.reset();
    renderShopsView(state);
    showToast('Đã gửi hồ sơ đăng ký Shop 2hand!');
  });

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
      action: 'Góp ý trải nghiệm U2hand',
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
