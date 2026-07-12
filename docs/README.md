# 📚 THANH PHƯỢNG — Documentation Hub

> Hệ thống tài liệu phát triển thương hiệu & website cho **Xưởng bánh hỏi truyền thống Thanh Phượng**.
> Nguyên tắc làm việc: **Documentation Driven Development (DDD)** — tài liệu là *single source of truth*; mọi quyết định về design, content, code đều phải truy vết được về một tài liệu trong thư mục này.

| Thuộc tính | Giá trị |
|---|---|
| Version | 1.0.0 |
| Cập nhật lần cuối | 2026-07-11 |
| Trạng thái | 🟢 Hoàn thành 27/27 tài liệu — sẵn sàng Phase 0 (chuẩn bị) + Phase 2 (build) |
| Maintainer | Trần Hoàng Phúc |
| Tech stack đã chốt | Next.js (App Router) · Tailwind CSS · shadcn/ui · Vercel |

---

## Mục lục

1. [Thông tin doanh nghiệp — Single Source of Truth](#1-thông-tin-doanh-nghiệp--single-source-of-truth)
2. [Cấu trúc thư mục](#2-cấu-trúc-thư-mục)
3. [Thứ tự đọc theo vai trò](#3-thứ-tự-đọc-theo-vai-trò)
4. [Quy ước tài liệu](#4-quy-ước-tài-liệu)
5. [Trạng thái tài liệu](#5-trạng-thái-tài-liệu)
6. [Tech stack & lý do lựa chọn](#6-tech-stack--lý-do-lựa-chọn)
7. [Thông tin cần bổ sung](#7-thông-tin-cần-bổ-sung)
8. [Checklist trước khi làm việc](#8-checklist-trước-khi-làm-việc)

---

## 1. Thông tin doanh nghiệp — Single Source of Truth

⚠️ **Quy tắc bắt buộc:** mọi tài liệu, meta tag, schema JSON-LD, footer, Google Business Profile **phải lấy thông tin từ bảng này**, không tự viết lại theo trí nhớ.

**Lý do:** Local SEO yêu cầu **NAP consistency** (Name – Address – Phone đồng nhất tuyệt đối trên mọi kênh). Chỉ cần lệch một ký tự giữa website và Google Business Profile là Google giảm độ tin cậy của doanh nghiệp trong kết quả tìm kiếm địa phương.

| Trường | Giá trị |
|---|---|
| Tên thương hiệu | **Thanh Phượng** |
| Tên đầy đủ | Xưởng bánh hỏi truyền thống Thanh Phượng |
| Lĩnh vực | Sản xuất bánh hỏi, bánh ướt, bánh bèo |
| Mô hình kinh doanh | Sản xuất trực tiếp — bán sỉ & lẻ, không qua trung gian |
| Sản phẩm | Bánh hỏi · Bánh ướt · Bánh bèo |
| Khách hàng mục tiêu | Quán ăn, nhà hàng, đại lý, người mua lẻ, khách đặt số lượng lớn |
| Địa chỉ | 210 Sư Vạn Hạnh, Pleiku, Gia Lai |
| Điện thoại | **0395 637 279** — hiển thị có khoảng cách cho dễ đọc; link kỹ thuật luôn là `tel:0395637279` |
| Zalo | 0395 637 279 *(giả định trùng SĐT — báo lại nếu Zalo dùng số khác)* |
| Email | ⚠️ CẦN BỔ SUNG |
| Giờ hoạt động | ⚠️ CẦN BỔ SUNG |
| Năm thành lập | 2003 — hơn 20 năm nghề |
| Domain | ⚠️ CẦN BỔ SUNG — đề xuất: `banhhoithanhphuong.vn` |
| Logo | ✅ Đã chọn Concept A "Vỉ bánh" + tagline "Tươi mới mỗi ngày" — cần vẽ file logo chính thức ([BRAND mục 5](./02-brand/BRAND.md)) |

---

## 2. Cấu trúc thư mục

```
docs/
├── README.md                  ← Bạn đang ở đây. Đọc đầu tiên.
│
├── 01-foundation/             # CHIẾN LƯỢC — trả lời "làm gì, cho ai, tại sao"
│   ├── PRD.md                 # Product Requirements Document
│   ├── VISION.md              # Tầm nhìn, sứ mệnh, giá trị cốt lõi
│   └── ROADMAP.md             # Lộ trình theo phase, milestone, DoD
│
├── 02-brand/                  # THƯƠNG HIỆU — trả lời "chúng ta là ai, nói giọng gì"
│   ├── BRAND.md               # Positioning, brand story, logo concept, voice & tone
│   ├── COPYWRITING.md         # Nguyên tắc viết, thông điệp chủ đạo, copy mẫu từng section
│   └── PHOTOGRAPHY_GUIDE.md   # Art direction + shot list ảnh cần chụp
│
├── 03-product-ux/             # CẤU TRÚC & TRẢI NGHIỆM — trả lời "website có gì, đi thế nào"
│   ├── SITE_MAP.md            # Sơ đồ trang, URL structure
│   ├── INFORMATION_ARCHITECTURE.md  # Phân cấp thông tin, navigation
│   ├── USER_FLOW.md           # Luồng khách sỉ / khách lẻ / khách đặt tiệc
│   └── UX_RULE.md             # Nguyên tắc UX xuyên suốt
│
├── 04-design-system/          # HỆ THỐNG THIẾT KẾ — trả lời "trông như thế nào"
│   ├── DESIGN_SYSTEM.md       # Tổng quan + design tokens
│   ├── COLOR_SYSTEM.md        # Bảng màu, semantic color, contrast
│   ├── TYPOGRAPHY.md          # Font, scale, line-height
│   ├── COMPONENT_LIBRARY.md   # Spec từng component (Button, Card, Navbar…)
│   ├── ICONOGRAPHY.md         # Bộ icon, quy tắc dùng
│   ├── UI_RULE.md             # Spacing, radius, shadow, grid, section layout
│   ├── MOTION.md              # Animation principles (tối giản)
│   ├── RESPONSIVE.md          # Breakpoints, mobile-first rules
│   └── ACCESSIBILITY.md       # WCAG 2.1 AA checklist
│
├── 05-content-seo/            # NỘI DUNG & SEO — trả lời "viết gì, xếp hạng bằng gì"
│   ├── CONTENT_GUIDE.md       # Content model, quy trình sản xuất nội dung
│   └── SEO.md                 # Keyword map, content cluster, schema, Local SEO, GBP
│
├── 06-engineering/            # KỸ THUẬT — trả lời "code thế nào, deploy ra sao"
│   ├── FRONTEND_RULE.md       # Coding conventions, cấu trúc project Next.js
│   ├── DEVELOPMENT_PLAN.md    # Kế hoạch build theo sprint
│   ├── DEPLOYMENT.md          # Vercel, domain, env, monitoring
│   └── CHECKLIST.md           # Pre-launch checklist tổng
│
└── 07-ai/                     # AI OPERATIONS
    └── AI_PROMPT.md           # Prompt library cho AI agent phát triển tiếp
```

**Nguyên tắc phụ thuộc giữa các folder:** folder số nhỏ là *upstream* của folder số lớn. Ví dụ `04-design-system` không được mâu thuẫn với `02-brand`; nếu mâu thuẫn, sửa tài liệu downstream.

---

## 3. Thứ tự đọc theo vai trò

| Vai trò | Đọc bắt buộc (theo thứ tự) | Đọc tham khảo |
|---|---|---|
| Product Manager | README → PRD → VISION → ROADMAP | Toàn bộ |
| Brand / Content | README → BRAND → COPYWRITING → CONTENT_GUIDE → SEO | PRD, PHOTOGRAPHY_GUIDE |
| UI Designer | README → BRAND → DESIGN_SYSTEM → COLOR → TYPOGRAPHY → COMPONENT_LIBRARY → UI_RULE | SITE_MAP, PHOTOGRAPHY_GUIDE |
| UX Designer | README → PRD → USER_FLOW → INFORMATION_ARCHITECTURE → UX_RULE → ACCESSIBILITY | BRAND |
| Frontend Developer | README → FRONTEND_RULE → DESIGN_SYSTEM → COMPONENT_LIBRARY → RESPONSIVE → DEVELOPMENT_PLAN | Toàn bộ 04-design-system |
| SEO Specialist | README → SEO → CONTENT_GUIDE → SITE_MAP | PRD, COPYWRITING |
| **AI Agent** | README → **AI_PROMPT** → tài liệu liên quan đến task được giao | Theo chỉ dẫn trong AI_PROMPT |

> **Ghi chú cho AI Agent:** trước khi thực hiện bất kỳ task nào, load `README.md` + `07-ai/AI_PROMPT.md` + các file được liệt kê trong mục "Context cần load" của prompt tương ứng. Không tự bịa thông tin doanh nghiệp — luôn lấy từ mục 1 của file này.

---

## 4. Quy ước tài liệu

### 4.1. Metadata header

Mỗi file `.md` (trừ README) bắt đầu bằng bảng metadata:

```markdown
| Thuộc tính | Giá trị |
|---|---|
| Tài liệu | PRD — Product Requirements Document |
| Version | 1.0.0 |
| Cập nhật | 2026-07-11 |
| Trạng thái | 🟢 Đã duyệt / 🟡 Draft / 🔴 Lỗi thời |
| Tài liệu liên quan | [VISION](./VISION.md), [ROADMAP](./ROADMAP.md) |
```

### 4.2. Versioning

Theo semantic versioning rút gọn:
- **Major (1.x.x → 2.0.0):** thay đổi quyết định chiến lược (đổi positioning, đổi scope).
- **Minor (x.1.x):** thêm nội dung mới không phá vỡ nội dung cũ.
- **Patch (x.x.1):** sửa lỗi chính tả, format.

### 4.3. Cross-link

- Luôn dùng đường dẫn tương đối: `[BRAND](../02-brand/BRAND.md)`.
- Khi một tài liệu nhắc đến quyết định của tài liệu khác, **link thay vì chép lại nội dung** — tránh hai nguồn sự thật lệch nhau.

### 4.4. Ngôn ngữ

- Nội dung: tiếng Việt.
- Thuật ngữ kỹ thuật: giữ nguyên tiếng Anh (design token, breakpoint, schema, SSG…).
- Tên biến/component trong code: tiếng Anh, camelCase / PascalCase (xem [FRONTEND_RULE](./06-engineering/FRONTEND_RULE.md)).

### 4.5. Cấu trúc bắt buộc mỗi tài liệu

1. Metadata header
2. Mục lục
3. Nội dung chính (có ví dụ minh họa)
4. Checklist áp dụng / nghiệm thu
5. Liên kết tài liệu liên quan

---

## 5. Trạng thái tài liệu

| Batch | Tài liệu | Trạng thái |
|---|---|---|
| 1 | README.md | 🟢 Đã duyệt (chờ bổ sung thông tin mục 7) |
| 1 | 01-foundation/PRD.md | 🟢 Đã duyệt (chờ trả lời giả định mục 9) |
| 1 | 01-foundation/VISION.md | 🟢 Đã duyệt |
| 1 | 01-foundation/ROADMAP.md | 🟢 Đã duyệt |
| 2 | 02-brand/BRAND.md | 🟢 Đã duyệt — Concept A, tagline đã chốt |
| 2 | 02-brand/COPYWRITING.md | 🟡 Còn ⚠️ số liệu vận hành cần xác nhận |
| 2 | 02-brand/PHOTOGRAPHY_GUIDE.md | 🟢 Đã duyệt |
| 3 | 03-product-ux/SITE_MAP.md | 🟡 Draft — chờ duyệt |
| 3 | 03-product-ux/INFORMATION_ARCHITECTURE.md | 🟡 Draft — chờ duyệt |
| 3 | 03-product-ux/USER_FLOW.md | 🟡 Draft — chờ duyệt |
| 3 | 03-product-ux/UX_RULE.md | 🟡 Draft — chờ duyệt |
| 4 | 04-design-system/ DESIGN_SYSTEM · COLOR_SYSTEM · TYPOGRAPHY · UI_RULE | 🟡 Draft — chờ duyệt |
| 4 | 04-design-system/ COMPONENT_LIBRARY · ICONOGRAPHY · MOTION · RESPONSIVE · ACCESSIBILITY | 🟡 Draft — chờ duyệt |
| 5 | 05-content-seo/CONTENT_GUIDE.md | 🟡 Draft — chờ duyệt |
| 5 | 05-content-seo/SEO.md | 🟡 Draft — chờ ⚠️ domain, giờ hoạt động, tọa độ |
| 6 | 07-ai/AI_PROMPT.md | 🟡 Draft — chờ duyệt |
| 7 | 06-engineering/FRONTEND_RULE.md | 🟡 Draft — chờ duyệt |
| 7 | 06-engineering/DEVELOPMENT_PLAN.md | 🟡 Draft — chờ duyệt |
| 7 | 06-engineering/DEPLOYMENT.md | 🟡 Draft — chờ ⚠️ domain |
| 7 | 06-engineering/CHECKLIST.md | 🟡 Draft — chờ duyệt |

---

## 6. Tech stack & lý do lựa chọn

| Công nghệ | Vai trò | Lý do chọn |
|---|---|---|
| **Next.js (App Router)** | Framework | SSG (Static Site Generation) cho toàn bộ trang → tốc độ tải và SEO tối ưu; hệ sinh thái lớn, AI agent hỗ trợ tốt |
| **Tailwind CSS** | Styling | Map trực tiếp design tokens → class; không CSS thừa; dễ enforce design system |
| **shadcn/ui** | Component base | Copy source vào project (không phải dependency đóng hộp) → tùy biến theo brand thoải mái |
| **Framer Motion** | Motion | Chỉ dùng cho micro-interaction tối giản theo [MOTION.md](./04-design-system/MOTION.md) |
| **Vercel** | Hosting | Deploy tự động từ Git, free tier đủ cho quy mô hiện tại, CDN toàn cầu |

**Trade-off đã cân nhắc:** HTML/CSS tĩnh đơn giản hơn nhưng khó mở rộng blog/SEO content về sau; WordPress dễ cho người không biết code nhưng khó đạt chất lượng UI premium và tốc độ mục tiêu. Next.js chọn vì tầm nhìn dài hạn (xem [VISION](./01-foundation/VISION.md)).

**Công cụ AI trong quy trình phát triển:** Stitch (thiết kế UI) · Google AI Studio (dựng prototype) · Antigravity / Codex / Claude Code (code & phát triển). Prompt chuẩn + context cần nạp cho từng công cụ nằm ở [07-ai/AI_PROMPT.md](./07-ai/AI_PROMPT.md); khối design token dán trực tiếp cho các tool nằm ở [DESIGN_SYSTEM mục 7](./04-design-system/DESIGN_SYSTEM.md).

---

## 7. Thông tin cần bổ sung

Các thông tin sau **chặn** một số tài liệu đạt trạng thái 🟢 Đã duyệt:

| # | Thông tin | Chặn tài liệu | Deadline đề xuất |
|---|---|---|---|
| 1 | ✅ Số điện thoại + Zalo — đã có (0395 637 279) | — | Xong |
| 2 | Giờ hoạt động | SEO (schema `openingHours`), GBP | Trước Batch 5 |
| 3 | ✅ Năm thành lập — đã có (2003) | — | Xong |
| 4 | Domain chốt | SEO, DEPLOYMENT | Trước Batch 5 |
| 5 | Ảnh thật của xưởng | PHOTOGRAPHY_GUIDE chỉ hướng dẫn chụp; ảnh chặn giai đoạn build UI | Trước khi build MVP |
| 6 | Giá sỉ/lẻ có công khai trên web không? | COPYWRITING, trang sản phẩm | Trước Batch 2 |

---

## 8. Checklist trước khi làm việc

- [ ] Đã đọc mục 1 (thông tin doanh nghiệp) và mục 4 (quy ước)
- [ ] Đã đọc các tài liệu bắt buộc theo vai trò của mình (mục 3)
- [ ] Khi tạo nội dung mới: kiểm tra không mâu thuẫn với tài liệu upstream
- [ ] Khi sửa tài liệu: tăng version + cập nhật ngày trong metadata header
- [ ] Khi phát hiện thông tin thiếu: thêm vào bảng mục 7, không tự bịa
