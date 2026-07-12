# CLAUDE.md — Thanh Phượng Website

> File này dành cho AI coding agent (Claude Code đọc tự động; với Codex/Antigravity: copy nguyên nội dung thành `AGENTS.md`). Con người đọc `HUONG_DAN_TRIEN_KHAI.md`.

## Dự án là gì

Website giới thiệu thương hiệu + lead generation cho **Thanh Phượng** — xưởng sản xuất bánh hỏi, bánh ướt, bánh bèo truyền thống (từ 2003) tại 210 Sư Vạn Hạnh, Pleiku, Gia Lai.

- **KHÔNG phải e-commerce.** Không giỏ hàng, không thanh toán, không đăng nhập, không DB.
- Conversion chính: khách **gọi điện / nhắn Zalo `0395 637 279`** hoặc gửi form đặt sỉ.
- Khách chính: chủ quán ăn, nhà hàng, đại lý (B2B, 40–60 tuổi, dùng mobile 4G) + khách lẻ địa phương.

## Nguồn chân lý: `docs/`

Mọi quyết định (màu, copy, cấu trúc, chính sách) đã được chốt trong `docs/`. **Bạn là người thi công, không phải người quyết định lại.** Thấy cần làm khác docs → dừng, nêu đề xuất, chờ duyệt sửa docs trước.

Trước mỗi task, đọc đúng context bundle (bảng đầy đủ: `docs/07-ai/AI_PROMPT.md` mục 2):

| Task | Đọc |
|---|---|
| Mọi task | `docs/README.md` (thông tin doanh nghiệp CHỈ lấy từ mục 1) |
| Setup project | `docs/06-engineering/FRONTEND_RULE.md` + `docs/04-design-system/{DESIGN_SYSTEM, COLOR_SYSTEM §5, TYPOGRAPHY §5}` |
| Build component | `docs/04-design-system/{COMPONENT_LIBRARY (spec đúng mục), UI_RULE, ICONOGRAPHY, MOTION, ACCESSIBILITY}` |
| Build trang | Bundle component + `docs/03-product-ux/{SITE_MAP, INFORMATION_ARCHITECTURE}` + `docs/02-brand/COPYWRITING.md` + `docs/04-design-system/RESPONSIVE.md` + `docs/05-content-seo/SEO.md` §3, §5 |
| Sửa nội dung | `docs/05-content-seo/CONTENT_GUIDE.md` §1–2 — chỉ sửa `content/`, không đụng component |
| Fix bug | File lỗi + spec liên quan; tìm nguyên nhân gốc, giải thích trước khi sửa |

Kế hoạch build theo sprint: `docs/06-engineering/DEVELOPMENT_PLAN.md`.

## Ràng buộc cứng (vi phạm = làm lại)

1. **Stack:** Next.js App Router (SSG toàn bộ) + Tailwind CSS + shadcn/ui + TypeScript strict. Không thêm thư viện UI/state/CSS nào khác khi chưa được duyệt.
2. **Cấm tuyệt đối:** màu xanh dương · gradient (trừ scrim ảnh) · glassmorphism/backdrop-blur · dark mode (`dark:`) · popup/modal chào · carousel tự chạy · font ngoài Be Vietnam Pro · arbitrary value Tailwind (`text-[17px]`, `bg-[#...]`) · `any` · hardcode secret (dùng `.env`).
3. **Copy tiếng Việt hiển thị** lấy nguyên văn từ `docs/02-brand/COPYWRITING.md` qua `content/*.ts` — không tự viết, không hardcode chuỗi tiếng Việt trong `components/`.
4. **Không bịa dữ kiện doanh nghiệp.** SĐT/giờ/chính sách chỉ từ `content/site-config.ts` (khớp `docs/README.md` mục 1). Thiếu → hỏi. Chỗ docs đánh ⚠️ = chưa xác nhận, không tự điền số.
5. **Server Component mặc định**; `"use client"` chỉ ở lá cây component, kèm lý do. Ngân sách JS < 150KB gzip.
6. Mọi nút gọi/Zalo là `<a href="tel:0395637279">` / `<a href="https://zalo.me/0395637279">` + GA4 event qua `lib/analytics.ts` (spec: `docs/03-product-ux/USER_FLOW.md` §8, không đưa PII vào analytics).
7. Ảnh: `next/image` bắt buộc có `sizes`; chỉ hero `priority`; alt mô tả thật.
8. Accessibility mặc định: semantic HTML, label thật cho input, focus-visible ring, không chặn zoom (`docs/04-design-system/ACCESSIBILITY.md`).

## Cách làm việc

- Một task — một nhánh — một PR nhỏ. Nêu rõ: file đã tạo/sửa, vì sao, làm theo mục nào trong docs.
- Kết thúc task: tự chạy checklist ở cuối file spec liên quan + grep vi phạm: `gradient|backdrop-blur|dark:|text-\[|bg-\[#|: any`.
- Điểm spec chưa nói rõ → **hỏi trước khi tự quyết** (một câu hỏi rẻ hơn một lần làm lại).
- Không refactor ngoài phạm vi task; không "tiện tay" đổi style.

## Lệnh

```bash
npm run dev        # local
npm run build      # kiểm tra SSG + bundle size trước PR
npm run lint       # ESLint (next/core-web-vitals)
npx tsc --noEmit   # type-check
```

## Cấu trúc repo (chuẩn — chi tiết: docs/06-engineering/FRONTEND_RULE.md §1)

```
app/            # pages — chỉ lắp ráp, không chứa UI logic
components/     # ui/ (shadcn+primitives) · sections/ · layout/ · icons/
content/        # dữ liệu tiếng Việt — nơi duy nhất sửa khi cập nhật nội dung
lib/            # utils, analytics.ts
types/          # content.ts — interface mọi entity
docs/           # NGUỒN CHÂN LÝ — đọc, không tự ý sửa; đề xuất sửa phải nêu rõ
public/images/  # ảnh theo naming docs/02-brand/PHOTOGRAPHY_GUIDE.md §5
```
