# DESIGN.md — U2hand Crisp White, Mist Gray & Pastel Pistachio Design System

## 1. Triết lý thiết kế (Design Direction)
- **Phong cách**: **Clean Editorial Eco** — nền trắng tinh khiết (`#FFFFFF`), bề mặt thẻ xám sương mát (`#F2F4F1`) kết hợp mảng nhấn **Pastel Pistachio** (`#D4E6BC`), chữ mực đen sắc nét (`#111311`) và các nút CTA pill hiện đại.
- **Anti-AI-Slop**: Loại bỏ bộ màu Emerald/Slate mặc định của Tailwind, không phủ gradient xanh đậm nặng nề lên header hay hero; giữ nhịp tương phản sáng–mát–pistachio nhẹ nhàng, thoáng mắt.
- **Cảm hứng**: Phong cách thiết kế sinh thái đương đại (GreenWorld editorial) kết hợp tinh thần sinh viên sống xanh ULIS.

## 2. Hệ thống Token 3 tầng (`css/tokens.css`)
### Tầng 1: Primitive Tokens
- Crisp Neutrals: `--p-white` (`#ffffff`), `--p-mist-100` (`#f2f4f1`), `--p-gray-200` (`#e5e9e3`), `--p-gray-500` (`#5b615b`), `--p-gray-600` (`#3a403a`), `--p-gray-900` (`#111311`)
- Fresh Pistachio & Forest: `--p-sage-50` (`#eef6e3`), `--p-sage-100` (`#d4e6bc`), `--p-olive-500` (`#4c8c58`), `--p-olive-700` (`#1e4d35`)
- Status: `--p-amber-700` (`#9a540b`), `--p-red-700` (`#9f2922`)

### Tầng 2: Semantic Tokens (Light & Dark Mode)
- `--bg-canvas`: nền pistachio-mist `#e8efe0` kết hợp gradient đa điểm ánh sáng lá dịu; các thẻ dùng gradient ngà-lá (`#f8fbf4` → `#edf4e4`) thay cho mảng trắng trơn / carbon rừng `#0e130f` (Dark).
- `--pistachio-bg`, `--pistachio-text`: mảng xanh pistachio tươi `#d4e6bc` đi cùng mực `#111311` cho pill điều hướng, điểm xanh, UGREEN card và Impact Box.
- `--action-primary-bg`, `--action-primary-text`: nút CTA pill đen `#111311` chữ `#ffffff` (Light) / pistachio `#d4e6bc` chữ `#101411` (Dark).
- `--text-primary`, `--text-secondary`, `--text-muted`: đảm bảo độ tương phản WCAG AA (≥ 5.7:1) ở cả Light và Dark mode.

### Tầng 3: Component Tokens & Typography
- Fonts: `Be Vietnam Pro` + `Plus Jakarta Sans` (display & UI, hỗ trợ dấu tiếng Việt sắc nét) + `JetBrains Mono` (`tabular-nums` cho giá VNĐ & Điểm xanh).
- Motion: `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`, nâng nhẹ có kiểm soát và `prefers-reduced-motion`.
