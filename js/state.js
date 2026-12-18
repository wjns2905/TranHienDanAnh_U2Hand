/**
 * U2hand Marketplace State, Account, UGREEN, Community & Intermediary Escrow Logic
 */

import {
  INITIAL_PRODUCTS,
  INITIAL_SWAPS,
  INITIAL_SHOPS,
  INITIAL_FEEDBACKS,
  GREEN_REWARDS,
  SHIPPING_PARTNERS
} from './data.js?v=11';

export const STORAGE_KEY = 'u2hand_app_state_v4';

export const TESTER_ACCOUNT = {
  fullName: 'Trần Mai Anh (Tester Demo)',
  dob: '2006-05-15',
  gender: 'Nữ',
  major: 'NN&VH Anh',
  address: 'KTX Ngoại ngữ, Số 2 Phạm Văn Đồng',
  phone: '0971208207',
  email: 'tester@ulis.vnu.edu.vn',
  password: 'u2hand2026',
  role: 'Cả hai',
  verifiedUlis: true,
  isTester: true
};

export function formatVND(amount) {
  if (amount === 0) return '0đ (Tặng)';
  return new Intl.NumberFormat('vi-VN').format(amount) + 'đ';
}

export function calculateShippingFee(partnerId, area = 'KTX Ngoại ngữ (ULIS)', itemCount = 1) {
  const partner = SHIPPING_PARTNERS.find((s) => s.id === partnerId) || SHIPPING_PARTNERS[0];
  if (partner.baseFee === 0) return 0;
  const farArea = area === 'Mỹ Đình' || area === 'Hồ Tùng Mậu' ? 4000 : 0;
  const extraItems = Math.max(0, itemCount - 1) * 3000;
  return partner.baseFee + farArea + extraItems;
}

export function createDefaultState() {
  return {
    theme: 'light',
    activeView: 'home',
    account: null,
    accounts: [{ ...TESTER_ACCOUNT, createdAt: '2026-12-01T08:00:00Z' }],
    filters: {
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
    },
    products: structuredClone(INITIAL_PRODUCTS).map((p) => ({
      ...p,
      shippable: p.id !== 'p-104',
      sold: false,
      isMine: false
    })),
    swaps: structuredClone(INITIAL_SWAPS),
    shops: structuredClone(INITIAL_SHOPS),
    feedbacks: structuredClone(INITIAL_FEEDBACKS),
    joinedEvents: [],
    coOrganizeRequests: [],
    cart: [],
    wishlist: ['p-113', 'p-101'],
    compareIds: [],
    recentlyViewed: ['p-113', 'p-102'],
    chats: {},
    orders: [
      {
        id: 'U2H-842190',
        trackingCode: 'GHTK-ULIS-8421',
        createdAt: '09/12/2026, 15:20',
        buyerName: 'Mai Anh',
        phone: '0987***412',
        deliveryMode: 'ahamove',
        deliveryName: 'Ahamove Sinh viên (Nội khu Cầu Giấy)',
        destination: 'Phòng 304 KTX B2, Xuân Thủy',
        paymentMethod: 'escrow',
        paymentName: 'Tạm giữ trung gian U2hand (VietQR Escrow)',
        itemsSubtotal: 120000,
        shippingFee: 15000,
        totalAmount: 135000,
        escrowState: 'Đang tạm giữ an toàn',
        stepIndex: 2,
        disputeReason: '',
        ratingGiven: 0,
        items: [{ id: 'p-102', title: 'Đèn bàn học chống cận cảm ứng 3 chế độ ánh sáng (Bản sạc USB)', price: 120000, seller: 'Đan Anh' }]
      }
    ],
    greenPoints: 65,
    bottlesRecycled: 32,
    hasGreenBadge: true,
    unlockedPerks: ['rw-badge'],
    pointHistory: [
      { id: 'ph-1', time: '08/12/2026', action: 'Đổi 15 chai nhựa tại Trạm A1 ULIS', delta: +30 },
      { id: 'ph-2', time: '08/12/2026', action: 'Hoàn thành góp ý trải nghiệm U2hand', delta: +20 },
      { id: 'ph-3', time: '09/12/2026', action: 'Đổi 10 chai nhựa tại Cổng KTX', delta: +20 },
      { id: 'ph-4', time: '09/12/2026', action: 'Mở khóa Huy hiệu Thành viên Xanh', delta: -35 },
      { id: 'ph-5', time: '09/12/2026', action: 'Thưởng chào mừng thành viên mới', delta: +30 }
    ],
    surveys: []
  };
}

export function filterAndSortProducts(products, filters) {
  const q = (filters.query || '').trim().toLowerCase();
  const maxPriceNum = filters.maxPrice === 'all' ? Infinity : Number(filters.maxPrice);
  const minCond = Number(filters.minCondition || 0);
  const sellerType = filters.sellerType || 'all';

  const list = products.filter((item) => {
    if (filters.category && filters.category !== 'all' && item.category !== filters.category) return false;
    if (filters.area && filters.area !== 'Tất cả khu vực' && item.area !== filters.area) return false;
    if (sellerType === 'student' && item.isShop2hand) return false;
    if (sellerType === 'shop' && !item.isShop2hand) return false;
    if (filters.swapOnly && !item.swapAccepted) return false;
    if (filters.shopOnly && !item.isShop2hand) return false;
    if (filters.shippableOnly && !item.shippable) return false;
    if (filters.ugreenOnly && !item.ugreenEligible) return false;
    if (item.conditionPct < minCond) return false;
    if (Number.isFinite(maxPriceNum) && item.price > maxPriceNum) return false;
    if (q) {
      const hay = `${item.title} ${item.description} ${item.area} ${item.seller} ${item.swapWant || ''} ${item.ugreenNote || ''}`.toLowerCase();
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
        if (Boolean(a.sold) !== Boolean(b.sold)) return a.sold ? 1 : -1;
        const scoreA = (a.isBoosted ? 4 : 0) + (a.isShop2hand ? 2 : 0) + (a.sellerBadge === 'Thành viên Xanh' ? 1 : 0);
        const scoreB = (b.isBoosted ? 4 : 0) + (b.isShop2hand ? 2 : 0) + (b.sellerBadge === 'Thành viên Xanh' ? 1 : 0);
        if (scoreB !== scoreA) return scoreB - scoreA;
        return new Date(b.postedAt) - new Date(a.postedAt);
      });
  }
  return sorted;
}

export function registerAccount(state, payload) {
  const fullName = (payload.fullName || '').trim();
  const email = (payload.email || '').trim();
  const password = payload.password !== undefined ? String(payload.password) : TESTER_ACCOUNT.password;
  if (!fullName || !email) {
    return { ok: false, reason: 'Vui lòng nhập đầy đủ họ tên và email.' };
  }
  if (payload.password !== undefined && password.length < 6) {
    return { ok: false, reason: 'Mật khẩu cần tối thiểu 6 ký tự.' };
  }
  const newAccount = {
    fullName,
    dob: payload.dob || '',
    gender: payload.gender || 'Nữ',
    major: (payload.major || '').trim(),
    address: (payload.address || '').trim(),
    phone: (payload.phone || '').trim(),
    email,
    password,
    role: payload.role || 'Cả hai',
    verifiedUlis: email.toLowerCase().includes('ulis') || email.toLowerCase().includes('vnu') || Boolean(payload.msv),
    isTester: false,
    createdAt: new Date().toISOString()
  };
  if (!Array.isArray(state.accounts)) {
    state.accounts = [{ ...TESTER_ACCOUNT, createdAt: '2026-12-01T08:00:00Z' }];
  }
  const idx = state.accounts.findIndex((a) => a.email.toLowerCase() === email.toLowerCase());
  if (idx >= 0) {
    state.accounts[idx] = newAccount;
  } else {
    state.accounts.unshift(newAccount);
  }
  state.account = newAccount;
  return { ok: true, account: state.account };
}

export function loginAccount(state, payload = {}) {
  const email = (payload.email || '').trim().toLowerCase();
  const password = String(payload.password ?? '');
  if (!email) {
    return { ok: false, reason: 'Vui lòng nhập email để đăng nhập.' };
  }
  const list = Array.isArray(state.accounts) && state.accounts.length > 0
    ? state.accounts
    : [{ ...TESTER_ACCOUNT, createdAt: '2026-12-01T08:00:00Z' }];

  let found = list.find((a) => a.email.toLowerCase() === email);
  if (!found && email === TESTER_ACCOUNT.email.toLowerCase()) {
    found = { ...TESTER_ACCOUNT, createdAt: '2026-12-01T08:00:00Z' };
  }
  if (!found) {
    return { ok: false, reason: 'Email chưa được đăng ký. Hãy chuyển sang tab Đăng ký hoặc dùng tài khoản Tester.' };
  }
  if (found.password && password !== found.password) {
    return { ok: false, reason: 'Mật khẩu chưa đúng (Tài khoản Tester demo: u2hand2026).' };
  }
  state.account = { ...found };
  return { ok: true, account: state.account };
}

export function logoutAccount(state) {
  state.account = null;
  return { ok: true };
}

export function addToCart(state, productId) {
  const product = state.products.find((p) => p.id === productId);
  if (!product) return { ok: false, reason: 'Không tìm thấy sản phẩm' };
  if (product.sold) return { ok: false, reason: 'Món đồ này đã được bán' };
  if (state.cart.some((c) => c.productId === productId)) {
    return { ok: false, reason: 'Sản phẩm đã có trong giỏ hàng' };
  }
  state.cart.push({ productId, addedAt: new Date().toISOString() });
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

export function toggleCompare(state, productId) {
  if (state.compareIds.includes(productId)) {
    state.compareIds = state.compareIds.filter((id) => id !== productId);
    return { ok: true, added: false };
  }
  if (state.compareIds.length >= 3) {
    return { ok: false, reason: 'Chỉ so sánh tối đa 3 sản phẩm cùng lúc' };
  }
  state.compareIds.push(productId);
  return { ok: true, added: true };
}

export function trackRecentlyViewed(state, productId) {
  state.recentlyViewed = [productId, ...state.recentlyViewed.filter((id) => id !== productId)].slice(0, 4);
}

export function sendSellerMessage(state, productId, text) {
  const clean = (text || '').trim();
  if (!clean) return { ok: false };
  const product = state.products.find((p) => p.id === productId);
  if (!product) return { ok: false };

  if (!state.chats[productId]) {
    state.chats[productId] = [
      { sender: 'seller', text: `Chào bạn, mình là ${product.seller}. Bạn cần xem thêm ảnh thật hay thương lượng giá thì nhắn mình nhé!`, time: 'Đang hoạt động' }
    ];
  }
  state.chats[productId].push({ sender: 'buyer', text: clean, time: 'Vừa xong' });

  let reply = `Chào bạn, "${product.title}" vẫn còn nhé! Bạn có thể chọn giao dịch trực tiếp tại ${product.area} hoặc đặt ship qua Ahamove/GHTK ngay trên U2hand.`;
  const lower = clean.toLowerCase();
  if (lower.includes('bớt') || lower.includes('giảm') || lower.includes('trả')) {
    const dealPrice = Math.max(0, product.price - 15000);
    reply = `Mình có thể bớt nhẹ giao lưu sinh viên còn ${formatVND(dealPrice)} nếu bạn chốt sớm hôm nay nhé!`;
  } else if (lower.includes('ship') || lower.includes('giao')) {
    reply = product.shippable
      ? 'Món này mình hỗ trợ đóng gói giao qua Ahamove hoặc GHTK, bạn cứ đặt qua trung gian U2hand để được bảo vệ kiểm hàng 24h.'
      : 'Món kích thước lớn nên ưu tiên gặp trực tiếp tại ULIS để bạn kiểm tra tận nơi cho yên tâm nhé.';
  }
  state.chats[productId].push({ sender: 'seller', text: reply, time: 'Vừa xong' });
  return { ok: true };
}

export function createIntermediaryOrder(state, {
  buyerName,
  phone,
  deliveryMode = 'pickup',
  destination,
  area = 'KTX Ngoại ngữ (ULIS)',
  paymentMethod = 'escrow',
  note = ''
}) {
  if (state.cart.length === 0) return { ok: false, reason: 'Giỏ hàng đang trống' };
  const items = state.cart.map((c) => state.products.find((p) => p.id === c.productId)).filter(Boolean);
  const itemsSubtotal = items.reduce((s, p) => s + p.price, 0);
  const partner = SHIPPING_PARTNERS.find((sp) => sp.id === deliveryMode) || SHIPPING_PARTNERS[0];
  const shippingFee = calculateShippingFee(partner.id, area, items.length);
  const totalAmount = itemsSubtotal + shippingFee;

  const paymentLabels = {
    escrow: 'Tạm giữ trung gian U2hand (VietQR Escrow)',
    cod: 'Thanh toán khi nhận hàng (COD)',
    direct: 'Thỏa thuận & Chuyển khoản trực tiếp'
  };

  const order = {
    id: 'U2H-' + Math.floor(100000 + Math.random() * 900000),
    trackingCode: deliveryMode === 'pickup' ? 'MEET-' + Math.floor(1000 + Math.random() * 9000) : `${deliveryMode.toUpperCase()}-${Math.floor(10000 + Math.random() * 90000)}`,
    createdAt: new Date().toLocaleString('vi-VN'),
    buyerName: buyerName.trim(),
    phone: phone.trim(),
    deliveryMode: partner.id,
    deliveryName: partner.name,
    destination: destination.trim(),
    paymentMethod,
    paymentName: paymentLabels[paymentMethod] || paymentLabels.escrow,
    note: note.trim(),
    itemsSubtotal,
    shippingFee,
    totalAmount,
    escrowState: paymentMethod === 'escrow' ? 'Đang tạm giữ an toàn (Bảo vệ 24h)' : 'Thanh toán khi nhận / gặp mặt',
    stepIndex: 0,
    disputeReason: '',
    ratingGiven: 0,
    items: items.map((i) => ({ id: i.id, title: i.title, price: i.price, seller: i.seller }))
  };

  state.orders.unshift(order);
  state.cart = [];
  return { ok: true, order };
}

export function advanceOrderStep(state, orderId) {
  const ord = state.orders.find((o) => o.id === orderId);
  if (!ord) return { ok: false };
  if (ord.stepIndex < 3) ord.stepIndex += 1;
  if (ord.stepIndex === 3) {
    ord.escrowState = 'Đã giải ngân cho người bán';
  }
  return { ok: true, order: ord };
}

export function openOrderDispute(state, orderId, reason) {
  const ord = state.orders.find((o) => o.id === orderId);
  if (!ord) return { ok: false };
  ord.escrowState = 'Đang tạm khóa hoàn tiền (Khiếu nại)';
  ord.disputeReason = (reason || 'Sản phẩm không đúng mô tả').trim();
  return { ok: true, order: ord };
}

export function rateOrder(state, orderId, stars) {
  const ord = state.orders.find((o) => o.id === orderId);
  if (!ord) return { ok: false };
  ord.ratingGiven = Number(stars) || 5;
  ord.stepIndex = 3;
  ord.escrowState = 'Hoàn tất & Đã đánh giá';
  return { ok: true, order: ord };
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
    action: `Đổi ${count} chai lọ tại ${binName}`,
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
  if (!state.unlockedPerks.includes(rewardId)) state.unlockedPerks.push(rewardId);
  state.pointHistory.unshift({
    id: 'ph-' + Date.now(),
    time: new Date().toLocaleDateString('vi-VN'),
    action: `Đổi quyền lợi: ${reward.title}`,
    delta: -reward.cost
  });
  return { ok: true, reward };
}

export function publishProduct(state, payload) {
  const isShop = payload.sellerRole === 'shop';
  const newItem = {
    id: 'p-' + Date.now(),
    title: payload.title.trim(),
    category: payload.category,
    price: Number(payload.price) || 0,
    originalPrice: Number(payload.originalPrice) || null,
    conditionPct: Number(payload.conditionPct) || 90,
    conditionLabel: payload.conditionLabel || `Mới ${Number(payload.conditionPct) || 90}%`,
    area: payload.area,
    seller: payload.seller.trim() || 'Sinh viên ULIS',
    sellerBadge: isShop ? 'Shop 2nd-hand đối tác' : (state.hasGreenBadge ? 'Thành viên Xanh' : 'Sinh viên ULIS'),
    sellerContact: (payload.contact || 'Liên hệ qua U2hand').trim(),
    rating: 5.0,
    isShop2hand: isShop,
    isBoosted: Boolean(payload.boostWithPoints && state.greenPoints >= 20),
    swapAccepted: Boolean(payload.swapAccepted),
    swapWant: (payload.swapWant || '').trim(),
    ugreenEligible: Boolean(payload.ugreenEligible),
    ugreenNote: payload.ugreenEligible ? 'Áp dụng giảm giá bằng điểm UGREEN' : 'Không áp dụng điểm UGREEN',
    shippable: payload.shippable !== false,
    sold: false,
    isMine: true,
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

export function toggleProductSold(state, productId) {
  const p = state.products.find((x) => x.id === productId);
  if (!p) return false;
  p.sold = !p.sold;
  return p.sold;
}

export function addFeedback(state, payload) {
  const name = (payload.name || '').trim();
  const faculty = (payload.faculty || 'Sinh viên ULIS').trim();
  const quote = (payload.quote || '').trim();
  if (!name || !quote) return { ok: false, reason: 'Vui lòng nhập họ tên và nội dung phản hồi.' };
  const entry = {
    id: 'fb-' + Date.now(),
    name,
    faculty,
    avatar: null,
    quote
  };
  state.feedbacks.unshift(entry);
  state.greenPoints += 10;
  state.pointHistory.unshift({
    id: 'ph-' + Date.now(),
    time: new Date().toLocaleDateString('vi-VN'),
    action: 'Đóng góp phản hồi cộng đồng U2hand',
    delta: +10
  });
  return { ok: true, entry };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    const merged = { ...createDefaultState(), ...parsed };
    if (!Array.isArray(merged.accounts) || !merged.accounts.some((a) => a.email?.toLowerCase() === TESTER_ACCOUNT.email)) {
      merged.accounts = [{ ...TESTER_ACCOUNT, createdAt: '2026-12-01T08:00:00Z' }, ...(Array.isArray(merged.accounts) ? merged.accounts : [])];
    }
    return merged;
  } catch {
    return createDefaultState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota limits
  }
}
