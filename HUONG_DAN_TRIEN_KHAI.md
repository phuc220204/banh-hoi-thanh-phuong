# HƯỚNG DẪN TRIỂN KHAI — Dự án Website Thanh Phượng

| Thuộc tính | Giá trị |
|---|---|
| Vai trò file | **Điểm vào số 1** — người mới hoặc AI mới đọc file này trước, rồi mới vào `docs/` |
| Version | 1.0.0 · 2026-07-11 |
| Trạng thái dự án | Docs 27/27 hoàn thành (v1.0.0) · Chưa build · Phase 0 chưa chạy |

---

## Mục lục

1. [Gói bàn giao gồm những gì](#1-gói-bàn-giao-gồm-những-gì)
2. [Chuyển sang conversation / AI mới — Bootstrap](#2-chuyển-sang-conversation--ai-mới--bootstrap)
3. [Lộ trình triển khai end-to-end](#3-lộ-trình-triển-khai-end-to-end)
4. [Kiến trúc hệ thống: BE / DB / Services](#4-kiến-trúc-hệ-thống-be--db--services)
5. [Sổ trạng thái — đã chốt & còn thiếu](#5-sổ-trạng-thái--đã-chốt--còn-thiếu)
6. [FAQ vận hành docs](#6-faq-vận-hành-docs)

---

## 1. Gói bàn giao gồm những gì

```
├── HUONG_DAN_TRIEN_KHAI.md     ← Bạn đang ở đây
├── CLAUDE.md                    ← Đặt vào ROOT repo code (Claude Code đọc tự động;
│                                   copy thành AGENTS.md cho Codex/Antigravity)
├── prompts/
│   └── PROMPT_UI_STITCH.md      ← Prompt thiết kế UI điền sẵn (trang chủ + 2 trang)
└── docs/                        ← 27 tài liệu — NGUỒN CHÂN LÝ
    ├── README.md                ← Hub: thông tin doanh nghiệp + quy ước + trạng thái
    ├── 01-foundation/           PRD · VISION · ROADMAP
    ├── 02-brand/                BRAND · COPYWRITING · PHOTOGRAPHY_GUIDE
    ├── 03-product-ux/           SITE_MAP · IA · USER_FLOW · UX_RULE
    ├── 04-design-system/        9 file (token → component → a11y)
    ├── 05-content-seo/          CONTENT_GUIDE · SEO
    ├── 06-engineering/          FRONTEND_RULE · DEVELOPMENT_PLAN · DEPLOYMENT · CHECKLIST
    └── 07-ai/                   AI_PROMPT (thư viện prompt + context bundles)
```

**Nguyên tắc số 1 của cả hệ thống:** *docs quyết định — code/design thi công*. Muốn đổi bất kỳ điều gì (màu, copy, chính sách) → sửa file docs tương ứng trước, tăng version, rồi mới sửa code.

---

## 2. Chuyển sang conversation / AI mới — Bootstrap

Toàn bộ ngữ cảnh dự án đã nằm trong file — **không phụ thuộc lịch sử chat**. Cách khôi phục:

**Bước 1:** Upload file `thanh-phuong-project-docs.zip` (hoặc thư mục `docs/` + file này) vào conversation/tool mới.

**Bước 2:** Dán prompt bootstrap sau (điền 2 chỗ `{...}`):

```
Bạn tiếp quản dự án website THANH PHƯỢNG — xưởng bánh hỏi truyền thống tại
Pleiku, Gia Lai. Toàn bộ ngữ cảnh nằm trong tài liệu đính kèm.

Đọc theo thứ tự, TRƯỚC khi làm bất cứ việc gì:
1. HUONG_DAN_TRIEN_KHAI.md (toàn bộ)
2. docs/README.md (thông tin doanh nghiệp + quy ước + trạng thái tài liệu)
3. docs/07-ai/AI_PROMPT.md mục 1–3 (nguyên tắc + context bundle + master prompt)
4. Các file trong context bundle tương ứng với task bên dưới (AI_PROMPT mục 2)

Quy tắc cứng: docs là nguồn chân lý — không sáng tạo lại quyết định đã chốt;
thông tin doanh nghiệp chỉ lấy từ docs/README.md mục 1; thiếu thì hỏi, không bịa.

Trạng thái hiện tại: {vd: docs xong, đang ở Sprint 2 — đã có Navbar/Footer}
Task hôm nay: {vd: build WholesaleForm theo prompt P2 trong AI_PROMPT mục 6}
```

**Bước 3:** Sau mỗi phiên làm việc, cập nhật **Sổ trạng thái** (mục 5 file này) — 2 phút ghi lại giúp phiên sau không phải "khảo cổ".

**Mẹo tối ưu token:** đừng nạp cả 27 file — bảng bundle ở [AI_PROMPT mục 2](./docs/07-ai/AI_PROMPT.md) chỉ định chính xác file cần cho từng loại task. Với agent đọc được repo (Claude Code), chỉ cần `CLAUDE.md` ở root là đủ khởi động.

---

## 3. Lộ trình triển khai end-to-end

| # | Giai đoạn | Việc cụ thể | Công cụ | Tài liệu điều khiển |
|---|---|---|---|---|
| 1 | **Duyệt & chốt** | Đọc duyệt 27 docs → chuyển 🟢; điền hết ⚠️ (mục 5) — gom hỏi chủ xưởng 1 buổi | Người | README mục 5, 7 |
| 2 | **Phase 0 — Chuẩn bị** | Chụp ảnh theo shot list · đăng ký domain · tạo GBP · vẽ file logo Concept A | Người (+ AI vẽ nháp logo) | ROADMAP mục 3 · PHOTOGRAPHY_GUIDE |
| 3 | **Thiết kế UI** | Chạy prompt trang chủ → nghiệm thu bằng UI_RULE mục 8 → các trang còn lại | **Stitch** | `prompts/PROMPT_UI_STITCH.md` |
| 4 | **Prototype duyệt** | Dựng 1 file HTML demo, gửi chủ xưởng xem trên điện thoại, chốt bố cục | **AI Studio** | AI_PROMPT mục 5 |
| 5 | **Setup repo** | Tạo repo, đặt `CLAUDE.md` + `docs/` vào root, chạy prompt **P1** | **Claude Code / Antigravity** | FRONTEND_RULE · AI_PROMPT P1 |
| 6 | **Build Sprint 1→5** | Component → trang → SEO/tracking → ảnh thật → QA; mỗi task = 1 prompt P2/P3 = 1 PR | Claude Code / Antigravity / Codex | **DEVELOPMENT_PLAN** (kịch bản chính) |
| 7 | **Launch** | Chạy CHECKLIST 100% → go-live theo DEPLOYMENT mục 8 → GSC + GBP | Người + Vercel | CHECKLIST · DEPLOYMENT |
| 8 | **Vận hành** | Cập nhật nội dung theo quy trình (prompt P4) · blog 2 bài/tháng · GBP post 2 tuần/lần · review số liệu quý | Người + AI | CONTENT_GUIDE · SEO mục 8 |

Điểm quyết định thứ tự: **bước 3–4 (design) có thể chạy song song bước 2 (ảnh)** vì Stitch dùng placeholder; nhưng bước 6 task 5.5 (đổ ảnh) và bước 7 bị chặn bởi ảnh thật + các ⚠️.

---

## 4. Kiến trúc hệ thống: BE / DB / Services

### 4.1. Sơ đồ tổng

```
Khách (mobile 4G) ──▶ Vercel CDN ──▶ Trang tĩnh (Next.js SSG, build sẵn)
                          │
        Form đặt sỉ ──▶ /api/lien-he (serverless function)
                          │  validate (zod) + honeypot + rate limit
                          ▼
                       Resend ──▶ 📧 Email chủ xưởng
                          
Nội dung ──▶ content/*.ts trong Git (không CMS, không DB)
Đo lường ──▶ GA4 (events) · Search Console · GBP Insights
```

### 4.2. Trả lời thẳng câu hỏi Backend / Database

**Dự án này KHÔNG có database và gần như không có backend — có chủ đích, không phải thiếu sót:**

| Nhu cầu thường cần BE/DB | Ở dự án này giải bằng |
|---|---|
| Lưu nội dung trang | File `content/*.ts` trong Git — version control chính là "DB" có lịch sử, review, rollback miễn phí |
| Nhận đơn/lead | 1 serverless function → email. Đơn sỉ thật chốt qua **điện thoại/Zalo** (PRD Non-goals: không đặt hàng online) |
| Tài khoản người dùng | Không có tính năng nào cần đăng nhập |
| Blog Phase 2 | File MDX trong Git |

**Lợi ích của kiến trúc này:** không server để vá lỗi bảo mật, không DB để backup, không chi phí, tốc độ tối đa (toàn bộ là file tĩnh trên CDN), và AI agent vận hành được toàn bộ qua Git.

**Khi nào mới cần thêm DB/BE (điều kiện kích hoạt — theo [VISION Horizon 2–3](./docs/01-foundation/VISION.md)):** nhận đặt hàng online có trạng thái đơn, quản lý khách sỉ/công nợ, nhiều chi nhánh có tồn kho riêng. Lúc đó: sửa PRD (bỏ Non-goal tương ứng) → chọn Postgres qua Supabase/Neon (hòa hợp Vercel) → viết tài liệu mới `06-engineering/BACKEND.md`. **Không thêm DB trước thời điểm đó** — hạ tầng thừa là nợ bảo trì.

### 4.3. Bảng dịch vụ (toàn bộ hệ sinh thái)

| Dịch vụ | Vai trò | Chi phí | Ghi chú sở hữu ([DEPLOYMENT mục 6](./docs/06-engineering/DEPLOYMENT.md)) |
|---|---|---|---|
| GitHub | Code + docs + lịch sử | 0đ | Chủ dự án |
| Vercel | Hosting SSG + serverless form + preview | 0đ (Hobby) | Email gốc |
| Resend | Gửi email form | 0đ (3.000/tháng) | Cần verify domain |
| Nhà đăng ký domain | Domain `.vn` | ~700–800k/năm | **Tài sản quan trọng nhất** |
| GA4 | Đo conversion (5 events) | 0đ | Email gốc |
| Google Search Console | Index + queries | 0đ | Verify DNS TXT |
| Google Business Profile | Map pack — "trang chủ thứ hai" | 0đ | Chủ sở hữu = chủ xưởng |
| UptimeRobot (hoặc tương đương) | Cảnh báo sập | 0đ | Tùy chọn |

---

## 5. Sổ trạng thái — đã chốt & còn thiếu

**Cập nhật bảng này mỗi khi có thay đổi — đây là "bộ nhớ" khi chuyển conversation.**

### Đã chốt ✅

| Hạng mục | Giá trị |
|---|---|
| Docs | 27/27 hoàn thành, v1.0.0 (2026-07-11) — trạng thái từng file: README mục 5 |
| Tech stack | Next.js App Router (SSG) + Tailwind + shadcn/ui + TypeScript + Vercel |
| Công cụ AI | Stitch (UI) · AI Studio (prototype) · Antigravity/Codex/Claude Code (dev) |
| SĐT + Zalo | 0395 637 279 (Zalo giả định trùng SĐT) |
| Năm thành lập | 2003 |
| Logo | Concept A "Vỉ bánh" — đã chọn concept, **chưa có file vẽ** |
| Tagline | "Tươi mới mỗi ngày" |
| Kiến trúc | Không DB/BE (mục 4.2) — form → email qua Resend |

### Còn thiếu ⚠️ (chặn launch)

| # | Hạng mục | Chặn gì | Nguồn cần điền |
|---|---|---|---|
| 1 | Domain | Go-live, Resend, SEO schema | README mục 1 + thay `{domain}` trong SEO.md |
| 2 | Giờ hoạt động · Email | Schema, GBP, footer, FAQ | README mục 1 |
| 3 | Số vận hành: sỉ tối thiểu, khu vực giao, giờ giao/chốt đơn, hóa đơn, quy cách, giá công khai? | COPYWRITING các ⚠️, trang /dat-si | Hỏi chủ xưởng 1 buổi |
| 4 | Ảnh thật (19 shot P0) | Sprint 5.5 + launch | PHOTOGRAPHY_GUIDE |
| 5 | File logo (vẽ từ Concept A) | Favicon, OG, GBP, footer | BRAND mục 5–6 |
| 6 | Duyệt chính thức các docs 🟡 | Chuyển 🟢 | README mục 5 |

### Nhật ký phiên làm việc (tự điền tiếp)

| Ngày | Việc đã làm | Việc kế tiếp |
|---|---|---|
| 2026-07-11 | Hoàn thành 27 docs + CLAUDE.md + prompt UI + gói bàn giao | Duyệt docs, điền ⚠️, khởi động Phase 0 |
| | | |

---

## 6. FAQ vận hành docs

**Muốn đổi màu/font/spacing?** → Sửa `COLOR_SYSTEM`/`TYPOGRAPHY`/`DESIGN_SYSTEM` (cả khối handoff mục 7) trước, bump version, rồi mới sửa `globals.css`/config.

**Muốn thêm trang mới?** → Thêm vào `SITE_MAP` (URL, H1, sections, schema) + `SEO mục 3` (title/meta) + copy vào `COPYWRITING` → rồi chạy prompt P3.

**Muốn thêm sản phẩm mới (Horizon 2)?** → Thêm 1 file `content/products/{slug}.ts` + mục copy + shot ảnh — kiến trúc dynamic route lo phần còn lại.

**Đổi giờ giao / chính sách?** → Chủ xưởng xác nhận bằng tin nhắn → sửa README/COPYWRITING → prompt P4 (chỉ sửa content, không đụng code).

**AI đề nghị làm khác docs?** → Mặc định từ chối; nếu đề nghị hợp lý, sửa docs trước (ghi lý do trong version bump) rồi cho làm.

**Docs mâu thuẫn nhau?** → File upstream (số folder nhỏ hơn) thắng; sửa file downstream ([README mục 2](./docs/README.md)).
