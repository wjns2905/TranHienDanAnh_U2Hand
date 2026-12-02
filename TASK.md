# TASK.md — U2hand (Chợ đồ cũ sinh viên)

## Trạng thái tổng quan
- **Dự án**: U2hand — Nền tảng thương mại điện tử đồ cũ sinh viên & Đổi chai nhựa tích Điểm xanh (Nhóm 15 ULIS)
- **Mục tiêu**: Xây dựng website đầy đủ tính năng TMĐT phong cách Modern Minimalism, sẵn sàng host miễn phí trên GitHub Pages, bám sát tài liệu đề xuất và bảng dự toán PA2.

## Checklist công việc
- [x] Thu thập & lưu trữ tài liệu gốc (`De_Xuat_Du_An_U2hand.docx/.txt`, `Du_Toan_Kinh_Phi_U2hand.xlsx/.csv`) vào thư mục `tài liệu/`
- [x] Thiết kế hệ thống Design Tokens 3 tầng (`DESIGN.md` & `css/tokens.css`) theo phong cách Modern Minimalism
- [x] Tạo bộ asset đồ họa thương hiệu bằng Subagent (`assets/brand/logo-u2hand.png`, `assets/brand/mascot-u2bot.png`)
- [x] Sưu tầm & kiểm chứng ảnh sản phẩm đồ cũ thực tế từ nguồn mở (`assets/products/`)
- [x] Xây dựng cấu trúc ứng dụng web tĩnh tương thích 100% GitHub Pages (`index.html`, `css/`, `js/`, `.nojekyll`, `README.md`)
- [x] Triển khai đầy đủ tính năng TMĐT: Tìm kiếm/Lọc, Chi tiết SP, Giỏ hàng & Hẹn giao dịch an toàn, Đăng bán, Trao đổi chuyển trọ, Điểm xanh đổi chai nhựa & BXH, Cổng Shop 2hand, Trang Dự án & QR Khảo sát, Chatbot U2Bot
- [x] Viết test tự động (`tests/u2hand.test.mjs` & `tests/qa_browser.py`) kiểm tra logic nghiệp vụ & toàn vẹn dữ liệu
- [x] Chạy Subagent Browser QA đa màn hình (Desktop, Tablet, Mobile; Light & Dark mode) và sửa lỗi nếu phát hiện
- [x] Git commit toàn bộ dự án (không push)
