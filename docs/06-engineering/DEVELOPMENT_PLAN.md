# DEVELOPMENT PLAN — Kế hoạch build MVP

| Thuộc tính | Giá trị |
|---|---|
| Tài liệu | DEVELOPMENT_PLAN — Thanh Phượng |
| Version | 1.0.0 |
| Cập nhật | 2026-07-11 |
| Trạng thái | 🟡 Draft — chờ duyệt |
| Tài liệu liên quan | [ROADMAP Phase 2](../01-foundation/ROADMAP.md#5-phase-2--build-mvp-website) · [AI_PROMPT](../07-ai/AI_PROMPT.md) · [FRONTEND_RULE](./FRONTEND_RULE.md) · [CHECKLIST](./CHECKLIST.md) |

> Chi tiết hóa Phase 2 của ROADMAP thành 6 sprint (mỗi sprint ≈ 1 tuần lịch, co giãn theo thời gian rảnh — điều quan trọng là **thứ tự và DoD**, không phải đúng 7 ngày). Người thực thi chính: AI agent (Claude Code/Antigravity) theo prompt P1–P5; người review: chủ dự án.

---

## Mục lục

1. [Nguyên tắc thi công](#1-nguyên-tắc-thi-công)
2. [Sprint 0 — Nền móng](#2-sprint-0--nền-móng)
3. [Sprint 1 — Khung điều hướng & primitives](#3-sprint-1--khung-điều-hướng--primitives)
4. [Sprint 2 — Components nội dung & form](#4-sprint-2--components-nội-dung--form)
5. [Sprint 3 — Trang chủ & cụm sản phẩm](#5-sprint-3--trang-chủ--cụm-sản-phẩm)
6. [Sprint 4 — Các trang còn lại](#6-sprint-4--các-trang-còn-lại)
7. [Sprint 5 — SEO, tracking, ảnh thật & QA](#7-sprint-5--seo-tracking-ảnh-thật--qa)
8. [Quản lý rủi ro thi công](#8-quản-lý-rủi-ro-thi-công)
9. [Checklist](#9-checklist)

---

## 1. Nguyên tắc thi công

1. **Dưới lên theo kiến trúc:** tokens → primitives → components → sections → pages ([DESIGN_SYSTEM mục 2](../04-design-system/DESIGN_SYSTEM.md#2-kiến-trúc-hệ-thống)) — không build trang khi component chưa xong, tránh mỗi trang tự chế một kiểu.
2. **Mỗi task = một prompt + một PR + một lần nghiệm thu** ([AI_PROMPT mục 9](../07-ai/AI_PROMPT.md#9-nghiệm-thu-output-ai)). Không gộp.
3. **Deploy sớm, deploy liên tục:** production "sống" từ Sprint 0 (dưới domain tạm `*.vercel.app`) — vấn đề hạ tầng lộ ra ở tuần 1, không phải tuần 6.
4. **Ảnh thật vào ở Sprint 5**, trước đó dùng placeholder xám đúng tỷ lệ có ghi mã shot ([ROADMAP mục 9](../01-foundation/ROADMAP.md#9-rủi-ro-lịch-trình)) — build không bị chặn bởi lịch chụp.
5. Cuối mỗi sprint: chạy Lighthouse trên preview — bắt suy hao hiệu năng **theo tuần**, đừng để dồn về cuối mới đo.

---

## 2. Sprint 0 — Nền móng

Prompt: **P1** (AI_PROMPT mục 6). Bundle B3.

| # | Task | DoD |
|---|---|---|
| 0.1 | Tạo repo + `CLAUDE.md`/`AGENTS.md` chứa Master Context Prompt | Agent mở repo tự biết đọc docs |
| 0.2 | create-next-app (TS, App Router, Tailwind) + shadcn/ui init | Chạy local |
| 0.3 | Design tokens: CSS variables ([COLOR mục 5](../04-design-system/COLOR_SYSTEM.md#5-mapping-vào-tailwind--shadcn)) + fontSize/radius ([TYPOGRAPHY mục 5](../04-design-system/TYPOGRAPHY.md#5-cấu-hình-kỹ-thuật-nextfont--tailwind)) + next/font Be Vietnam Pro subset vietnamese | Trang test hiển thị đúng màu/chữ; chuỗi test dấu sạch |
| 0.4 | `types/content.ts` + `content/site-config.ts` (từ [IA 3.1](../03-product-ux/INFORMATION_ARCHITECTURE.md#31-siteconfig-nguồn-nap-duy-nhất-trong-code)) | Type-check pass; NAP khớp README |
| 0.5 | Deploy Vercel + gates (ESLint/Prettier/husky) | Preview URL sống; pre-commit chạy |

## 3. Sprint 1 — Khung điều hướng & primitives

Prompt: **P2** từng component. Bundle B4.

| # | Task | Spec |
|---|---|---|
| 1.1 | Button (4 variants) · Input/Textarea/Label · Badge | [COMPONENT_LIBRARY mục 2](../04-design-system/COMPONENT_LIBRARY.md#2-primitives) |
| 1.2 | NoodleMotif + ZaloIcon + cấu hình lucide stroke 1.5 | [ICONOGRAPHY](../04-design-system/ICONOGRAPHY.md) |
| 1.3 | SectionHeading | COMPONENT_LIBRARY 3.3 |
| 1.4 | Navbar (desktop + Sheet mobile, scroll behavior) | COMPONENT_LIBRARY 3.1 |
| 1.5 | Footer | COMPONENT_LIBRARY 3.2 |
| 1.6 | StickyContactBar (+ `lib/analytics.ts` khung event) | [USER_FLOW mục 7](../03-product-ux/USER_FLOW.md#7-spec-sticky-contact-bar) |

**DoD sprint:** trang demo ghép đủ primitives; test bàn phím menu (Esc, focus trap); sticky bar chạy trên iPhone thật (safe-area).

## 4. Sprint 2 — Components nội dung & form

| # | Task | Spec |
|---|---|---|
| 2.1 | ProductCard · UspCard · ProcessStep | COMPONENT_LIBRARY 3.4 |
| 2.2 | FaqAccordion + `content/faq.ts` (filter audience/showOnHome) | 3.5 + [IA 3.3](../03-product-ux/INFORMATION_ARCHITECTURE.md#33-các-entity-còn-lại) |
| 2.3 | WholesaleForm (client) + `app/api/lien-he/route.ts` (zod, honeypot, rate limit, Resend) | 3.7 + [FRONTEND_RULE mục 7](./FRONTEND_RULE.md#7-form-backend) |
| 2.4 | GalleryGrid · MapEmbed (facade) · Breadcrumb | 3.8–3.9 |
| 2.5 | RevealSection (Framer Motion wrapper, reduced-motion) | [MOTION mục 5](../04-design-system/MOTION.md#5-quy-tắc-kỹ-thuật--framer-motion) |
| 2.6 | Content files còn lại: products, process-steps, usps, gallery, wholesale-policy — copy nguyên văn COPYWRITING | Build pass, không hardcode |

**DoD sprint:** form gửi email thật thành công + honeypot chặn được (test tay); mọi content vào từ `content/`.

## 5. Sprint 3 — Trang chủ & cụm sản phẩm

Prompt: **P3** từng trang. Bundle B5.

| # | Task |
|---|---|
| 3.1 | Trang chủ `/` — 10 section đúng thứ tự [SITE_MAP mục 4](../03-product-ux/SITE_MAP.md#4-thứ-tự-section-trang-chủ--lý-do) |
| 3.2 | Hub `/san-pham` |
| 3.3 | `/san-pham/[slug]` — generateStaticParams, template theo COPYWRITING 4.1 |

**DoD:** 5 trang hoàn chỉnh với placeholder ảnh; Lighthouse preview ≥ 90 Performance (đo sớm dù chưa ảnh thật); pass 5 bài test persona [UX_RULE mục 5](../03-product-ux/UX_RULE.md#5-quy-trình-review-ux) ở mức bố cục.

## 6. Sprint 4 — Các trang còn lại

| # | Task |
|---|---|
| 4.1 | `/quy-trinh-san-xuat` — timeline 6 bước zig-zag |
| 4.2 | `/dat-si` — 3 bước + bảng chính sách + form + FAQ sỉ |
| 4.3 | `/lien-he` — NAP, giờ, MapEmbed, ảnh mặt tiền |
| 4.4 | `not-found.tsx` theo microcopy · Breadcrumb gắn các trang cấp 2 |

**DoD:** đủ 8/8 URL của [SITE_MAP](../03-product-ux/SITE_MAP.md); ma trận internal link [IA mục 6](../03-product-ux/INFORMATION_ARCHITECTURE.md#6-ma-trận-internal-link) đủ; không ngõ cụt.

## 7. Sprint 5 — SEO, tracking, ảnh thật & QA

| # | Task | Nguồn |
|---|---|---|
| 5.1 | Metadata 8 trang nguyên văn + OG image | [SEO mục 3, 7](../05-content-seo/SEO.md#3-on-page-title--meta-description-8-trang) |
| 5.2 | JSON-LD: LocalBusiness, Product, Breadcrumb, FAQPage, WebSite — sinh từ siteConfig; validate Rich Results Test | SEO mục 5 |
| 5.3 | `sitemap.ts` + `robots.ts` | SITE_MAP mục 6 |
| 5.4 | GA4 + 5 events, test bắn thật từng `location` | USER_FLOW mục 8 |
| 5.5 | **Đổ ảnh thật** thay placeholder theo mapping; alt + tên file chuẩn | PHOTOGRAPHY mục 4–5 |
| 5.6 | Accessibility audit 6 bước | [ACCESSIBILITY mục 8](../04-design-system/ACCESSIBILITY.md#8-quy-trình-kiểm-tra) |
| 5.7 | Chạy toàn bộ [CHECKLIST.md](./CHECKLIST.md) — cổng cuối trước launch | |

**DoD:** CHECKLIST tick 100% → bàn giao sang [DEPLOYMENT](./DEPLOYMENT.md) go-live.

---

## 8. Quản lý rủi ro thi công

| Rủi ro | Xử lý |
|---|---|
| Ảnh thật chưa có khi tới 5.5 | Launch lùi theo ảnh (quyết định đã chốt: không launch bằng stock — [VISION mục 6](../01-foundation/VISION.md)); mọi hạng mục khác vẫn hoàn tất để "ảnh về là bấm nút" |
| Các ⚠️ vận hành (giờ giao, tối thiểu sỉ…) chưa xác nhận | Chặn 5.7 — gom hỏi chủ xưởng một lần ở đầu Sprint 4 |
| AI agent output lệch spec tích lũy | Nghiệm thu từng PR (nguyên tắc 2); mỗi sprint dành 1 buổi "dọn lệch" đối chiếu docs |
| Bundle JS phình (Framer Motion, lib lạ) | Đo `next build` output mỗi sprint; vượt ngân sách 150KB → thay CSS reveal ([MOTION 5.4](../04-design-system/MOTION.md#5-quy-tắc-kỹ-thuật--framer-motion)) |
| Domain chốt muộn | Không chặn build (dùng `NEXT_PUBLIC_SITE_URL`); chỉ chặn go-live + verify Resend |

---

## 9. Checklist

- [ ] Mỗi sprint đóng bằng DoD của nó — không mở sprint mới khi sprint cũ còn task đỏ
- [ ] Mỗi PR: đúng 1 task, có preview URL, nghiệm thu theo AI_PROMPT mục 9
- [ ] Lighthouse đo cuối mỗi sprint, ghi lại số — phát hiện suy hao theo tuần
- [ ] Đầu Sprint 4: chốt toàn bộ ⚠️ với chủ xưởng (một buổi hỏi duy nhất)
- [ ] Sprint 5 kết thúc = CHECKLIST.md 100% → chuyển DEPLOYMENT
