/**
 * U2hand Marketplace & Green Exchange Data
 */

export const CATEGORIES = [
  { id: 'all', label: 'Tất cả' },
  { id: 'textbooks', label: 'Giáo trình & Sách' },
  { id: 'appliances', label: 'Đồ gia dụng trọ' },
  { id: 'furniture', label: 'Nội thất nhỏ' },
  { id: 'fashion', label: 'Thời trang 2hand' },
  { id: 'tech', label: 'Đồ công nghệ' },
  { id: 'mobility', label: 'Xe đạp & Di chuyển' },
  { id: 'free', label: 'Góc chia sẻ 0đ' }
];

export const AREAS = [
  'Tất cả khu vực',
  'KTX Ngoại ngữ (ULIS)',
  'Xuân Thủy - Cầu Giấy',
  'Dịch Vọng Hậu',
  'Hồ Tùng Mậu',
  'Mỹ Đình'
];

export const MEETUP_SPOTS = [
  'Sảnh nhà A1 — ĐH Ngoại ngữ (ULIS)',
  'Cổng KTX Ngoại ngữ',
  'Khu tự học / Sảnh Thư viện ULIS',
  'Cổng chính 144 Xuân Thủy'
];

export const SHIPPING_PARTNERS = [
  {
    id: 'pickup',
    name: 'Hẹn gặp trực tiếp tại ULIS',
    eta: 'Linh hoạt trong ngày',
    baseFee: 0,
    tag: 'Khuyên dùng · 0đ',
    desc: 'Gặp trực tiếp tại điểm công cộng trong trường để kiểm tra đồ và chốt giao dịch.'
  },
  {
    id: 'ahamove',
    name: 'Ahamove Sinh viên (Nội khu Cầu Giấy)',
    eta: '30 – 45 phút',
    baseFee: 15000,
    tag: 'Nhận đồ cồng kềnh',
    desc: 'Phù hợp giao bàn học, quạt, nồi cơm, kệ sách quanh khu Xuân Thủy – Cầu Giấy.'
  },
  {
    id: 'grab',
    name: 'GrabExpress / BeDelivery Hỏa tốc',
    eta: '20 – 35 phút',
    baseFee: 18000,
    tag: 'Giao nhanh tức thì',
    desc: 'Tài xế lấy tận phòng trọ/KTX và giao thẳng tới người mua với định vị trực tuyến.'
  },
  {
    id: 'ghtk',
    name: 'Giao Hàng Tiết Kiệm (GHTK Liên quận)',
    eta: '1 – 2 ngày',
    baseFee: 22000,
    tag: 'Có mã vận đơn & COD',
    desc: 'Phù hợp gửi liên quận Hà Nội, hỗ trợ đồng kiểm và bảo vệ hoàn trả nếu sai mô tả.'
  }
];

export const PAYMENT_METHODS = [
  {
    id: 'escrow',
    name: 'Tạm giữ trung gian U2hand (VietQR Escrow)',
    desc: 'U2hand tạm giữ tiền an toàn và chỉ giải ngân cho người bán sau khi bạn bấm xác nhận đã nhận đúng mô tả.'
  },
  {
    id: 'cod',
    name: 'Thanh toán khi nhận hàng (COD)',
    desc: 'Kiểm tra tình trạng món đồ khi shipper giao tới hoặc tại điểm hẹn rồi mới thanh toán.'
  },
  {
    id: 'direct',
    name: 'Thỏa thuận & Chuyển khoản trực tiếp',
    desc: 'Hai bên tự trao đổi giá cuối cùng và thanh toán trực tiếp tại chỗ.'
  }
];

export const INITIAL_PRODUCTS = [
  {
    id: 'p-101',
    title: 'Combo 4 cuốn Giáo trình Tiếng Anh Học thuật & IELTS Cambridge',
    category: 'textbooks',
    price: 145000,
    originalPrice: 380000,
    conditionPct: 92,
    area: 'KTX Ngoại ngữ (ULIS)',
    seller: 'Minh Anh (QH2024)',
    sellerBadge: 'Thành viên Xanh',
    rating: 4.9,
    isShop2hand: false,
    isBoosted: true,
    swapAccepted: true,
    swapWant: 'Đèn bàn học hoặc giá sách mini',
    image: './assets/products/textbooks.jpg',
    description: 'Sách giữ gìn cẩn thận, không rách gáy, chỉ note nhẹ bằng bút chì ở 2 chương đầu. Tặng kèm tập flashcard từ vựng C1.',
    postedAt: '2026-11-28T09:00:00Z'
  },
  {
    id: 'p-102',
    title: 'Đèn bàn học chống cận cảm ứng 3 chế độ ánh sáng',
    category: 'appliances',
    price: 120000,
    originalPrice: 290000,
    conditionPct: 95,
    area: 'Xuân Thủy - Cầu Giấy',
    seller: 'Đan Anh',
    sellerBadge: 'Thành viên Xanh',
    rating: 5.0,
    isShop2hand: false,
    isBoosted: true,
    swapAccepted: true,
    swapWant: 'Ấm siêu tốc hoặc móc treo đồ',
    image: './assets/products/desk-lamp.jpg',
    description: 'Ánh sáng vàng/trắng dịu mắt, cổ đèn xoay 360 độ, dùng cổng sạc USB tiện lợi khi mang ra thư viện hoặc phòng trọ.',
    postedAt: '2026-11-29T14:20:00Z'
  },
  {
    id: 'p-103',
    title: 'Combo Áo len & Quần Denim Vintage tuyển chọn (Size M)',
    category: 'fashion',
    price: 185000,
    originalPrice: 460000,
    conditionPct: 94,
    area: 'Dịch Vọng Hậu',
    seller: 'Tiệm Góc Trọ 2hand',
    sellerBadge: 'Shop 2hand Đối tác',
    rating: 4.8,
    isShop2hand: true,
    isBoosted: true,
    swapAccepted: false,
    swapWant: '',
    image: './assets/products/fashion-combo.jpg',
    description: 'Set đồ phối sẵn đã giặt hấp sạch sẽ từ Shop 2hand đối tác ULIS. Chất len mềm không xù, form denim đứng dáng.',
    postedAt: '2026-11-30T10:15:00Z'
  },
  {
    id: 'p-104',
    title: 'Xe đạp thành phố khung nhẹ đi học quanh Xuân Thủy',
    category: 'mobility',
    price: 950000,
    originalPrice: 2400000,
    conditionPct: 86,
    area: 'KTX Ngoại ngữ (ULIS)',
    seller: 'Trần Anh',
    sellerBadge: 'Sinh viên xác thực',
    rating: 4.9,
    isShop2hand: false,
    isBoosted: false,
    swapAccepted: false,
    swapWant: '',
    image: './assets/products/bicycle.jpg',
    description: 'Phanh mới thay tháng trước, lốp còn dày, có sẵn khóa dây và baga sau. Giao xe tại cổng KTX Ngoại ngữ.',
    postedAt: '2026-11-27T16:45:00Z'
  },
  {
    id: 'p-105',
    title: 'Nồi cơm điện mini 1.2L chuẩn phòng trọ 1-2 người',
    category: 'appliances',
    price: 190000,
    originalPrice: 420000,
    conditionPct: 90,
    area: 'Hồ Tùng Mậu',
    seller: 'Kiều Anh',
    sellerBadge: 'Thành viên Xanh',
    rating: 4.8,
    isShop2hand: false,
    isBoosted: false,
    swapAccepted: true,
    swapWant: 'Kệ sách gỗ hoặc bàn gấp',
    image: './assets/products/rice-cooker.jpg',
    description: 'Lòng nồi chống dính còn nguyên vẹn, nấu nhanh 20 phút, rất tiết kiệm điện cho sinh viên ở trọ.',
    postedAt: '2026-11-28T11:30:00Z'
  },
  {
    id: 'p-106',
    title: 'Tai nghe chụp tai Bluetooth chống ồn nhẹ học Listening',
    category: 'tech',
    price: 420000,
    originalPrice: 990000,
    conditionPct: 93,
    area: 'Xuân Thủy - Cầu Giấy',
    seller: 'Ngọc Anh Trần',
    sellerBadge: 'Thành viên Xanh',
    rating: 5.0,
    isShop2hand: false,
    isBoosted: true,
    swapAccepted: true,
    swapWant: 'Bàn phím cơ nhỏ gọn',
    image: './assets/products/headphones.jpg',
    description: 'Pin dùng liên tục 20 giờ, đệm tai êm không đau tai khi luyện đề thi, kèm cáp sạc Type-C.',
    postedAt: '2026-11-30T08:00:00Z'
  },
  {
    id: 'p-107',
    title: 'Bàn học gỗ tối giản (dễ tháo lắp khi chuyển trọ)',
    category: 'furniture',
    price: 260000,
    originalPrice: 620000,
    conditionPct: 88,
    area: 'Mỹ Đình',
    seller: 'Mai Anh',
    sellerBadge: 'Thành viên Xanh',
    rating: 4.9,
    isShop2hand: false,
    isBoosted: false,
    swapAccepted: true,
    swapWant: 'Tủ nhựa mini hoặc quạt đứng',
    image: './assets/products/study-desk.jpg',
    description: 'Mặt gỗ 100x50cm chống ẩm, chân thép tháo rời gọn vừa cốp xe máy khi chuyển phòng.',
    postedAt: '2026-11-26T18:00:00Z'
  },
  {
    id: 'p-108',
    title: 'Bàn phím cơ kết nối USB/Bluetooth cho laptop sinh viên',
    category: 'tech',
    price: 340000,
    originalPrice: 780000,
    conditionPct: 91,
    area: 'Dịch Vọng Hậu',
    seller: 'Lab Cũ Giá Mềm',
    sellerBadge: 'Shop 2hand Đối tác',
    rating: 4.7,
    isShop2hand: true,
    isBoosted: false,
    swapAccepted: false,
    swapWant: '',
    image: './assets/products/keyboard.jpg',
    description: 'Switch gõ êm không làm phiền bạn cùng phòng ký túc xá, đã vệ sinh sạch keycap.',
    postedAt: '2026-11-29T19:10:00Z'
  },
  {
    id: 'p-109',
    title: 'Ấm siêu tốc Inox 1.8L đun nhanh (Combo chuyển trọ)',
    category: 'appliances',
    price: 85000,
    originalPrice: 210000,
    conditionPct: 89,
    area: 'KTX Ngoại ngữ (ULIS)',
    seller: 'Thu Hà (Khoa Nhật)',
    sellerBadge: 'Sinh viên xác thực',
    rating: 4.8,
    isShop2hand: false,
    isBoosted: false,
    swapAccepted: true,
    swapWant: 'Bộ cốc thủy tinh hoặc hộp đựng thực phẩm',
    image: './assets/products/kettle.jpg',
    description: 'Đế xoay 360 độ, tự ngắt khi sôi, đã tẩy cặn sạch sẽ.',
    postedAt: '2026-11-25T13:00:00Z'
  },
  {
    id: 'p-110',
    title: 'Kệ sách gỗ 3 tầng gọn phòng trọ',
    category: 'furniture',
    price: 165000,
    originalPrice: 390000,
    conditionPct: 90,
    area: 'Hồ Tùng Mậu',
    seller: 'Lan Phương',
    sellerBadge: 'Sinh viên xác thực',
    rating: 4.9,
    isShop2hand: false,
    isBoosted: false,
    swapAccepted: true,
    swapWant: 'Giáo trình Hàn/Trung sơ cấp',
    image: './assets/products/bookshelf.jpg',
    description: 'Chịu lực tốt, vừa khít góc học tập phòng trọ 15m2.',
    postedAt: '2026-11-27T09:50:00Z'
  },
  {
    id: 'p-111',
    title: 'Giày Sneaker Trắng Tối Giản (Size 39 - Đã vệ sinh)',
    category: 'fashion',
    price: 210000,
    originalPrice: 650000,
    conditionPct: 92,
    area: 'Xuân Thủy - Cầu Giấy',
    seller: 'Tiệm Góc Trọ 2hand',
    sellerBadge: 'Shop 2hand Đối tác',
    rating: 4.9,
    isShop2hand: true,
    isBoosted: false,
    swapAccepted: false,
    swapWant: '',
    image: './assets/products/sneakers.jpg',
    description: 'Giày form gọn dễ phối đồ đi học, đế còn rất mới, đã spa làm sạch trước khi lên kệ.',
    postedAt: '2026-11-29T12:00:00Z'
  },
  {
    id: 'p-112',
    title: 'Balo Laptop 15.6 inch chống sốc — Tặng sinh viên năm nhất',
    category: 'free',
    price: 0,
    originalPrice: 350000,
    conditionPct: 85,
    area: 'KTX Ngoại ngữ (ULIS)',
    seller: 'CLB Sống Xanh ULIS',
    sellerBadge: 'Thành viên Xanh',
    rating: 5.0,
    isShop2hand: false,
    isBoosted: true,
    swapAccepted: false,
    swapWant: '',
    image: './assets/products/backpack.jpg',
    description: 'Khóa kéo trơn tru, ngăn chống sốc dày dặn. Tặng miễn phí 0đ cho tân sinh viên cần balo đi học.',
    postedAt: '2026-12-01T07:30:00Z'
  }
];

export const INITIAL_SWAPS = [
  {
    id: 'sw-1',
    owner: 'Mai Anh (KTX B2)',
    area: 'KTX Ngoại ngữ (ULIS)',
    moveDate: '2026-12-10',
    haveItem: 'Bàn học gỗ tháo lắp + 12 móc treo',
    wantItem: 'Thùng nhựa đựng đồ có nắp hoặc nồi cơm 1.2L',
    note: 'Mình chuyển về trọ mới có sẵn bàn nên muốn đổi lấy đồ bếp/đồ đựng.',
    status: 'Đang tìm đổi'
  },
  {
    id: 'sw-2',
    owner: 'Minh Anh (Dịch Vọng)',
    area: 'Dịch Vọng Hậu',
    moveDate: '2026-12-08',
    haveItem: 'Combo 4 giáo trình IELTS + Đèn bàn chống cận',
    wantItem: 'Kệ sách 3 tầng hoặc quạt hộp',
    note: 'Có thể hẹn giao đổi tại sảnh A1 ULIS vào trưa thứ 4 hoặc thứ 6.',
    status: 'Đang tìm đổi'
  },
  {
    id: 'sw-3',
    owner: 'Kiều Anh (Hồ Tùng Mậu)',
    area: 'Hồ Tùng Mậu',
    moveDate: '2026-12-15',
    haveItem: 'Ấm siêu tốc 1.8L + Gương đứng mini',
    wantItem: 'Balo laptop hoặc giáo trình Tiếng Trung HSK 3',
    note: 'Đồ sạch sẽ đang dùng tốt, ưu tiên đổi ngang không bù tiền.',
    status: 'Đang tìm đổi'
  }
];

export const GREEN_BINS = [
  {
    id: 'bin-1',
    name: 'Điểm thu gom #1 — Sân nhà A1 ULIS',
    hours: '07:00 – 20:00 (Thứ 2 – Thứ 7)',
    status: 'Đang hoạt động',
    bottlesToday: 148,
    code: 'ULIS-A1'
  },
  {
    id: 'bin-2',
    name: 'Điểm thu gom #2 — Cổng KTX Ngoại ngữ',
    hours: '06:30 – 22:00 (Hàng ngày)',
    status: 'Đang hoạt động',
    bottlesToday: 214,
    code: 'ULIS-KTX'
  },
  {
    id: 'bin-3',
    name: 'Điểm thu gom #3 — Khu tự học & Thư viện',
    hours: '07:30 – 19:30 (Thứ 2 – Thứ 6)',
    status: 'Đang hoạt động',
    bottlesToday: 96,
    code: 'ULIS-LIB'
  }
];

export const GREEN_REWARDS = [
  {
    id: 'rw-boost',
    title: 'Đẩy tin lên đầu danh sách (24h)',
    cost: 20,
    type: 'platform',
    desc: 'Quyền lợi số trên nền tảng: đưa 1 tin đăng của bạn lên vị trí nổi bật đầu trang chợ.'
  },
  {
    id: 'rw-badge',
    title: 'Huy hiệu Thành viên Xanh',
    cost: 35,
    type: 'platform',
    desc: 'Hiển thị nhãn Thành viên Xanh xác thực trên hồ sơ và tất cả tin đăng giúp tăng độ tin cậy.'
  },
  {
    id: 'rw-shop',
    title: 'Ưu tiên hiển thị Shop 2hand / Combo chuyển trọ',
    cost: 50,
    type: 'platform',
    desc: 'Ghìm tin combo chuyển trọ hoặc gian hàng Shop 2hand lên nhóm đề xuất đầu tiên.'
  },
  {
    id: 'rw-gift',
    title: 'Quà Top Thành viên Xanh (Túi Canvas / Bình nước)',
    cost: 120,
    type: 'physical',
    desc: 'Phần quà hiện vật dành tặng Top 5 Thành viên Xanh tích cực nhất hàng tháng.'
  }
];

export const LEADERBOARD = [
  { rank: 1, name: 'Đan Anh', faculty: 'Sư phạm Anh', bottles: 142, points: 284, badge: 'Top 1 Xanh' },
  { rank: 2, name: 'Ngọc Anh Trần', faculty: 'Ngôn ngữ Nhật', bottles: 118, points: 236, badge: 'Top 2 Xanh' },
  { rank: 3, name: 'Mai Anh', faculty: 'Ngôn ngữ Hàn', bottles: 105, points: 210, badge: 'Top 3 Xanh' },
  { rank: 4, name: 'Kiều Anh', faculty: 'Ngôn ngữ Trung', bottles: 89, points: 178, badge: 'Top 4 Xanh' },
  { rank: 5, name: 'Minh Anh', faculty: 'Kinh tế - Tài chính', bottles: 74, points: 148, badge: 'Top 5 Xanh' }
];

export const INITIAL_SHOPS = [
  {
    id: 'shop-1',
    name: 'Tiệm Góc Trọ 2hand',
    owner: 'Cựu sinh viên ULIS K54',
    specialty: 'Thời trang Vintage, Áo khoác & Giày đã spa',
    area: 'Dịch Vọng Hậu',
    status: 'Đã duyệt đối tác',
    priority: true,
    itemsCount: 38
  },
  {
    id: 'shop-2',
    name: 'Lab Cũ Giá Mềm',
    owner: 'Nhóm sinh viên CNTT Cầu Giấy',
    specialty: 'Phụ kiện laptop, Đèn bàn, Bàn phím & Tai nghe test kỹ',
    area: 'Xuân Thủy - Cầu Giấy',
    status: 'Đã duyệt đối tác',
    priority: true,
    itemsCount: 24
  }
];
