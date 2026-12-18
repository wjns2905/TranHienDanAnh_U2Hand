# TASK.md — U2HAND (Chợ đồ cũ sinh viên ULIS & UGREEN)

## Trạng thái tổng quan
- **Dự án**: U2HAND — Nền tảng TMĐT đồ cũ sinh viên ULIS & Mô hình đổi chai lọ UGREEN (Nhóm 15 CNTTTT)
- **Mục tiêu**: Website 7 sections theo đúng tài liệu nhóm & video giới thiệu (`FINAL VID CNTTTT`), phong cách **3D Glass Minimalism**, không AI slop, sẵn sàng chạy localhost & host GitHub Pages.

## Checklist công việc
- [x] Phân tích toàn bộ 8 tab Google Docs (`TT BÀI TẬP CUỐI KÌ CNTTTT`) và video giới thiệu (`FINAL VID CNTTTT`, 02:01)
- [x] Trích xuất và tối ưu 10 ảnh feedback sinh viên (`assets/feedback/`), 5 ảnh thành viên nhóm (`assets/team/`), và nén video giới thiệu bản web (`assets/video/u2hand-intro.mp4`)
- [x] Nâng cấp Design System 3 tầng sang **3D Glass Minimalism** (`DESIGN.md`, `css/tokens.css`, `css/components.css`, `css/app.css`)
- [x] Triển khai đầy đủ **7 sections**: Main Page (đăng ký tài khoản), About U2HAND (câu chuyện + video), Marketplace (6 danh mục + lọc đối tượng/UGREEN + popup liên hệ + hỗ trợ bán hàng/Shop 2nd-hand), UGREEN (4 thẻ tổng quan + 4 bước + box thống kê + check-in & BXH), Community Activities (4 sự kiện + đổi đồ chuyển trọ), Feedback (10 sinh viên ULIS + gửi góp ý), Contact (7 thành viên Nhóm 15 + liên hệ chung + QR + Shop Portal) & Đơn hàng/Ship
- [x] Kiểm thử tự động (`tests/u2hand.test.mjs`) và kiểm tra trực tiếp trên trình duyệt đa kích thước, Light & Dark mode
- [x] Chuyển đổi toàn bộ hệ thống màu sang **Crisp White, Mist Gray & Pastel Pistachio** (phong cách GreenWorld) (`DESIGN.md`, `css/tokens.css`, `css/components.css`, `css/app.css`, `index.html`, `js/ui.js`, `js/app.js`) đạt chuẩn tương phản WCAG AA ở cả Light & Dark mode
- [x] Bổ sung 500 sản phẩm đồ cũ sinh viên Việt Nam không trùng lặp (100 món/danh mục, tổng 515 sản phẩm với ảnh thực tế đã kiểm chứng HTTP 200 & phân trang 40 món/lần) (`js/catalog-500.js`, `js/data.js`, `js/state.js`, `js/ui.js`, `js/app.js`, `tests/u2hand.test.mjs`)
- [x] Bổ sung hệ thống **Đăng nhập / Đăng ký dạng Pop-up** (`#auth-modal`), **tài khoản Tester demo điền sẵn 1 bấm** (`tester@ulis.vnu.edu.vn` / `u2hand2026`), và **chặn đăng bán khi chưa đăng nhập** để tự chuyển sang pop-up rồi mở tiếp form đăng bán sau khi hoàn tất (`index.html`, `css/app.css`, `js/state.js`, `js/ui.js`, `js/app.js`, `tests/u2hand.test.mjs`)
- [x] Thiết kế lại toàn diện 5 section phụ (**About U2HAND**, **UGREEN**, **Hoạt động**, **Feedback**, **Liên hệ**) theo bố cục editorial phân tầng với hero banner từng mục, pull-quote, cặp thẻ đổi đồ `⇄`, thẻ phản hồi nổi bật, danh sách thành viên/đối tác có banner đỉnh thẻ & tương phản Dark/Light WCAG AA (`index.html`, `css/app.css`, `js/ui.js`, `js/app.js`)
- [x] Git commit cục bộ (không push)
