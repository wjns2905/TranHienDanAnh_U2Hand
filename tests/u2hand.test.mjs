import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createDefaultState,
  filterAndSortProducts,
  addToCart,
  removeFromCart,
  toggleWishlist,
  createMeetupOrder,
  recycleBottles,
  redeemGreenReward,
  publishProduct
} from '../js/state.js';

test('filterAndSortProducts filters by category, maxPrice, swapOnly, and query', () => {
  const state = createDefaultState();
  const res = filterAndSortProducts(state.products, {
    query: 'ielts',
    category: 'textbooks',
    area: 'Tất cả khu vực',
    maxPrice: '200000',
    swapOnly: true,
    sort: 'featured'
  });
  assert.equal(res.length, 1);
  assert.equal(res[0].id, 'p-101');
});

test('cart and meetup order lifecycle preserves zero-fee platform flow', () => {
  const state = createDefaultState();
  const addRes = addToCart(state, 'p-102');
  assert.equal(addRes.ok, true);
  assert.equal(state.cart.length, 1);

  const dupRes = addToCart(state, 'p-102');
  assert.equal(dupRes.ok, false);

  const ordRes = createMeetupOrder(state, {
    buyerName: 'Mai Anh',
    phone: '0987123456',
    meetupSpot: 'Sảnh nhà A1 — ĐH Ngoại ngữ (ULIS)',
    meetupTime: '12:00 trưa',
    note: 'Kiểm tra đèn'
  });
  assert.equal(ordRes.ok, true);
  assert.equal(state.cart.length, 0);
  assert.equal(state.orders.length, 1);
  assert.equal(ordRes.order.totalEstimated, 120000);
});

test('green bottle recycling adds points and redeems platform boost without touching price', () => {
  const state = createDefaultState();
  const initialPts = state.greenPoints;
  const rec = recycleBottles(state, 10, 'Điểm thu gom #1');
  assert.equal(rec.ok, true);
  assert.equal(rec.earned, 20);
  assert.equal(state.greenPoints, initialPts + 20);

  const target = state.products.find((p) => !p.isBoosted);
  assert.ok(target);
  const red = redeemGreenReward(state, 'rw-boost', target.id);
  assert.equal(red.ok, true);
  assert.equal(target.isBoosted, true);
});

test('publishProduct creates listing and optional green-point boost', () => {
  const state = createDefaultState();
  const beforeCount = state.products.length;
  const res = publishProduct(state, {
    title: 'Quạt cây mini phòng trọ',
    category: 'appliances',
    price: 150000,
    originalPrice: 320000,
    conditionPct: 90,
    area: 'Xuân Thủy - Cầu Giấy',
    seller: 'Ngọc Anh',
    description: 'Chạy êm 3 tốc độ',
    swapAccepted: true,
    swapWant: 'Kệ sách',
    boostWithPoints: true
  });
  assert.equal(res.ok, true);
  assert.equal(state.products.length, beforeCount + 1);
  assert.equal(res.item.isBoosted, true);
  assert.equal(state.greenPoints, 45);
});

test('wishlist and removeFromCart toggle cleanly', () => {
  const state = createDefaultState();
  const added = toggleWishlist(state, 'p-104');
  assert.equal(added, true);
  const removed = toggleWishlist(state, 'p-104');
  assert.equal(removed, false);

  addToCart(state, 'p-104');
  removeFromCart(state, 'p-104');
  assert.equal(state.cart.length, 0);
});
