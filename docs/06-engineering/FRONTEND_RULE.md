# FRONTEND RULE — Quy tắc code frontend

| Thuộc tính | Giá trị |
|---|---|
| Tài liệu | FRONTEND_RULE — Thanh Phượng |
| Version | 1.0.0 |
| Cập nhật | 2026-07-11 |
| Trạng thái | 🟡 Draft — chờ duyệt |
| Tài liệu liên quan | [COMPONENT_LIBRARY](../04-design-system/COMPONENT_LIBRARY.md) · [IA content model](../03-product-ux/INFORMATION_ARCHITECTURE.md#3-content-model) · [AI_PROMPT](../07-ai/AI_PROMPT.md) · [DEPLOYMENT](./DEPLOYMENT.md) |

---

## Mục lục

1. [Cấu trúc thư mục](#1-cấu-trúc-thư-mục)
2. [Naming conventions](#2-naming-conventions)
3. [TypeScript](#3-typescript)
4. [Server / Client Components](#4-server--client-components)
5. [Styling](#5-styling)
6. [Luồng dữ liệu](#6-luồng-dữ-liệu)
7. [Form backend](#7-form-backend)
8. [Env & secrets](#8-env--secrets)
9. [Git & quality gates](#9-git--quality-gates)
10. [Checklist](#10-checklist)

---

## 1. Cấu trúc thư mục

```
├── CLAUDE.md / AGENTS.md      # Master Context Prompt trỏ về docs/ (AI_PROMPT mục 11)
├── docs/                      # Toàn bộ tài liệu — nguồn chân lý
├── app/
│   ├── layout.tsx             # font, LocalBusiness schema, Navbar/Footer/StickyBar
│   ├── page.tsx               # Trang chủ
│   ├── san-pham/
│   │   ├── page.tsx           # Hub
│   │   └── [slug]/page.tsx    # generateStaticParams từ content/products
│   ├── quy-trinh-san-xuat/page.tsx
│   ├── dat-si/page.tsx
│   ├── lien-he/page.tsx
│   ├── api/lien-he/route.ts   # Route Handler nhận form (mục 7)
│   ├── sitemap.ts  ·  robots.ts  ·  not-found.tsx
├── components/
│   ├── ui/                    # shadcn + primitives (button, input, badge…)
│   ├── sections/              # Hero, UspGrid, WholesaleBand… (COMPONENT_LIBRARY mục 4)
│   ├── layout/                # navbar, footer, sticky-contact-bar, breadcrumb
│   └── icons/                 # zalo-icon.tsx, noodle-motif.tsx
├── content/                   # DỮ LIỆU — tách khỏi UI (IA mục 3)
│   ├── site-config.ts  ·  products/  ·  process-steps.ts
│   ├── usps.ts  ·  faq.ts  ·  gallery.ts  ·  wholesale-policy.ts
├── lib/                       # utils (cn, analytics.ts — hàm bắn GA4 event)
├── types/content.ts           # Interface cho mọi entity content
└── public/images/             # Ảnh theo naming PHOTOGRAPHY mục 5
```

Quy tắc: file trong `app/` chỉ *lắp ráp* (import section + đổ data) — logic và UI nằm ở `components/` và `content/`; trang nào dài quá ~80 dòng là dấu hiệu đang viết UI trực tiếp trong page.

## 2. Naming conventions

| Đối tượng | Quy ước | Ví dụ |
|---|---|---|
| File/thư mục | kebab-case | `sticky-contact-bar.tsx` |
| Component | PascalCase | `StickyContactBar` |
| Biến, hàm | camelCase, **tiếng Anh** | `wholesalePolicy`, `trackContactClick()` |
| Hằng số module | UPPER_SNAKE | `GA_EVENTS` |
| Type/Interface | PascalCase, không tiền tố I | `Product`, `FaqItem` |
| GA4 event | snake_case theo [USER_FLOW mục 8](../03-product-ux/USER_FLOW.md#8-đo-lường-flow-bằng-ga4) | `click_call` |

Nội dung hiển thị tiếng Việt sống trong `content/` — code tiếng Anh, dữ liệu tiếng Việt, ranh giới rõ ràng.

## 3. TypeScript

- `strict: true`; cấm `any` (dùng `unknown` + narrow khi thật sự cần).
- Mọi entity content có interface trong `types/content.ts` khớp [IA mục 3](../03-product-ux/INFORMATION_ARCHITECTURE.md#3-content-model) — content sai cấu trúc là **build fail**, đây chính là lưới an toàn khi AI agent sửa nội dung.
- `as const` cho siteConfig; không type assertion (`as X`) để "cho qua" lỗi.

## 4. Server / Client Components

- **Server Component là mặc định** — site SSG, gần như mọi thứ render build-time.
- `"use client"` chỉ ở **lá** của cây, cho đúng phần tương tác: Sheet menu, FaqAccordion, WholesaleForm, StickyContactBar (ẩn khi focus), RevealSection, MapEmbed facade.
- Cấm `"use client"` ở page/section cha chỉ vì một nút con — tách nút thành client component riêng. Lý do: mỗi client boundary kéo JS xuống trình duyệt; mục tiêu < 150KB ([PRD mục 8](../01-foundation/PRD.md#8-yêu-cầu-phi-chức-năng)) chỉ đạt khi kỷ luật ở điểm này.

## 5. Styling

- Tailwind theo token đã extend — cấm arbitrary value (`text-[17px]`, `bg-[#f00]`); cần giá trị mới → thêm token vào config + docs trước.
- Ghép class điều kiện bằng `cn()` (clsx + tailwind-merge, chuẩn shadcn).
- Không styled-components/CSS modules/inline style (trừ giá trị động thật sự như `object-position` từ data).
- `globals.css` chỉ chứa: CSS variables token, base layer (font, màu nền), motif keyframes reduced-motion.

## 6. Luồng dữ liệu

```
content/*.ts ──(import build-time)──▶ app/*/page.tsx ──(props)──▶ components/sections/*
```

- Không fetch client-side cho nội dung tĩnh; không state management library (site không có state toàn cục).
- Trang sản phẩm: `generateStaticParams()` đọc danh sách slug từ `content/products` — thêm sản phẩm = thêm file content ([VISION Horizon 2](../01-foundation/VISION.md#4-ba-chân-trời-phát-triển-3-horizons)).
- `lib/analytics.ts` gom mọi lời gọi GA4 — component gọi `trackContactClick("sticky_bar")`, không rải `gtag()` khắp nơi.

## 7. Form backend

**Chọn: Route Handler + Resend (gửi email) — kèm phương án dự phòng.**

| Phương án | Ưu | Nhược | Kết luận |
|---|---|---|---|
| **Resend** ✅ | Free 3.000 email/tháng, API 10 dòng code, đáng tin | Cần verify domain để gửi từ tên miền riêng → làm sau khi chốt domain | Chọn chính |
| Google Apps Script → Sheet | Không cần domain, xưởng xem Sheet dễ | Endpoint dễ mong manh, khó debug | Dự phòng nếu domain trễ |
| Formspree/bên thứ ba | Nhanh | Phụ thuộc dịch vụ ngoài, form redirect xấu | Loại |

Spec `app/api/lien-he/route.ts`:
1. Parse + validate bằng `zod` (tên ≥ 2 ký tự, SĐT regex VN `/^(0|\+84)\d{9}$/`, sản phẩm ≥ 1).
2. Honeypot: field `website` có giá trị → trả 200 giả thành công (không cho bot biết bị chặn) và bỏ qua.
3. Rate limit thô: chặn > 5 request/phút/IP (đủ cho site nhỏ, không cần Redis).
4. Gửi email tới `CONTACT_EMAIL` (tiêu đề: "🔔 Yêu cầu báo giá sỉ — {tên}"); lỗi gửi → trả 500, client hiện error microcopy có SĐT dự phòng.
5. **Không lưu PII ở log/analytics** — dữ liệu khách chỉ đi vào email.

## 8. Env & secrets

- `.env.local` (không commit) + `.env.example` (commit, giá trị giả) — quy tắc không hardcode secret.

| Biến | Dùng cho |
|---|---|
| `RESEND_API_KEY` | Gửi email form |
| `CONTACT_EMAIL` | Email nhận form (Gmail chủ xưởng/chủ dự án khi chưa có email domain) |
| `NEXT_PUBLIC_GA_ID` | GA4 (public — được phép lộ) |
| `NEXT_PUBLIC_SITE_URL` | Canonical/sitemap — đổi khi chốt domain |

Quy ước: chỉ biến thật sự cần cho trình duyệt mới có tiền tố `NEXT_PUBLIC_` — nhầm tiền tố là lộ secret ra client bundle.

## 9. Git & quality gates

- Branch: `main` = production; mỗi việc một branch `feat/…`, `fix/…`, `content/…`; merge qua PR để có Vercel preview URL (chủ xưởng duyệt trên điện thoại).
- Commit message: `loại: mô tả ngắn` (`feat: sticky contact bar`, `content: cập nhật giờ giao`).
- Gates trước merge: `tsc --noEmit` + ESLint (next/core-web-vitals) + Prettier — chạy qua husky pre-commit hoặc CI; đỏ là không merge.
- AI agent tạo PR cũng đi qua đúng cổng này + nghiệm thu [AI_PROMPT mục 9](../07-ai/AI_PROMPT.md#9-nghiệm-thu-output-ai).

## 10. Checklist

- [ ] Cấu trúc repo khớp mục 1; page không chứa UI trực tiếp
- [ ] Grep `any`, `text-[`, `bg-[#`, `"use client"` ở section cha, copy Việt trong components/ → sạch
- [ ] Content đổi cấu trúc sai → build fail (thử cố ý làm hỏng 1 field để kiểm tra lưới)
- [ ] Form: validate zod + honeypot + rate limit + không log PII; test gửi thật
- [ ] `.env.example` đủ biến; secret không có trong git history
- [ ] Pre-commit gates chạy; PR có preview URL trước khi merge
