# DESIGN.md — U2hand 3D Glass Minimalism Design System

## 1. Triết lý thiết kế (Design Direction)
- **Phong cách**: **3D Glass Minimalism** — bề mặt kính mờ đa tầng (frosted translucent glass) với viền bắt sáng specular (top-left light catch), chiều sâu đổ bóng tiếp xúc thực tế và không gian âm thoáng đãng.
- **Anti-AI-Slop**: Loại bỏ nền đặc nặng màu, pill/badge rườm rà lặp lại trên mọi card, gradient cầu vồng neon và icon nét mảnh đơn điệu; thay bằng đồ họa SVG 3D kính mờ đồng bộ và phân cấp thị giác rõ ràng.
- **Cảm hứng**: Tactile glass của Apple / Linear kết hợp tinh thần sinh viên sống xanh ULIS.

## 2. Hệ thống Token 3 tầng (`css/tokens.css`)
### Tầng 1: Primitive Tokens
- Neutrals & Mist: `--p-white`, `--p-mist-50` (`#f4f6f5`), `--p-mist-100` (`#eaeef0`), `--p-gray-200` .. `--p-gray-900`
- Forest Emerald: `--p-emerald-50` .. `--p-emerald-800`
- Glass Layers: `--p-glass-light`, `--p-glass-elevated`, `--p-glass-border-light`, `--p-glass-highlight`

### Tầng 2: Semantic Tokens (Light & Dark Mode)
- `--bg-canvas`: nền sương dịu có chiều sâu ánh sáng nhẹ giúp lớp kính mờ có độ khúc xạ tự nhiên.
- `--glass-surface`, `--glass-surface-strong`, `--glass-subtle`: các lớp bề mặt kính mờ.
- `--glass-border`, `--glass-specular`, `--glass-shadow-3d`: hệ thống viền và đổ bóng 3D chuẩn hóa cho box, panel, modal, drawer và card.
- `--text-primary`, `--text-secondary`, `--text-muted`: đảm bảo độ tương phản WCAG AA (≥ 4.5:1) trên bề mặt kính mờ ở cả Light và Dark mode.

### Tầng 3: Component Tokens & Typography
- Fonts: `Be Vietnam Pro` + `Plus Jakarta Sans` (display & UI, hỗ trợ dấu tiếng Việt sắc nét) + `JetBrains Mono` (`tabular-nums` cho giá VNĐ & Điểm xanh).
- Motion: `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`, nâng nhẹ 3D có kiểm soát và `prefers-reduced-motion`.
