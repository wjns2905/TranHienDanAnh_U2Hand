/**
 * U2hand UI Renderers (Market, Swap, Green Points, Shop Portal & Project Hub, Modals, Drawers)
 */

import {
  CATEGORIES,
  GREEN_BINS,
  GREEN_REWARDS,
  LEADERBOARD,
  MEETUP_SPOTS,
  PROJECT_TIMELINE,
  BUDGET_COMPARISON
} from './data.js';
import { formatVND, filterAndSortProducts } from './state.js';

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
  el.innerHTML = `<span>${escapeHtml(message)}</span>`;
  stack.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    el.style.transition = 'all 180ms ease';
    setTimeout(() => el.remove(), 200);
  }, 2800);
}

export function renderCategoryStrip(state) {
  const el = document.getElementById('category-strip');
  if (!el) return;
  el.innerHTML = CATEGORIES.map((c) => {
    const active = state.filters.category === c.id ? 'is-active' : '';
    return `<button type="button" class="cat-chip ${active}" data-cat="${c.id}">${escapeHtml(c.label)}</button>`;
  }).join('');
}

export function renderMarketGrid(state) {
  const grid = document.getElementById('product-grid');
  const countEl = document.getElementById('results-count');
  if (!grid || !countEl) return;

  const list = filterAndSortProducts(state.products, state.filters);
  countEl.textContent = `Hiển thị ${list.length} / ${state.products.length} sản phẩm`;

  if (list.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <h3 style="margin:0 0 0.4rem;">Không tìm thấy sản phẩm phù hợp</h3>
        <p style="margin:0 0 1rem;">Thử nới rộng bộ lọc khu vực hoặc khoảng giá, hoặc đăng tin tìm mua nhé.</p>
        <button type="button" class="btn btn-secondary" id="reset-filters-btn">Đặt lại bộ lọc</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = list.map((item) => {
    const liked = state.wishlist.includes(item.id);
    const inCart = state.cart.some((c) => c.productId === item.id);
    const discountPct = item.originalPrice && item.price > 0
      ? Math.round((1 - item.price / item.originalPrice) * 100)
      : 0;

    return `
      <article class="product-card ${item.isBoosted ? 'is-boosted' : ''}" data-id="${item.id}">
        <div class="card-media" data-action="open-detail" data-id="${item.id}">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy">
          <div class="card-badges">
            ${item.isBoosted ? '<span class="badge badge-green">Đẩy tin Xanh</span>' : ''}
            ${item.isShop2hand ? '<span class="badge badge-info">Shop 2hand</span>' : ''}
            ${item.swapAccepted ? '<span class="badge badge-warn">Nhận đổi đồ</span>' : ''}
          </div>
          <button type="button"
                  class="wishlist-btn ${liked ? 'is-liked' : ''}"
                  data-action="toggle-wish"
                  data-id="${item.id}"
                  aria-label="Lưu tin yêu thích">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="${liked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>
        <div class="card-body">
          <div class="card-meta-top">
            <span>Mới ${item.conditionPct}%</span>
            <span>${escapeHtml(item.area)}</span>
          </div>
          <h3 class="card-title" data-action="open-detail" data-id="${item.id}">${escapeHtml(item.title)}</h3>
          <div class="card-price-row">
            <span class="card-price">${formatVND(item.price)}</span>
            ${item.originalPrice ? `<span class="card-old-price">${formatVND(item.originalPrice)}</span>` : ''}
            ${discountPct > 0 ? `<span class="badge badge-neutral">-${discountPct}%</span>` : ''}
          </div>
          <div class="card-seller">
            <span>${escapeHtml(item.seller)}</span>
            <span class="mono-num">★ ${item.rating.toFixed(1)}</span>
          </div>
          <div class="card-actions">
            <button type="button"
                    class="btn ${inCart ? 'btn-soft' : 'btn-primary'} btn-sm"
                    data-action="add-cart"
                    data-id="${item.id}">
              ${inCart ? 'Đã trong giỏ hẹn' : 'Thêm vào giỏ hẹn'}
            </button>
            <button type="button"
                    class="btn btn-secondary btn-sm"
                    data-action="open-detail"
                    data-id="${item.id}">
              Chi tiết
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

export function renderSwapView(state) {
  const listEl = document.getElementById('swap-list');
  if (!listEl) return;
  listEl.innerHTML = state.swaps.map((sw) => `
    <article class="panel-box" style="display:flex;flex-direction:column;gap:0.65rem;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
        <span class="badge badge-green">${escapeHtml(sw.status)}</span>
        <span class="mono-num" style="font-size:0.8rem;color:var(--text-muted);">Chuyển trọ: ${escapeHtml(sw.moveDate)}</span>
      </div>
      <div>
        <div style="font-size:0.78rem;color:var(--text-muted);">Đồ hiện có</div>
        <h4 style="margin:0.15rem 0 0;font-family:var(--font-display);font-size:1rem;">${escapeHtml(sw.haveItem)}</h4>
      </div>
      <div>
        <div style="font-size:0.78rem;color:var(--text-muted);">Muốn đổi lấy</div>
        <div style="font-weight:600;color:var(--accent-text);">${escapeHtml(sw.wantItem)}</div>
      </div>
      <p style="margin:0;font-size:0.86rem;color:var(--text-secondary);">${escapeHtml(sw.note)}</p>
      <div style="display:flex;justify-content:space-between;align-items:center;padding-top:0.6rem;border-top:1px solid var(--border-subtle);font-size:0.82rem;color:var(--text-secondary);">
        <span>${escapeHtml(sw.owner)} · ${escapeHtml(sw.area)}</span>
        <button type="button" class="btn btn-secondary btn-sm" data-action="propose-swap" data-id="${sw.id}">Đề nghị đổi</button>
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

  const binsEl = document.getElementById('green-bins-list');
  if (binsEl) {
    binsEl.innerHTML = GREEN_BINS.map((b) => `
      <div class="surface-card" style="padding:1rem;display:flex;flex-direction:column;gap:0.35rem;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
          <strong style="font-size:0.95rem;">${escapeHtml(b.name)}</strong>
          <span class="badge badge-green">${escapeHtml(b.code)}</span>
        </div>
        <div style="font-size:0.84rem;color:var(--text-secondary);">${escapeHtml(b.hours)}</div>
        <div class="mono-num" style="font-size:0.82rem;color:var(--accent-text);">Hôm nay đã thu gom: ${b.bottlesToday} chai nhựa</div>
      </div>
    `).join('');
  }

  const rewardsEl = document.getElementById('green-rewards-list');
  if (rewardsEl) {
    rewardsEl.innerHTML = GREEN_REWARDS.map((r) => {
      const unlocked = state.unlockedPerks.includes(r.id) && r.id === 'rw-badge';
      return `
        <div class="surface-card" style="padding:1rem;display:flex;flex-direction:column;gap:0.55rem;justify-content:space-between;">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.35rem;">
              <strong style="font-size:0.96rem;">${escapeHtml(r.title)}</strong>
              <span class="badge badge-green mono-num">${r.cost} điểm</span>
            </div>
            <p style="margin:0;font-size:0.84rem;color:var(--text-secondary);">${escapeHtml(r.desc)}</p>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;padding-top:0.4rem;">
            <span style="font-size:0.76rem;color:var(--text-muted);">${r.type === 'platform' ? 'Quyền lợi số trên nền tảng' : 'Quà hiện vật Top 5 tháng'}</span>
            <button type="button" class="btn ${unlocked ? 'btn-soft' : 'btn-primary'} btn-sm" data-action="redeem-reward" data-id="${r.id}" ${unlocked ? 'disabled' : ''}>
              ${unlocked ? 'Đang sở hữu' : 'Đổi quyền lợi'}
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  const lbEl = document.getElementById('green-leaderboard-body');
  if (lbEl) {
    lbEl.innerHTML = LEADERBOARD.map((row) => `
      <tr>
        <td class="mono-num" style="font-weight:700;">#${row.rank}</td>
        <td><strong>${escapeHtml(row.name)}</strong><div style="font-size:0.78rem;color:var(--text-muted);">${escapeHtml(row.faculty)}</div></td>
        <td class="mono-num">${row.bottles} chai</td>
        <td class="mono-num" style="font-weight:600;color:var(--accent-text);">${row.points} điểm</td>
        <td><span class="badge badge-green">${escapeHtml(row.badge)}</span></td>
      </tr>
    `).join('');
  }

  const histEl = document.getElementById('green-history-list');
  if (histEl) {
    histEl.innerHTML = state.pointHistory.slice(0, 8).map((h) => `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;padding:0.55rem 0;border-bottom:1px solid var(--border-subtle);font-size:0.86rem;">
        <div>
          <div>${escapeHtml(h.action)}</div>
          <div style="font-size:0.76rem;color:var(--text-muted);">${escapeHtml(h.time)}</div>
        </div>
        <span class="mono-num" style="font-weight:700;color:${h.delta >= 0 ? 'var(--accent-text)' : 'var(--status-warn-text)'};">
          ${h.delta >= 0 ? '+' : ''}${h.delta}đ
        </span>
      </div>
    `).join('');
  }
}

export function renderShopsAndProjectView(state) {
  const shopsEl = document.getElementById('shops-list');
  if (shopsEl) {
    shopsEl.innerHTML = state.shops.map((s) => `
      <div class="panel-box" style="display:flex;flex-direction:column;gap:0.5rem;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
          <h4 style="margin:0;font-family:var(--font-display);font-size:1.05rem;">${escapeHtml(s.name)}</h4>
          <span class="badge ${s.status.includes('Đã duyệt') ? 'badge-green' : 'badge-warn'}">${escapeHtml(s.status)}</span>
        </div>
        <div style="font-size:0.84rem;color:var(--text-secondary);">${escapeHtml(s.specialty)}</div>
        <div style="display:flex;justify-content:space-between;font-size:0.8rem;color:var(--text-muted);padding-top:0.5rem;border-top:1px solid var(--border-subtle);">
          <span>Chủ shop: ${escapeHtml(s.owner)} · ${escapeHtml(s.area)}</span>
          <span class="mono-num">${s.itemsCount} sản phẩm</span>
        </div>
      </div>
    `).join('');
  }

  const timelineEl = document.getElementById('project-timeline-body');
  if (timelineEl) {
    timelineEl.innerHTML = PROJECT_TIMELINE.map((t) => `
      <tr>
        <td class="mono-num">${t.step}</td>
        <td>${escapeHtml(t.task)}</td>
        <td class="mono-num" style="white-space:nowrap;">${escapeHtml(t.time)}</td>
        <td style="font-size:0.82rem;color:var(--text-secondary);">${escapeHtml(t.units)}</td>
      </tr>
    `).join('');
  }

  const budgetEl = document.getElementById('budget-comparison-body');
  if (budgetEl) {
    budgetEl.innerHTML = BUDGET_COMPARISON.map((b) => `
      <tr>
        <td>${escapeHtml(b.item)}</td>
        <td class="mono-num">${new Intl.NumberFormat('vi-VN').format(b.pa1)}đ</td>
        <td class="mono-num" style="font-weight:600;color:var(--accent-text);">${new Intl.NumberFormat('vi-VN').format(b.pa2)}đ</td>
        <td style="font-size:0.82rem;color:var(--text-secondary);">${escapeHtml(b.note)}</td>
      </tr>
    `).join('');
  }
}

export function renderHeaderCounters(state) {
  const cartBadge = document.getElementById('cart-count');
  const wishBadge = document.getElementById('wish-count');
  const ptsHeader = document.getElementById('header-green-points');
  const metricListing = document.getElementById('metric-listings');
  const metricBottles = document.getElementById('metric-bottles');

  if (cartBadge) cartBadge.textContent = state.cart.length;
  if (wishBadge) wishBadge.textContent = state.wishlist.length;
  if (ptsHeader) ptsHeader.textContent = `${state.greenPoints} điểm`;
  if (metricListing) metricListing.textContent = state.products.length;
  if (metricBottles) metricBottles.textContent = `${458 + state.bottlesRecycled}`;
}

export function renderCartDrawer(state, activeTab = 'cart') {
  const body = document.getElementById('drawer-body');
  if (!body) return;

  if (activeTab === 'wishlist') {
    const likedItems = state.products.filter((p) => state.wishlist.includes(p.id));
    if (likedItems.length === 0) {
      body.innerHTML = `<div class="empty-state"><p style="margin:0;">Bạn chưa lưu món đồ yêu thích nào.</p></div>`;
      return;
    }
    body.innerHTML = likedItems.map((p) => `
      <div class="surface-card" style="padding:0.75rem;display:flex;gap:0.75rem;align-items:center;margin-bottom:0.65rem;">
        <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" style="width:64px;height:52px;object-fit:cover;border-radius:8px;">
        <div style="flex:1;min-width:0;">
          <div style="font-weight:600;font-size:0.88rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(p.title)}</div>
          <div class="mono-num" style="font-size:0.84rem;color:var(--accent-text);">${formatVND(p.price)}</div>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-action="add-cart" data-id="${p.id}">Hẹn mua</button>
      </div>
    `).join('');
    return;
  }

  if (activeTab === 'orders') {
    if (state.orders.length === 0) {
      body.innerHTML = `<div class="empty-state"><p style="margin:0;">Chưa có lịch hẹn giao dịch nào. Hãy chọn món đồ và đặt lịch hẹn xem trực tiếp tại ULIS.</p></div>`;
      return;
    }
    body.innerHTML = state.orders.map((ord) => `
      <div class="surface-card" style="padding:0.9rem;margin-bottom:0.75rem;display:flex;flex-direction:column;gap:0.4rem;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong class="mono-num" style="font-size:0.85rem;">${escapeHtml(ord.id)}</strong>
          <span class="badge badge-green">${escapeHtml(ord.status)}</span>
        </div>
        <div style="font-size:0.82rem;color:var(--text-secondary);">Điểm hẹn: ${escapeHtml(ord.meetupSpot)} (${escapeHtml(ord.meetupTime)})</div>
        <div style="font-size:0.82rem;">${ord.items.map((i) => escapeHtml(i.title)).join(', ')}</div>
        <div class="mono-num" style="font-weight:700;color:var(--accent-text);">Dự kiến thỏa thuận: ${formatVND(ord.totalEstimated)}</div>
      </div>
    `).join('');
    return;
  }

  const cartItems = state.cart
    .map((c) => state.products.find((p) => p.id === c.productId))
    .filter(Boolean);

  if (cartItems.length === 0) {
    body.innerHTML = `
      <div class="empty-state">
        <p style="margin:0 0 0.5rem;"><strong>Giỏ hẹn mua đang trống</strong></p>
        <p style="margin:0;font-size:0.84rem;">Thêm món đồ cần mua để đặt lịch hẹn kiểm tra & thỏa thuận giá trực tiếp tại ULIS.</p>
      </div>
    `;
    return;
  }

  const total = cartItems.reduce((s, i) => s + i.price, 0);
  body.innerHTML = `
    <div style="display:flex;flex-direction:column;gap:0.65rem;margin-bottom:1.25rem;">
      ${cartItems.map((p) => `
        <div class="surface-card" style="padding:0.75rem;display:flex;gap:0.75rem;align-items:center;">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" style="width:64px;height:52px;object-fit:cover;border-radius:8px;">
          <div style="flex:1;min-width:0;">
            <div style="font-weight:600;font-size:0.88rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(p.title)}</div>
            <div style="font-size:0.78rem;color:var(--text-muted);">${escapeHtml(p.seller)}</div>
            <div class="mono-num" style="font-size:0.86rem;font-weight:700;color:var(--accent-text);">${formatVND(p.price)}</div>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-action="remove-cart" data-id="${p.id}" aria-label="Xóa">Xóa</button>
        </div>
      `).join('')}
    </div>

    <div class="surface-card" style="padding:1rem;background:var(--bg-subtle);margin-bottom:1rem;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.35rem;">
        <span style="font-size:0.86rem;color:var(--text-secondary);">Tổng giá tham khảo (${cartItems.length} món)</span>
        <strong class="mono-num" style="font-size:1.08rem;color:var(--accent-text);">${formatVND(total)}</strong>
      </div>
      <div style="font-size:0.76rem;color:var(--text-muted);">
        Lưu ý theo quy chế U2hand: Nền tảng kết nối 2 bên tự thỏa thuận giá và thanh toán trực tiếp khi nhận đồ, không thu phí trung gian.
      </div>
    </div>

    <form id="meetup-order-form" style="display:flex;flex-direction:column;gap:0.75rem;">
      <div class="field">
        <label for="ord-name">Họ tên sinh viên</label>
        <input id="ord-name" class="input" required placeholder="VD: Nguyễn Mai Anh">
      </div>
      <div class="field">
        <label for="ord-phone">SĐT / Zalo liên hệ</label>
        <input id="ord-phone" class="input" required placeholder="VD: 0987xxxxxx">
      </div>
      <div class="field">
        <label for="ord-spot">Điểm hẹn giao dịch an toàn tại trường</label>
        <select id="ord-spot" class="select">
          ${MEETUP_SPOTS.map((sp) => `<option value="${escapeHtml(sp)}">${escapeHtml(sp)}</option>`).join('')}
        </select>
      </div>
      <div class="field">
        <label for="ord-time">Khung giờ dự kiến</label>
        <input id="ord-time" class="input" required value="12:00 trưa mai (giờ nghỉ trưa)">
      </div>
      <div class="field">
        <label for="ord-note">Lời nhắn thỏa thuận giá / kiểm tra đồ</label>
        <textarea id="ord-note" class="textarea" placeholder="VD: Mình muốn xem kỹ đèn trước khi chốt tại sảnh A1..."></textarea>
      </div>
      <button type="submit" class="btn btn-primary">Xác nhận đặt lịch hẹn gặp</button>
    </form>
  `;
}

export function renderProductDetailModal(product) {
  const body = document.getElementById('detail-modal-body');
  if (!body || !product) return;

  body.innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1.5rem;align-items:start;">
      <div>
        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.title)}" style="width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:12px;border:1px solid var(--border-subtle);">
        <div style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-top:0.75rem;">
          <span class="badge badge-neutral">Độ mới ${product.conditionPct}%</span>
          <span class="badge badge-neutral">${escapeHtml(product.area)}</span>
          ${product.isBoosted ? '<span class="badge badge-green">Đẩy tin Xanh</span>' : ''}
          ${product.isShop2hand ? '<span class="badge badge-info">Shop 2hand Đối tác</span>' : ''}
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:0.75rem;">
        <h2 style="margin:0;font-family:var(--font-display);font-size:1.35rem;line-height:1.25;">${escapeHtml(product.title)}</h2>
        <div style="display:flex;align-items:baseline;gap:0.65rem;">
          <span class="mono-num" style="font-size:1.5rem;font-weight:700;color:var(--accent-text);">${formatVND(product.price)}</span>
          ${product.originalPrice ? `<span class="mono-num" style="font-size:0.9rem;color:var(--text-muted);text-decoration:line-through;">${formatVND(product.originalPrice)}</span>` : ''}
        </div>
        <p style="margin:0;color:var(--text-secondary);font-size:0.92rem;">${escapeHtml(product.description)}</p>
        ${product.swapAccepted ? `
          <div class="surface-card" style="padding:0.75rem;background:var(--status-warn-bg);border-color:transparent;">
            <div style="font-size:0.8rem;font-weight:600;color:var(--status-warn-text);">Hỗ trợ Trao đổi đồ khi chuyển trọ</div>
            <div style="font-size:0.85rem;margin-top:0.15rem;">Người bán nhận đổi lấy: <strong>${escapeHtml(product.swapWant || 'Đồ dùng sinh viên tương đương')}</strong></div>
          </div>
        ` : ''}
        <div class="surface-card" style="padding:0.85rem;background:var(--bg-subtle);">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div>
              <div style="font-weight:600;font-size:0.92rem;">${escapeHtml(product.seller)}</div>
              <div style="font-size:0.78rem;color:var(--accent-text);">${escapeHtml(product.sellerBadge)} · ★ ${product.rating.toFixed(1)}</div>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" id="detail-contact-btn">Nhắn Zalo / SĐT</button>
          </div>
        </div>
        <div style="font-size:0.78rem;color:var(--text-muted);line-height:1.45;">
          Miễn trừ trách nhiệm: U2hand là nền tảng kết nối sinh viên. Hai bên tự kiểm tra tình trạng món đồ và thỏa thuận giá trực tiếp tại điểm hẹn an toàn trong trường.
        </div>
        <div style="display:flex;gap:0.6rem;flex-wrap:wrap;padding-top:0.25rem;">
          <button type="button" class="btn btn-primary" data-action="add-cart" data-id="${product.id}">Thêm vào giỏ hẹn mua</button>
          <button type="button" class="btn btn-soft" id="detail-boost-btn" data-id="${product.id}">Dùng 20 Điểm xanh đẩy tin</button>
        </div>
      </div>
    </div>
  `;
}
