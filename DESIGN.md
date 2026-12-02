# DESIGN.md — U2hand Modern Minimalism Design System

## 1. Triết lý thiết kế (Design Direction)
- **Phong cách**: **Modern Minimalism** — thoáng, sạch, phân cấp thị giác rõ ràng, ưu tiên thao tác mua/bán nhanh trong 1–2 chạm, không lạm dụng gradient cầu vồng hay trang trí thừa (Anti-AI-Slop).
- **Cảm hứng**: Sự tinh gọn của Muji / Linear / Apple kết hợp tinh thần sinh viên sống xanh ULIS.

## 2. Hệ thống Token 3 tầng (`css/tokens.css`)
### Tầng 1: Primitive Tokens
- Neutrals: `--p-white: #FFFFFF`, `--p-stone-50: #FAFAF8`, `--p-stone-100: #F4F4F0`, `--p-stone-200: #E5E5E0`, `--p-stone-400: #9CA3AF`, `--p-stone-600: #4B5563`, `--p-stone-900: #111827`
- Brand Forest Green: `--p-green-50: #ECFDF5`, `--p-green-100: #D1FAE5`, `--p-green-600: #15803D`, `--p-green-700: #166534`, `--p-green-400: #34D399`
- Accents: `--p-amber-600: #D97706`, `--p-red-600: #DC2626`

### Tầng 2: Semantic Tokens (Light & Dark Mode)
- Light Mode:
  - `--bg-canvas`: `#FAFAF8` (Warm Paper dịu mắt)
  - `--bg-surface`: `#FFFFFF`
  - `--bg-subtle`: `#F4F4F0`
  - `--text-primary`: `#111827` (Contrast > 15:1)
  - `--text-secondary`: `#4B5563` (Contrast > 7:1)
  - `--accent-primary`: `#15803D` (Contrast >= 5.0:1 trên nền trắng)
  - `--border-subtle`: `#E5E5E0`
- Dark Mode (`[data-theme="dark"]`):
  - `--bg-canvas`: `#0D1210`
  - `--bg-surface`: `#141C18`
  - `--bg-subtle`: `#1B2621`
  - `--text-primary`: `#F3F4F6`
  - `--text-secondary`: `#A1ACA6`
  - `--accent-primary`: `#34D399`
  - `--border-subtle`: `#26332C`

### Tầng 3: Component Tokens & Typography
- Fonts: `Plus Jakarta Sans` (display & UI headings) + `Inter` (body) + `JetBrains Mono` (tabular-nums cho giá VNĐ & Điểm xanh).
- Radius: `--radius-sm: 8px`, `--radius-md: 12px`, `--radius-lg: 16px`, `--radius-pill: 9999px`.
- Motion (Emil Kowalski): `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`, `--dur-fast: 120ms`, `--dur-base: 220ms`.
- Viewport fit: Above-the-fold Hero + Search + Quick Categories gọn trong `100dvh` trên cả Desktop (1440x900) và Mobile (390x844).
