/**
 * U2hand UI Renderers — 7 Sections & 3D Glass Minimalism
 */

import {
  CATEGORIES,
  GREEN_BINS,
  GREEN_REWARDS,
  LEADERBOARD,
  MEETUP_SPOTS,
  SHIPPING_PARTNERS,
  PAYMENT_METHODS,
  UGREEN_BASE_STATS,
  COMMUNITY_EVENTS,
  TEAM_MEMBERS
} from './data.js?v=11';
import {
  formatVND,
  filterAndSortProducts,
  calculateShippingFee
} from './state.js?v=12';

const MARKET_PAGE_SIZE = 40;
let marketVisibleLimit = MARKET_PAGE_SIZE;
let lastMarketFilterKey = '';

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function showToast(message) {
  const stack = document.getElementById('toast-stack');
  if (!stack) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  stack.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    el.style.transition = 'all 180ms ease';
    setTimeout(() => el.remove(), 200);
  }, 2800);
}

export function renderAccountStatus(state) {
  const el = document.getElementById('account-status-banner');
  if (el) {
    if (!state.account) {
      el.innerHTML = '';
    } else {
      el.innerHTML = `
        <div class="surface-card" style="padding:0.65rem 0.9rem;background:var(--accent-soft);border-color:var(--accent-soft-border);display:flex;align-items:center;gap:0.65rem;flex-wrap:wrap;">
          <span class="tag tag-eco">${state.account.verifiedUlis ? 'Đã xác thực ULIS' : 'Tài khoản đã tạo'}</span>
          <span style="font-size:0.84rem;font-weight:600;">${escapeHtml(state.account.fullName)}</span>
          <span style="font-size:0.78rem;color:var(--text-secondary);">(${escapeHtml(state.account.role)} · ${escapeHtml(state.account.major || 'ULIS')})</span>
          <button type="button" class="btn btn-secondary btn-sm" data-action="logout-account" style="min-height:28px;padding:0.18rem 0.65rem;font-size:0.75rem;">Đăng xuất</button>
        </div>
      `;
    }
  }

  const headerAuth = document.getElementById('header-auth-controls');
  if (headerAuth) {
    if (!state.account) {
      headerAuth.innerHTML = `<button type="button" class="topbar-link topbar-auth-btn" id="open-auth-btn">Đăng nhập / Đăng ký</button>`;
    } else {
      headerAuth.innerHTML = `
        <span class="header-user-pill" title="${escapeHtml(state.account.email)}">
          <span>${escapeHtml(state.account.fullName)}</span>
        </span>
        <button type="button" class="topbar-link" id="logout-btn">Đăng xuất</button>
      `;
    }
  }

  const mobileAuthBtn = document.getElementById('open-auth-mobile-btn');
  if (mobileAuthBtn) {
    mobileAuthBtn.title = state.account ? `${state.account.fullName} (Bấm để xem/đăng xuất)` : 'Đăng nhập / Đăng ký';
    mobileAuthBtn.style.background = state.account ? 'var(--pistachio-bg)' : '';
    mobileAuthBtn.style.color = state.account ? 'var(--pistachio-text)' : '';
  }
}

export function renderHeroSpotlight(state) {
  const el = document.getElementById('flash-deals-grid');
  if (!el) return;
  const deals = state.products
    .filter((p) => !p.sold && (p.originalPrice || p.price === 0))
    .slice(0, 4);

  el.innerHTML = deals.map((item) => {
    const pct = item.originalPrice && item.price > 0
      ? Math.round((1 - item.price / item.originalPrice) * 100)
      : (item.price === 0 ? 100 : 0);
    return `
      <button type="button" class="flash-item" data-action="open-detail" data-id="${item.id}">
        <div style="position:relative;aspect-ratio:4/3;width:100%;background:var(--bg-subtle);overflow:hidden;">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" style="width:100%;height:100%;object-fit:cover;">
          ${pct > 0 ? `<span class="card-discount-flag">-${pct}%</span>` : ''}
        </div>
        <div style="padding:0.7rem;width:100%;">
          <div class="mono-num" style="font-weight:700;font-size:0.98rem;color:var(--accent-text);">${formatVND(item.price)}</div>
          <div style="font-size:0.8rem;font-weight:600;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:0.15rem;">${escapeHtml(item.title)}</div>
          <div style="margin-top:0.42rem;">
            <div class="progress-track"><div class="progress-fill" style="width:${item.conditionPct}%;"></div></div>
            <div style="font-size:0.7rem;color:var(--text-muted);margin-top:0.2rem;">Độ mới ${item.conditionPct}% · ${escapeHtml(item.area)}</div>
          </div>
        </div>
      </button>
    `;
  }).join('');
}

export function renderHomeCategoryGrid(state) {
  const el = document.getElementById('home-category-grid');
  if (!el) return;
  const thumbs = {
    textbooks: './assets/products/textbooks.jpg',
    fashion: './assets/products/fashion-combo.jpg',
    appliances: './assets/products/rice-cooker.jpg',
    study: './assets/products/study-desk.jpg',
    tech: './assets/products/headphones.jpg'
  };

  el.innerHTML = CATEGORIES.map((c) => {
    const active = state.filters.category === c.id ? 'is-active' : '';
    const thumbHtml = thumbs[c.id]
      ? `<img src="${thumbs[c.id]}" alt="${escapeHtml(c.label)}" loading="lazy">`
      : `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="8.5" height="8.5" rx="2.5" fill="url(#g-glass-slate)" stroke="#5b615b" stroke-width="1.2"/><rect x="12.5" y="3" width="8.5" height="8.5" rx="2.5" fill="url(#g-glass-emerald)" stroke="#ffffff" stroke-opacity="0.7" stroke-width="1.1"/><rect x="3" y="12.5" width="8.5" height="8.5" rx="2.5" fill="url(#g-glass-face)" stroke="#1e4d35" stroke-width="1.2"/><rect x="12.5" y="12.5" width="8.5" height="8.5" rx="2.5" fill="url(#g-glass-slate)" stroke="#5b615b" stroke-width="1.2"/></svg>`;
    return `
      <button type="button" class="shopee-cat-cell ${active}" data-home-cat="${c.id}">
        <span class="shopee-cat-thumb">${thumbHtml}</span>
        <span>${escapeHtml(c.label)}</span>
      </button>
    `;
  }).join('');
}

export function renderHomeMallShops(state) {
  const el = document.getElementById('home-mall-shops');
  if (!el) return;
  el.innerHTML = state.shops.slice(0, 3).map((s) => `
    <div class="surface-card" style="padding:0.9rem;display:flex;flex-direction:column;gap:0.4rem;justify-content:space-between;">
      <div>
        <div style="font-size:0.7rem;font-weight:700;color:var(--accent-text);text-transform:uppercase;letter-spacing:0.04em;">Shop 2nd-hand Đối tác</div>
        <strong style="display:block;font-family:var(--font-display);font-size:0.95rem;margin:0.15rem 0;">${escapeHtml(s.name)}</strong>
        <div style="font-size:0.8rem;color:var(--text-secondary);">${escapeHtml(s.specialty)}</div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;padding-top:0.5rem;border-top:1px solid var(--border-subtle);font-size:0.75rem;color:var(--text-muted);">
        <span>${escapeHtml(s.area)}</span>
        <span class="mono-num" style="color:var(--accent-text);font-weight:600;">${s.itemsCount} SP</span>
      </div>
    </div>
  `).join('');
}

function buildProductCardHtml(item, state) {
  const liked = state.wishlist.includes(item.id);
  const inCart = state.cart.some((c) => c.productId === item.id);
  const inCompare = state.compareIds.includes(item.id);
  const discountPct = item.originalPrice && item.price > 0
    ? Math.round((1 - item.price / item.originalPrice) * 100)
    : 0;

  let cornerTag = '';
  if (item.sold) cornerTag = '<span class="card-corner-tag">Đã bán</span>';
  else if (item.isShop2hand) cornerTag = '<span class="card-corner-tag is-shop">Shop 2nd-hand</span>';

  return `
    <article class="product-card" data-id="${item.id}" style="${item.sold ? 'opacity:0.65;' : ''}">
      <div class="card-media" data-action="open-detail" data-id="${item.id}">
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" decoding="async" referrerpolicy="no-referrer">
        ${cornerTag}
        ${discountPct > 0 ? `<span class="card-discount-flag">-${discountPct}%</span>` : ''}
        <button type="button"
                class="wishlist-btn ${liked ? 'is-liked' : ''}"
                data-action="toggle-wish"
                data-id="${item.id}"
                aria-label="Lưu tin yêu thích">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="${liked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
      </div>
      <div class="card-body">
        <h3 class="card-title" data-action="open-detail" data-id="${item.id}">${escapeHtml(item.title)}</h3>
        ${item.ugreenEligible ? `<div class="card-ugreen-note">${escapeHtml(item.ugreenNote || 'Áp dụng ưu đãi UGREEN')}</div>` : `<div class="card-ugreen-note" style="color:var(--text-muted);">${escapeHtml(item.conditionLabel || `Mới ${item.conditionPct}%`)}</div>`}
        <div class="card-price-row">
          <span class="card-price">${formatVND(item.price)}</span>
          ${item.originalPrice ? `<span class="card-old-price">${formatVND(item.originalPrice)}</span>` : ''}
        </div>
        <div class="card-meta-sub">
          <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(item.area)}</span>
          <span class="card-rating mono-num">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2 2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>
            ${item.rating.toFixed(1)}
          </span>
        </div>
        <div class="card-actions">
          <button type="button"
                  class="btn ${inCart ? 'btn-soft' : 'btn-primary'} btn-sm"
                  data-action="add-cart"
                  data-id="${item.id}"
                  ${item.sold ? 'disabled' : ''}>
            ${item.sold ? 'Đã bán' : (inCart ? 'Trong giỏ' : 'Thêm giỏ')}
          </button>
          <button type="button"
                  class="btn btn-secondary btn-sm"
                  data-action="contact-seller"
                  data-id="${item.id}">
            Liên hệ
          </button>
          <button type="button"
                  class="btn ${inCompare ? 'btn-soft' : 'btn-secondary'} btn-sm"
                  data-action="toggle-compare"
                  data-id="${item.id}"
                  title="So sánh sản phẩm"
                  aria-label="So sánh sản phẩm"
                  style="padding-inline:0.5rem;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>
          </button>
        </div>
      </div>
    </article>
  `;
}

export function renderHomeDiscoverGrid(state, discoverMode = 'all') {
  const grid = document.getElementById('home-discover-grid');
  const countEl = document.getElementById('discover-count');
  if (!grid) return;

  const filterMap = {
    all: { sort: 'featured' },
    student: { sellerType: 'student', sort: 'featured' },
    shop: { sellerType: 'shop', sort: 'featured' },
    under100k: { maxPrice: '100000', sort: 'price_asc' },
    ugreen: { ugreenOnly: true, sort: 'featured' },
    swap: { swapOnly: true, sort: 'newest' }
  };

  const list = filterAndSortProducts(state.products, filterMap[discoverMode] || filterMap.all).slice(0, 10);
  if (countEl) {
    countEl.textContent = `${list.length} sản phẩm gợi ý`;
  }
  grid.innerHTML = list.map((item) => buildProductCardHtml(item, state)).join('');
}

export function renderCategoryStrip(state) {
  const el = document.getElementById('category-strip');
  if (!el) return;
  const icons = {
    all: '<rect x="3" y="3" width="8.5" height="8.5" rx="2.5" fill="url(#g-glass-slate)" stroke="#5b615b" stroke-width="1.2"/><rect x="12.5" y="3" width="8.5" height="8.5" rx="2.5" fill="url(#g-glass-emerald)" stroke="#ffffff" stroke-opacity="0.7" stroke-width="1.1"/><rect x="3" y="12.5" width="8.5" height="8.5" rx="2.5" fill="url(#g-glass-face)" stroke="#1e4d35" stroke-width="1.2"/><rect x="12.5" y="12.5" width="8.5" height="8.5" rx="2.5" fill="url(#g-glass-slate)" stroke="#5b615b" stroke-width="1.2"/>',
    textbooks: '<rect x="5" y="3" width="13" height="16" rx="2.5" fill="url(#g-glass-slate)" stroke="#5b615b" stroke-width="1.2"/><rect x="7" y="5" width="13" height="16" rx="2.5" fill="url(#g-glass-emerald)" stroke="#ffffff" stroke-opacity="0.7" stroke-width="1.2"/><path d="M10.5 10h6M10.5 13.5h4.5" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round"/>',
    fashion: '<path d="M15.8 3.6 20 6.2l-1.9 4.1-2.1-.9V20H8V9.4l-2.1.9L4 6.2l4.2-2.6a4 4 0 0 0 7.6 0Z" fill="url(#g-glass-face)" stroke="#1e4d35" stroke-width="1.3" stroke-linejoin="round"/><path d="M9.5 4.2a2.8 2.8 0 0 0 5 0" stroke="#163b28" stroke-width="1.4" stroke-linecap="round"/>',
    appliances: '<path d="M12 3a6.5 6.5 0 0 0-4.2 11.45c.6.52.95 1.24 1.04 2.05h6.32c.09-.81.44-1.53 1.04-2.05A6.5 6.5 0 0 0 12 3Z" fill="url(#g-glass-amber)" stroke="#ffffff" stroke-opacity="0.75" stroke-width="1.2"/><rect x="9" y="17.5" width="6" height="3.2" rx="1.4" fill="url(#g-glass-slate)" stroke="#5b615b" stroke-width="1.1"/>',
    study: '<rect x="5" y="5" width="14" height="7" rx="2.2" fill="url(#g-glass-slate)" stroke="#5b615b" stroke-width="1.2"/><rect x="3.5" y="10.5" width="17" height="6" rx="2" fill="url(#g-glass-emerald)" stroke="#ffffff" stroke-opacity="0.7" stroke-width="1.1"/><path d="M6.5 16.5v4M17.5 16.5v4" stroke="#1e4d35" stroke-width="1.8" stroke-linecap="round"/>',
    tech: '<path d="M4.5 14v-2a7.5 7.5 0 0 1 15 0v2" stroke="#1e4d35" stroke-width="2" stroke-linecap="round"/><rect x="3.5" y="13" width="4.5" height="7" rx="2.2" fill="url(#g-glass-emerald)" stroke="#ffffff" stroke-opacity="0.7" stroke-width="1.1"/><rect x="16" y="13" width="4.5" height="7" rx="2.2" fill="url(#g-glass-slate)" stroke="#5b615b" stroke-width="1.1"/>'
  };

  el.innerHTML = CATEGORIES.map((c) => {
    const active = state.filters.category === c.id ? 'is-active' : '';
    return `
      <button type="button" class="shortcut-item ${active}" data-cat="${c.id}">
        <span class="shortcut-icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">${icons[c.id] || icons.all}</svg>
        </span>
        <span>${escapeHtml(c.label)}</span>
      </button>
    `;
  }).join('');
}

export function loadMoreMarketProducts(state) {
  marketVisibleLimit += MARKET_PAGE_SIZE;
  renderMarketGrid(state);
}

export function renderMarketGrid(state) {
  const grid = document.getElementById('product-grid');
  const countEl = document.getElementById('results-count');
  const loadMoreWrap = document.getElementById('market-load-more');
  if (!grid || !countEl) return;

  const filterKey = JSON.stringify(state.filters);
  if (filterKey !== lastMarketFilterKey) {
    marketVisibleLimit = MARKET_PAGE_SIZE;
    lastMarketFilterKey = filterKey;
  }

  const list = filterAndSortProducts(state.products, state.filters);
  countEl.textContent = `${list.length} sản phẩm phù hợp (trên tổng ${state.products.length} tin)`;

  if (list.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <h3 style="margin:0 0 0.4rem;">Không tìm thấy món đồ phù hợp</h3>
        <p style="margin:0 0 1rem;">Thử nới rộng bộ lọc khu vực, đối tượng bán hoặc mức giá nhé.</p>
        <button type="button" class="btn btn-secondary" id="reset-filters-btn">Đặt lại bộ lọc</button>
      </div>
    `;
    if (loadMoreWrap) loadMoreWrap.innerHTML = '';
    renderRecentlyViewed(state);
    return;
  }

  const visible = list.slice(0, marketVisibleLimit);
  grid.innerHTML = visible.map((item) => buildProductCardHtml(item, state)).join('');

  if (loadMoreWrap) {
    const remaining = list.length - visible.length;
    loadMoreWrap.innerHTML = remaining > 0
      ? `<button type="button" class="btn btn-eco" id="market-load-more-btn">Xem thêm ${Math.min(MARKET_PAGE_SIZE, remaining)} món (đang hiện ${visible.length} / ${list.length} sản phẩm)</button>`
      : `<span style="font-size:0.82rem;color:var(--text-muted);">Đã hiển thị toàn bộ ${list.length} sản phẩm phù hợp.</span>`;
  }

  renderRecentlyViewed(state);
}

export function renderRecentlyViewed(state) {
  const wrap = document.getElementById('recently-viewed-wrap');
  const grid = document.getElementById('recently-viewed-grid');
  if (!wrap || !grid) return;

  const items = state.recentlyViewed
    .map((id) => state.products.find((p) => p.id === id))
    .filter(Boolean);

  if (items.length === 0) {
    wrap.style.display = 'none';
    return;
  }

  wrap.style.display = 'block';
  grid.innerHTML = items.map((p) => `
    <button type="button"
            class="surface-card"
            data-action="open-detail"
            data-id="${p.id}"
            style="padding:0.6rem;display:flex;gap:0.65rem;align-items:center;text-align:left;width:100%;">
      <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" style="width:52px;height:52px;object-fit:cover;border-radius:10px;flex-shrink:0;">
      <div style="min-width:0;">
        <div style="font-size:0.82rem;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(p.title)}</div>
        <div class="mono-num" style="font-size:0.8rem;color:var(--accent-text);">${formatVND(p.price)}</div>
      </div>
    </button>
  `).join('');
}

export function renderContactSellerModal(state, productId) {
  const body = document.getElementById('contact-seller-body');
  const product = state.products.find((p) => p.id === productId);
  if (!body || !product) return;

  const roleLabel = product.isShop2hand ? 'Shop 2nd-hand đối tác' : 'Sinh viên ULIS';
  body.innerHTML = `
    <div style="display:flex;flex-direction:column;gap:0.9rem;">
      <div class="surface-card" style="padding:0.9rem;background:var(--bg-subtle);display:flex;gap:0.85rem;align-items:center;">
        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.title)}" style="width:62px;height:62px;object-fit:cover;border-radius:10px;flex-shrink:0;">
        <div style="min-width:0;">
          <div style="font-weight:700;font-size:0.94rem;">${escapeHtml(product.title)}</div>
          <div class="mono-num" style="color:var(--accent-text);font-weight:700;font-size:0.95rem;">${formatVND(product.price)}</div>
        </div>
      </div>

      <div class="surface-card" style="padding:0.9rem;display:flex;flex-direction:column;gap:0.35rem;font-size:0.86rem;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
          <strong>${escapeHtml(product.seller)}</strong>
          <span class="tag ${product.isShop2hand ? 'tag-warn' : 'tag-eco'}">${roleLabel}</span>
        </div>
        <div><span style="color:var(--text-muted);">Khu vực giao nhận ưu tiên:</span> <strong>${escapeHtml(product.area)}</strong></div>
        <div><span style="color:var(--text-muted);">Kênh liên hệ:</span> <span class="mono-num">${escapeHtml(product.sellerContact || '0971208207 · Messenger')}</span></div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.65rem;">
        <a href="https://www.facebook.com/share/1AHx5CJNBa/" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Nhắn tin Messenger / FB</a>
        <a href="tel:0971208207" class="btn btn-eco btn-sm">Liên hệ Zalo / SĐT</a>
      </div>

      <button type="button" class="btn btn-secondary btn-sm" data-action="open-detail" data-id="${product.id}">Mở khung chat &amp; thương lượng trên web</button>

      <div class="surface-card" style="padding:0.78rem;background:var(--status-warn-bg);border-color:rgba(217,119,6,0.2);font-size:0.8rem;color:var(--status-warn-text);">
        <strong>Lưu ý an toàn giao dịch:</strong> Sinh viên nên hẹn giao nhận trực tiếp tại khuôn viên trường ULIS hoặc các điểm công cộng lân cận và kiểm tra kỹ món đồ trước khi thanh toán.
      </div>
    </div>
  `;
}

export function renderCompareBar(state) {
  const bar = document.getElementById('compare-bar');
  const text = document.getElementById('compare-bar-text');
  if (!bar || !text) return;
  if (state.compareIds.length === 0 || state.activeView !== 'market') {
    bar.classList.remove('is-visible');
    return;
  }
  bar.classList.add('is-visible');
  text.textContent = `Đang chọn ${state.compareIds.length}/3 sản phẩm để so sánh`;
}

export function renderCompareModal(state) {
  const body = document.getElementById('compare-modal-body');
  if (!body) return;
  const items = state.compareIds.map((id) => state.products.find((p) => p.id === id)).filter(Boolean);
  if (items.length === 0) {
    body.innerHTML = '<p style="margin:0;">Chưa có sản phẩm nào được chọn để so sánh.</p>';
    return;
  }

  body.innerHTML = `
    <div class="data-table-wrap">
      <table class="data-table">
        <thead>
          <tr>
            <th>Tiêu chí</th>
            ${items.map((p) => `<th>${escapeHtml(p.title)}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Hình ảnh</strong></td>
            ${items.map((p) => `<td><img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" style="width:96px;height:72px;object-fit:cover;border-radius:10px;"></td>`).join('')}
          </tr>
          <tr>
            <td><strong>Giá bán</strong></td>
            ${items.map((p) => `<td class="mono-num" style="font-weight:700;">${formatVND(p.price)}</td>`).join('')}
          </tr>
          <tr>
            <td><strong>Độ mới</strong></td>
            ${items.map((p) => `<td class="mono-num">${p.conditionPct}%</td>`).join('')}
          </tr>
          <tr>
            <td><strong>Khu vực</strong></td>
            ${items.map((p) => `<td>${escapeHtml(p.area)}</td>`).join('')}
          </tr>
          <tr>
            <td><strong>Ưu đãi UGREEN</strong></td>
            ${items.map((p) => `<td>${escapeHtml(p.ugreenNote || 'Không áp dụng')}</td>`).join('')}
          </tr>
          <tr>
            <td><strong>Nhận đổi đồ</strong></td>
            ${items.map((p) => `<td>${p.swapAccepted ? escapeHtml(p.swapWant || 'Có') : 'Chỉ bán'}</td>`).join('')}
          </tr>
          <tr>
            <td><strong>Thao tác</strong></td>
            ${items.map((p) => `<td><button type="button" class="btn btn-primary btn-sm" data-action="add-cart" data-id="${p.id}">Thêm vào giỏ</button></td>`).join('')}
          </tr>
        </tbody>
      </table>
    </div>
  `;
}

export function renderOrdersView(state) {
  const listEl = document.getElementById('orders-list');
  if (!listEl) return;

  const steps = ['Chờ xác nhận', 'Đã bàn giao', 'Đang vận chuyển', 'Hoàn tất'];

  if (state.orders.length === 0) {
    listEl.innerHTML = `<div class="empty-state"><p style="margin:0;">Bạn chưa có đơn trung gian hay lịch hẹn nào.</p></div>`;
    return;
  }

  listEl.innerHTML = state.orders.map((ord) => `
    <article class="panel-box" style="display:flex;flex-direction:column;gap:0.75rem;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
        <div>
          <strong class="mono-num" style="font-size:0.98rem;">Đơn #${escapeHtml(ord.id)}</strong>
          <span class="tag tag-neutral mono-num" style="margin-left:0.4rem;">Mã vận đơn: ${escapeHtml(ord.trackingCode)}</span>
        </div>
        <span class="tag ${ord.escrowState.includes('Khiếu nại') ? 'tag-warn' : 'tag-eco'}">${escapeHtml(ord.escrowState)}</span>
      </div>

      <div class="pipeline">
        ${steps.map((label, idx) => `
          <div class="pipe-step ${idx <= ord.stepIndex ? 'is-done' : ''}">${idx + 1}. ${label}</div>
        `).join('')}
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:0.75rem;font-size:0.84rem;background:var(--bg-subtle);padding:0.75rem;border-radius:var(--radius-sm);">
        <div>
          <div style="color:var(--text-muted);font-size:0.76rem;">Hình thức nhận hàng</div>
          <strong>${escapeHtml(ord.deliveryName)}</strong>
          <div style="color:var(--text-secondary);">${escapeHtml(ord.destination)}</div>
        </div>
        <div>
          <div style="color:var(--text-muted);font-size:0.76rem;">Thanh toán trung gian</div>
          <strong>${escapeHtml(ord.paymentName)}</strong>
          <div class="mono-num">Tiền hàng: ${formatVND(ord.itemsSubtotal)} · Ship: ${formatVND(ord.shippingFee)}</div>
        </div>
        <div>
          <div style="color:var(--text-muted);font-size:0.76rem;">Tổng thanh toán</div>
          <strong class="mono-num" style="font-size:1.05rem;color:var(--accent-text);">${formatVND(ord.totalAmount)}</strong>
        </div>
      </div>

      <div style="font-size:0.84rem;">
        Sản phẩm: <strong>${ord.items.map((i) => escapeHtml(i.title)).join(', ')}</strong>
      </div>
      ${ord.disputeReason ? `<div class="tag tag-warn">Lý do khiếu nại: ${escapeHtml(ord.disputeReason)}</div>` : ''}
      ${ord.ratingGiven ? `<div class="tag tag-eco">Đã đánh giá người bán: ${ord.ratingGiven}★</div>` : ''}

      <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
        ${ord.stepIndex < 3 ? `<button type="button" class="btn btn-secondary btn-sm" data-action="advance-order" data-id="${ord.id}">Cập nhật trạng thái vận chuyển</button>` : ''}
        ${!ord.ratingGiven ? `<button type="button" class="btn btn-primary btn-sm" data-action="confirm-receipt" data-id="${ord.id}">Đã nhận đúng mô tả (5★)</button>` : ''}
        ${!ord.disputeReason && ord.stepIndex < 3 ? `<button type="button" class="btn btn-ghost btn-sm" data-action="dispute-order" data-id="${ord.id}">Yêu cầu bảo vệ / Trả hàng</button>` : ''}
      </div>
    </article>
  `).join('');
}

export function renderShippingEstimatorResult(area, partnerId) {
  const el = document.getElementById('ship-estimate-list');
  if (!el) return;
  el.innerHTML = SHIPPING_PARTNERS.map((sp) => {
    const fee = calculateShippingFee(sp.id, area, 1);
    const active = sp.id === partnerId;
    return `
      <div class="surface-card" style="padding:0.85rem;border-color:${active ? 'var(--accent-primary)' : 'var(--border-subtle)'};">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
          <strong style="font-size:0.9rem;">${escapeHtml(sp.name)}</strong>
          <span class="mono-num" style="font-weight:700;color:${fee === 0 ? 'var(--accent-text)' : 'var(--text-primary)'};">${fee === 0 ? '0đ' : formatVND(fee)}</span>
        </div>
        <div style="font-size:0.78rem;color:var(--text-muted);margin:0.2rem 0;">Dự kiến: ${escapeHtml(sp.eta)} · ${escapeHtml(sp.tag)}</div>
        <div style="font-size:0.82rem;color:var(--text-secondary);">${escapeHtml(sp.desc)}</div>
      </div>
    `;
  }).join('');
}

export function renderCommunityView(state) {
  const eventsEl = document.getElementById('community-events-grid');
  if (eventsEl) {
    eventsEl.innerHTML = COMMUNITY_EVENTS.map((ev, idx) => {
      const joined = state.joinedEvents.includes(ev.id);
      const toneClass = ev.badgeTone === 'warn' ? 'tag-warn' : (ev.badgeTone === 'info' ? 'tag-info' : 'tag-eco');
      return `
        <article class="event-card">
          <div class="event-card-media">
            <img src="${escapeHtml(ev.image)}" alt="${escapeHtml(ev.title)}" loading="lazy">
            <div class="event-media-scrim"></div>
            <span class="tag ${toneClass}" style="position:absolute;top:0.75rem;left:0.75rem;">${escapeHtml(ev.badge)}</span>
            <span class="event-num-pill mono-num">#0${idx + 1}</span>
          </div>
          <div class="event-card-body">
            <div style="font-size:0.75rem;font-weight:600;color:var(--text-muted);">${escapeHtml(ev.partner)}</div>
            <h3 style="margin:0;font-family:var(--font-display);font-size:1.05rem;line-height:1.32;">${escapeHtml(ev.title)}</h3>
            <div class="event-schedule-pill">${escapeHtml(ev.schedule)}</div>
            <ul style="margin:0;padding-left:1.1rem;font-size:0.83rem;color:var(--text-secondary);display:flex;flex-direction:column;gap:0.32rem;">
              ${ev.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
            </ul>
            <div style="margin-top:auto;padding-top:0.65rem;display:flex;gap:0.5rem;flex-wrap:wrap;">
              <button type="button" class="btn ${joined ? 'btn-soft' : 'btn-primary'} btn-sm" data-action="join-event" data-id="${ev.id}">
                ${joined ? 'Đã đăng ký tham gia ✓' : 'Đăng ký tham gia sự kiện'}
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  renderSwapView(state);
}

export function renderSwapView(state) {
  const listEl = document.getElementById('swap-list');
  if (!listEl) return;
  listEl.innerHTML = state.swaps.map((sw) => `
    <article class="panel-box swap-card" style="display:flex;flex-direction:column;gap:0.7rem;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
        <span class="tag ${sw.status.includes('Đã') ? 'tag-info' : 'tag-eco'}">${escapeHtml(sw.status)}</span>
        <span class="tag tag-neutral mono-num">Chuyển trọ: ${escapeHtml(sw.moveDate)}</span>
      </div>
      <div class="swap-pair-box">
        <div class="swap-side">
          <span class="swap-side-label">Đồ hiện có</span>
          <strong>${escapeHtml(sw.haveItem)}</strong>
        </div>
        <span class="swap-arrow-badge" aria-hidden="true">⇄</span>
        <div class="swap-side is-want">
          <span class="swap-side-label">Muốn đổi lấy</span>
          <strong>${escapeHtml(sw.wantItem)}</strong>
        </div>
      </div>
      <p style="margin:0;font-size:0.84rem;color:var(--text-secondary);">${escapeHtml(sw.note)}</p>
      <div style="display:flex;justify-content:space-between;align-items:center;padding-top:0.6rem;border-top:1px solid var(--border-subtle);font-size:0.8rem;color:var(--text-secondary);">
        <span><strong>${escapeHtml(sw.owner)}</strong> · ${escapeHtml(sw.area)}</span>
        <button type="button" class="btn btn-eco btn-sm" data-action="propose-swap" data-id="${sw.id}">Đề nghị đổi</button>
      </div>
    </article>
  `).join('');
}

export function renderGreenView(state) {
  const pointsDisplay = document.getElementById('green-points-balance');
  const bottlesDisplay = document.getElementById('green-bottles-count');
  const badgeStatus = document.getElementById('green-badge-status');
  if (pointsDisplay) pointsDisplay.textContent = state.greenPoints;
  if (bottlesDisplay) bottlesDisplay.textContent = state.bottlesRecycled;
  if (badgeStatus) {
    badgeStatus.textContent = state.hasGreenBadge ? 'Đã kích hoạt Thành viên Xanh' : 'Chưa mở khóa huy hiệu';
  }

  const statBottles = document.getElementById('ugreen-stat-bottles');
  const statPoints = document.getElementById('ugreen-stat-points');
  const statUsers = document.getElementById('ugreen-stat-users');
  if (statBottles) statBottles.textContent = new Intl.NumberFormat('vi-VN').format(UGREEN_BASE_STATS.bottlesCollected + state.bottlesRecycled) + '+';
  if (statPoints) statPoints.textContent = new Intl.NumberFormat('vi-VN').format(UGREEN_BASE_STATS.pointsRedeemed + state.greenPoints) + '+';
  if (statUsers) statUsers.textContent = new Intl.NumberFormat('vi-VN').format(UGREEN_BASE_STATS.participants + (state.account ? 1 : 0)) + '+';

  const binsEl = document.getElementById('green-bins-list');
  if (binsEl) {
    const sortedBins = [...GREEN_BINS].sort((a, b) => b.bottlesToday - a.bottlesToday);
    const maxBottles = Math.max(...sortedBins.map((b) => b.bottlesToday), 1);
    binsEl.innerHTML = sortedBins.map((b, idx) => {
      const pct = Math.round((b.bottlesToday / maxBottles) * 100);
      return `
        <div class="surface-card" style="padding:1rem;display:flex;flex-direction:column;gap:0.45rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
            <span class="tag ${idx === 0 ? 'tag-eco' : 'tag-neutral'} mono-num">#${idx + 1} Sôi nổi nhất</span>
            <span class="tag tag-neutral">${escapeHtml(b.code)}</span>
          </div>
          <strong style="font-size:0.92rem;">${escapeHtml(b.name)}</strong>
          <div style="font-size:0.79rem;color:var(--text-secondary);">${escapeHtml(b.hours)}</div>
          <div style="font-size:0.74rem;color:var(--text-muted);">${escapeHtml(b.status)}</div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
          <div class="mono-num" style="font-size:0.8rem;color:var(--accent-text);">Hôm nay: ${b.bottlesToday} chai lọ</div>
        </div>
      `;
    }).join('');
  }

  const rewardsEl = document.getElementById('green-rewards-list');
  if (rewardsEl) {
    const rewardIcons = {
      'rw-boost': '<rect x="4" y="11" width="16" height="9" rx="2.5" fill="url(#g-glass-slate)" stroke="#5b615b" stroke-width="1.1"/><path d="M12 4 6.5 10.5h3.5V16h4v-5.5h3.5L12 4Z" fill="url(#g-glass-emerald)" stroke="#ffffff" stroke-opacity="0.7" stroke-width="1.1" stroke-linejoin="round"/>',
      'rw-badge': '<circle cx="12" cy="9.5" r="5.8" fill="url(#g-glass-amber)" stroke="#ffffff" stroke-opacity="0.7" stroke-width="1.2"/><path d="M8.5 14.5 7 21l5-2.5L17 21l-1.5-6.5" fill="url(#g-glass-emerald)" stroke="#ffffff" stroke-opacity="0.6" stroke-width="1.1"/>',
      'rw-shop': '<path d="M4 10.5 12 4l8 6.5V20a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 20v-9.5Z" fill="url(#g-glass-slate)" stroke="#1e4d35" stroke-width="1.2"/><rect x="9.5" y="13" width="5" height="8.5" rx="1.2" fill="url(#g-glass-emerald)" stroke="#ffffff" stroke-opacity="0.7" stroke-width="1"/>',
      'rw-gift': '<rect x="4" y="10.5" width="16" height="10" rx="2.2" fill="url(#g-glass-emerald)" stroke="#ffffff" stroke-opacity="0.7" stroke-width="1.2"/><rect x="3" y="6.8" width="18" height="4.2" rx="1.6" fill="url(#g-glass-slate)" stroke="#1e4d35" stroke-width="1.2"/><path d="M12 7v13.5" stroke="#ffffff" stroke-width="1.6"/>'
    };
    rewardsEl.innerHTML = GREEN_REWARDS.map((r) => {
      const unlocked = state.unlockedPerks.includes(r.id) && r.id === 'rw-badge';
      return `
        <div class="surface-card" style="padding:1rem;display:flex;gap:0.85rem;align-items:center;justify-content:space-between;">
          <div style="display:flex;gap:0.8rem;align-items:center;min-width:0;">
            <span class="promo-icon-box">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">${rewardIcons[r.id] || rewardIcons['rw-gift']}</svg>
            </span>
            <div style="min-width:0;">
              <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">
                <strong style="font-size:0.92rem;">${escapeHtml(r.title)}</strong>
                <span class="tag tag-eco mono-num">${r.cost}đ</span>
              </div>
              <div style="font-size:0.8rem;color:var(--text-secondary);margin-top:0.15rem;">${escapeHtml(r.desc)}</div>
            </div>
          </div>
          <button type="button" class="btn ${unlocked ? 'btn-soft' : 'btn-primary'} btn-sm" data-action="redeem-reward" data-id="${r.id}" ${unlocked ? 'disabled' : ''}>
            ${unlocked ? 'Đang có' : 'Đổi ngay'}
          </button>
        </div>
      `;
    }).join('');
  }

  const podiumEl = document.getElementById('green-podium');
  const rankListEl = document.getElementById('green-rank-list');
  const userProgEl = document.getElementById('green-user-progress');

  if (podiumEl && rankListEl) {
    const getInitials = (name) => name.trim().split(/\s+/).slice(-2).map((w) => w[0]?.toUpperCase() || '').join('');
    const top1 = LEADERBOARD[0];
    const top2 = LEADERBOARD[1];
    const top3 = LEADERBOARD[2];
    const podiumOrder = [top2, top1, top3].filter(Boolean);

    podiumEl.innerHTML = `
      <div class="podium-grid">
        ${podiumOrder.map((row) => `
          <div class="podium-slot rank-${row.rank}">
            <div class="podium-avatar">${escapeHtml(getInitials(row.name))}</div>
            <div class="podium-name">${escapeHtml(row.name)}</div>
            <div class="podium-sub">${escapeHtml(row.faculty)}</div>
            <div class="podium-block">
              <span class="podium-rank-num">Top ${row.rank}</span>
              <strong class="mono-num" style="font-size:0.95rem;">${row.points}đ</strong>
              <span class="mono-num" style="font-size:0.74rem;color:var(--text-muted);">${row.bottles} chai</span>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    rankListEl.innerHTML = LEADERBOARD.slice(3).map((row) => `
      <div class="rank-row">
        <div style="display:flex;align-items:center;gap:0.65rem;">
          <span class="mono-num" style="font-weight:700;min-width:26px;">#${row.rank}</span>
          <div>
            <div style="font-weight:600;font-size:0.88rem;">${escapeHtml(row.name)}</div>
            <div style="font-size:0.75rem;color:var(--text-muted);">${escapeHtml(row.faculty)}</div>
          </div>
        </div>
        <div style="text-align:right;">
          <div class="mono-num" style="font-weight:700;color:var(--accent-text);font-size:0.88rem;">${row.points} điểm</div>
          <div class="mono-num" style="font-size:0.74rem;color:var(--text-muted);">${row.bottles} chai</div>
        </div>
      </div>
    `).join('');

    if (userProgEl) {
      const top5Threshold = LEADERBOARD[LEADERBOARD.length - 1]?.points || 148;
      const pct = Math.min(100, Math.round((state.greenPoints / top5Threshold) * 100));
      const diff = Math.max(0, top5Threshold - state.greenPoints);
      userProgEl.innerHTML = `
        <div class="surface-card" style="padding:0.85rem;background:var(--bg-subtle);display:flex;flex-direction:column;gap:0.4rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.82rem;">
            <strong>Tiến độ vào Top 5 của bạn</strong>
            <span class="mono-num" style="color:var(--accent-text);font-weight:600;">${state.greenPoints} / ${top5Threshold} điểm</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
          <div style="font-size:0.76rem;color:var(--text-muted);">
            ${diff === 0 ? 'Bạn đã đủ điểm lọt Top 5 Thành viên Xanh tháng này!' : `Cần thêm ${diff} điểm (~${Math.ceil(diff / 2)} chai nhựa) để vào Top 5 nhận quà.`}
          </div>
        </div>
      `;
    }
  }

  const histEl = document.getElementById('green-history-list');
  if (histEl) {
    histEl.innerHTML = state.pointHistory.slice(0, 8).map((h) => `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;padding:0.55rem 0;border-bottom:1px solid var(--border-subtle);font-size:0.84rem;">
        <div>
          <div>${escapeHtml(h.action)}</div>
          <div style="font-size:0.74rem;color:var(--text-muted);">${escapeHtml(h.time)}</div>
        </div>
        <span class="mono-num" style="font-weight:700;color:${h.delta >= 0 ? 'var(--accent-text)' : 'var(--status-warn-text)'};">
          ${h.delta >= 0 ? '+' : ''}${h.delta}đ
        </span>
      </div>
    `).join('');
  }
}

export function renderFeedbackView(state) {
  const listEl = document.getElementById('feedback-list');
  const badgeEl = document.getElementById('feedback-total-badge');
  if (!listEl) return;

  if (badgeEl) {
    badgeEl.textContent = `${state.feedbacks.length} phản hồi thực tế`;
  }

  listEl.innerHTML = state.feedbacks.map((fb, idx) => {
    const initials = fb.name.trim().split(/\s+/).slice(-2).map((w) => w[0]?.toUpperCase() || '').join('');
    const tagTone = idx % 2 === 0 ? 'tag-eco' : 'tag-info';
    return `
      <article class="feedback-card ${idx === 0 ? 'is-featured' : ''}">
        <div class="feedback-head">
          ${fb.avatar
            ? `<img src="${escapeHtml(fb.avatar)}" alt="${escapeHtml(fb.name)}" class="portrait-avatar" loading="lazy">`
            : `<span class="portrait-monogram">${escapeHtml(initials)}</span>`}
          <div style="min-width:0;flex:1;">
            <strong style="display:block;font-size:0.95rem;">${escapeHtml(fb.name)}</strong>
            <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;margin-top:0.2rem;">
              <span class="tag ${tagTone}">${escapeHtml(fb.faculty)}</span>
              <span class="feedback-stars" aria-label="Đánh giá 5 sao">★★★★★</span>
            </div>
          </div>
          <span class="feedback-quote-glyph" aria-hidden="true">”</span>
        </div>
        <p style="margin:0;font-size:0.86rem;color:var(--text-secondary);line-height:1.6;">“${escapeHtml(fb.quote)}”</p>
      </article>
    `;
  }).join('');
}

export function renderContactView(state) {
  const teamEl = document.getElementById('team-grid');
  if (teamEl) {
    teamEl.innerHTML = TEAM_MEMBERS.map((m) => {
      const isLeader = m.role.includes('Trưởng');
      return `
        <article class="team-card ${isLeader ? 'is-leader' : ''}">
          <div class="team-card-banner"></div>
          ${m.avatar
            ? `<img src="${escapeHtml(m.avatar)}" alt="${escapeHtml(m.name)}" class="team-photo" loading="lazy">`
            : `<span class="team-monogram">${escapeHtml(m.initials)}</span>`}
          <div>
            <strong style="display:block;font-size:0.95rem;">${escapeHtml(m.name)}</strong>
            <span class="tag ${isLeader ? 'tag-ink' : 'tag-neutral'}" style="margin-top:0.25rem;">${escapeHtml(m.role)}</span>
          </div>
          <div class="team-meta-strip">
            <span class="mono-num">MSV: ${escapeHtml(m.msv)}</span>
            <span class="tag tag-eco">${escapeHtml(m.faculty)}</span>
          </div>
        </article>
      `;
    }).join('');
  }

  const shopsEl = document.getElementById('shops-list');
  if (!shopsEl) return;
  const sortedShops = [...state.shops].sort((a, b) => b.itemsCount - a.itemsCount);
  shopsEl.innerHTML = sortedShops.map((s, idx) => `
    <div class="panel-box shop-portal-card" style="display:flex;flex-direction:column;gap:0.5rem;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
        <div style="display:flex;align-items:center;gap:0.55rem;">
          <span class="tag ${idx === 0 ? 'tag-ink' : 'tag-neutral'} mono-num">#${idx + 1}</span>
          <h4 style="margin:0;font-family:var(--font-display);font-size:1rem;">${escapeHtml(s.name)}</h4>
        </div>
        <span class="tag ${s.status.includes('Đã duyệt') ? 'tag-eco' : 'tag-warn'}">${escapeHtml(s.status)}</span>
      </div>
      <div style="font-size:0.84rem;color:var(--text-secondary);">${escapeHtml(s.specialty)}</div>
      <div style="display:flex;justify-content:space-between;font-size:0.78rem;color:var(--text-muted);padding-top:0.45rem;border-top:1px solid var(--border-subtle);">
        <span>Chủ shop: <strong>${escapeHtml(s.owner)}</strong> · ${escapeHtml(s.area)}</span>
        <span class="tag tag-eco mono-num">${s.itemsCount} sản phẩm</span>
      </div>
    </div>
  `).join('');
}

export function renderHeaderCounters(state) {
  const cartBadge = document.getElementById('cart-count');
  const wishBadge = document.getElementById('wish-count');
  const ptsHeader = document.getElementById('header-green-points');
  const ordersBadge = document.getElementById('orders-count-badge');

  if (cartBadge) cartBadge.textContent = state.cart.length;
  if (wishBadge) wishBadge.textContent = state.wishlist.length;
  if (ptsHeader) ptsHeader.textContent = `${state.greenPoints} điểm`;
  if (ordersBadge) ordersBadge.textContent = state.orders.length;
}

export function renderCartDrawer(state, activeTab = 'cart', selectedShip = 'pickup') {
  const body = document.getElementById('drawer-body');
  if (!body) return;

  if (activeTab === 'wishlist') {
    const likedItems = state.products.filter((p) => state.wishlist.includes(p.id));
    if (likedItems.length === 0) {
      body.innerHTML = `<div class="empty-state"><p style="margin:0;">Bạn chưa lưu món đồ yêu thích nào.</p></div>`;
      return;
    }
    body.innerHTML = likedItems.map((p) => `
      <div class="surface-card" style="padding:0.75rem;display:flex;gap:0.75rem;align-items:center;margin-bottom:0.6rem;">
        <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" style="width:58px;height:50px;object-fit:cover;border-radius:10px;">
        <div style="flex:1;min-width:0;">
          <div style="font-weight:600;font-size:0.86rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(p.title)}</div>
          <div class="mono-num" style="font-size:0.82rem;color:var(--accent-text);">${formatVND(p.price)}</div>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-action="add-cart" data-id="${p.id}">Thêm giỏ</button>
      </div>
    `).join('');
    return;
  }

  if (activeTab === 'mine') {
    const myItems = state.products.filter((p) => p.isMine);
    if (myItems.length === 0) {
      body.innerHTML = `<div class="empty-state"><p style="margin:0 0 0.75rem;">Bạn chưa đăng tin bán nào.</p><button type="button" class="btn btn-primary btn-sm" id="drawer-open-sell">Đăng tin ngay</button></div>`;
      return;
    }
    body.innerHTML = myItems.map((p) => `
      <div class="surface-card" style="padding:0.75rem;display:flex;gap:0.75rem;align-items:center;margin-bottom:0.6rem;">
        <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" style="width:58px;height:50px;object-fit:cover;border-radius:10px;">
        <div style="flex:1;min-width:0;">
          <div style="font-weight:600;font-size:0.86rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(p.title)}</div>
          <div class="mono-num" style="font-size:0.82rem;">${formatVND(p.price)} · ${p.sold ? 'Đã bán' : 'Đang bán'}</div>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-action="toggle-sold" data-id="${p.id}">${p.sold ? 'Mở lại' : 'Đã bán'}</button>
      </div>
    `).join('');
    return;
  }

  const cartItems = state.cart.map((c) => state.products.find((p) => p.id === c.productId)).filter(Boolean);

  if (cartItems.length === 0) {
    body.innerHTML = `
      <div class="empty-state">
        <p style="margin:0 0 0.45rem;"><strong>Giỏ hàng đang trống</strong></p>
        <p style="margin:0;font-size:0.84rem;">Thêm món đồ để đặt giao qua đối tác ship (Ahamove / GHTK / GrabExpress) hoặc hẹn gặp trực tiếp tại ULIS.</p>
      </div>
    `;
    return;
  }

  const subtotal = cartItems.reduce((s, i) => s + i.price, 0);
  const shipFee = calculateShippingFee(selectedShip, cartItems[0]?.area, cartItems.length);
  const total = subtotal + shipFee;

  body.innerHTML = `
    <div style="display:flex;flex-direction:column;gap:0.6rem;margin-bottom:1rem;">
      ${cartItems.map((p) => `
        <div class="surface-card" style="padding:0.7rem;display:flex;gap:0.7rem;align-items:center;">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" style="width:58px;height:50px;object-fit:cover;border-radius:10px;">
          <div style="flex:1;min-width:0;">
            <div style="font-weight:600;font-size:0.85rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(p.title)}</div>
            <div style="font-size:0.76rem;color:var(--text-muted);">${escapeHtml(p.seller)}</div>
            <div class="mono-num" style="font-size:0.84rem;font-weight:700;">${formatVND(p.price)}</div>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-action="remove-cart" data-id="${p.id}">Xóa</button>
        </div>
      `).join('')}
    </div>

    <form id="intermediary-checkout-form" style="display:flex;flex-direction:column;gap:0.75rem;">
      <div class="field">
        <label for="chk-ship-partner">Đối tác giao nhận &amp; vận chuyển</label>
        <select id="chk-ship-partner" class="select">
          ${SHIPPING_PARTNERS.map((sp) => {
            const fee = calculateShippingFee(sp.id, cartItems[0]?.area, cartItems.length);
            return `<option value="${sp.id}" ${sp.id === selectedShip ? 'selected' : ''}>${escapeHtml(sp.name)} (${fee === 0 ? '0đ' : formatVND(fee)})</option>`;
          }).join('')}
        </select>
      </div>

      <div class="field">
        <label for="chk-payment">Phương thức thanh toán trung gian</label>
        <select id="chk-payment" class="select">
          ${PAYMENT_METHODS.map((pm) => `<option value="${pm.id}">${escapeHtml(pm.name)}</option>`).join('')}
        </select>
      </div>

      <div class="field">
        <label for="chk-name">Họ tên người nhận</label>
        <input id="chk-name" class="input" required placeholder="VD: Nguyễn Mai Anh">
      </div>
      <div class="field">
        <label for="chk-phone">SĐT / Zalo liên hệ</label>
        <input id="chk-phone" class="input" required placeholder="VD: 0971xxxxxx">
      </div>
      <div class="field">
        <label for="chk-dest">${selectedShip === 'pickup' ? 'Điểm hẹn tại ULIS' : 'Địa chỉ phòng trọ / KTX nhận hàng'}</label>
        <input id="chk-dest" class="input" required value="${selectedShip === 'pickup' ? MEETUP_SPOTS[0] : 'Phòng 205 KTX Ngoại ngữ, Xuân Thủy'}">
      </div>
      <div class="field">
        <label for="chk-note">Ghi chú cho người bán / shipper</label>
        <input id="chk-note" class="input" placeholder="VD: Gọi trước 10 phút khi tới cổng...">
      </div>

      <div class="surface-card" style="padding:0.9rem;background:var(--bg-subtle);display:flex;flex-direction:column;gap:0.3rem;font-size:0.84rem;">
        <div style="display:flex;justify-content:space-between;"><span>Tiền hàng (${cartItems.length} món)</span><span class="mono-num">${formatVND(subtotal)}</span></div>
        <div style="display:flex;justify-content:space-between;"><span>Phí vận chuyển đối tác</span><span class="mono-num" id="chk-ship-fee">${shipFee === 0 ? '0đ' : formatVND(shipFee)}</span></div>
        <div style="display:flex;justify-content:space-between;padding-top:0.35rem;border-top:1px solid var(--border-subtle);font-weight:700;font-size:0.98rem;">
          <span>Tổng thanh toán</span>
          <span class="mono-num" style="color:var(--accent-text);" id="chk-total-amount">${formatVND(total)}</span>
        </div>
      </div>

      <button type="submit" class="btn btn-primary">Đặt đơn qua trung gian U2HAND</button>
    </form>
  `;
}

export function renderProductDetailModal(state, productId) {
  const body = document.getElementById('detail-modal-body');
  const product = state.products.find((p) => p.id === productId);
  if (!body || !product) return;

  const thread = state.chats[productId] || [
    { sender: 'seller', text: `Chào bạn, mình là ${product.seller}. Bạn cần xem thêm ảnh thật hay thương lượng giá thì nhắn mình nhé!`, time: 'Đang hoạt động' }
  ];

  body.innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:1.5rem;align-items:start;">
      <div>
        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.title)}" style="width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:10px;border:1px solid var(--border-subtle);">
        <div style="font-size:0.78rem;color:var(--text-secondary);margin-top:0.7rem;">
          ${escapeHtml(product.conditionLabel || `Mới ${product.conditionPct}%`)} · ${escapeHtml(product.area)} · <strong>${product.isShop2hand ? 'Shop 2nd-hand đối tác' : 'Sinh viên ULIS'}</strong>${product.ugreenEligible ? ` · <span style="color:var(--accent-text);font-weight:600;">${escapeHtml(product.ugreenNote || 'Ưu đãi UGREEN')}</span>` : ''}
        </div>

        <!-- In-App Negotiation Chat -->
        <div class="surface-card" style="margin-top:1rem;padding:0.85rem;background:var(--bg-subtle);">
          <div style="font-weight:600;font-size:0.86rem;margin-bottom:0.5rem;">Thương lượng trực tiếp với ${escapeHtml(product.seller)}</div>
          <div id="seller-chat-log" style="max-height:130px;overflow-y:auto;display:flex;flex-direction:column;gap:0.4rem;margin-bottom:0.55rem;">
            ${thread.map((m) => `
              <div style="align-self:${m.sender === 'buyer' ? 'flex-end' : 'flex-start'};background:${m.sender === 'buyer' ? 'var(--action-primary-bg)' : 'var(--bg-surface)'};color:${m.sender === 'buyer' ? 'var(--action-primary-text)' : 'var(--text-primary)'};padding:0.42rem 0.65rem;border-radius:8px;font-size:0.8rem;max-width:88%;border:1px solid var(--border-subtle);">
                ${escapeHtml(m.text)}
              </div>
            `).join('')}
          </div>
          <div style="display:flex;gap:0.35rem;flex-wrap:wrap;margin-bottom:0.45rem;">
            <button type="button" class="chat-chip" data-quick-offer="Còn hàng không bạn?" data-id="${product.id}">Còn hàng không?</button>
            <button type="button" class="chat-chip" data-quick-offer="Bớt 15k cho sinh viên lấy ngay nhé?" data-id="${product.id}">Trả giá -15k</button>
            <button type="button" class="chat-chip" data-quick-offer="Hỗ trợ ship Ahamove được không?" data-id="${product.id}">Hỏi ship nhanh</button>
          </div>
          <form id="seller-chat-form" data-id="${product.id}" style="display:flex;gap:0.4rem;">
            <input id="seller-chat-input" class="input" placeholder="Nhắn hỏi người bán..." style="padding:0.38rem 0.65rem;font-size:0.82rem;">
            <button type="submit" class="btn btn-primary btn-sm">Gửi</button>
          </form>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:0.75rem;">
        <h2 style="margin:0;font-family:var(--font-display);font-size:1.3rem;line-height:1.25;">${escapeHtml(product.title)}</h2>
        <div style="display:flex;align-items:baseline;gap:0.6rem;">
          <span class="mono-num" style="font-size:1.45rem;font-weight:700;color:var(--accent-text);">${formatVND(product.price)}</span>
          ${product.originalPrice ? `<span class="mono-num" style="font-size:0.88rem;color:var(--text-muted);text-decoration:line-through;">Giá gốc: ${formatVND(product.originalPrice)}</span>` : ''}
        </div>
        <p style="margin:0;color:var(--text-secondary);font-size:0.9rem;">${escapeHtml(product.description)}</p>

        ${product.swapAccepted ? `
          <div class="surface-card" style="padding:0.7rem;background:var(--status-warn-bg);border-color:transparent;">
            <div style="font-size:0.78rem;font-weight:600;color:var(--status-warn-text);">Hỗ trợ Trao đổi đồ khi chuyển trọ</div>
            <div style="font-size:0.84rem;margin-top:0.15rem;">Nhận đổi lấy: <strong>${escapeHtml(product.swapWant || 'Đồ dùng sinh viên tương đương')}</strong></div>
          </div>
        ` : ''}

        <div class="surface-card" style="padding:0.8rem;background:var(--bg-subtle);">
          <div style="font-size:0.8rem;font-weight:600;margin-bottom:0.45rem;">Tùy chọn giao nhận &amp; Đối tác ship</div>
          <div style="display:flex;flex-direction:column;gap:0.35rem;font-size:0.81rem;">
            ${SHIPPING_PARTNERS.filter((sp) => product.shippable || sp.id === 'pickup').map((sp) => {
              const fee = calculateShippingFee(sp.id, product.area, 1);
              return `<div style="display:flex;justify-content:space-between;"><span>${escapeHtml(sp.name)}</span><strong class="mono-num">${fee === 0 ? '0đ' : formatVND(fee)}</strong></div>`;
            }).join('')}
          </div>
        </div>

        <div class="surface-card" style="padding:0.75rem;display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
          <div>
            <div style="font-weight:600;font-size:0.9rem;">${escapeHtml(product.seller)}</div>
            <div style="font-size:0.76rem;color:var(--accent-text);">${escapeHtml(product.sellerBadge)} · ★ ${product.rating.toFixed(1)}</div>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" data-action="contact-seller" data-id="${product.id}">Liên hệ người bán</button>
        </div>

        <div style="display:flex;gap:0.55rem;flex-wrap:wrap;padding-top:0.2rem;">
          <button type="button" class="btn btn-primary" data-action="add-cart" data-id="${product.id}" ${product.sold ? 'disabled' : ''}>
            ${product.sold ? 'Đã bán' : 'Thêm vào giỏ & Chọn Ship'}
          </button>
          <button type="button" class="btn btn-soft" id="detail-boost-btn" data-id="${product.id}">Đẩy tin (20 Điểm xanh)</button>
        </div>
      </div>
    </div>
  `;
}
