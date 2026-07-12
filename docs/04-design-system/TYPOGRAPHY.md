# TYPOGRAPHY — Hệ thống chữ

| Thuộc tính | Giá trị |
|---|---|
| Tài liệu | TYPOGRAPHY — Thanh Phượng |
| Version | 1.0.0 |
| Cập nhật | 2026-07-11 |
| Trạng thái | 🟡 Draft — chờ duyệt |
| Tài liệu liên quan | [DESIGN_SYSTEM](./DESIGN_SYSTEM.md) · [UX_RULE](../03-product-ux/UX_RULE.md) · [UI_RULE](./UI_RULE.md) |

---

## Mục lục

1. [Lựa chọn font](#1-lựa-chọn-font)
2. [Type scale](#2-type-scale)
3. [Quy tắc riêng cho tiếng Việt](#3-quy-tắc-riêng-cho-tiếng-việt)
4. [Hierarchy trong trang](#4-hierarchy-trong-trang)
5. [Cấu hình kỹ thuật (next/font + Tailwind)](#5-cấu-hình-kỹ-thuật-nextfont--tailwind)
6. [Do & Don't](#6-do--dont)
7. [Checklist](#7-checklist)

---

## 1. Lựa chọn font

**Quyết định: MỘT font duy nhất — Be Vietnam Pro** (weights 400 / 500 / 600 / 700) cho cả heading lẫn body.

**Lý do chọn Be Vietnam Pro** (trong 3 ứng viên của brief):

| Tiêu chí | Be Vietnam Pro ✅ | Inter | Manrope |
|---|---|---|---|
| Dấu tiếng Việt | **Thiết kế gốc cho tiếng Việt** — dấu đặt chuẩn, đẹp ở mọi weight | Hỗ trợ tốt nhưng là font Latin mở rộng | Hỗ trợ ổn, dấu hơi sát ở weight đậm |
| Tính cách | Ấm, thân thiện, hơi geometric — hợp brand gia đình + hiện đại | Trung tính kiểu công nghệ/UI | Tròn trịa hiện đại |
| Câu chuyện | Tên font là "Việt Nam" — cộng hưởng thương hiệu truyền thống Việt | — | — |

**Lý do dùng 1 font thay vì cặp font (trade-off):** thêm font thứ hai = thêm file tải + thêm quyết định "chỗ này dùng font nào" (nguồn lỗi nhất quán). Độ tương phản heading/body tạo bằng **size + weight + màu** (heading `brown-950` weight 600–700 vs body `brown-900` weight 400) — đủ phân cấp mà giao diện thuần khiết hơn. Nếu Phase 2 cần chất "editorial" cho blog, lúc đó mới cân nhắc serif hiển thị, và phải cập nhật tài liệu này trước.

Fallback stack: `"Be Vietnam Pro", system-ui, -apple-system, "Segoe UI", sans-serif`.

---

## 2. Type scale

Scale xây quanh body 16px, bước nhảy ~1.25, có cặp giá trị mobile/desktop (fluid bằng breakpoint, không dùng clamp phức tạp):

| Token | Mobile | Desktop | Weight | Line-height | Dùng cho |
|---|---|---|---|---|---|
| `display` | 34px | 52px | 700 | 1.15 | H1 hero trang chủ (duy nhất) |
| `h1` | 30px | 40px | 700 | 1.2 | H1 trang con |
| `h2` | 24px | 32px | 600 | 1.25 | Heading section |
| `h3` | 19px | 22px | 600 | 1.35 | Tiêu đề card, bước quy trình |
| `body-lg` | 18px | 18px | 400 | 1.7 | Sub-headline, đoạn lead |
| `body` | 16px | 16px | 400 | 1.7 | Mặc định toàn site |
| `small` | 14px | 14px | 400–500 | 1.5 | Chú thích, meta, footer |
| `eyebrow` | 13px | 13px | 600 | 1.2 | Label trên H2 — UPPERCASE, letter-spacing 0.08em, màu `leaf-700` |

Letter-spacing: `display`/`h1` dùng `-0.01em` (chữ lớn hơi sít lại cho chắc); body giữ 0; chỉ eyebrow được giãn.

**Vì sao line-height body tới 1.7:** tiếng Việt có tầng dấu trên/dưới (ế, ộ, ữ…) — line-height 1.5 kiểu template tiếng Anh làm dấu dòng trên gần chạm chữ dòng dưới, đọc mệt. 1.7 là điểm cân bằng thoáng-mà-không-rời-rạc cho đoạn văn tiếng Việt 16px.

---

## 3. Quy tắc riêng cho tiếng Việt

1. **Không UPPERCASE đoạn dài.** Chữ hoa tiếng Việt vẫn mang dấu (ĐẶT SỈ, TƯƠI MỚI) — cả câu uppercase làm dấu dày đặc khó đọc. Uppercase chỉ cho eyebrow ≤ 3–4 từ và label nút ngắn.
2. **Kiểm tra dấu ở weight 700.** Một số tổ hợp (ắ, ễ, ỗ) ở size nhỏ + weight đậm có thể dính nét — duyệt bằng chuỗi test: `"Ễ Ỗ Ắ Ặ Ữ Ự ơi giữa đêm, bột ệt ộp"` ở mọi cỡ chữ trong scale.
3. **Không justify** (đã cấm ở [UX_RULE mục 3](../03-product-ux/UX_RULE.md#3-khả-năng-đọc-readability)) — tiếng Việt nhiều từ 1–2 âm tiết, justify tạo sông trắng nặng.
4. **Ngắt dòng thân thiện:** tránh để trơ một từ cuối đoạn ở heading (dùng `text-wrap: balance` cho heading — CSS hiện đại xử lý tự động).
5. **Số điện thoại dùng `font-variant-numeric: tabular-nums`** ở các bảng/nơi cần thẳng cột.

---

## 4. Hierarchy trong trang

- **Đúng 1 H1 mỗi trang**, nội dung theo [COPYWRITING](../02-brand/COPYWRITING.md) — vừa là quy tắc SEO vừa là trục thị giác.
- Heading không nhảy cấp (H2 → H4 ❌) — cấu trúc heading là mục lục máy đọc (screen reader + Google).
- Pattern heading section chuẩn (lặp lại mọi section để tạo nhịp quen mắt):

```
[eyebrow]      SẢN PHẨM                      ← 13px, leaf-700, uppercase
[motif]        ———  ———  ———                 ← divider sợi bánh (tùy chọn)
[H2]           Sản phẩm từ xưởng             ← 24/32px, brown-950
[lead]         Ba món bánh truyền thống…     ← body-lg, brown-700, max 680px
```

---

## 5. Cấu hình kỹ thuật (next/font + Tailwind)

```typescript
// app/layout.tsx
import { Be_Vietnam_Pro } from "next/font/google";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],   // BẮT BUỘC có "vietnamese" — thiếu là dấu render bằng font fallback, chữ "lởm chởm"
  weight: ["400", "500", "600", "700"],
  display: "swap",                     // hiện chữ bằng fallback trong lúc tải — không màn hình trắng chữ
  variable: "--font-sans",
});
```

**Vì sao `next/font` thay vì `<link>` Google Fonts:** next/font tự host file font cùng domain — bỏ 1 lượt kết nối tới googleapis (nhanh hơn trên 4G), tự sinh `size-adjust` cho fallback để **chống CLS** khi font swap, và không rò rỉ IP người dùng sang Google.

```typescript
// tailwind.config.ts — trích
fontFamily: { sans: ["var(--font-sans)", "system-ui", "sans-serif"] },
fontSize: {
  display: ["2.125rem", { lineHeight: "1.15", letterSpacing: "-0.01em", fontWeight: "700" }],
  "display-lg": ["3.25rem", { lineHeight: "1.15", letterSpacing: "-0.01em", fontWeight: "700" }],
  h2: ["1.5rem", { lineHeight: "1.25", fontWeight: "600" }],
  "h2-lg": ["2rem", { lineHeight: "1.25", fontWeight: "600" }],
  // ... theo đủ bảng scale mục 2
}
```

(Quy ước cặp `x` / `x-lg`: component viết `text-display lg:text-display-lg` — tường minh, dễ đọc hơn clamp.)

---

## 6. Do & Don't

| ✅ Do | ❌ Don't |
|---|---|
| 1 font, 4 weight, 8 token size — hết | Thêm font thư pháp/script (cấm trong brief), thêm size ngoài scale |
| Tương phản bằng size + weight + màu | Tương phản bằng italic tràn lan (italic tiếng Việt + dấu khó đọc — chỉ dùng cho nhấn từ đơn lẻ) |
| `subsets: ["vietnamese"]` | Quên subset — lỗi kinh điển làm dấu tiếng Việt render lệch font |
| `text-wrap: balance` cho heading | Ngắt dòng thủ công bằng `<br>` trong heading responsive |
| Body 16px trở lên | Chữ 12–13px cho nội dung cần đọc |

---

## 7. Checklist

- [ ] Font load qua next/font, có subset `vietnamese`, `display: swap`
- [ ] Mọi size trong code thuộc scale mục 2 — không có `text-[17px]` tùy hứng
- [ ] Chuỗi test dấu (mục 3.2) hiển thị sạch ở mọi token size, weight 400–700
- [ ] Mỗi trang đúng 1 H1; heading không nhảy cấp (kiểm bằng audit accessibility)
- [ ] Body line-height 1.7; không justify; không uppercase đoạn dài
- [ ] CLS do font swap < 0.02 (đo Lighthouse)
