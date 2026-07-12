# ACCESSIBILITY — Khả năng tiếp cận (WCAG 2.1 AA)

| Thuộc tính | Giá trị |
|---|---|
| Tài liệu | ACCESSIBILITY — Thanh Phượng |
| Version | 1.0.0 |
| Cập nhật | 2026-07-11 |
| Trạng thái | 🟡 Draft — chờ duyệt |
| Tài liệu liên quan | [COLOR_SYSTEM](./COLOR_SYSTEM.md) · [TYPOGRAPHY](./TYPOGRAPHY.md) · [MOTION](./MOTION.md) · [UX_RULE](../03-product-ux/UX_RULE.md) |

> **Vì sao AA không phải "cho có":** tệp khách chính của Thanh Phượng gồm nhiều người 45–60 tuổi — mắt kém hơn, tay kém chính xác hơn, quen zoom chữ. Với site này, accessibility **trùng khít với UX của khách hàng trả tiền** — mỗi tiêu chí dưới đây đều quy được ra doanh thu, không phải compliance hình thức.

---

## Mục lục

1. [Cấu trúc & semantic HTML](#1-cấu-trúc--semantic-html)
2. [Màu & thị giác](#2-màu--thị-giác)
3. [Bàn phím & focus](#3-bàn-phím--focus)
4. [Ảnh & media](#4-ảnh--media)
5. [Form](#5-form)
6. [Screen reader & ARIA](#6-screen-reader--aria)
7. [Zoom & reflow](#7-zoom--reflow)
8. [Quy trình kiểm tra](#8-quy-trình-kiểm-tra)
9. [Checklist tổng](#9-checklist-tổng)

---

## 1. Cấu trúc & semantic HTML

- `<html lang="vi">` — thiếu là screen reader đọc tiếng Việt bằng giọng tiếng Anh, không nghe nổi.
- Landmark đầy đủ: `<header>` (navbar) · `<main>` (duy nhất 1/trang) · `<nav aria-label="Điều hướng chính">` · `<footer>`. Section lớn dùng `<section>` có heading.
- Heading đúng cấp, không nhảy ([TYPOGRAPHY mục 4](./TYPOGRAPHY.md#4-hierarchy-trong-trang)) — heading outline là "mục lục" mà người dùng screen reader nhảy qua lại.
- **Skip link** "Bỏ qua đến nội dung chính" — phần tử focusable đầu tiên, ẩn thị giác, hiện khi focus; nhảy tới `#main`.
- Nút là `<button>`, điều hướng là `<a>` — đã quy định ở [COMPONENT_LIBRARY 2.1](./COMPONENT_LIBRARY.md#21-button); div-có-onClick là lỗi chặn merge.

## 2. Màu & thị giác

- Cặp màu chữ/nền chỉ dùng trong bảng đã duyệt ([COLOR_SYSTEM mục 4](./COLOR_SYSTEM.md#4-cặp-màu-được-phép-contrast-pairs)); verify bằng tool khi build.
- **Không truyền đạt thông tin chỉ bằng màu:** lỗi form = viền đỏ **+ icon + chữ mô tả**; link trong đoạn văn = màu **+ gạch chân** (không chỉ đổi màu — người mù màu đỏ-lục không phân biệt leaf với brown nhạt).
- Contrast phần tử phi văn bản (viền input, icon chức năng) ≥ 3:1 với nền.

## 3. Bàn phím & focus

- Mọi tương tác làm được bằng bàn phím: Tab đi tới, Enter/Space kích hoạt, Esc đóng Sheet menu, mũi tên trong accordion (Radix lo sẵn — đừng phá).
- Focus ring: 2px `leaf-600`, offset 2px — **không bao giờ** `outline: none` mà không có thay thế; dùng `:focus-visible` để ring chỉ hiện với bàn phím, không hiện khi click chuột.
- Thứ tự tab = thứ tự thị giác; không `tabindex` dương.
- Mở Sheet menu mobile: focus trap trong menu, đóng trả focus về nút hamburger (Radix Sheet có sẵn).

## 4. Ảnh & media

- Ảnh nội dung: `alt` mô tả thật theo quy tắc [IA mục 3.3](../03-product-ux/INFORMATION_ARCHITECTURE.md#33-các-entity-còn-lại).
- Ảnh thuần trang trí (motif sợi bánh, texture): `alt=""` + `aria-hidden` nếu là SVG inline — để screen reader bỏ qua thay vì đọc "image".
- Bản đồ facade ([COMPONENT_LIBRARY 3.8](./COMPONENT_LIBRARY.md#38-gallerygrid--mapembed)): nút mở map có label rõ; địa chỉ luôn tồn tại dạng **text** ngay cạnh — thông tin không bị nhốt trong iframe/ảnh.

## 5. Form

- Mỗi input có `<label htmlFor>` thật (không aria-label thay thế cho form dài) — label hiển thị đồng thời tăng vùng bấm.
- Lỗi: `aria-describedby` trỏ tới message; `aria-invalid="true"`; focus tự chuyển về trường lỗi đầu tiên khi submit fail.
- Trường bắt buộc: đánh dấu bằng chữ "(không bắt buộc)" ở trường *tùy chọn* — đảo chiều thông lệ dấu sao (*) vì form này hầu hết bắt buộc, và dấu * không được mọi người hiểu.
- Success/error công bố bằng vùng `aria-live="polite"` — người dùng screen reader biết form đã gửi mà không phải dò lại trang.
- Honeypot: input ẩn phải `tabindex="-1"` + `aria-hidden="true"` + `autocomplete="off"` — nếu chỉ ẩn bằng CSS, người dùng bàn phím/screen reader sẽ rơi vào và "tự biến mình thành bot".

## 6. Screen reader & ARIA

- **ARIA ít nhất có thể** — semantic HTML trước, ARIA chỉ vá chỗ HTML không diễn đạt được. ARIA sai còn tệ hơn không có.
- Sticky bar: `<nav aria-label="Liên hệ nhanh">`; nút "Gọi ngay" là `<a href="tel:...">` — tự đọc đúng.
- Breadcrumb: `<nav aria-label="Đường dẫn">` + `aria-current="page"` cho item cuối.
- Icon kèm chữ: `aria-hidden` trên icon. Nút chỉ-icon (hamburger): `aria-label="Mở menu"` / `"Đóng menu"` + `aria-expanded`.
- Link mở tab mới (Maps, Zalo): thêm sr-only "(mở trong ứng dụng/tab mới)" hoặc chấp nhận hành vi mặc định app-switch của mobile — quyết: chỉ thêm cho link desktop `target="_blank"`.

## 7. Zoom & reflow

- Zoom 200% (desktop 1280px): không mất nội dung, không cuộn ngang — layout đã max-width + wrap tự nhiên nên đạt, nhưng phải test thật.
- Chặn không được `user-scalable=no` / `maximum-scale=1` trong viewport meta — khách lớn tuổi *sẽ* pinch-zoom, cấm zoom là cấm khách đọc.
- Chữ tôn trọng cài đặt font-size hệ điều hành ở mức hợp lý (dùng rem, không px cứng cho font-size trong CSS tùy chỉnh).

## 8. Quy trình kiểm tra

| Bước | Công cụ | Chuẩn đạt |
|---|---|---|
| 1. Tự động mỗi trang | Lighthouse Accessibility | ≥ 95 (100 là mục tiêu — site nhỏ đạt được) |
| 2. Tự động sâu | axe DevTools | 0 lỗi critical/serious |
| 3. Bàn phím thủ công | Tab toàn trang, thao tác form + menu + FAQ không chuột | Hoàn thành mọi flow |
| 4. Screen reader | VoiceOver (iPhone thật — trùng thiết bị khách) đọc trang chủ + /dat-si | Hiểu được nội dung + submit được form |
| 5. Zoom | 200% desktop + pinch-zoom mobile | Không mất nội dung, không cấm zoom |
| 6. Reduced motion | Bật trong OS | Theo [MOTION mục 4](./MOTION.md#4-prefers-reduced-motion) |

Chạy đủ 6 bước trước launch (nằm trong [CHECKLIST](../06-engineering/CHECKLIST.md)); bước 1–2 chạy lại mỗi lần thêm trang/section mới.

## 9. Checklist tổng

- [ ] `lang="vi"`, landmark đủ, 1 `<main>`, heading không nhảy cấp, có skip link
- [ ] Không thông tin nào truyền đạt chỉ bằng màu; contrast theo bảng COLOR_SYSTEM
- [ ] Tab được toàn site; focus-visible ring rõ; không tabindex dương; không outline:none trần
- [ ] Alt đúng cho ảnh nội dung, rỗng cho trang trí; địa chỉ tồn tại dạng text
- [ ] Form: label thật, aria-describedby lỗi, aria-live cho kết quả, honeypot ẩn đúng cách
- [ ] Không chặn zoom; test 200%
- [ ] Đủ 6 bước quy trình mục 8, kể cả VoiceOver trên thiết bị thật
