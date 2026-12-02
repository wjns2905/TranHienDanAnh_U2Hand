# PLAN.md — Kiến trúc & Kế hoạch Triển khai U2hand

## 1. Cấu trúc thư mục khoa học (GitHub Pages Free Ready)
```
MaiAnh/
├── index.html                  # Điểm vào chính (zero-build GitHub Pages root)
├── .nojekyll                   # Đảm bảo GitHub Pages phục vụ đầy đủ file tĩnh
├── .gitignore                  # Bỏ qua file tạm OS/test artifacts
├── README.md                   # Hướng dẫn chạy local & deploy GitHub Pages miễn phí
├── DESIGN.md                   # Đặc tả Design System 3 tầng (Modern Minimalism)
├── PLAN.md                     # Kế hoạch kiến trúc & tính năng
├── TASK.md                     # Theo dõi tiến độ công việc
├── tài liệu/                   # Tài liệu gốc của dự án
│   ├── De_Xuat_Du_An_U2hand.docx
│   ├── De_Xuat_Du_An_U2hand.txt
│   ├── Du_Toan_Kinh_Phi_U2hand.xlsx
│   └── Du_Toan_Kinh_Phi_U2hand_PA1.csv
├── assets/
│   ├── brand/                  # Asset đồ họa tạo từ ChatGPT (Logo, Mascot)
│   └── products/               # Ảnh sản phẩm đồ cũ thực tế đã kiểm chứng
├── css/
│   ├── tokens.css              # Design Tokens (Primitive -> Semantic -> Component)
│   ├── components.css          # Stylesheet cho UI primitives (Card, Modal, Drawer, Badge...)
│   └── app.css                 # Layout & responsive styles
├── js/
│   ├── data.js                 # Dữ liệu mẫu bám sát tài liệu U2hand & PA2
│   ├── state.js                # State management + localStorage persistence + business logic
│   ├── ui.js                   # Render components, modals, drawers, toasts
│   ├── chatbot.js              # Trợ lý ảo U2Bot (dùng mascot ChatGPT)
│   └── app.js                  # Khởi tạo ứng dụng & event orchestration
└── tests/
    └── u2hand.test.mjs         # Automated Node unit tests cho giỏ hàng, lọc, điểm xanh, đẩy tin
```

## 2. Cơ chế nghiệp vụ bám sát tài liệu
- **Chợ đồ cũ sinh viên**: Mua bán trực tiếp, hiển thị tình trạng (%), khu vực (ULIS, KTX Ngoại ngữ, Xuân Thủy, Cầu Giấy...), giá niêm yết & giá gốc tham khảo.
- **Trao đổi đồ khi chuyển trọ**: Khu vực đăng & ghép cặp đổi đồ 1-1 / thanh lý nhanh theo ngày chuyển trọ.
- **Điểm xanh đổi chai nhựa (theo PA2 & Phân tích voucher)**:
  - Thu gom tại 3 điểm trong khuôn viên trường.
  - **Không can thiệp giá giao dịch** giữa người mua & người bán.
  - Điểm xanh đổi lấy **quyền lợi trên nền tảng**: Đẩy tin lên đầu danh sách, Huy hiệu Thành viên Xanh, Ưu tiên hiển thị Shop 2hand, và Bảng xếp hạng Top 5 Thành viên Xanh.
- **Cổng Shop 2hand**: Đăng ký & duyệt thủ công đối tác shop đồ cũ sinh viên.
- **Miễn trừ trách nhiệm & Quy tắc giao dịch an toàn**: Nền tảng kết nối trung gian, khuyến nghị giao dịch trực tiếp tại điểm an toàn trong trường.
