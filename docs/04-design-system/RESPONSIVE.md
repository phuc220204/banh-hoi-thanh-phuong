# RESPONSIVE — Quy tắc đáp ứng đa màn hình

| Thuộc tính | Giá trị |
|---|---|
| Tài liệu | RESPONSIVE — Thanh Phượng |
| Version | 1.0.0 |
| Cập nhật | 2026-07-11 |
| Trạng thái | 🟡 Draft — chờ duyệt |
| Tài liệu liên quan | [UX_RULE](../03-product-ux/UX_RULE.md) · [UI_RULE](./UI_RULE.md) · [COMPONENT_LIBRARY](./COMPONENT_LIBRARY.md) |

---

## Mục lục

1. [Breakpoints](#1-breakpoints)
2. [Quy tắc mobile-first trong code](#2-quy-tắc-mobile-first-trong-code)
3. [Biến đổi layout theo component](#3-biến-đổi-layout-theo-component)
4. [Ảnh responsive](#4-ảnh-responsive)
5. [Ma trận thiết bị kiểm thử](#5-ma-trận-thiết-bị-kiểm-thử)
6. [Checklist](#6-checklist)

---

## 1. Breakpoints

Dùng **nguyên bộ Tailwind mặc định**, không custom:

| Prefix | Min-width | Vai trò thiết kế |
|---|---|---|
| (base) | 0 | **Mobile — thiết kế gốc.** Chuẩn duyệt: 360px |
| `sm` | 640px | Điện thoại ngang / phablet — hiếm khi cần riêng |
| `md` | 768px | Tablet: grid 2 cột, tăng padding |
| `lg` | 1024px | **Ngưỡng chuyển hệ:** navbar đầy đủ thay hamburger, sticky bar tắt, zig-zag kích hoạt |
| `xl` | 1280px | Desktop rộng — tinh chỉnh nhẹ |

**Lý do không custom breakpoint:** bộ mặc định phủ đủ ca sử dụng của một brochure site; custom breakpoint là thứ AI agent sau này dễ dùng sai nhất. Quy ước quan trọng hơn con số: **`lg` là ranh giới mobile-hệ / desktop-hệ duy nhất** — mọi thay đổi hành vi lớn (nav, sticky bar, zig-zag) đều gắn vào `lg`, không rải rác mỗi thứ một breakpoint.

---

## 2. Quy tắc mobile-first trong code

1. Class không prefix = mobile; prefix chỉ để **mở rộng lên**: `grid-cols-1 md:grid-cols-2 lg:grid-cols-4`. Cấm viết kiểu desktop-first rồi `max-lg:` chữa lại — dấu hiệu thiết kế ngược quy trình.
2. Mỗi component chỉ nên "đổi hình" tối đa **2 lần** trên thang breakpoint (vd 1 cột → 2 → 4). Đổi 4–5 lần là component đang gánh quá nhiều vai.
3. Không ẩn nội dung theo breakpoint (`hidden lg:block` cho *nội dung*) — mobile nhận đủ thông tin như desktop, chỉ khác cách xếp. Ngoại lệ duy nhất: các phần tử *điều hướng trùng vai* (sticky bar ↔ nút navbar; hamburger ↔ nav ngang).
4. Chiều cao hero: mobile dùng `min-h-[85svh]` (svh — small viewport height, tránh lỗi thanh địa chỉ mobile của `100vh`), desktop để nội dung + ảnh quyết định, không ép fullscreen.

---

## 3. Biến đổi layout theo component

| Component | Mobile (base) | md | lg+ |
|---|---|---|---|
| Navbar | Logo + hamburger; menu Sheet | — | Nav ngang + nút Gọi ngay |
| StickyContactBar | Hiện | Hiện | **Ẩn** (vai trò chuyển cho navbar) |
| Hero | Ảnh 4:5, chữ trên ảnh có scrim, CTA full-width xếp dọc | — | Ảnh 16:9 hoặc split 2 cột chữ–ảnh; CTA nằm ngang |
| UspGrid | 1 cột | 2 cột | 4 cột |
| ProductGrid | 1 cột (card full) | 2 cột | 3 cột |
| AboutTeaser / ProcessTimeline | Xếp dọc: ảnh trên – chữ dưới (thứ tự cố định, không đảo) | — | Zig-zag 2 cột xen kẽ |
| WholesaleBand | Xếp dọc, CTA full-width | — | 1 hàng: text trái, nút phải |
| FaqAccordion | 1 cột full | — | max-w 760px căn giữa |
| Footer | 1 cột xếp chồng, NAP trên cùng | 2 cột | 3 cột |
| Form đặt sỉ | 1 cột | — | Vẫn 1 cột, max-w 560px — form nhiều cột tăng lỗi nhập, không tăng tốc độ |
| Bảng chính sách/thông tin | Chuyển dạng **danh sách dọc key–value** (không cuộn ngang) | Bảng | Bảng |

**Quy tắc bảng trên mobile:** cuộn ngang là failure — khách lớn tuổi không phát hiện ra vùng cuộn được. Bảng ≤ 2 cột giữ nguyên; bảng nhiều cột đổi thành thẻ dọc.

---

## 4. Ảnh responsive

1. **Art direction cho hero:** mobile và desktop dùng **2 crop khác nhau từ cùng ảnh gốc** (4:5 và 16:9 — đã yêu cầu chụp cả hai chiều trong [PHOTOGRAPHY_GUIDE mục 2](../02-brand/PHOTOGRAPHY_GUIDE.md#2-quy-tắc-kỹ-thuật)). Kỹ thuật: `next/image` `fill` + container aspect-ratio đổi theo breakpoint + `object-position` chỉnh tâm; hoặc 2 ảnh với `hidden lg:block` (ngoại lệ ẩn/hiện hợp lệ vì là cùng một nội dung).
2. **`sizes` bắt buộc đúng thực tế** cho mọi `next/image`: vd ProductCard `sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"`. Thiếu `sizes` khi dùng `fill` → trình duyệt tải ảnh to nhất → phá LCP trên 4G. Đây là lỗi âm thầm phổ biến nhất của Next.js image.
3. Gallery mobile 2 cột (ảnh nhỏ) — dùng biến thể ảnh nhỏ, không tải bản 2400px.
4. Ảnh dưới màn hình đầu: lazy mặc định của next/image; duy nhất hero có `priority`.

---

## 5. Ma trận thiết bị kiểm thử

Test trên thiết bị thật tối thiểu 2 máy (1 Android tầm trung + 1 iPhone), còn lại DevTools:

| Thiết bị | Viewport | Trọng tâm kiểm tra |
|---|---|---|
| Android tầm trung (thật) | 360×800 | Chuẩn duyệt chính: sticky bar, form, tốc độ 4G |
| iPhone (thật) | 390×844 | Safe-area sticky bar, `svh`, Safari quirks |
| Máy nhỏ | 320×568 | Không vỡ layout, chữ không tràn (chỉ cần "sống được") |
| Tablet | 768×1024 | Grid 2 cột, navbar vẫn hamburger |
| Laptop | 1366×768 | Hero không choán quá màn hình, section-y desktop |
| Desktop | 1440×900 | Container 1200px căn giữa, khoảng trắng hai bên |

Xoay ngang điện thoại (landscape ~ 800×360): không cần đẹp, chỉ cần không vỡ và sticky bar không che quá 25% màn hình.

---

## 6. Checklist

- [ ] Duyệt mọi trang ở 360px trước khi xem desktop ([UX_RULE nguyên tắc 3](../03-product-ux/UX_RULE.md))
- [ ] Grep `max-lg:`/`max-md:` — xuất hiện là xét lại (dấu hiệu desktop-first)
- [ ] Không `hidden lg:block` cho nội dung (chỉ cho điều hướng trùng vai / art-direction ảnh)
- [ ] Mọi `next/image` có `sizes` đúng; chỉ hero có `priority`
- [ ] Bảng nhiều cột đã đổi dạng dọc trên mobile — không cuộn ngang ở bất kỳ đâu
- [ ] Test đủ ma trận mục 5, gồm 2 thiết bị thật
