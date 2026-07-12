# MOTION — Chuyển động & Animation

| Thuộc tính | Giá trị |
|---|---|
| Tài liệu | MOTION — Thanh Phượng |
| Version | 1.0.0 |
| Cập nhật | 2026-07-11 |
| Trạng thái | 🟡 Draft — chờ duyệt |
| Tài liệu liên quan | [UI_RULE](./UI_RULE.md) · [UX_RULE](../03-product-ux/UX_RULE.md) · [ACCESSIBILITY](./ACCESSIBILITY.md) |

> **Triết lý:** motion ở đây như muối trong nồi nước lèo — có để món tròn vị, nêm quá tay là hỏng. Brief ghi rõ "không dùng quá nhiều hiệu ứng"; chuyển động chỉ được phép khi *giúp khách hiểu điều gì vừa xảy ra*, không bao giờ để "trang trông xịn".

---

## Mục lục

1. [Token chuyển động](#1-token-chuyển-động)
2. [Danh sách CHO PHÉP](#2-danh-sách-cho-phép)
3. [Danh sách CẤM](#3-danh-sách-cấm)
4. [prefers-reduced-motion](#4-prefers-reduced-motion)
5. [Quy tắc kỹ thuật & Framer Motion](#5-quy-tắc-kỹ-thuật--framer-motion)
6. [Checklist](#6-checklist)

---

## 1. Token chuyển động

| Token | Giá trị | Dùng cho |
|---|---|---|
| `duration-fast` | 150ms | Micro: đổi màu, focus ring, chevron xoay |
| `duration-base` | 200ms | Hover card/nút, navbar thu mỏng, sticky bar ẩn/hiện |
| `duration-reveal` | 400ms | Fade-up khi section vào viewport |
| `ease-out-soft` | `cubic-bezier(0.16, 1, 0.3, 1)` | Mọi chuyển động vào/hiện |
| `ease-in-out` | `cubic-bezier(0.45, 0, 0.55, 1)` | Accordion mở/đóng |

Không phát sinh duration/easing ngoài bảng. Không có gì trên site chuyển động lâu hơn **400ms**.

---

## 2. Danh sách CHO PHÉP

| Chuyển động | Spec | Mục đích |
|---|---|---|
| Hover nút/card | Đổi màu nền + translateY(-2px) + shadow-card, 200ms | Affordance: "cái này bấm được" |
| Focus ring | Xuất hiện tức thì (không transition — người dùng bàn phím cần phản hồi ngay) | Accessibility |
| Reveal section | Fade-in + translateY(16px→0), 400ms, **một lần duy nhất** (`viewport once`), stagger giữa card cùng nhóm 60ms | Dẫn mắt theo nhịp cuộn |
| Accordion FAQ | Height auto-animate + chevron xoay 180°, 200ms | Cho thấy nội dung từ đâu ra |
| Navbar thu/hiện | translateY, 200ms | Phản hồi hướng cuộn |
| Sticky bar ẩn khi bàn phím mở | translateY(100%), 200ms | Nhường chỗ form |
| Button loading | Spinner quay (chuyển động lặp duy nhất được phép — vì nó *là* thông tin trạng thái) | Feedback đang gửi |

**Giới hạn reveal:** chỉ áp cho section-level và card group; KHÔNG reveal từng đoạn văn, từng dòng — trang thành "trình diễn" thay vì tài liệu đọc được. Hero **không** reveal: nội dung quan trọng nhất phải hiện ngay lập tức (LCP + nguyên tắc 5 giây của [UX_RULE](../03-product-ux/UX_RULE.md)).

---

## 3. Danh sách CẤM

| ❌ Cấm | Lý do |
|---|---|
| Parallax, scroll-jacking | Chóng mặt trên mobile, phá cảm giác điều khiển ([UX_RULE mục 4](../03-product-ux/UX_RULE.md#4-anti-patterns--cấm-tuyệt-đối)) |
| Animation lặp vô hạn (pulse CTA, marquee chữ chạy, icon nhún) | Gây mỏi mắt, cảm giác "chợ" — ngược premium |
| Text animation hero (gõ chữ, chữ bay từng ký tự) | Trì hoãn thông điệp chính; trái nguyên tắc 5 giây |
| Zoom ảnh khi hover quá 1.03 lần | Ảnh thật phóng to lộ nét mềm; hiệu ứng "web bất động sản" |
| Transition khi chuyển trang (page transition) | Next.js SSG chuyển trang gần tức thì — thêm transition là *làm chậm* trải nghiệm thật |
| Animate thuộc tính layout (width/height/top/left, trừ accordion) | Gây reflow — giật trên máy tầm trung |
| Counter đếm số chạy (20 năm → đếm từ 0) | Màu mè không cần thiết; con số nên đứng yên trang trọng |

---

## 4. prefers-reduced-motion

Bắt buộc — một số người dùng bị chóng mặt/say chuyển động (vestibular disorder) và đã bật cài đặt hệ điều hành:

```css
@media (prefers-reduced-motion: reduce) {
  /* reveal hiển thị ngay, không translate */
  /* transition rút về 0.01ms; spinner loading được giữ (là thông tin) */
}
```

Với Framer Motion: dùng `useReducedMotion()` — khi true, render section không animation. Đây là hạng mục kiểm tra bắt buộc trong [ACCESSIBILITY](./ACCESSIBILITY.md).

---

## 5. Quy tắc kỹ thuật & Framer Motion

1. **Chỉ animate `transform` + `opacity`** — hai thuộc tính GPU-composited, không gây reflow; mượt cả trên điện thoại tầm trung 4G của khách.
2. **CSS trước, Framer Motion sau:** hover, focus, accordion, navbar → thuần CSS/Tailwind transition. Framer Motion **chỉ** cho reveal-on-scroll (`whileInView`, `viewport={{ once: true, margin: "-80px" }}`).
3. Component dùng Framer Motion phải là client component (`"use client"`) — bọc mỏng nhất có thể (`<RevealSection>` wrapper), không biến cả section thành client chỉ vì animation. Lý do: giữ phần lớn trang là Server Component → bundle JS nhỏ ([PRD mục 8](../01-foundation/PRD.md#8-yêu-cầu-phi-chức-năng): JS < 150KB).
4. Nếu sau này đo thấy Framer Motion chiếm bundle đáng kể so với nhu cầu (chỉ dùng fade-up), thay bằng CSS `@keyframes` + IntersectionObserver ~20 dòng — quyết định để ngỏ cho [DEVELOPMENT_PLAN](../06-engineering/DEVELOPMENT_PLAN.md) đo thực tế.

---

## 6. Checklist

- [ ] Không chuyển động nào > 400ms; token đúng bảng mục 1
- [ ] Reveal chỉ ở section/card group, `once: true`; hero không reveal
- [ ] Không xuất hiện bất kỳ mục nào trong danh sách cấm
- [ ] `prefers-reduced-motion` test thực tế (bật trong OS, cuộn cả site)
- [ ] Chỉ animate transform/opacity (trừ accordion height)
- [ ] `<RevealSection>` là client component mỏng; section nội dung vẫn là Server Component
