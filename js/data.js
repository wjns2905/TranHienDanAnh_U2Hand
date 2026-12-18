import { EXTRA_PRODUCTS } from './catalog-500.js?v=9';

/**
 * U2hand Marketplace, UGREEN, Community, Feedback & Team Data
 * Đồng bộ theo tài liệu Nhóm 15 ULIS & Video giới thiệu dự án
 */

export const CATEGORIES = [
  { id: 'all', label: 'Tất cả' },
  { id: 'textbooks', label: 'Sách & Giáo trình' },
  { id: 'fashion', label: 'Quần áo & Phụ kiện' },
  { id: 'appliances', label: 'Đồ dùng sinh hoạt' },
  { id: 'study', label: 'Thiết bị học tập' },
  { id: 'tech', label: 'Đồ điện tử & Khác' }
];

export const AREAS = [
  'Tất cả khu vực',
  'KTX Ngoại ngữ (ULIS)',
  'Cổng chính ULIS – Số 2 Phạm Văn Đồng',
  'Tòa A2 / Thư viện ULIS',
  'Ngõ 215 Trần Quốc Hoàn',
  'Xuân Thủy - Cầu Giấy',
  'Dịch Vọng Hậu',
  'Hồ Tùng Mậu',
  'Mỹ Đình'
];

export const MEETUP_SPOTS = [
  'Cổng chính ULIS — Số 2 Phạm Văn Đồng',
  'Sảnh nhà A1 / Tòa A2 — ULIS',
  'Cổng KTX Ngoại ngữ',
  'Khu vực Bồ Câu / Thư viện ULIS'
];

export const SHIPPING_PARTNERS = [
  {
    id: 'pickup',
    name: 'Hẹn gặp trực tiếp tại ULIS',
    eta: 'Linh hoạt trong ngày',
    baseFee: 0,
    tag: 'Khuyên dùng · 0đ',
    desc: 'Gặp trực tiếp tại khuôn viên ULIS để kiểm tra đồ và chốt giao dịch an toàn.'
  },
  {
    id: 'ahamove',
    name: 'Ahamove Sinh viên (Nội khu Cầu Giấy)',
    eta: '30 – 45 phút',
    baseFee: 15000,
    tag: 'Nhận đồ cồng kềnh',
    desc: 'Phù hợp giao bàn học, quạt, nồi cơm, kệ sách quanh khu Phạm Văn Đồng – Xuân Thủy – Cầu Giấy.'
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
    id: 'p-113',
    title: 'Giáo trình Tiếng Đức Schritte International Neu A1.1 + Sách bài tập',
    category: 'textbooks',
    price: 85000,
    originalPrice: 180000,
    conditionPct: 95,
    conditionLabel: 'Mới 95% – Có ghi chú bút chì sạch sẽ',
    area: 'Cổng chính ULIS – Số 2 Phạm Văn Đồng',
    seller: 'Nguyễn Thu Hà',
    sellerBadge: 'Sinh viên ULIS',
    sellerContact: 'facebook.com/u2hand.ulis · 0971208207',
    rating: 4.9,
    isShop2hand: false,
    isBoosted: true,
    swapAccepted: true,
    swapWant: 'Giáo trình Tiếng Anh B1 hoặc từ điển',
    ugreenEligible: true,
    ugreenNote: 'Giảm thêm 10.000đ khi đổi 20 điểm UGREEN',
    image: './assets/products/textbooks.jpg',
    description: 'Sách bản in đẹp, không rách gáy, tặng kèm file nghe và bộ từ vựng tổng hợp cuối kỳ.',
    postedAt: '2026-12-09T09:30:00Z'
  },
  {
    id: 'p-114',
    title: 'Áo khoác Blazer dáng rộng phong cách Hàn Quốc (Size M)',
    category: 'fashion',
    price: 135000,
    originalPrice: 320000,
    conditionPct: 98,
    conditionLabel: 'Mới 98% – Đã giặt hấp thơm tho',
    area: 'Ngõ 215 Trần Quốc Hoàn',
    seller: 'Tiệm Tái Chế Nhà Gấu',
    sellerBadge: 'Shop 2nd-hand đối tác',
    sellerContact: 'facebook.com/tiemnhagau · Ship nội khu Cầu Giấy',
    rating: 4.9,
    isShop2hand: true,
    isBoosted: true,
    swapAccepted: false,
    swapWant: '',
    ugreenEligible: true,
    ugreenNote: 'Áp dụng voucher UGREEN',
    image: './assets/products/fashion-combo.jpg',
    description: 'Chất vải dày dặn, đứng form, phù hợp mặc đi học, thuyết trình hoặc tham gia sự kiện CLB.',
    postedAt: '2026-12-09T08:15:00Z'
  },
  {
    id: 'p-115',
    title: 'Đèn bàn học chống cận cảm ứng 3 chế độ sáng (Pass gấp)',
    category: 'appliances',
    price: 65000,
    originalPrice: 190000,
    conditionPct: 90,
    conditionLabel: 'Dùng tốt 90% – Pass gấp do chuyển trọ',
    area: 'KTX Ngoại ngữ (ULIS)',
    seller: 'Lê Minh Quân',
    sellerBadge: 'Sinh viên ULIS',
    sellerContact: 'Zalo 0971208207 · Cổng sau ULIS',
    rating: 4.8,
    isShop2hand: false,
    isBoosted: false,
    swapAccepted: true,
    swapWant: 'Kệ sách nhỏ hoặc hộp đựng đồ',
    ugreenEligible: false,
    ugreenNote: 'Không áp dụng điểm UGREEN',
    image: './assets/products/desk-lamp.jpg',
    description: 'Đèn hoạt động ổn định, gập gọn dễ mang về quê hoặc chuyển phòng, kèm dây sạc đầy đủ.',
    postedAt: '2026-12-08T19:00:00Z'
  },
  {
    id: 'p-116',
    title: 'Máy tính cầm tay Casio FX-580VN X chính hãng',
    category: 'study',
    price: 290000,
    originalPrice: 580000,
    conditionPct: 92,
    conditionLabel: 'Mới 92% – Còn tem chống giả, phím bấm nhạy',
    area: 'Tòa A2 / Thư viện ULIS',
    seller: 'Phạm Khánh Linh',
    sellerBadge: 'Sinh viên ULIS',
    sellerContact: 'Tòa A2 ĐH Ngoại ngữ · Messenger',
    rating: 5.0,
    isShop2hand: false,
    isBoosted: true,
    swapAccepted: false,
    swapWant: '',
    ugreenEligible: true,
    ugreenNote: 'Giảm thêm 15.000đ khi đổi 30 điểm UGREEN',
    image: './assets/products/keyboard.jpg',
    description: 'Dùng xong học phần xác suất thống kê nên pass lại cho bạn nào cần, tặng kèm nắp bảo vệ.',
    postedAt: '2026-12-08T14:30:00Z'
  },
  {
    id: 'p-117',
    title: 'Combo 3 cuốn Từ điển Nhật – Việt & Sổ tay Kanji N4–N3',
    category: 'textbooks',
    price: 95000,
    originalPrice: 240000,
    conditionPct: 90,
    conditionLabel: 'Mới 90% – Bìa bọc nilon cẩn thận',
    area: 'Tòa A2 / Thư viện ULIS',
    seller: 'Trần Bảo Ngọc',
    sellerBadge: 'Sinh viên ULIS',
    sellerContact: 'Khu vực Bồ Câu ULIS / Thư viện',
    rating: 4.9,
    isShop2hand: false,
    isBoosted: false,
    swapAccepted: true,
    swapWant: 'Giáo trình JLPT N2 hoặc sổ tay ghi chép',
    ugreenEligible: true,
    ugreenNote: 'Áp dụng voucher UGREEN',
    image: './assets/products/textbooks.jpg',
    description: 'Trọn bộ hỗ trợ tra cứu nhanh khi học dịch và luyện thi JLPT, không mất trang.',
    postedAt: '2026-12-07T16:40:00Z'
  },
  {
    id: 'p-101',
    title: 'Combo 4 cuốn Giáo trình Tiếng Anh Học thuật & IELTS Cambridge',
    category: 'textbooks',
    price: 145000,
    originalPrice: 380000,
    conditionPct: 92,
    conditionLabel: 'Mới 92% – Note nhẹ bút chì 2 chương đầu',
    area: 'KTX Ngoại ngữ (ULIS)',
    seller: 'Minh Anh (QH2024)',
    sellerBadge: 'Thành viên Xanh',
    sellerContact: 'KTX Ngoại ngữ · Sảnh A1 ULIS',
    rating: 4.9,
    isShop2hand: false,
    isBoosted: true,
    swapAccepted: true,
    swapWant: 'Đèn bàn học hoặc giá sách mini',
    ugreenEligible: true,
    ugreenNote: 'Áp dụng voucher UGREEN',
    image: './assets/products/textbooks.jpg',
    description: 'Sách giữ gìn cẩn thận, không rách gáy, chỉ note nhẹ bằng bút chì ở 2 chương đầu. Tặng kèm tập flashcard từ vựng C1.',
    postedAt: '2026-12-06T09:00:00Z'
  },
  {
    id: 'p-102',
    title: 'Đèn bàn học chống cận cảm ứng 3 chế độ ánh sáng (Bản sạc USB)',
    category: 'appliances',
    price: 120000,
    originalPrice: 290000,
    conditionPct: 95,
    conditionLabel: 'Mới 95% – Kèm dây sạc USB',
    area: 'Xuân Thủy - Cầu Giấy',
    seller: 'Đan Anh',
    sellerBadge: 'Thành viên Xanh',
    sellerContact: '0971208207 · Xuân Thủy',
    rating: 5.0,
    isShop2hand: false,
    isBoosted: true,
    swapAccepted: true,
    swapWant: 'Ấm siêu tốc hoặc móc treo đồ',
    ugreenEligible: true,
    ugreenNote: 'Áp dụng voucher UGREEN',
    image: './assets/products/desk-lamp.jpg',
    description: 'Ánh sáng vàng/trắng dịu mắt, cổ đèn xoay 360 độ, dùng cổng sạc USB tiện lợi khi mang ra thư viện hoặc phòng trọ.',
    postedAt: '2026-12-05T14:20:00Z'
  },
  {
    id: 'p-105',
    title: 'Nồi cơm điện mini 1.2L chuẩn phòng trọ 1-2 người',
    category: 'appliances',
    price: 190000,
    originalPrice: 420000,
    conditionPct: 90,
    conditionLabel: 'Dùng tốt 90% – Lòng nồi nguyên vẹn',
    area: 'Hồ Tùng Mậu',
    seller: 'Kiều Anh',
    sellerBadge: 'Thành viên Xanh',
    sellerContact: 'Hồ Tùng Mậu · Ship Ahamove',
    rating: 4.8,
    isShop2hand: false,
    isBoosted: false,
    swapAccepted: true,
    swapWant: 'Kệ sách gỗ hoặc bàn gấp',
    ugreenEligible: false,
    ugreenNote: 'Không áp dụng điểm UGREEN',
    image: './assets/products/rice-cooker.jpg',
    description: 'Lòng nồi chống dính còn nguyên vẹn, nấu nhanh 20 phút, rất tiết kiệm điện cho sinh viên ở trọ.',
    postedAt: '2026-12-04T11:30:00Z'
  },
  {
    id: 'p-106',
    title: 'Tai nghe chụp tai Bluetooth chống ồn nhẹ học Listening',
    category: 'tech',
    price: 420000,
    originalPrice: 990000,
    conditionPct: 93,
    conditionLabel: 'Mới 93% – Pin 20h, kèm cáp Type-C',
    area: 'Xuân Thủy - Cầu Giấy',
    seller: 'Ngọc Anh Trần',
    sellerBadge: 'Thành viên Xanh',
    sellerContact: 'Xuân Thủy · Sảnh A1 ULIS',
    rating: 5.0,
    isShop2hand: false,
    isBoosted: true,
    swapAccepted: true,
    swapWant: 'Bàn phím cơ nhỏ gọn',
    ugreenEligible: true,
    ugreenNote: 'Áp dụng voucher UGREEN',
    image: './assets/products/headphones.jpg',
    description: 'Pin dùng liên tục 20 giờ, đệm tai êm không đau tai khi luyện đề thi, kèm cáp sạc Type-C.',
    postedAt: '2026-12-04T08:00:00Z'
  },
  {
    id: 'p-107',
    title: 'Bàn học gỗ tối giản (dễ tháo lắp khi chuyển trọ)',
    category: 'study',
    price: 260000,
    originalPrice: 620000,
    conditionPct: 88,
    conditionLabel: 'Cần pass gấp / Chuyển trọ',
    area: 'Mỹ Đình',
    seller: 'Mai Anh',
    sellerBadge: 'Thành viên Xanh',
    sellerContact: 'Mỹ Đình · Giao lưu tại trường',
    rating: 4.9,
    isShop2hand: false,
    isBoosted: false,
    swapAccepted: true,
    swapWant: 'Tủ nhựa mini hoặc quạt đứng',
    ugreenEligible: false,
    ugreenNote: 'Không áp dụng điểm UGREEN',
    image: './assets/products/study-desk.jpg',
    description: 'Mặt gỗ 100x50cm chống ẩm, chân thép tháo rời gọn vừa cốp xe máy khi chuyển phòng.',
    postedAt: '2026-12-03T18:00:00Z'
  },
  {
    id: 'p-110',
    title: 'Kệ sách gỗ 3 tầng gọn phòng trọ',
    category: 'study',
    price: 165000,
    originalPrice: 390000,
    conditionPct: 90,
    conditionLabel: 'Dùng tốt 90% – Chịu lực tốt',
    area: 'Hồ Tùng Mậu',
    seller: 'Lan Phương',
    sellerBadge: 'Sinh viên ULIS',
    sellerContact: 'Hồ Tùng Mậu · Ship nội khu',
    rating: 4.9,
    isShop2hand: false,
    isBoosted: false,
    swapAccepted: true,
    swapWant: 'Giáo trình Hàn/Trung sơ cấp',
    ugreenEligible: true,
    ugreenNote: 'Áp dụng voucher UGREEN',
    image: './assets/products/bookshelf.jpg',
    description: 'Chịu lực tốt, vừa khít góc học tập phòng trọ 15m2.',
    postedAt: '2026-12-02T09:50:00Z'
  },
  {
    id: 'p-111',
    title: 'Giày Sneaker Trắng Tối Giản (Size 39 - Đã vệ sinh)',
    category: 'fashion',
    price: 210000,
    originalPrice: 650000,
    conditionPct: 92,
    conditionLabel: 'Mới 92% – Đã spa sạch sẽ',
    area: 'Xuân Thủy - Cầu Giấy',
    seller: 'Tiệm Góc Trọ 2hand',
    sellerBadge: 'Shop 2nd-hand đối tác',
    sellerContact: 'Xuân Thủy · Shop đối tác ULIS',
    rating: 4.9,
    isShop2hand: true,
    isBoosted: false,
    swapAccepted: false,
    swapWant: '',
    ugreenEligible: true,
    ugreenNote: 'Áp dụng voucher UGREEN',
    image: './assets/products/sneakers.jpg',
    description: 'Giày form gọn dễ phối đồ đi học, đế còn rất mới, đã spa làm sạch trước khi lên kệ.',
    postedAt: '2026-12-01T12:00:00Z'
  },
  {
    id: 'p-109',
    title: 'Ấm siêu tốc Inox 1.8L đun nhanh (Combo chuyển trọ)',
    category: 'appliances',
    price: 85000,
    originalPrice: 210000,
    conditionPct: 89,
    conditionLabel: 'Cần pass gấp / Chuyển trọ',
    area: 'KTX Ngoại ngữ (ULIS)',
    seller: 'Thu Hà (Khoa Nhật)',
    sellerBadge: 'Sinh viên ULIS',
    sellerContact: 'KTX Ngoại ngữ',
    rating: 4.8,
    isShop2hand: false,
    isBoosted: false,
    swapAccepted: true,
    swapWant: 'Bộ cốc thủy tinh hoặc hộp đựng thực phẩm',
    ugreenEligible: false,
    ugreenNote: 'Không áp dụng điểm UGREEN',
    image: './assets/products/kettle.jpg',
    description: 'Đế xoay 360 độ, tự ngắt khi sôi, đã tẩy cặn sạch sẽ.',
    postedAt: '2026-11-30T13:00:00Z'
  },
  {
    id: 'p-112',
    title: 'Balo Laptop 15.6 inch chống sốc — Tặng sinh viên năm nhất',
    category: 'tech',
    price: 0,
    originalPrice: 350000,
    conditionPct: 85,
    conditionLabel: 'Góc chia sẻ 0đ · Tặng sinh viên',
    area: 'KTX Ngoại ngữ (ULIS)',
    seller: 'CLB Ngoại ngữ Xanh ULIS',
    sellerBadge: 'Thành viên Xanh',
    sellerContact: 'Sảnh A1 ULIS',
    rating: 5.0,
    isShop2hand: false,
    isBoosted: true,
    swapAccepted: false,
    swapWant: '',
    ugreenEligible: true,
    ugreenNote: 'Ưu tiên Thành viên Xanh',
    image: './assets/products/backpack.jpg',
    description: 'Khóa kéo trơn tru, ngăn chống sốc dày dặn. Tặng miễn phí 0đ cho tân sinh viên cần balo đi học.',
    postedAt: '2026-12-01T07:30:00Z'
  },
  {
    id: 'p-104',
    title: 'Xe đạp thành phố khung nhẹ đi học quanh Xuân Thủy',
    category: 'appliances',
    price: 950000,
    originalPrice: 2400000,
    conditionPct: 86,
    conditionLabel: 'Dùng tốt 86% – Hẹn kiểm tra trực tiếp',
    area: 'KTX Ngoại ngữ (ULIS)',
    seller: 'Trần Anh',
    sellerBadge: 'Sinh viên ULIS',
    sellerContact: 'Cổng KTX Ngoại ngữ',
    rating: 4.9,
    isShop2hand: false,
    isBoosted: false,
    swapAccepted: false,
    swapWant: '',
    ugreenEligible: false,
    ugreenNote: 'Không áp dụng điểm UGREEN',
    image: './assets/products/bicycle.jpg',
    description: 'Phanh mới thay tháng trước, lốp còn dày, có sẵn khóa dây và baga sau. Giao xe tại cổng KTX Ngoại ngữ.',
    postedAt: '2026-11-29T16:45:00Z'
  },
  ...EXTRA_PRODUCTS
];

export const INITIAL_SWAPS = [
  {
    id: 'sw-1',
    owner: 'Mai Anh (KTX B2)',
    area: 'KTX Ngoại ngữ (ULIS)',
    moveDate: '2026-12-15',
    haveItem: 'Bàn học gỗ tháo lắp + 12 móc treo',
    wantItem: 'Thùng nhựa đựng đồ có nắp hoặc nồi cơm 1.2L',
    note: 'Mình chuyển về trọ mới có sẵn bàn nên muốn đổi lấy đồ bếp/đồ đựng.',
    status: 'Đang tìm đổi'
  },
  {
    id: 'sw-2',
    owner: 'Minh Anh (Dịch Vọng)',
    area: 'Dịch Vọng Hậu',
    moveDate: '2026-12-14',
    haveItem: 'Combo 4 giáo trình IELTS + Đèn bàn chống cận',
    wantItem: 'Kệ sách 3 tầng hoặc quạt hộp',
    note: 'Có thể hẹn giao đổi tại sảnh A1 ULIS vào trưa thứ 4 hoặc thứ 6.',
    status: 'Đang tìm đổi'
  },
  {
    id: 'sw-3',
    owner: 'Kiều Anh (Hồ Tùng Mậu)',
    area: 'Hồ Tùng Mậu',
    moveDate: '2026-12-18',
    haveItem: 'Ấm siêu tốc 1.8L + Gương đứng mini',
    wantItem: 'Balo laptop hoặc giáo trình Tiếng Trung HSK 3',
    note: 'Đồ sạch sẽ đang dùng tốt, ưu tiên đổi ngang không bù tiền.',
    status: 'Đang tìm đổi'
  }
];

export const GREEN_BINS = [
  {
    id: 'bin-1',
    name: 'Trạm UGREEN #1 — Sảnh nhà A1 ULIS',
    hours: 'Thứ 6 hàng tuần (08:00 – 17:00) & Thứ Tư Xanh',
    status: 'Có mái che · Đang hoạt động',
    bottlesToday: 148,
    code: 'ULIS-A1'
  },
  {
    id: 'bin-2',
    name: 'Trạm UGREEN #2 — Cổng KTX Ngoại ngữ',
    hours: '07:00 – 20:00 (Thứ 2 – Thứ 7)',
    status: 'Có mái che · Đang hoạt động',
    bottlesToday: 214,
    code: 'ULIS-KTX'
  },
  {
    id: 'bin-3',
    name: 'Trạm UGREEN #3 — Khu tự học & Thư viện ULIS',
    hours: '08:00 – 17:00 (Thứ 6 & Ngày hội xanh)',
    status: 'Có mái che · Đang hoạt động',
    bottlesToday: 96,
    code: 'ULIS-LIB'
  }
];

export const UGREEN_BASE_STATS = {
  bottlesCollected: 15420,
  pointsRedeemed: 78500,
  participants: 1250
};

export const GREEN_REWARDS = [
  {
    id: 'rw-boost',
    title: 'Đẩy tin lên đầu danh sách (24h)',
    cost: 20,
    type: 'platform',
    desc: 'Quyền lợi số trên nền tảng: đưa 1 tin đăng của bạn lên vị trí nổi bật đầu trang Marketplace.'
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
    title: 'Voucher ưu đãi mua sắm trên U2hand (-15k)',
    cost: 50,
    type: 'platform',
    desc: 'Áp dụng cho sản phẩm gắn nhãn Ưu đãi UGREEN từ sinh viên ULIS & Shop 2nd-hand đối tác.'
  },
  {
    id: 'rw-gift',
    title: 'Quà xanh ULIS (Túi Canvas / Bình nước)',
    cost: 120,
    type: 'physical',
    desc: 'Phần quà hiện vật thân thiện với môi trường dành tặng Top Thành viên Xanh tích cực hàng tháng.'
  }
];

export const LEADERBOARD = [
  { rank: 1, name: 'Đan Anh', faculty: 'NN&VH Hàn Quốc', bottles: 142, points: 284, badge: 'Top 1 Xanh' },
  { rank: 2, name: 'Ngọc Anh Trần', faculty: 'NN&VH Anh', bottles: 118, points: 236, badge: 'Top 2 Xanh' },
  { rank: 3, name: 'Mai Anh', faculty: 'NN&VH Anh', bottles: 105, points: 210, badge: 'Top 3 Xanh' },
  { rank: 4, name: 'Kiều Anh', faculty: 'NN&VH Anh', bottles: 89, points: 178, badge: 'Top 4 Xanh' },
  { rank: 5, name: 'Minh Anh', faculty: 'NN&VH Đức', bottles: 74, points: 148, badge: 'Top 5 Xanh' }
];

export const INITIAL_SHOPS = [
  {
    id: 'shop-0',
    name: 'Tiệm Tái Chế Nhà Gấu',
    owner: 'Cộng đồng 2hand Cầu Giấy',
    specialty: 'Áo khoác Blazer, thời trang Hàn Quốc & phụ kiện đã giặt hấp',
    area: 'Ngõ 215 Trần Quốc Hoàn',
    status: 'Đã duyệt đối tác',
    priority: true,
    itemsCount: 42
  },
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

export const COMMUNITY_EVENTS = [
  {
    id: 'ev-1',
    badge: 'Đang diễn ra',
    badgeTone: 'eco',
    title: 'Chiến dịch “Chai nhựa tái sinh, hành trình kết nối” & Ngày hội “Thứ Tư Xanh”',
    partner: 'Đoàn Thanh niên – Hội Sinh viên ULIS & Liên chi đoàn các Khoa',
    schedule: 'Thứ Tư Xanh hàng tuần · Các điểm tập kết khuôn viên ULIS',
    image: './assets/products/backpack.jpg',
    highlights: [
      'Cơ chế quy đổi kép: Vừa nhận điểm UGREEN đổi voucher/quà tặng trên web, vừa tích lũy xét Giấy chứng nhận.',
      'Thi đua cấp Khoa/Chi đoàn với Bảng xếp hạng số lượng chai lọ thu gom trực tiếp trên U2hand.'
    ]
  },
  {
    id: 'ev-2',
    badge: 'Dự kiến tháng 12',
    badgeTone: 'warn',
    title: 'Ngày hội trao đổi đồ cũ (U2HAND Exchange Fair)',
    partner: 'Ban tổ chức U2HAND & Cộng đồng sinh viên ULIS',
    schedule: 'Định kỳ cuối học kỳ (Tháng 5 & Tháng 12) · Sảnh không gian học tập chung / Sảnh B2 ULIS',
    image: './assets/products/fashion-combo.jpg',
    highlights: [
      'Không gian giao lưu offline trao đổi trực tiếp (đồ-đổi-đồ) hoặc đổi bằng điểm xanh UGREEN.',
      'Kiểm định phân loại minh bạch kèm Minigame “Vòng quay xanh”, booth Tarot/Henna và đồ handmade tái chế.'
    ]
  },
  {
    id: 'ev-3',
    badge: 'Sắp diễn ra',
    badgeTone: 'info',
    title: 'Tuần lễ thanh lý sách giáo trình & tài liệu học tập (ULIS Book Pass Week)',
    partner: 'Mạng lưới sinh viên các Khoa Ngoại ngữ ULIS',
    schedule: '2 tuần đầu học kỳ mới (Tháng 9 & Tháng 2) · Sảnh A1 & Thư viện ULIS',
    image: './assets/products/textbooks.jpg',
    highlights: [
      'Hỗ trợ tân sinh viên tiếp cận giáo trình, tài liệu ôn thi ngoại ngữ với giá tiết kiệm hoặc 0 đồng.',
      'Đặt thùng quyên góp sách cũ tặng sinh viên có hoàn cảnh khó khăn và tủ sách thiện nguyện.'
    ]
  },
  {
    id: 'ev-4',
    badge: 'Hàng tháng',
    badgeTone: 'eco',
    title: 'Chương trình “Đổi đồ cũ lấy cây xanh” & Workshop Tái chế',
    partner: 'Đồng tổ chức cùng CLB Ngoại ngữ Xanh (ULIS)',
    schedule: 'Sự kiện hàng tháng · Hưởng ứng Ngày Trái Đất & Tháng Thanh niên',
    image: './assets/products/bookshelf.jpg',
    highlights: [
      'Mang chai lọ, sách báo cũ hoặc đồ dùng không sử dụng đến gian hàng U2HAND để đổi chậu sen đá, cây để bàn.',
      'Workshop hướng dẫn sinh viên tự tay làm phụ kiện và chậu cây từ vật liệu tái chế.'
    ]
  }
];

export const INITIAL_FEEDBACKS = [
  {
    id: 'fb-1',
    name: 'Lành Phúc Trọng',
    faculty: 'NN&VH Hàn Quốc',
    avatar: './assets/feedback/fb-01-trong.jpg',
    quote: 'Mình thường dùng điện thoại để truy cập web nên mong giao diện được tối ưu trên điện thoại hơn. Các nút tìm kiếm, đăng sản phẩm và nhắn tin nên được bố trí dễ nhìn, dễ thao tác. Nếu phải phóng to hoặc kéo ngang nhiều thì sẽ khá bất tiện.'
  },
  {
    id: 'fb-2',
    name: 'Nguyễn Thị Thu Ngân',
    faculty: 'NN&VH Anh',
    avatar: './assets/feedback/fb-02-thungan.jpg',
    quote: 'Mình thấy web khá hữu ích vì sinh viên ULIS thường phải mua nhiều giáo trình, sách tham khảo và tài liệu học tập. Nếu có thể mua lại sách từ các anh chị khóa trước với giá rẻ hơn thì rất tiết kiệm. Mình mong web có thêm bộ lọc theo ngành học, ngôn ngữ và năm học để tìm tài liệu nhanh hơn.'
  },
  {
    id: 'fb-3',
    name: 'Phạm Lê Anh Thư',
    faculty: 'NN&VH Hàn Quốc',
    avatar: './assets/feedback/fb-03-anhthu.jpg',
    quote: 'Mình thích ý tưởng này vì có khá nhiều quần áo còn mới nhưng không còn sử dụng đến. Thay vì đăng bài trên Facebook cá nhân hoặc các hội nhóm, mình có thể đăng bán ngay trên web. Tuy nhiên, mình muốn có thêm mục phân loại quần áo theo size, phong cách và tình trạng sản phẩm.'
  },
  {
    id: 'fb-4',
    name: 'Nguyễn Kim Ngân',
    faculty: 'NN&VH Nhật Bản',
    avatar: './assets/feedback/fb-04-kimngan.jpg',
    quote: 'Mình thấy giao diện khá dễ sử dụng, không mất quá nhiều thời gian để tìm kiếm sản phẩm. Đặc biệt, việc tập trung riêng vào sinh viên ULIS giúp mình cảm thấy người mua và người bán có cùng môi trường học tập nên dễ trao đổi hơn. Mình nghĩ nên có thêm đánh giá người bán để tăng độ tin tưởng.'
  },
  {
    id: 'fb-5',
    name: 'Nguyễn Thị Thu',
    faculty: 'NN&VH Nga',
    avatar: './assets/feedback/fb-05-thu.jpg',
    quote: 'Mình khá quan tâm đến việc người bán có thực sự là sinh viên ULIS hay không. Mình nghĩ nên có tính năng đăng nhập bằng email sinh viên hoặc xác minh tài khoản để hạn chế người ngoài trường và các tài khoản giả mạo.'
  },
  {
    id: 'fb-6',
    name: 'Nguyễn Thùy Dương',
    faculty: 'NN&VH Anh',
    avatar: './assets/feedback/fb-06-thuyduong.jpg',
    quote: 'Mình thấy web có thể giúp sinh viên giải quyết vấn đề đồ dùng không còn cần thiết nhưng vẫn còn giá trị sử dụng. Tuy nhiên, mình muốn có chức năng chỉnh sửa hoặc ẩn bài đăng khi sản phẩm đã bán để tránh trường hợp người mua liên hệ nhưng sản phẩm không còn.'
  },
  {
    id: 'fb-7',
    name: 'Nguyễn Trần Khánh Chi',
    faculty: 'NN&VH Anh',
    avatar: './assets/feedback/fb-07-khanhchi.jpg',
    quote: 'Mình thường dùng điện thoại để truy cập web nên mong giao diện được tối ưu trên điện thoại hơn. Các nút tìm kiếm, đăng sản phẩm và nhắn tin nên được bố trí dễ nhìn, dễ thao tác. Nếu phải phóng to hoặc kéo ngang nhiều thì sẽ khá bất tiện.'
  },
  {
    id: 'fb-8',
    name: 'Lê Thị Khánh Huyền',
    faculty: 'NN&VH Anh',
    avatar: './assets/feedback/fb-08-khanhhuyen.jpg',
    quote: 'Lúc đầu mình hơi mất thời gian để tìm hiểu cách đăng bán sản phẩm. Mình nghĩ web nên có hướng dẫn ngắn về cách đăng bài, thêm ảnh, mô tả sản phẩm và cách liên hệ với người mua. Nếu thao tác đơn giản hơn thì sẽ thu hút nhiều sinh viên sử dụng hơn.'
  },
  {
    id: 'fb-9',
    name: 'Vũ Phương Linh',
    faculty: 'NN&VH Pháp',
    avatar: './assets/feedback/fb-09-phuonglinh.jpg',
    quote: 'Mình khá thích việc có thể tìm được những món đồ có giá rẻ hơn so với mua mới. Tuy nhiên, mình muốn người bán ghi rõ giá gốc và giá thanh lý để dễ so sánh. Ngoài ra, nên có bộ lọc theo khoảng giá để phù hợp với ngân sách sinh viên.'
  },
  {
    id: 'fb-10',
    name: 'Hà Minh Phương',
    faculty: 'NN&VH Trung Quốc',
    avatar: './assets/feedback/fb-10-minhphuong.jpg',
    quote: 'Mình nghĩ mua đồ cũ online có một vấn đề là không biết sản phẩm thực tế có giống hình ảnh hay không. Web nên yêu cầu người bán đăng ảnh thật, mô tả rõ tình trạng sản phẩm như mới, đã qua sử dụng hoặc có lỗi nhỏ. Như vậy người mua sẽ yên tâm hơn.'
  }
];

export const TEAM_MEMBERS = [
  {
    id: 'tm-1',
    name: 'Trần Hiền Đan Anh',
    role: 'Trưởng nhóm',
    msv: '25042351',
    faculty: 'NN&VH Hàn Quốc',
    avatar: './assets/team/team-dan-anh.jpg',
    initials: 'ĐA'
  },
  {
    id: 'tm-2',
    name: 'Trần Mai Anh',
    role: 'Thành viên Nhóm 15',
    msv: '25040458',
    faculty: 'NN&VH Anh',
    avatar: './assets/team/team-mai-anh.jpg',
    initials: 'MA'
  },
  {
    id: 'tm-3',
    name: 'Trần Minh Anh',
    role: 'Thành viên Nhóm 15',
    msv: '23041222',
    faculty: 'NN&VH Đức',
    avatar: './assets/team/team-minh-anh.jpg',
    initials: 'MA'
  },
  {
    id: 'tm-4',
    name: 'Trần Ngọc Anh',
    role: 'Thành viên Nhóm 15',
    msv: '25040459',
    faculty: 'NN&VH Anh',
    avatar: './assets/team/team-tran-ngoc-anh.jpg',
    initials: 'NA'
  },
  {
    id: 'tm-5',
    name: 'Trần Nguyễn Kiều Anh',
    role: 'Thành viên Nhóm 15',
    msv: '25040460',
    faculty: 'NN&VH Anh',
    avatar: './assets/team/team-kieu-anh.jpg',
    initials: 'KA'
  },
  {
    id: 'tm-6',
    name: 'Trần Nguyễn Trâm Anh',
    role: 'Thành viên Nhóm 15',
    msv: '25040461',
    faculty: 'NN&VH Anh',
    avatar: './assets/team/team-tram-anh.jpg',
    initials: 'TA'
  },
  {
    id: 'tm-7',
    name: 'Trần Thị Ngọc Anh',
    role: 'Thành viên Nhóm 15',
    msv: '25042352',
    faculty: 'NN&VH Hàn Quốc',
    avatar: './assets/team/team-thi-ngoc-anh.jpg',
    initials: 'NA'
  }
];

export const CONTACT_INFO = {
  phoneDisplay: '0971 208 207',
  phoneRaw: '0971208207',
  phoneOwner: 'Trần Hiền Đan Anh — Trưởng nhóm',
  email: 'trandananh9@gmail.com',
  facebookLabel: 'U2hand for Ulisers',
  facebookUrl: 'https://www.facebook.com/share/1AHx5CJNBa/',
  tiktokLabel: '@u2hand.ulis',
  tiktokUrl: 'http://www.tiktok.com/@u2hand.ulis'
};
