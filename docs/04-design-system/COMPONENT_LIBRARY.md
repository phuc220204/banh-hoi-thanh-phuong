# COMPONENT LIBRARY — Thư viện component

| Thuộc tính | Giá trị |
|---|---|
| Tài liệu | COMPONENT_LIBRARY — Thanh Phượng |
| Version | 1.0.0 |
| Cập nhật | 2026-07-11 |
| Trạng thái | 🟡 Draft — chờ duyệt |
| Tài liệu liên quan | [DESIGN_SYSTEM](./DESIGN_SYSTEM.md) · [UI_RULE](./UI_RULE.md) · [USER_FLOW](../03-product-ux/USER_FLOW.md) · [FRONTEND_RULE](../06-engineering/FRONTEND_RULE.md) |

> **Quy trình bắt buộc (DDD):** component mới phải có spec trong file này *trước khi* viết code. Code xong mà không khớp spec → sửa code hoặc cập nhật spec kèm lý do, không để lệch im lặng.

---

## Mục lục

1. [Mapping với shadcn/ui](#1-mapping-với-shadcnui)
2. [Primitives](#2-primitives)
3. [Components](#3-components)
4. [Sections](#4-sections)
5. [Quy ước props & dữ liệu](#5-quy-ước-props--dữ-liệu)
6. [Checklist](#6-checklist)

---

## 1. Mapping với shadcn/ui

shadcn/ui copy source vào repo → ta **tùy biến tại chỗ** theo token, không wrap thêm lớp:

| Component của ta | Base shadcn | Mức tùy biến |
|---|---|---|
| Button | `button` | Đổi variants theo UI_RULE mục 3; thêm variant `inverse` (cho nền đậm) |
| Input, Textarea, Label | `input`, `textarea`, `label` | Token hóa border/focus; label luôn hiển thị |
| FaqAccordion | `accordion` | `type="multiple"` ([UX_RULE 2.3](../03-product-ux/UX_RULE.md)) |
| Select (form sản phẩm) | `select` | Giữ chuẩn |
| Toast (form success) | `sonner` hoặc inline message | **Chọn inline message** — toast biến mất, khách lớn tuổi đọc chậm |
| Sheet (mobile menu) | `sheet` | Fullscreen từ phải |
| Navbar, Footer, Card các loại, StickyContactBar, Breadcrumb, SectionHeading, WholesaleBand, MapEmbed | Tự viết | Component đặc thù, shadcn không có |

**Nguyên tắc:** cái gì shadcn có thì dùng và tùy biến (được accessibility miễn phí từ Radix), cái gì đặc thù thì tự viết mỏng — không cài thêm thư viện UI thứ hai.

---

## 2. Primitives

### 2.1. Button

| Variant | Nền / viền | Chữ | Dùng |
|---|---|---|---|
| `primary` | `brown-900` | `cream-50` | ≤ 1/màn hình |
| `secondary` | outline 1.5px `brown-900` | `brown-900` | CTA phụ |
| `ghost` | không | `brown-900` + icon → | Link hành động nhẹ |
| `inverse` | `cream-50` | `brown-900` | Primary trên nền đậm (Wholesale band, footer) |

- Size: `default` cao 48px, px 24px, text 16/600; `sm` cao 40px cho ngữ cảnh phụ.
- States: hover — primary sáng lên `brown-950`→không, dùng độ mờ 92% hoặc nâu nhạt hơn 6%; focus — ring 2px `leaf-600` offset 2px; disabled — opacity 50% + `cursor-not-allowed`; loading — spinner 16px thay icon, label giữ nguyên (nút không đổi kích thước).
- Link dạng nút (`tel:`, Zalo) render bằng `<a>` với style Button — **không** `<button onClick={...}>` bọc navigation (semantic + SEO + mở tab được).

### 2.2. Input / Textarea

- Cao 48px (textarea min 96px), nền `white`, viền `border`, radius 8px, text 16px (**không nhỏ hơn — iOS tự zoom khi input < 16px**, trải nghiệm rất tệ).
- Focus: viền `leaf-600` + ring nhẹ. Error: viền `error-600`, message 14px `error-600` bên dưới, icon `circle-alert` 16px.
- Label 14px/500 `brown-700` phía trên, luôn hiển thị. Placeholder `brown-500`, chỉ dùng làm ví dụ ("VD: 20kg mỗi sáng"), không thay label.

### 2.3. Badge & Motif

- Badge: nền `leaf-100`, chữ `leaf-700` 13px/600, radius full, px 12px — dùng cho nhãn ngắn ("Làm mới hôm nay", "Bán chạy").
- `NoodleMotif`: component SVG 3–4 đường kẻ theo [DESIGN_SYSTEM mục 5](./DESIGN_SYSTEM.md#5-shadow--border), prop `align: left|center`.

---

## 3. Components

### 3.1. Navbar

- Desktop: logo trái · nav giữa/phải theo [SITE_MAP mục 5](../03-product-ux/SITE_MAP.md#5-navigation) · Button primary `sm` "Gọi ngay" phải.
- Nền `cream-50/95` + viền dưới `border` (không blur — tránh glassmorphism); khi cuộn xuống > 80px thu mỏng và thêm `shadow-float`; cuộn lên hiện lại (spec [UX_RULE 2.1](../03-product-ux/UX_RULE.md)).
- Mobile: logo + hamburger (44px). Menu Sheet fullscreen: nav list 20px, khối dưới cùng ghim "Gọi 0395 637 279" + "Nhắn Zalo".
- Active state trang hiện tại: chữ `brown-950/700 weight 600` + gạch chân 2px `leaf-600`.

### 3.2. Footer

3 cột theo [COPYWRITING 3.9](../02-brand/COPYWRITING.md#39-footer); nền `brown-950`, chữ `cream-100`, link hover gạch chân; logo bản đảo màu (cream). NAP render từ `siteConfig` — footer là nơi Google đọc NAP mọi trang.

### 3.3. SectionHeading

Props: `eyebrow`, `title`, `lead?`, `align: left|center`, `showMotif?`. Render đúng pattern [TYPOGRAPHY mục 4](./TYPOGRAPHY.md#4-hierarchy-trong-trang). Mọi section bắt buộc dùng component này — cấm tự ghép heading.

### 3.4. ProductCard / UspCard / ProcessStep

- **ProductCard:** cấu trúc theo [UI_RULE mục 4](./UI_RULE.md#4-cards); cả card bấm được (link trang sản phẩm), hover nâng nhẹ; ảnh `next/image` 4:5 `sizes` đúng.
- **UspCard:** icon disc `leaf-100` 48px chứa lucide 28px `leaf-600` → H3 → mô tả. Không viền (4 card đặt trên nền cream-100 đã đủ tách).
- **ProcessStep:** số thứ tự 01–06 (tabular-nums, `brown-300`, 40px) · ảnh 4:5 · H3 + mô tả; xen kẽ trái/phải desktop (zig-zag), một cột mobile.

### 3.5. FaqAccordion

- shadcn Accordion `type="multiple"`; item: câu hỏi 16px/600 + icon `chevron-down` xoay 180° khi mở (transition 200ms); câu trả lời body `brown-700`.
- Data từ `FaqItem[]` filter theo ngữ cảnh ([IA mục 3.3](../03-product-ux/INFORMATION_ARCHITECTURE.md#33-các-entity-còn-lại)).

### 3.6. StickyContactBar

Theo đúng spec [USER_FLOW mục 7](../03-product-ux/USER_FLOW.md#7-spec-sticky-contact-bar). Bổ sung UI: nền `cream-50` + viền trên `border` + `shadow-float` hướng lên; nút Gọi = primary, Zalo = secondary; ẩn/hiện bằng transform translateY (không display:none — giữ animation mượt).

### 3.7. WholesaleForm

- Fields (đúng 5, theo [PRD 7.2](../01-foundation/PRD.md#72-thành-phần-chức-năng-bắt-buộc-mvp)): Tên · SĐT (`type="tel"`) · Sản phẩm (multi-select checkbox 3 món) · Số lượng dự kiến (text tự do — khách sỉ mô tả "20kg mỗi sáng" tự nhiên hơn dropdown) · Ghi chú (optional).
- Honeypot: input ẩn `name="website"` — bot điền là server bỏ qua ([UX_RULE 2.2](../03-product-ux/UX_RULE.md)).
- Submit → Button loading → thay form bằng khối success (icon `circle-check` leaf + copy success) — không toast, không redirect.
- Microcopy 100% từ [COPYWRITING mục 9](../02-brand/COPYWRITING.md#9-microcopy).

### 3.8. GalleryGrid & MapEmbed

- **GalleryGrid:** grid 2 cột mobile / 3–4 desktop, giữ tỷ lệ gốc ảnh, gap 8–12px. MVP **không lightbox** — thêm JS cho tính năng ít giá trị chuyển đổi; cân nhắc Phase 4 nếu số liệu cho thấy khách xem gallery nhiều.
- **MapEmbed (facade pattern):** KHÔNG nhúng iframe Google Maps ngay khi tải trang — render ảnh tĩnh bản đồ + nút "Xem bản đồ", click mới load iframe. **Lý do:** iframe Maps kéo ~1MB JS bên thứ ba, một mình nó đủ phá chỉ tiêu Lighthouse ([PRD mục 8](../01-foundation/PRD.md#8-yêu-cầu-phi-chức-năng)); facade giữ trang nhẹ mà chức năng còn nguyên. Nút "Chỉ đường" luôn là link thẳng ra app Google Maps, không phụ thuộc iframe.

### 3.9. Breadcrumb

Theo [IA mục 7](../03-product-ux/INFORMATION_ARCHITECTURE.md#7-breadcrumb): text 14px `brown-500`, phân cách `chevron-right` 14px, item cuối `brown-900` không link; kèm JSON-LD `BreadcrumbList`.

---

## 4. Sections

Section = tổ hợp components + content, mỗi section một file trong `components/sections/`:

| Section | Thành phần | Ghi chú |
|---|---|---|
| `Hero` | H1 display + sub + cặp CTA + ảnh full (scrim khi chữ đè ảnh) | Ảnh `priority` — là LCP element |
| `UspGrid` | SectionHeading + 4 UspCard (grid 1→2→4) | Nền cream-100 |
| `AboutTeaser` | Ảnh 4:5 + khối text + ghost link | Zig-zag |
| `ProductGrid` | SectionHeading + 3 ProductCard | Dùng lại ở `/san-pham` |
| `ProcessPreview` / `ProcessTimeline` | 4 bước (home) / 6 bước (trang riêng) từ cùng data | Một nguồn `ProcessStep[]` |
| `WholesaleBand` | Nền `brown-900`, heading + sub + Button `inverse` + Zalo | ≤ 1 lần/trang |
| `GallerySection` | SectionHeading + GalleryGrid | |
| `FaqSection` | SectionHeading + FaqAccordion | |
| `ContactSection` | NAP + giờ + nút + MapEmbed | Dùng lại ở `/lien-he` mở rộng |

---

## 5. Quy ước props & dữ liệu

1. Section nhận data qua props từ content model — **không import content trực tiếp trong component** (component tái sử dụng được, test được).
2. Không prop style tùy hứng (`color`, `padding` truyền từ ngoài) — biến thể hợp lệ khai báo bằng `variant` prop rõ ràng.
3. Mọi chuỗi hiển thị đến từ content/COPYWRITING — grep code không được ra copy tiếng Việt hardcode (trừ aria-label kỹ thuật).
4. Component có ảnh: bắt buộc props `alt`; không có default alt rỗng cho ảnh nội dung.

---

## 6. Checklist

- [ ] Mỗi component trong code có spec tương ứng tại đây
- [ ] Button: đếm primary/màn hình ≤ 1; mọi `tel:`/Zalo là `<a>`
- [ ] Input text ≥ 16px (chống iOS auto-zoom); label luôn hiển thị
- [ ] Form đủ honeypot + loading + inline success/error
- [ ] MapEmbed dùng facade — không iframe khi page load
- [ ] FAQ `type="multiple"`; accordion aria giữ nguyên từ Radix
- [ ] Section đều dùng SectionHeading; data qua props
