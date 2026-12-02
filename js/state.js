/**
 * U2hand State & Business Logic Engine
 * Pure functions + localStorage persistence (safe for Node unit testing & browser)
 */

import {
  INITIAL_PRODUCTS,
  INITIAL_SWAPS,
  INITIAL_SHOPS,
  GREEN_REWARDS
} from './data.js';

export const STORAGE_KEY = 'u2hand_app_state_v1';

export function formatVND(amount) {
  if (amount === 0) return '0đ (Tặng)';
  return new Intl.NumberFormat('vi-VN').format(amount) + 'đ';
}

export function createDefaultState() {
  return {
    theme: 'light',
    activeView: 'market',
    filters: {
      query: '',
      category: 'all',
      area: 'Tất cả khu vực',
      maxPrice: 'all',
      swapOnly: false,
      sort: 'featured'
    },
    products: structuredClone(INITIAL_PRODUCTS),
    swaps: structuredClone(INITIAL_SWAPS),
    shops: structuredClone(INITIAL_SHOPS),
    cart: [],
    wishlist: ['p-101', 'p-106'],
    orders: [],
    greenPoints: 65,
    bottlesRecycled: 32,
    hasGreenBadge: true,
    unlockedPerks: ['rw-badge'],
    pointHistory: [
      { id: 'ph-1', time: '01/12/2026', action: 'Đổi 15 chai nhựa tại Sân A1 ULIS', delta: +30 },
      { id: 'ph-2', time: '01/12/2026', action: 'Hoàn thành khảo sát sinh viên U2hand', delta: +20 },
      { id: 'ph-3', time: '02/12/2026', action: 'Đổi 10 chai nhựa tại Cổng KTX', delta: +20 },
      { id: 'ph-4', time: '02/12/2026', action: 'Mở khóa Huy hiệu Thành viên Xanh', delta: -35 },
      { id: 'ph-5', time: '02/12/2026', action: 'Thưởng chào mừng thành viên mới', delta: +30 }
    ],
    surveys: []
  };
}

export function filterAndSortProducts(products, filters) {
  const q = (filters.query || '').trim().toLowerCase();
  const maxPriceNum = filters.maxPrice === 'all' ? Infinity : Number(filters.maxPrice);

  const list = products.filter((item) => {
    if (filters.category && filters.category !== 'all' && item.category !== filters.category) {
      return false;
    }
    if (filters.area && filters.area !== 'Tất cả khu vực' && item.area !== filters.area) {
      return false;
    }
    if (filters.swapOnly && !item.swapAccepted) {
      return false;
    }
    if (Number.isFinite(maxPriceNum) && item.price > maxPriceNum) {
      return false;
    }
    if (q) {
      const hay = `${item.title} ${item.description} ${item.area} ${item.seller} ${item.swapWant || ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const sorted = [...list];
  switch (filters.sort) {
    case 'price_asc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price_desc':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'newest':
      sorted.sort((a, b) => new Date(b.postedAt) - new Date(a.postedAt));
      break;
    case 'featured':
    default:
      sorted.sort((a, b) => {
        const scoreA = (a.isBoosted ? 4 : 0) + (a.isShop2hand ? 2 : 0) + (a.sellerBadge === 'Thành viên Xanh' ? 1 : 0);
        const scoreB = (b.isBoosted ? 4 : 0) + (b.isShop2hand ? 2 : 0) + (b.sellerBadge === 'Thành viên Xanh' ? 1 : 0);
        if (scoreB !== scoreA) return scoreB - scoreA;
        return new Date(b.postedAt) - new Date(a.postedAt);
      });
  }
  return sorted;
}

export function addToCart(state, productId) {
  const product = state.products.find((p) => p.id === productId);
  if (!product) return { ok: false, reason: 'Không tìm thấy sản phẩm' };
  if (state.cart.some((c) => c.productId === productId)) {
    return { ok: false, reason: 'Sản phẩm đã có trong giỏ hẹn mua' };
  }
  state.cart.push({
    productId,
    addedAt: new Date().toISOString()
  });
  return { ok: true, product };
}

export function removeFromCart(state, productId) {
  state.cart = state.cart.filter((c) => c.productId !== productId);
}

export function toggleWishlist(state, productId) {
  if (state.wishlist.includes(productId)) {
    state.wishlist = state.wishlist.filter((id) => id !== productId);
    return false;
  }
  state.wishlist.push(productId);
  return true;
}

export function createMeetupOrder(state, { buyerName, phone, meetupSpot, meetupTime, note }) {
  if (state.cart.length === 0) {
    return { ok: false, reason: 'Giỏ hẹn mua đang trống' };
  }
  const items = state.cart
    .map((c) => state.products.find((p) => p.id === c.productId))
    .filter(Boolean);

  const totalEstimated = items.reduce((sum, p) => sum + p.price, 0);
  const order = {
    id: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
    createdAt: new Date().toLocaleString('vi-VN'),
    buyerName,
    phone,
    meetupSpot,
    meetupTime,
    note,
    items: items.map((i) => ({ id: i.id, title: i.title, price: i.price, seller: i.seller })),
    totalEstimated,
    status: 'Đã đặt lịch hẹn trực tiếp'
  };
  state.orders.unshift(order);
  state.cart = [];
  return { ok: true, order };
}

export function recycleBottles(state, bottleCount, binName) {
  const count = Number(bottleCount);
  if (!Number.isFinite(count) || count <= 0) {
    return { ok: false, reason: 'Số lượng chai nhựa phải lớn hơn 0' };
  }
  const earned = count * 2;
  state.bottlesRecycled += count;
  state.greenPoints += earned;
  state.pointHistory.unshift({
    id: 'ph-' + Date.now(),
    time: new Date().toLocaleDateString('vi-VN'),
    action: `Đổi ${count} chai nhựa tại ${binName}`,
    delta: +earned
  });
  return { ok: true, earned };
}

export function redeemGreenReward(state, rewardId, targetProductId = null) {
  const reward = GREEN_REWARDS.find((r) => r.id === rewardId);
  if (!reward) return { ok: false, reason: 'Quyền lợi không tồn tại' };
  if (state.greenPoints < reward.cost) {
    return { ok: false, reason: `Bạn cần thêm ${reward.cost - state.greenPoints} Điểm xanh` };
  }

  if (rewardId === 'rw-boost') {
    const target = state.products.find((p) => p.id === targetProductId) || state.products[0];
    if (!target) return { ok: false, reason: 'Chưa có tin đăng nào để đẩy tin' };
    target.isBoosted = true;
  } else if (rewardId === 'rw-badge') {
    state.hasGreenBadge = true;
  }

  state.greenPoints -= reward.cost;
  if (!state.unlockedPerks.includes(rewardId)) {
    state.unlockedPerks.push(rewardId);
  }
  state.pointHistory.unshift({
    id: 'ph-' + Date.now(),
    time: new Date().toLocaleDateString('vi-VN'),
    action: `Đổi quyền lợi: ${reward.title}`,
    delta: -reward.cost
  });
  return { ok: true, reward };
}

export function publishProduct(state, payload) {
  const newItem = {
    id: 'p-' + Date.now(),
    title: payload.title.trim(),
    category: payload.category,
    price: Number(payload.price) || 0,
    originalPrice: Number(payload.originalPrice) || null,
    conditionPct: Number(payload.conditionPct) || 90,
    area: payload.area,
    seller: payload.seller.trim() || 'Sinh viên ULIS',
    sellerBadge: state.hasGreenBadge ? 'Thành viên Xanh' : 'Sinh viên xác thực',
    rating: 5.0,
    isShop2hand: false,
    isBoosted: Boolean(payload.boostWithPoints && state.greenPoints >= 20),
    swapAccepted: Boolean(payload.swapAccepted),
    swapWant: (payload.swapWant || '').trim(),
    image: payload.image || './assets/products/textbooks.jpg',
    description: payload.description.trim(),
    postedAt: new Date().toISOString()
  };

  if (payload.boostWithPoints) {
    if (state.greenPoints < 20) {
      return { ok: false, reason: 'Không đủ 20 Điểm xanh để đẩy tin ngay' };
    }
    state.greenPoints -= 20;
    state.pointHistory.unshift({
      id: 'ph-' + Date.now(),
      time: new Date().toLocaleDateString('vi-VN'),
      action: `Đẩy tin khi đăng: ${newItem.title.slice(0, 28)}...`,
      delta: -20
    });
  }

  state.products.unshift(newItem);
  return { ok: true, item: newItem };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    return { ...createDefaultState(), ...parsed };
  } catch {
    return createDefaultState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota issues cleanly
  }
}
