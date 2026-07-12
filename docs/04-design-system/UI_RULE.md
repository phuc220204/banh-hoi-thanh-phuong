# UI RULE — Quy tắc giao diện

| Thuộc tính | Giá trị |
|---|---|
| Tài liệu | UI_RULE — Thanh Phượng |
| Version | 1.0.0 |
| Cập nhật | 2026-07-11 |
| Trạng thái | 🟡 Draft — chờ duyệt |
| Tài liệu liên quan | [DESIGN_SYSTEM](./DESIGN_SYSTEM.md) · [COLOR_SYSTEM](./COLOR_SYSTEM.md) · [TYPOGRAPHY](./TYPOGRAPHY.md) · [COMPONENT_LIBRARY](./COMPONENT_LIBRARY.md) · [UX_RULE](../03-product-ux/UX_RULE.md) |

> UX_RULE quy định *hành vi* (trang phản ứng thế nào); UI_RULE quy định *hình thức* (trang trông thế nào). Hai file bổ trợ, không trùng nhau.

---

## Mục lục

1. [Anatomy của một section](#1-anatomy-của-một-section)
2. [Quy tắc dùng ảnh](#2-quy-tắc-dùng-ảnh)
3. [Buttons](#3-buttons)
4. [Cards](#4-cards)
5. [Nhịp trang & xen kẽ nền](#5-nhịp-trang--xen-kẽ-nền)
6. [Bảng cấm thẩm mỹ](#6-bảng-cấm-thẩm-mỹ)
7. [Dark mode — quyết định](#7-dark-mode--quyết-định)
8. [Checklist review UI](#8-checklist-review-ui)

---

## 1. Anatomy của một section

Mọi section theo cùng một khung xương — sự lặp lại này chính là "grid rõ ràng, section thoáng" mà brief yêu cầu:

```
┌─ section (py-16 / py-24, nền cream-50 hoặc cream-100) ─────────┐
│   [eyebrow + motif sợi bánh]        ← định danh section         │
│   [H2]                              ← theo TYPOGRAPHY mục 4     │
│   [lead ≤ 2 câu, max-w 680px]                                   │
│                    ↕ section-gap-heading                         │
│   [NỘI DUNG: grid card / ảnh+text / timeline / form]            │
│                    ↕ block-gap                                   │
│   [CTA — nếu section có]            ← tối đa 1 primary          │
└──────────────────────────────────────────────────────────────────┘
```

- Heading block căn **trái** cho section nội dung, căn **giữa** chỉ cho section mang tính tuyên ngôn (Hero, Wholesale band) — căn giữa mọi thứ là dấu hiệu template.
- Một section một ý ([UX_RULE nguyên tắc 5](../03-product-ux/UX_RULE.md)); section nào cần 2 heading H2 là section cần tách đôi.

---

## 2. Quy tắc dùng ảnh

Ảnh là nhân vật chính ([DESIGN_SYSTEM mục 1](./DESIGN_SYSTEM.md#1-triết-lý-thiết-kế)) — quy tắc trình bày:

| Quy tắc | Chi tiết |
|---|---|
| Kích thước | Ưu tiên ảnh **lớn**: hero full-width; ảnh section chiếm ≥ 40% chiều ngang khối desktop |
| Tỷ lệ chuẩn | 16:9 (hero, band) · 4:5 (card, ảnh đứng cạnh text) · 1:1 (macro, gallery) — chỉ 3 tỷ lệ, theo [PHOTOGRAPHY_GUIDE mục 4](../02-brand/PHOTOGRAPHY_GUIDE.md#4-mapping-ảnh--vị-trí-website) |
| Bo góc | `radius-lg` (16px) cho mọi ảnh trong content; hero full-bleed không bo |
| Viền/khung | Không stroke quanh ảnh, không khung "polaroid", không xoay nghiêng |
| Chữ trên ảnh | Bắt buộc scrim: gradient `brown-950` từ 70% → 0% opacity phủ vùng đặt chữ; chữ dùng `cream-50`. Không có scrim = không đặt chữ |
| Bố cục ảnh–chữ | Cặp ảnh 4:5 + khối text xen kẽ trái/phải giữa các section (zig-zag) tạo nhịp không nhàm |
| Filter | Không filter CSS (grayscale, sepia, duotone) — màu thực phẩm phải thật ([PHOTOGRAPHY_GUIDE mục 5](../02-brand/PHOTOGRAPHY_GUIDE.md#5-hậu-kỳ--đặt-tên-file)) |

---

## 3. Buttons

Đúng **3 cấp**, mọi nút trên site thuộc 1 trong 3 — spec chi tiết (state, padding, code) ở [COMPONENT_LIBRARY](./COMPONENT_LIBRARY.md):

| Cấp | Hình thức | Dùng cho |
|---|---|---|
| **Primary** | Nền `brown-900`, chữ `cream-50`, radius 12px, weight 600 | Hành động chuyển đổi: Gọi ngay, Gửi yêu cầu báo giá. **Tối đa 1 primary/màn hình** |
| **Secondary** | Outline 1.5px `brown-900`, chữ `brown-900`, nền trong suốt | Hành động dẫn dắt: Xem chính sách sỉ, Xem quy trình |
| **Ghost/Link** | Chữ `brown-900` + mũi tên →, không nền không viền | Điều hướng nhẹ trong card, "Sản phẩm khác" |

Quy tắc chung: chiều cao 48px (44px tối thiểu — touch target); label là động từ theo [COPYWRITING mục 10](../02-brand/COPYWRITING.md#10-quy-tắc-cta); icon trong nút tối đa 1 (trước label: 📞 dạng lucide `phone`); không nút toàn icon cho hành động chính.

**Vì sao khống chế 1 primary/màn hình:** hai nút đậm cạnh nhau chia đôi sự chú ý — khách phân vân là khách không bấm. Cặp CTA chuẩn của site luôn là *1 primary + 1 secondary* (Gọi ngay + Nhắn Zalo là ngoại lệ duy nhất được phép đứng đôi trong sticky bar, vì cùng một ý định "liên hệ").

---

## 4. Cards

| Thuộc tính | Quy định |
|---|---|
| Nền | `white` trên nền section cream; hoặc `cream-50` trên nền `cream-100` |
| Viền | `1px solid border` — mặc định; `shadow-card` chỉ thêm khi card bấm được (affordance) |
| Radius | 16px |
| Padding | 24px (mobile) / 28px (desktop) |
| Cấu trúc product card | Ảnh 4:5 (bo trên theo radius card) → H3 tên → shortDescription → ghost link "Xem chi tiết →" |
| Cấu trúc USP card | Icon lucide 28px màu `leaf-600` trong đĩa `leaf-100` 48px → H3 → mô tả 1–2 câu |
| Hover (desktop) | Nâng nhẹ: `shadow-card` + translateY(-2px), transition 200ms — mức tối đa cho phép ([MOTION](./MOTION.md)) |

---

## 5. Nhịp trang & xen kẽ nền

- Nền section xen kẽ `cream-50` → `cream-100` → `cream-50`… để phân section **không cần đường kẻ ngang** — đường kẻ full-width cắt trang là thẩm mỹ website cũ.
- Section đặc biệt được phép nền đậm: **Wholesale band** dùng nền `brown-900`, chữ `cream-50`, nút primary đảo màu (nền cream chữ nâu) — điểm nhấn chuyển đổi duy nhất của trang chủ, và vì cả trang sáng nên band tối tự động hút mắt.
- Footer nền `brown-950`, chữ `cream-100` — "đóng khung" trang, đối trọng với hero sáng.
- Tối đa **2 section nền đậm/trang** (Wholesale + Footer) — nhiều hơn là mất giá trị nhấn.

---

## 6. Bảng cấm thẩm mỹ

Chuyển hóa mục "Không sử dụng" trong brief thành quy tắc kiểm tra được:

| ❌ Cấm | Kiểm tra bằng |
|---|---|
| Gradient (nền, chữ, nút) | grep `gradient` trong code — chỉ được xuất hiện ở scrim ảnh (mục 2) |
| Glassmorphism | grep `backdrop-blur`, `bg-opacity` trên card/navbar |
| Neon, màu bão hòa cao | Mọi màu thuộc [COLOR_SYSTEM](./COLOR_SYSTEM.md) — không hex lạ |
| Quá nhiều icon | Icon chỉ ở: USP card, bảng thông tin, nút, footer contact — KHÔNG icon cạnh mỗi heading |
| Font nghệ thuật/thư pháp | Chỉ Be Vietnam Pro ([TYPOGRAPHY](./TYPOGRAPHY.md)) |
| Nhiều màu | Quy tắc 60/30/10, leaf ≤ 10% diện tích |
| Emoji trong UI chính thức | Emoji chỉ được phép trong nội dung blog Phase 2 nếu phù hợp giọng văn — không trong heading, nút, card |
| Stock illustration (người 3D, blob, sóng SVG) | Minh họa duy nhất được phép là motif sợi bánh + icon lucide |

---

## 7. Dark mode — quyết định

**Không làm dark mode.** Ghi thành quyết định để AI agent không tự thêm:

- Thương hiệu thực phẩm "sạch – tươi – sáng" — nền tối đi ngược thông điệp cốt lõi.
- Chi phí duy trì gấp đôi (mỗi màu, mỗi ảnh scrim phải có biến thể) cho một site brochure — không phục vụ metric nào trong [PRD](../01-foundation/PRD.md#3-mục-tiêu--success-metrics).
- Kỹ thuật: không khai báo `dark:` variant trong code; không dùng `prefers-color-scheme`.

---

## 8. Checklist review UI

- [ ] Mọi section theo anatomy mục 1; heading pattern nhất quán
- [ ] Ảnh đúng 3 tỷ lệ chuẩn, bo 16px, chữ trên ảnh có scrim
- [ ] Đếm nút primary từng màn hình: ≤ 1 (trừ cặp sticky bar)
- [ ] Nền xen kẽ đúng nhịp; ≤ 2 section nền đậm/trang
- [ ] Chạy đủ bảng cấm mục 6 (grep + nhìn)
- [ ] Không có `dark:` variant nào trong codebase
- [ ] So trang thật với anatomy — lệch thì sửa trang hoặc cập nhật tài liệu, không để lệch im lặng
