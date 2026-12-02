# U2hand — Chợ đồ cũ sinh viên & Đổi chai nhựa tích Điểm xanh

Nền tảng thương mại điện tử đồ cũ sinh viên (Dự án Nhóm 15 ULIS), thiết kế theo phong cách **Modern Minimalism**, sẵn sàng host miễn phí 100% trên **GitHub Pages**.

## Tính năng chính
- **Chợ đồ cũ sinh viên**: Tìm kiếm tức thì, lọc theo danh mục (Giáo trình, Đồ gia dụng trọ, Nội thất nhỏ, Thời trang 2hand, Công nghệ, Xe đạp, Góc 0đ), khu vực (KTX Ngoại ngữ, Xuân Thủy, Cầu Giấy...), khoảng giá, tin nhận đổi đồ và sắp xếp ưu tiên Điểm xanh.
- **Giỏ hẹn mua & Giao dịch an toàn**: Lưu yêu thích, đặt lịch hẹn kiểm tra & thỏa thuận giá trực tiếp tại các điểm an toàn trong khuôn viên ULIS (Sảnh A1, Cổng KTX, Thư viện), không thu phí trung gian.
- **Đăng bán & Chuyển trọ đổi đồ**: Đăng tin đồ cũ (kèm upload ảnh thực tế hoặc dùng 20 Điểm xanh đẩy tin lên đầu), khu vực riêng ghép cặp đổi đồ 1-1 khi chuyển phòng trọ.
- **Điểm xanh & Đổi chai nhựa (theo Phương án 2)**: 3 điểm thu gom tại ULIS, Check-in tích điểm (`+2 điểm/chai`), đổi quyền lợi số trên nền tảng (Đẩy tin, Huy hiệu Thành viên Xanh, Ưu tiên Shop 2hand) và Bảng xếp hạng Top 5 nhận quà hiện vật.
- **Cổng Shop 2hand & Minh bạch dự án**: Đăng ký Shop 2hand duyệt thủ công, lộ trình triển khai 9 bước, bảng đối chiếu dự toán PA1 vs PA2, mã QR chia sẻ & khảo sát sinh viên.
- **Trợ lý U2Bot & Light/Dark Mode**: Chatbot tích hợp mascot riêng hỗ trợ hỏi đáp nhanh, hỗ trợ chuyển đổi giao diện Sáng/Tối.

## Cấu trúc thư mục
```
├── index.html                  # Trang chủ (GitHub Pages root)
├── .nojekyll                   # Tắt Jekyll để phục vụ tài nguyên tĩnh nguyên vẹn
├── css/                        # Design tokens 3 tầng, components, layout
├── js/                         # Data, state/business logic, UI renderers, chatbot
├── assets/
│   ├── brand/                  # Logo & Mascot U2Bot (tạo bởi AI Subagent)
│   └── products/               # Ảnh sản phẩm thực tế đã kiểm chứng
├── tài liệu/                   # Tài liệu đề xuất & bảng dự toán gốc
└── tests/                      # Unit tests tự động (Node test runner)
```

## Cách host miễn phí trên GitHub Pages
1. Tạo repository mới trên GitHub và push toàn bộ thư mục dự án lên nhánh `main` (không cần bước build).
2. Vào **Settings → Pages → Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: `main` / `/ (root)` → nhấn **Save**.
3. Sau 1–2 phút, website sẽ hoạt động tại `https://<username>.github.io/<repo-name>/`.

## Chạy kiểm thử tự động
```bash
node --test tests/u2hand.test.mjs
```
