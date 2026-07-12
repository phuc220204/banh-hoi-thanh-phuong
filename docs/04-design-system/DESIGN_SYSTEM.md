# DESIGN SYSTEM — Tổng quan & Design Tokens

| Thuộc tính | Giá trị |
|---|---|
| Tài liệu | DESIGN_SYSTEM — Thanh Phượng |
| Version | 1.0.0 |
| Cập nhật | 2026-07-11 |
| Trạng thái | 🟡 Draft — chờ duyệt |
| Tài liệu liên quan | [COLOR_SYSTEM](./COLOR_SYSTEM.md) · [TYPOGRAPHY](./TYPOGRAPHY.md) · [UI_RULE](./UI_RULE.md) · [COMPONENT_LIBRARY](./COMPONENT_LIBRARY.md) · [BRAND](../02-brand/BRAND.md) |

---

## Mục lục

1. [Triết lý thiết kế](#1-triết-lý-thiết-kế)
2. [Kiến trúc hệ thống](#2-kiến-trúc-hệ-thống)
3. [Spacing](#3-spacing)
4. [Border Radius](#4-border-radius)
5. [Shadow & Border](#5-shadow--border)
6. [Grid & Container](#6-grid--container)
7. [Khối token handoff cho AI tools](#7-khối-token-handoff-cho-ai-tools)
8. [Cách triển khai token trong code](#8-cách-triển-khai-token-trong-code)
9. [Checklist](#9-checklist)

---

## 1. Triết lý thiết kế

**Một câu:** *khung trình bày hiện đại tối giản (Muji/Apple) chứa chất liệu truyền thống Việt Nam (màu gạo, gỗ, lá, ảnh thủ công)* — hiện đại ở cách bày, truyền thống ở nội dung ([VISION mục 2.5](../01-foundation/VISION.md)).

5 nguyên tắc, xếp theo thứ tự ưu tiên khi xung đột:

1. **Sạch là thông điệp.** Khoảng trắng rộng, ít phần tử, không trang trí thừa — giao diện sạch là *bằng chứng thị giác* cho xưởng sạch.
2. **Ảnh thật là nhân vật chính.** Design system tồn tại để tôn ảnh lên, không cạnh tranh với ảnh. Màu nền trung tính, chữ nhường chỗ khi đứng cạnh ảnh.
3. **Ấm, không lạnh.** Mọi neutral đều ngả ấm (cream, nâu) — kể cả shadow và border. Cấm xám xanh/xám lạnh của template công nghệ.
4. **Ít mà chắc.** Mỗi loại token có ít lựa chọn (2 shadow, 3 radius, 3 cấp button) — ít lựa chọn thì khó dùng sai, giao diện tự nhất quán.
5. **Mộc mạc có kiểm soát.** Chất truyền thống đưa vào bằng *chất liệu trong ảnh* và *motif sợi bánh* (mục 5, kế thừa logo Concept A) — không phải bằng font thư pháp hay họa tiết rồng phượng.

---

## 2. Kiến trúc hệ thống

```
TOKENS (COLOR · TYPOGRAPHY · spacing/radius/shadow ở file này)
   ↓
PRIMITIVES  — Button, Input, Badge, Icon        (COMPONENT_LIBRARY)
   ↓
COMPONENTS  — Card, Navbar, Footer, FAQ, Form   (COMPONENT_LIBRARY)
   ↓
SECTIONS    — Hero, USP, Process, Wholesale…    (COMPONENT_LIBRARY)
   ↓
PAGES       — lắp từ sections theo SITE_MAP
```

**Luật một chiều:** tầng dưới chỉ dùng tầng trên, không ngược lại; mọi giá trị style trong code phải trỏ về token — **không có magic number** (giá trị px/màu gõ tay giữa component). Lý do: đổi 1 token là đổi toàn site; magic number là nơi design system chết dần.

---

## 3. Spacing

Base unit **4px**, dùng thang Tailwind mặc định. Quy ước ngữ nghĩa (semantic) để mọi trang giống nhau:

| Token ngữ nghĩa | Mobile | Desktop | Dùng cho |
|---|---|---|---|
| `section-y` | 64px (`py-16`) | 96px (`py-24`) | Padding dọc mỗi section — nguồn cảm giác "thoáng, premium" |
| `section-gap-heading` | 40px | 56px | Từ khối heading section xuống nội dung |
| `block-gap` | 32px | 48px | Giữa các nhóm nội dung trong section |
| `element-gap` | 16px | 24px | Giữa các phần tử trong nhóm (card gap, cột form) |
| `stack-gap` | 8–12px | 8–12px | Trong một phần tử (label→input, title→text) |

**Nguyên tắc proximity:** khoảng cách *giữa* các nhóm luôn lớn hơn khoảng cách *bên trong* nhóm — mắt tự hiểu cấu trúc mà không cần đường kẻ.

---

## 4. Border Radius

| Token | Giá trị | Dùng cho |
|---|---|---|
| `radius-sm` | 8px | Input, tag nhỏ |
| `radius-md` | 12px | Button |
| `radius-lg` | 16px | Card, khối ảnh |
| `radius-full` | 9999px | Badge/pill, avatar |

Chỉ 4 mức. Bo góc mềm vừa phải — gợi cảm giác thực phẩm/thân thiện nhưng chưa tới mức "bong bóng app trẻ em". Không bo góc bất đối xứng, không radius tùy hứng.

---

## 5. Shadow & Border

**Ưu tiên border trước shadow** — border 1px màu ấm cho cảm giác mộc, sạch; shadow chỉ dành cho phần tử thật sự nổi lên khỏi trang:

| Token | Giá trị | Dùng cho |
|---|---|---|
| `border-default` | `1px solid var(--border)` (xem COLOR_SYSTEM) | Card, input, divider |
| `shadow-card` | `0 1px 2px rgba(41,30,20,.06), 0 4px 12px rgba(41,30,20,.06)` | Card cần nhấn nhẹ (tùy chọn) |
| `shadow-float` | `0 8px 24px rgba(41,30,20,.14)` | Dropdown, sticky bar, navbar khi cuộn |

Shadow pha từ **nâu** (`41,30,20` = brown-950), không phải đen thuần — shadow đen trên nền cream trông "bẩn", shadow nâu trông ấm tự nhiên. Chỉ 2 mức shadow, không thêm.

**Motif thương hiệu — divider "sợi bánh":** phần tử trang trí duy nhất được phép là cụm 3–4 đường kẻ ngang mảnh (1px, màu `cream-200`, dài 48–64px, cách nhau 4px) — kế thừa trực tiếp logo Concept A ([BRAND mục 5](../02-brand/BRAND.md#5-đề-xuất-logo-concept)). Dùng dưới eyebrow label của section heading hoặc làm divider. Đây là cách "truyền thống hóa" giao diện mà vẫn minimal.

---

## 6. Grid & Container

| Thuộc tính | Giá trị |
|---|---|
| Container max-width | 1200px, căn giữa |
| Padding ngang container | 20px mobile · 32px tablet · 48px desktop |
| Grid | 12 cột desktop / 4 cột mobile, gutter 24px |
| Content text max-width | 680px (≈65–70 ký tự/dòng — chuẩn đọc, xem [UX_RULE mục 3](../03-product-ux/UX_RULE.md#3-khả-năng-đọc-readability)) |

Bố cục section điển hình: heading block căn giữa hoặc trái trong 680px; lưới card 1 cột mobile → 2 tablet → 3–4 desktop.

---

## 7. Khối token handoff cho AI tools

**Dán nguyên khối sau vào Stitch / AI Studio / v0** (hoặc bất kỳ tool sinh UI nào) trước khi mô tả màn hình — đảm bảo output đúng hệ thống dù tool không đọc được cả repo:

```
DESIGN TOKENS — THANH PHUONG (Vietnamese traditional food factory, minimal-premium style)

Brand feel: clean, warm, trustworthy, traditional-craft presented in modern minimal layout
(reference: Muji, Apple, Kinfolk). NO blue, NO gradients, NO glassmorphism, NO neon.

COLORS
- background: #FBF8F3 (warm cream white)
- background-alt (alternating sections): #F5EFE4
- surface/card: #FFFFFF
- border: #E4D9C6 (warm, 1px)
- heading text: #241A10 (very dark warm brown)
- body text: #35281B
- muted text: #8C7961
- primary action (buttons): #35281B bg with #FBF8F3 text
- accent (icons, small highlights, success): #5C7A4C leaf green (text use: #49633C)
- error: #A9432F terracotta
- Ratio 60/30/10: cream backgrounds / brown text & photos / green accents

TYPOGRAPHY
- Single font: "Be Vietnam Pro" (Google Fonts), weights 400/500/600/700
- Display (hero H1): 34px mobile / 52px desktop, weight 700, line-height 1.15
- H2 sections: 24/32px, weight 600; H3: 19/22px weight 600
- Body: 16px, line-height 1.7 (Vietnamese diacritics need airy line-height)
- Eyebrow label above H2: 13px, weight 600, uppercase, letter-spacing 0.08em, leaf green

SHAPE & SPACE
- Radius: buttons 12px, cards & images 16px, inputs 8px, pills full
- Section vertical padding: 64px mobile / 96px desktop; generous whitespace
- Container 1200px; body text column max 680px
- Shadows: warm brown-tinted, subtle; prefer 1px warm borders over shadows
- Brand motif: groups of 3-4 thin parallel horizontal lines (rice-noodle weave),
  used as small decorative divider under section labels

IMAGERY
- Real factory/food photography only, warm natural light, steam, hands at work
- Large images, ratio 16:9 hero / 4:5 cards / 1:1 macro, rounded 16px
- Text over images requires dark brown gradient scrim for contrast
```

Khối này là **bản chiếu (projection) của hệ thống, không phải nguồn** — nguồn là các file docs; nếu sửa token, cập nhật cả hai nơi.

---

## 8. Cách triển khai token trong code

Token khai báo bằng **CSS variables** trong `globals.css`, Tailwind đọc qua config — nhờ đó đổi giá trị một chỗ, mọi class đổi theo:

```css
/* globals.css — trích */
:root {
  --background: 39 40% 97%;      /* #FBF8F3 — format HSL channels cho shadcn/ui */
  --foreground: 27 33% 16%;      /* #35281B */
  --primary: 27 33% 16%;
  --primary-foreground: 39 40% 97%;
  --accent: 100 23% 39%;         /* #5C7A4C */
  --border: 38 35% 84%;          /* #E4D9C6 */
  --radius: 0.75rem;             /* 12px — base cho shadcn */
}
```

Lý do dùng format HSL channels: đây là convention của shadcn/ui — giữ nguyên để toàn bộ component shadcn tự ăn theme mà không phải sửa từng component. Mapping đầy đủ nằm ở [COLOR_SYSTEM mục 5](./COLOR_SYSTEM.md) và [FRONTEND_RULE](../06-engineering/FRONTEND_RULE.md).

---

## 9. Checklist

- [ ] Không magic number trong code — mọi giá trị trỏ về token
- [ ] Section dùng đúng `section-y`; cảm giác thoáng đồng đều giữa các trang
- [ ] Chỉ dùng 4 radius, 2 shadow, border ấm — không phát sinh giá trị mới
- [ ] Motif "sợi bánh" xuất hiện tiết chế (≤ 1 lần/section)
- [ ] Khối handoff mục 7 được cập nhật mỗi khi token đổi
- [ ] Đối chiếu chéo COLOR_SYSTEM & TYPOGRAPHY trước khi build
