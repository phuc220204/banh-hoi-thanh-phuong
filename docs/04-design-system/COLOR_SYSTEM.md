# COLOR SYSTEM — Hệ thống màu

| Thuộc tính | Giá trị |
|---|---|
| Tài liệu | COLOR_SYSTEM — Thanh Phượng |
| Version | 1.0.0 |
| Cập nhật | 2026-07-11 |
| Trạng thái | 🟡 Draft — chờ duyệt |
| Tài liệu liên quan | [DESIGN_SYSTEM](./DESIGN_SYSTEM.md) · [ACCESSIBILITY](./ACCESSIBILITY.md) · [BRAND](../02-brand/BRAND.md) |

> **Định hướng từ brief:** không xanh dương chủ đạo; bảng màu gợi thực phẩm – truyền thống – sạch – cao cấp: cream, warm white, dark brown, leaf green, màu gạo, màu gỗ.

---

## Mục lục

1. [Bảng màu gốc (Primitive palette)](#1-bảng-màu-gốc-primitive-palette)
2. [Semantic tokens](#2-semantic-tokens)
3. [Tỷ lệ & vai trò màu](#3-tỷ-lệ--vai-trò-màu)
4. [Cặp màu được phép (contrast pairs)](#4-cặp-màu-được-phép-contrast-pairs)
5. [Mapping vào Tailwind / shadcn](#5-mapping-vào-tailwind--shadcn)
6. [Do & Don't](#6-do--dont)
7. [Checklist](#7-checklist)

---

## 1. Bảng màu gốc (Primitive palette)

### Cream — nền (từ "warm white" & "cream" của brief)

| Token | Hex | Dùng |
|---|---|---|
| `cream-50` | `#FBF8F3` | Nền chính toàn site |
| `cream-100` | `#F5EFE4` | Nền section xen kẽ (tạo nhịp mà không cần đường kẻ) |
| `cream-200` | `#EBE1CF` | Nền hover nhẹ, motif sợi bánh |
| `white` | `#FFFFFF` | Nền card/surface đặt trên cream |

### Brown — chữ & hành động (từ "dark brown" & "wood")

| Token | Hex | Dùng |
|---|---|---|
| `brown-950` | `#241A10` | Heading, logo |
| `brown-900` | `#35281B` | Body text, **nút primary** |
| `brown-700` | `#5A4936` | Text phụ |
| `brown-500` | `#8C7961` | Text muted, caption, placeholder |
| `brown-300` | `#C9B9A6` | Icon phụ, đường kẻ đậm |
| `border` | `#E4D9C6` | Border mặc định (cream–brown giao nhau) |

### Leaf — accent (từ "leaf green": lá hẹ, lá chuối)

| Token | Hex | Dùng |
|---|---|---|
| `leaf-700` | `#49633C` | Text accent nhỏ (đạt contrast trên cream) |
| `leaf-600` | `#5C7A4C` | Icon, badge, success, link hover |
| `leaf-100` | `#E9EFE3` | Nền badge/tag nhạt |

### Bổ trợ (dùng cực kỳ tiết chế)

| Token | Hex | Dùng |
|---|---|---|
| `rice-200` | `#EFDFC0` | Highlight nhẹ, nền minh họa (màu gạo) |
| `wood-500` | `#9A7B55` | Chi tiết trang trí hiếm (màu gỗ) |
| `error-600` | `#A9432F` | Lỗi form — đỏ đất nung ấm, không đỏ tươi |
| `warning-600` | `#B07A2A` | Cảnh báo (hiếm dùng) |

**Vì sao không có blue:** theo brief; và với thương hiệu thực phẩm ấm, một chấm xanh dương lạnh sẽ "lệch tông" ngay lập tức. Link trong bài viết dùng `brown-900` gạch chân hoặc `leaf-700` — không mặc định xanh của trình duyệt.

---

## 2. Semantic tokens

Component **chỉ được dùng semantic token**, không dùng primitive trực tiếp — nhờ đó đổi "vai" của màu không phải sửa component:

| Semantic token | Trỏ về | Ý nghĩa |
|---|---|---|
| `--background` | cream-50 | Nền trang |
| `--background-alt` | cream-100 | Nền section xen kẽ |
| `--surface` | white | Card, form, dropdown |
| `--foreground` | brown-900 | Chữ mặc định |
| `--heading` | brown-950 | Tiêu đề |
| `--muted-foreground` | brown-500 | Chữ phụ |
| `--border` | #E4D9C6 | Viền, divider |
| `--primary` / `--primary-foreground` | brown-900 / cream-50 | Nút chính |
| `--accent` / `--accent-foreground` | leaf-600 / white | Điểm nhấn |
| `--destructive` | error-600 | Lỗi |
| `--ring` | leaf-600 | Focus ring (accessibility) |

**Quyết định quan trọng — primary là NÂU, không phải xanh lá.** Lý do: (1) nút nâu đậm trên nền cream là công thức premium-food kinh điển (bao bì cao cấp, Muji); (2) xanh lá làm màu nút chính dễ trượt về cảm giác "organic shop đại trà"; (3) để leaf làm accent hiếm thì mỗi lần xuất hiện nó mới *đắt*. Trade-off: nút nâu ít "nổi" hơn nút màu rực — bù bằng kích thước, khoảng trắng và vị trí (mỗi màn hình chỉ 1 primary, theo [UI_RULE](./UI_RULE.md)).

---

## 3. Tỷ lệ & vai trò màu

Quy tắc **60 / 30 / 10**:

- **60% cream** — nền, khoảng trắng. Cảm giác "sạch" đến từ đây.
- **30% brown** — chữ, ảnh (ảnh xưởng vốn tông nâu ấm), nút.
- **10% leaf + bổ trợ** — icon USP, badge "làm mới hôm nay", success, motif.

Nếu screenshot một trang mà xanh lá chiếm > 10% diện tích → đang dùng sai hệ thống.

---

## 4. Cặp màu được phép (contrast pairs)

Chuẩn WCAG 2.1 AA: text thường ≥ 4.5:1, text lớn (≥ 24px hoặc ≥ 19px bold) ≥ 3:1. Chỉ dùng các cặp dưới đây cho chữ:

| Chữ | Nền | Tỷ lệ (xấp xỉ) | Kết luận |
|---|---|---|---|
| brown-950 | cream-50 / cream-100 / white | ~13:1 | ✅ Mọi cỡ |
| brown-900 | cream-50 / cream-100 / white | ~11:1 | ✅ Mọi cỡ |
| brown-700 | cream-50 / white | ~7:1 | ✅ Mọi cỡ |
| brown-500 | cream-50 / white | ~4.6:1 | ✅ Body trở lên; tránh cỡ < 14px |
| cream-50 | brown-900 (nút primary) | ~11:1 | ✅ |
| leaf-700 | cream-50 / white | ~5.5:1 | ✅ Text thường |
| leaf-600 | cream-50 / white | ~4.3:1 | ⚠️ Chỉ text lớn hoặc icon — không dùng cho body |
| white | leaf-600 | ~4.4:1 | ⚠️ Chỉ text lớn (badge, không đoạn văn) |
| Chữ trên ảnh | bất kỳ ảnh | — | Bắt buộc scrim gradient `brown-950` 55–70% opacity phía sau chữ ([UI_RULE](./UI_RULE.md)) |

Số liệu là ước tính thiết kế — **bắt buộc verify lại bằng tool contrast checker** khi build ([ACCESSIBILITY](./ACCESSIBILITY.md) có quy trình), vì chỉ cần lệch hex nhẹ là rớt chuẩn.

---

## 5. Mapping vào Tailwind / shadcn

```css
/* globals.css */
:root {
  --background: 40 50% 97%;            /* cream-50  #FBF8F3 */
  --background-alt: 39 46% 93%;        /* cream-100 #F5EFE4 */
  --card: 0 0% 100%;                   /* white */
  --foreground: 27 33% 16%;            /* brown-900 #35281B */
  --heading: 30 39% 10%;               /* brown-950 #241A10 */
  --muted-foreground: 33 18% 46%;      /* brown-500 #8C7961 */
  --border: 38 35% 83%;                /* #E4D9C6 */
  --input: 38 35% 83%;
  --primary: 27 33% 16%;
  --primary-foreground: 40 50% 97%;
  --accent: 100 23% 39%;               /* leaf-600 #5C7A4C */
  --accent-foreground: 0 0% 100%;
  --destructive: 9 57% 42%;            /* error-600 #A9432F */
  --ring: 100 23% 39%;
  --radius: 0.75rem;
}
```

```typescript
// tailwind.config.ts — extend.colors (trích)
colors: {
  background: "hsl(var(--background))",
  "background-alt": "hsl(var(--background-alt))",
  foreground: "hsl(var(--foreground))",
  heading: "hsl(var(--heading))",
  border: "hsl(var(--border))",
  primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
  accent: { DEFAULT: "hsl(var(--accent))", foreground: "hsl(var(--accent-foreground))" },
}
```

Giá trị HSL đã quy đổi từ hex mục 1 — khi build, developer verify lại quy đổi bằng tool (chênh 1 đơn vị HSL chấp nhận được).

---

## 6. Do & Don't

| ✅ Do | ❌ Don't |
|---|---|
| Nền xen kẽ cream-50 / cream-100 để tạo nhịp section | Gradient bất kỳ (kể cả cream→cream) |
| Leaf cho icon, badge, success — điểm nhấn nhỏ | Leaf làm nền section lớn hoặc màu nút primary |
| Đỏ đất nung `error-600` cho lỗi | Đỏ tươi #FF0000, xanh dương bất kỳ |
| Ảnh gánh phần "màu sắc" cho trang | Thêm màu mới khi thấy trang "nhạt" — trang nhạt là do thiếu ảnh/typography yếu, không phải thiếu màu |
| Scrim nâu khi đặt chữ lên ảnh | Chữ trắng "trần" trên ảnh sáng |
| Border ấm `#E4D9C6` | Border xám lạnh #E5E7EB (mặc định Tailwind — dễ lọt vào code nếu quên đổi token) |

---

## 7. Checklist

- [ ] Toàn bộ màu trong code trỏ về semantic token; grep không ra hex lạ
- [ ] Không xuất hiện màu xanh dương, gradient, neon ở bất kỳ đâu
- [ ] Mọi cặp chữ/nền nằm trong bảng mục 4; đã verify bằng contrast checker
- [ ] Screenshot từng trang: leaf ≤ 10% diện tích
- [ ] Border mặc định Tailwind đã bị override bằng border ấm
- [ ] Focus ring hiển thị rõ (leaf-600) trên mọi phần tử tương tác
