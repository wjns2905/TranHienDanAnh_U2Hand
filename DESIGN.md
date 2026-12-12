# DESIGN.md — U2hand Warm Linen & Botanical Olive Design System

## 1. Triết lý thiết kế (Design Direction)
- **Phong cách**: **Warm Organic Editorial + Tactile Frosted Glass** — nền kem linen ấm (`#F6F4EC`) kết hợp 3 cấp độ xanh Olive/Sage trầm tự nhiên, bề mặt kính mờ ấm với viền bắt sáng specular tinh tế và không gian âm thoáng đãng.
- **Anti-AI-Slop**: Loại bỏ bộ màu Emerald/Slate mặc định của Tailwind, bỏ dải gradient xanh đậm lặp lại trên header & hero, tiết chế tối đa các badge màu gắt; chỉ dùng Deep Moss (`#3B472B` / `#495736`) cho các điểm nhấn có chủ đích (CTA chính, khối Community Activities, UGREEN Impact Box).
- **Cảm hứng**: Editorial wellness/vintage craft kết hợp tinh thần sinh viên sống xanh ULIS.

## 2. Hệ thống Token 3 tầng (`css/tokens.css`)
### Tầng 1: Primitive Tokens
- Warm Neutrals & Linen: `--p-white` (`#fdfcf7`), `--p-cream-50` (`#faf8f2`), `--p-linen-100` (`#f6f4ec`), `--p-stone-150` (`#edeae0`), `--p-gray-500` (`#666b5b`), `--p-gray-600` (`#4a4f41`), `--p-gray-900` (`#1e2218`)
- Botanical Olive & Sage: `--p-sage-50` (`#eff2e4`), `--p-sage-100` (`#d3dbb8`), `--p-olive-300` (`#b8c493`), `--p-olive-700` (`#495736`), `--p-moss-800` (`#3b472b`), `--p-moss-900` (`#2b351f`)
- Earth Status: `--p-amber-700` (`#9a540b`), `--p-red-700` (`#993229`)

### Tầng 2: Semantic Tokens (Light & Dark Mode)
- `--bg-canvas`: nền kem linen ấm `#f6f4ec` (Light) / rêu đêm `#141811` (Dark).
- `--header-bg`, `--header-text`, `--header-muted`: thanh điều hướng kính ấm thanh thoát, tách biệt khỏi khối hero.
- `--glass-surface`, `--glass-surface-strong`, `--glass-tint-sage`, `--glass-tint-emerald`: phân tách rõ giữa bề mặt Sage Mist nhẹ (Hero) và khối Deep Moss đậm (điểm nhấn tương phản).
- `--text-primary`, `--text-secondary`, `--text-muted`: đảm bảo độ tương phản WCAG AA (≥ 4.5:1) ở cả Light và Dark mode.

### Tầng 3: Component Tokens & Typography
- Fonts: `Be Vietnam Pro` + `Plus Jakarta Sans` (display & UI, hỗ trợ dấu tiếng Việt sắc nét) + `JetBrains Mono` (`tabular-nums` cho giá VNĐ & Điểm xanh).
- Motion: `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`, nâng nhẹ 3D có kiểm soát và `prefers-reduced-motion`.
