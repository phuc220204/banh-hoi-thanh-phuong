# DEPLOYMENT — Triển khai & vận hành hạ tầng

| Thuộc tính | Giá trị |
|---|---|
| Tài liệu | DEPLOYMENT — Thanh Phượng |
| Version | 1.0.0 |
| Cập nhật | 2026-07-11 |
| Trạng thái | 🟡 Draft — chờ duyệt (⚠️ domain) |
| Tài liệu liên quan | [FRONTEND_RULE](./FRONTEND_RULE.md) · [CHECKLIST](./CHECKLIST.md) · [ROADMAP Phase 3](../01-foundation/ROADMAP.md#6-phase-3--launch--seo) |

---

## Mục lục

1. [Hạ tầng & môi trường](#1-hạ-tầng--môi-trường)
2. [Thiết lập domain (khi chốt)](#2-thiết-lập-domain-khi-chốt)
3. [Biến môi trường trên Vercel](#3-biến-môi-trường-trên-vercel)
4. [Quy trình deploy & rollback](#4-quy-trình-deploy--rollback)
5. [Analytics & giám sát](#5-analytics--giám-sát)
6. [Sở hữu tài khoản & bảo mật](#6-sở-hữu-tài-khoản--bảo-mật)
7. [Chi phí vận hành](#7-chi-phí-vận-hành)
8. [Checklist go-live](#8-checklist-go-live)

---

## 1. Hạ tầng & môi trường

| Thành phần | Lựa chọn | Ghi chú |
|---|---|---|
| Source | GitHub — private repo | docs/ nằm cùng repo với code (một nguồn, một lịch sử) |
| Hosting | Vercel Hobby (free) | SSG site nhỏ nằm gọn trong free tier; nâng Pro chỉ khi cần (chưa thấy lý do) |
| Môi trường | **Production** = branch `main` · **Preview** = mỗi PR một URL riêng | Preview URL là công cụ duyệt của chủ xưởng — gửi qua Zalo, mở bằng điện thoại |

Không có staging riêng — với site tĩnh, Preview per-PR của Vercel đóng đúng vai staging mà không tốn thêm cấu hình.

## 2. Thiết lập domain (khi chốt)

Khi chốt domain (đề xuất trong [ROADMAP 0.2](../01-foundation/ROADMAP.md#3-phase-0--chuẩn-bị-đầu-vào)), thực hiện **một lần, theo thứ tự**:

1. Thêm domain vào Vercel project → cấu hình DNS tại nhà đăng ký theo hướng dẫn Vercel (A record `76.76.21.21` cho apex hoặc CNAME theo chỉ dẫn hiện hành — làm theo màn hình Vercel, giá trị có thể thay đổi).
2. Chọn **non-www là canonical**, `www` redirect 308 ([SITE_MAP mục 6](../03-product-ux/SITE_MAP.md#6-redirect-404--sitemapxml)) — cấu hình ngay trong Vercel Domains.
3. SSL: Vercel tự cấp Let's Encrypt — chỉ cần xác nhận ổ khóa hiện sau khi DNS trỏ xong.
4. Cập nhật `NEXT_PUBLIC_SITE_URL` → redeploy (canonical, sitemap, OG đổi theo).
5. **Tìm–thay `{domain}`** trong docs (SEO.md, schema) + verify domain trên Resend (form gửi từ tên miền riêng).
6. Google Search Console: verify bằng DNS TXT (bền hơn verify file) → submit sitemap.
7. Cập nhật link website trong Google Business Profile.

## 3. Biến môi trường trên Vercel

Theo bảng [FRONTEND_RULE mục 8](./FRONTEND_RULE.md#8-env--secrets), khai tại *Project → Settings → Environment Variables*:

| Biến | Prod | Preview | Ghi chú |
|---|---|---|---|
| `RESEND_API_KEY` | ✅ | ✅ | Preview dùng chung key, gửi về cùng hộp thư — test form trên preview là test thật |
| `CONTACT_EMAIL` | ✅ | ✅ (có thể trỏ email dev) | |
| `NEXT_PUBLIC_GA_ID` | ✅ | ❌ **bỏ trống ở Preview** | Tránh số liệu test làm bẩn GA4 — code phải chịu được biến rỗng (không render script) |
| `NEXT_PUBLIC_SITE_URL` | domain thật | URL preview tự động | |

## 4. Quy trình deploy & rollback

```
branch → push → Vercel Preview → duyệt trên điện thoại thật
  → merge main → Production tự deploy (~1 phút)
  → smoke test: mở /, /dat-si, bấm thử nút gọi + gửi form
```

- **Rollback:** Vercel → Deployments → chọn bản trước → *Promote to Production* (tức thì, không cần git revert gấp) — sau đó mới sửa code tử tế. Nguyên tắc: khôi phục dịch vụ trước, tìm nguyên nhân sau.
- Không deploy thẳng lên `main` bỏ qua preview — kể cả "sửa một chữ"; lịch sử ngành web đầy sự cố từ "sửa một chữ".

## 5. Analytics & giám sát

| Việc | Công cụ | Thiết lập |
|---|---|---|
| Hành vi + conversion | GA4 | Property riêng, events theo [USER_FLOW mục 8](../03-product-ux/USER_FLOW.md#8-đo-lường-flow-bằng-ga4); đánh dấu 3 event liên hệ là *key events* |
| Tìm kiếm | Google Search Console | Mục 2.6; xem queries theo nhịp [SEO mục 8](../05-content-seo/SEO.md#8-đo-lường--nhịp-review) |
| Uptime | Checker miễn phí (UptimeRobot hoặc tương đương) ping `/` mỗi 5 phút → email | Site tĩnh trên Vercel hiếm khi sập, nhưng cảnh báo miễn phí thì cứ bật |
| Lỗi form | Email lỗi 500 tự nhiên không tới — theo dõi bằng GA4 event `form_error` ([USER_FLOW F6](../03-product-ux/USER_FLOW.md#6-tổng-hợp-failure-points)) | |

## 6. Sở hữu tài khoản & bảo mật

Doanh nghiệp gia đình — rủi ro lớn nhất không phải hacker mà là **mất quyền truy cập** (tài khoản đăng ký bằng email người làm hộ rồi thất lạc). Quy định:

| Tài khoản | Chủ sở hữu | Ghi chú |
|---|---|---|
| Domain (nhà đăng ký) | Email chủ xưởng/chủ dự án ⚠️ chốt 1 email gốc | Tài sản quan trọng nhất — mất domain là mất SEO tích lũy |
| GitHub repo | Chủ dự án; thêm chủ xưởng làm collaborator dự phòng | |
| Vercel · GA4 · GSC · GBP · Resend | Cùng email gốc; cấp quyền phụ cho người làm | GBP đặc biệt: chủ sở hữu phải là chủ xưởng, agency/người làm chỉ là *manager* |

- Bật **2FA** mọi tài khoản; email gốc + số khôi phục ghi lại nơi chủ xưởng giữ được.
- Secret chỉ sống ở Vercel env + `.env.local`; lộ key → revoke tạo lại ngay (Resend làm trong 1 phút).

## 7. Chi phí vận hành

| Khoản | Chi phí/năm (ước) |
|---|---|
| Domain `.vn` | ~700–800k (`.com` ~300k — đề xuất vẫn `.vn`, [ROADMAP 0.2](../01-foundation/ROADMAP.md#3-phase-0--chuẩn-bị-đầu-vào)) |
| Vercel, GA4, GSC, GBP, Resend, GitHub | 0đ (free tier) |
| **Tổng cố định** | **≈ 1 triệu đồng/năm** — chi phí thật của dự án nằm ở ảnh chụp và thời gian, không phải hạ tầng |

## 8. Checklist go-live

- [ ] [CHECKLIST.md](./CHECKLIST.md) (pre-launch tổng) đã 100% — điều kiện tiên quyết
- [ ] Domain trỏ xong, SSL xanh, www→non-www, http→https
- [ ] `NEXT_PUBLIC_SITE_URL` = domain thật; `{domain}` trong docs đã thay
- [ ] Env đủ theo mục 3; GA_ID không có ở Preview
- [ ] Resend verify domain; form production gửi về đúng hộp thư
- [ ] GSC verify + submit sitemap; GBP gắn link website
- [ ] Smoke test trên 4G điện thoại thật: mở trang, gọi thử, gửi form thử
- [ ] Ghi lại: ngày go-live + số liệu baseline (phục vụ so sánh mục tiêu 6 tháng [PRD mục 3](../01-foundation/PRD.md#3-mục-tiêu--success-metrics))
