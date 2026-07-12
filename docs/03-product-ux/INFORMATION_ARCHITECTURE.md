# INFORMATION ARCHITECTURE — Kiến trúc thông tin

| Thuộc tính | Giá trị |
|---|---|
| Tài liệu | INFORMATION_ARCHITECTURE — Thanh Phượng |
| Version | 1.0.0 |
| Cập nhật | 2026-07-11 |
| Trạng thái | 🟡 Draft — chờ duyệt |
| Tài liệu liên quan | [SITE_MAP](./SITE_MAP.md) · [USER_FLOW](./USER_FLOW.md) · [PRD](../01-foundation/PRD.md) · [FRONTEND_RULE](../06-engineering/FRONTEND_RULE.md) |

---

## Mục lục

1. [Nguyên tắc IA](#1-nguyên-tắc-ia)
2. [Phân luồng đối tượng (audience wayfinding)](#2-phân-luồng-đối-tượng-audience-wayfinding)
3. [Content Model](#3-content-model)
4. [Hệ thống nhãn (Labeling System)](#4-hệ-thống-nhãn-labeling-system)
5. [Ưu tiên thông tin trong từng trang](#5-ưu-tiên-thông-tin-trong-từng-trang)
6. [Ma trận internal link](#6-ma-trận-internal-link)
7. [Breadcrumb](#7-breadcrumb)
8. [Checklist](#8-checklist)

---

## 1. Nguyên tắc IA

1. **Task-first, không phải org-first.** Cấu trúc theo việc khách cần làm (xem sản phẩm, kiểm chứng xưởng, đặt sỉ, tìm đường) — không theo cách xưởng tự nhìn mình.
2. **Liên hệ cách 1 chạm ở mọi nơi.** Bất kể đang ở trang nào, vị trí cuộn nào — luôn có nút gọi/Zalo trong tầm ngón cái (sticky bar mobile, navbar desktop).
3. **Độ sâu ≤ 2, không ngõ cụt.** Mọi trang kết thúc bằng lối đi tiếp (CTA hoặc link liên quan) — trang không có lối ra là trang làm rớt khách.
4. **Một khái niệm — một nhãn.** "Đặt sỉ" ở navbar phải là "Đặt sỉ" ở footer, breadcrumb, button. Đổi chữ tùy hứng làm khách tưởng là 2 thứ khác nhau.
5. **Nội dung tách khỏi giao diện.** Text/data nằm trong content model (mục 3), component chỉ render. Đây là điều kiện để AI agent cập nhật nội dung an toàn không đụng code UI.

---

## 2. Phân luồng đối tượng (audience wayfinding)

Hai luồng khách có nhu cầu khác nhau ([PRD mục 5](../01-foundation/PRD.md#5-personas)) được phân ngay từ hero:

```
                        HERO trang chủ
                 "Bánh hỏi tươi mỗi sáng…"
                /                          \
   [CTA phụ: Xem chính sách sỉ]      [CTA chính: Gọi đặt hàng]
        KHÁCH SỈ (B2B)                  MỌI KHÁCH (hành động ngay)
              │
   /quy-trinh-san-xuat  ←→  /dat-si
   (kiểm chứng)             (điều kiện + form)
              \                /
               Gọi / Zalo / Form  ✅
```

**Nguyên tắc:** không bắt khách tự nhận diện "tôi là B2B hay B2C" bằng cổng chọn (gate) — phân luồng bằng *nội dung và CTA đặt đúng chỗ*, khách tự rẽ tự nhiên.

---

## 3. Content Model

**Phần quan trọng nhất của tài liệu này.** Mọi nội dung động của site được mô hình hóa thành entity có schema rõ ràng, lưu tại `content/` trong repo dưới dạng **TypeScript object có type**.

**Trade-off đã cân nhắc:**
- **TS objects (chọn):** type-safe — thiếu field là build fail chứ không lỗi âm thầm trên production; AI agent sửa content có autocomplete + validation; không cần hạ tầng thêm.
- MDX: tốt cho bài viết dài → dùng cho blog Phase 2, không dùng cho data có cấu trúc.
- Headless CMS: thừa cho site ít thay đổi, tốn chi phí + độ phức tạp (đã là non-goal trong PRD).

### 3.1. `siteConfig` (nguồn NAP duy nhất trong code)

```typescript
// content/site-config.ts — ánh xạ 1:1 từ README mục 1, KHÔNG tự bịa giá trị
export const siteConfig = {
  brandName: "Thanh Phượng",
  fullName: "Xưởng bánh hỏi truyền thống Thanh Phượng",
  tagline: "Tươi mới mỗi ngày",
  foundedYear: 2003,
  address: {
    street: "210 Sư Vạn Hạnh",
    city: "Pleiku",
    province: "Gia Lai",
  },
  phone: "0395637279",          // dùng cho tel: link
  phoneDisplay: "0395 637 279", // dùng để hiển thị
  zaloUrl: "https://zalo.me/0395637279",
  email: "",                    // ⚠️ CẦN BỔ SUNG
  openingHours: "",             // ⚠️ CẦN BỔ SUNG — format schema.org, vd "Mo-Su 04:00-18:00"
} as const;
```

### 3.2. `Product`

```typescript
interface Product {
  slug: "banh-hoi" | "banh-uot" | "banh-beo" | (string & {}); // mở cho Horizon 2
  name: string;              // "Bánh hỏi"
  order: number;             // thứ tự hiển thị — bánh hỏi luôn #1 (sản phẩm chủ lực)
  shortDescription: string;  // dùng cho card (COPYWRITING 3.4)
  description: string;       // đoạn mở trang chi tiết
  specs: {
    packaging: string;       // quy cách ⚠️
    freshestWithin: string;  // "Trong ngày"
    storage: string;         // hướng dẫn bảo quản
  };
  servingSuggestions: string[]; // món ăn kèm
  images: { hero: string; macro: string; serving: string }; // map PHOTOGRAPHY_GUIDE C1–C9
  seo: { title: string; description: string };
}
```

### 3.3. Các entity còn lại (schema rút gọn)

| Entity | Fields | Dùng ở |
|---|---|---|
| `ProcessStep` | `order, title, description, image` | Timeline `/quy-trinh-san-xuat` + preview trang chủ (lấy 4 bước đầu) |
| `Usp` | `icon, title, description` | Section Why Choose Us |
| `FaqItem` | `question, answer, audience: "chung"\|"si"\|"le", showOnHome: boolean` | FAQ trang chủ (lọc `showOnHome`) + FAQ sỉ trong `/dat-si` (lọc `audience="si"`) — **một nguồn, hai chỗ render**, không chép tay 2 bản |
| `GalleryImage` | `src, alt, group, aspectRatio` | Gallery |
| `WholesalePolicy` | `minOrder ⚠️, deliveryArea ⚠️, orderCutoff ⚠️, advanceNotice, invoice ⚠️` | Bảng chính sách `/dat-si` |

**Quy tắc alt text (accessibility + SEO ảnh):** mô tả thật nội dung ảnh, chứa keyword khi tự nhiên — `"Sợi bánh hỏi mới hấp trên vỉ tre tại xưởng Thanh Phượng Pleiku"`, không nhồi nhét `"bánh hỏi pleiku gia lai giá rẻ"`.

---

## 4. Hệ thống nhãn (Labeling System)

Bảng nhãn chính thức — dùng **nguyên văn** ở mọi nơi (navbar, footer, breadcrumb, button, heading điều hướng):

| Route | Nhãn chính thức | Cấm dùng thay thế |
|---|---|---|
| `/` | Trang chủ | Home, Trang nhất |
| `/san-pham` | Sản phẩm | Menu, Cửa hàng, Shop |
| `/san-pham/banh-hoi` | Bánh hỏi | — |
| `/quy-trinh-san-xuat` | Quy trình | Nhà xưởng, Sản xuất, Về quy trình |
| `/dat-si` | Đặt sỉ | Bán sỉ, Wholesale, Hợp tác, Đại lý |
| `/lien-he` | Liên hệ | Contact, Thông tin |

**Lý do khắt khe:** website chỉ có ~7 trang; sự nhất quán tuyệt đối của nhãn là thứ tạo cảm giác "chỉn chu" — đúng tính cách thương hiệu *đều tay* ([BRAND mục 3](../02-brand/BRAND.md)).

---

## 5. Ưu tiên thông tin trong từng trang

Quy định **những gì khách phải thấy mà không cần cuộn** (above the fold, chuẩn màn 360×640):

| Trang | Bắt buộc above the fold |
|---|---|
| `/` | H1 + sub + CTA "Gọi đặt hàng" + ảnh hero. Không carousel, không video chèn trước |
| `/san-pham/*` | Tên bánh + ảnh hero + nút gọi |
| `/quy-trinh-san-xuat` | H1 + ảnh xưởng toàn cảnh (A1) — bằng chứng đập vào mắt ngay |
| `/dat-si` | H1 + câu intro + **SĐT hiển thị dạng text bấm được** (không chỉ trong nút) — khách sỉ nhiều người muốn thấy số để lưu |
| `/lien-he` | Địa chỉ + giờ mở cửa + nút Chỉ đường |

---

## 6. Ma trận internal link

Internal link có 2 nhiệm vụ: dẫn khách đi tiếp theo [USER_FLOW](./USER_FLOW.md) và truyền tín hiệu SEO trong cluster. Anchor text mô tả trang đích (không "bấm vào đây"):

| Từ trang | Link đến | Vị trí & anchor gợi ý |
|---|---|---|
| `/` | Tất cả trang chính | Navbar, footer, CTA từng section |
| `/san-pham/banh-hoi` | `/dat-si` | Khối sỉ: "Xem chính sách sỉ" |
| `/san-pham/banh-hoi` | 2 sản phẩm còn lại | Cuối trang: "Sản phẩm khác từ xưởng" |
| `/san-pham/banh-hoi` | `/quy-trinh-san-xuat` | Trong mô tả: "xem cách xưởng làm bánh mỗi đêm" |
| `/quy-trinh-san-xuat` | `/dat-si` | CTA cuối: "Trở thành khách sỉ" |
| `/quy-trinh-san-xuat` | Trang sản phẩm | Nhắc tên bánh trong bước nào thì link bánh đó |
| `/dat-si` | `/quy-trinh-san-xuat` | "Tham quan quy trình trước khi hợp tác" |
| `/lien-he` | `/dat-si` | Dòng dẫn khách sỉ |
| `/san-pham` (hub) | 3 sản phẩm + `/dat-si` | Card + wholesale band |

**Quy tắc:** mỗi trang nội dung có 2–4 internal link contextual (trong thân bài), không tính navbar/footer. Ít quá là mồ côi (orphan-ish), nhiều quá là loãng tín hiệu.

---

## 7. Breadcrumb

- Hiển thị từ cấp 2 trở xuống (trang chủ không cần): `Trang chủ / Sản phẩm / Bánh hỏi`.
- Nhãn khớp bảng mục 4; item cuối không phải link.
- Kèm schema `BreadcrumbList` (JSON-LD) — Google hiển thị đường dẫn đẹp trong kết quả tìm kiếm thay vì URL thô.

---

## 8. Checklist

- [ ] Mọi text hiển thị lấy từ content model, không hardcode trong component
- [ ] `siteConfig` khớp 100% với [README mục 1](../README.md#1-thông-tin-doanh-nghiệp--single-source-of-truth)
- [ ] Nhãn điều hướng khớp nguyên văn bảng mục 4
- [ ] Mỗi trang có 2–4 internal link contextual theo ma trận mục 6
- [ ] Không trang nào là ngõ cụt (có CTA/link đi tiếp ở cuối)
- [ ] Alt text mọi ảnh theo quy tắc mục 3.3
- [ ] FAQ chỉ có một nguồn dữ liệu, render 2 nơi bằng filter
