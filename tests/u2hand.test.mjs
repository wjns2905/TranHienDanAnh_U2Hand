import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TESTER_ACCOUNT,
  createDefaultState,
  calculateShippingFee,
  filterAndSortProducts,
  addToCart,
  removeFromCart,
  toggleWishlist,
  toggleCompare,
  sendSellerMessage,
  createIntermediaryOrder,
  advanceOrderStep,
  openOrderDispute,
  rateOrder,
  recycleBottles,
  redeemGreenReward,
  publishProduct,
  registerAccount,
  loginAccount,
  logoutAccount,
  addFeedback
} from '../js/state.js';

test('filterAndSortProducts filters by category, condition, shippable, and query', () => {
  const state = createDefaultState();
  const res = filterAndSortProducts(state.products, {
    query: 'ielts',
    category: 'textbooks',
    area: 'Tất cả khu vực',
    maxPrice: '200000',
    minCondition: 90,
    swapOnly: true,
    shippableOnly: true,
    sort: 'featured'
  });
  assert.equal(res.length, 1);
  assert.equal(res[0].id, 'p-101');
});

test('shipping partner fee calculation handles pickup vs courier distance', () => {
  assert.equal(calculateShippingFee('pickup', 'Mỹ Đình', 2), 0);
  assert.equal(calculateShippingFee('ahamove', 'KTX Ngoại ngữ (ULIS)', 1), 15000);
  assert.equal(calculateShippingFee('ahamove', 'Mỹ Đình', 2), 22000);
});

test('intermediary escrow order lifecycle: checkout, advance, dispute, and rating', () => {
  const state = createDefaultState();
  const addRes = addToCart(state, 'p-102');
  assert.equal(addRes.ok, true);

  const ordRes = createIntermediaryOrder(state, {
    buyerName: 'Mai Anh',
    phone: '0987123456',
    deliveryMode: 'ahamove',
    destination: 'KTX B2 Xuân Thủy',
    area: 'Xuân Thủy - Cầu Giấy',
    paymentMethod: 'escrow'
  });
  assert.equal(ordRes.ok, true);
  assert.equal(state.cart.length, 0);
  assert.equal(ordRes.order.shippingFee, 15000);
  assert.equal(ordRes.order.totalAmount, 135000);

  advanceOrderStep(state, ordRes.order.id);
  assert.equal(ordRes.order.stepIndex, 1);

  openOrderDispute(state, ordRes.order.id, 'Hỏng công tắc');
  assert.ok(ordRes.order.escrowState.includes('Khiếu nại'));

  rateOrder(state, ordRes.order.id, 5);
  assert.equal(ordRes.order.ratingGiven, 5);
  assert.equal(ordRes.order.stepIndex, 3);
});

test('negotiation chat and compare enforce max 3 items', () => {
  const state = createDefaultState();
  const msg = sendSellerMessage(state, 'p-101', 'Bớt 15k nhé bạn?');
  assert.equal(msg.ok, true);
  assert.equal(state.chats['p-101'].length, 3);

  assert.equal(toggleCompare(state, 'p-101').ok, true);
  assert.equal(toggleCompare(state, 'p-102').ok, true);
  assert.equal(toggleCompare(state, 'p-103').ok, true);
  assert.equal(toggleCompare(state, 'p-104').ok, false);
});

test('green bottle recycling and listing publish work consistently', () => {
  const state = createDefaultState();
  const rec = recycleBottles(state, 10, 'Sân A1');
  assert.equal(rec.earned, 20);

  const pub = publishProduct(state, {
    title: 'Quạt cây mini',
    category: 'appliances',
    price: 150000,
    conditionPct: 92,
    area: 'Xuân Thủy - Cầu Giấy',
    seller: 'Ngọc Anh',
    description: 'Chạy êm',
    boostWithPoints: true
  });
  assert.equal(pub.ok, true);
  assert.equal(pub.item.isBoosted, true);

  toggleWishlist(state, 'p-104');
  addToCart(state, 'p-104');
  removeFromCart(state, 'p-104');
  assert.equal(state.cart.length, 0);
});

test('account registration, feedback submission, and sellerType/ugreen filters work', () => {
  const state = createDefaultState();
  const reg = registerAccount(state, {
    fullName: 'Trần Mai Anh',
    email: 'maianh@ulis.vnu.edu.vn',
    major: 'NN&VH Hàn Quốc',
    role: 'Cả hai'
  });
  assert.equal(reg.ok, true);
  assert.equal(reg.account.verifiedUlis, true);

  const beforePts = state.greenPoints;
  const fb = addFeedback(state, {
    name: 'Nguyễn Thu Hà',
    faculty: 'NN&VH Anh',
    quote: 'Giao diện rất dễ thao tác trên điện thoại.'
  });
  assert.equal(fb.ok, true);
  assert.equal(state.greenPoints, beforePts + 10);
  assert.equal(state.feedbacks[0].name, 'Nguyễn Thu Hà');

  const shopsOnly = filterAndSortProducts(state.products, { sellerType: 'shop', ugreenOnly: true });
  assert.ok(shopsOnly.length >= 2);
  assert.ok(shopsOnly.every((p) => p.isShop2hand && p.ugreenEligible));
});

test('catalog has 500+ unique non-duplicate student secondhand products across all 5 categories', () => {
  const state = createDefaultState();
  assert.ok(state.products.length >= 515);
  const ids = new Set(state.products.map((p) => p.id));
  const titles = new Set(state.products.map((p) => p.title.toLowerCase()));
  const images = new Set(state.products.map((p) => p.image));
  assert.equal(ids.size, state.products.length);
  assert.equal(titles.size, state.products.length);
  // 15 initial items share 10 local assets + 500 added items each have a unique online photo
  assert.ok(images.size >= 510);

  for (const cat of ['textbooks', 'fashion', 'appliances', 'study', 'tech']) {
    const count = state.products.filter((p) => p.category === cat).length;
    assert.ok(count >= 100, `Category ${cat} expected >= 100 items, got ${count}`);
  }
});

test('tester login, custom registration login, password check, and logout work', () => {
  const state = createDefaultState();
  assert.equal(state.account, null);

  // Wrong password rejected
  const bad = loginAccount(state, { email: TESTER_ACCOUNT.email, password: 'wrong' });
  assert.equal(bad.ok, false);
  assert.equal(state.account, null);

  // 1-click Tester demo login
  const testerRes = loginAccount(state, { email: TESTER_ACCOUNT.email, password: TESTER_ACCOUNT.password });
  assert.equal(testerRes.ok, true);
  assert.equal(state.account.isTester, true);
  assert.equal(state.account.verifiedUlis, true);

  // Logout
  logoutAccount(state);
  assert.equal(state.account, null);

  // Register custom account, logout, then login again with its credentials
  const reg = registerAccount(state, {
    fullName: 'Trần Minh Anh',
    email: 'minhanh@ulis.vnu.edu.vn',
    major: 'NN&VH Đức',
    password: 'secret123',
    role: 'Người bán'
  });
  assert.equal(reg.ok, true);
  assert.equal(state.account.fullName, 'Trần Minh Anh');

  logoutAccount(state);
  assert.equal(state.account, null);

  const loginCustom = loginAccount(state, { email: 'minhanh@ulis.vnu.edu.vn', password: 'secret123' });
  assert.equal(loginCustom.ok, true);
  assert.equal(state.account.major, 'NN&VH Đức');
});
