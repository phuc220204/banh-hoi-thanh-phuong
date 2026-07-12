# ROADMAP — Lộ trình phát triển

| Thuộc tính | Giá trị |
|---|---|
| Tài liệu | ROADMAP — Thanh Phượng |
| Version | 1.0.0 |
| Cập nhật | 2026-07-11 |
| Trạng thái | 🟡 Draft — chờ duyệt |
| Tài liệu liên quan | [PRD](./PRD.md) · [VISION](./VISION.md) · [DEVELOPMENT_PLAN](../06-engineering/DEVELOPMENT_PLAN.md) |

> **Quy ước thời gian:** dùng tuần tương đối `T+n` tính từ ngày duyệt Batch 1 (chưa chốt ngày bắt đầu tuyệt đối). Khi dự án khởi động chính thức, thay bằng ngày thật và tăng version.

---

## Mục lục

1. [Nguyên tắc lập roadmap](#1-nguyên-tắc-lập-roadmap)
2. [Tổng quan các phase](#2-tổng-quan-các-phase)
3. [Phase 0 — Chuẩn bị đầu vào](#3-phase-0--chuẩn-bị-đầu-vào)
4. [Phase 1 — Hoàn thiện Documentation](#4-phase-1--hoàn-thiện-documentation)
5. [Phase 2 — Build MVP Website](#5-phase-2--build-mvp-website)
6. [Phase 3 — Launch & SEO](#6-phase-3--launch--seo)
7. [Phase 4 — Tăng trưởng & mở rộng](#7-phase-4--tăng-trưởng--mở-rộng)
8. [Bản đồ phụ thuộc (dependencies)](#8-bản-đồ-phụ-thuộc-dependencies)
9. [Rủi ro lịch trình](#9-rủi-ro-lịch-trình)
10. [Checklist quản lý roadmap](#10-checklist-quản-lý-roadmap)

---

## 1. Nguyên tắc lập roadmap

1. **Docs trước, build sau (DDD):** không viết code khi tài liệu upstream chưa 🟢 Đã duyệt — sửa tài liệu rẻ hơn sửa code gấp nhiều lần.
2. **Song song hóa việc không phụ thuộc nhau:** Phase 0 (thu thập thông tin, chụp ảnh) chạy song song Phase 1 (viết docs) — hai luồng khác người thực hiện.
3. **Mỗi phase có Definition of Done (DoD):** danh sách điều kiện khách quan để tuyên bố "xong" — tránh tình trạng "xong 90%" kéo dài vô hạn.
4. **Ảnh thật là critical path:** kinh nghiệm thực tế cho thấy chụp ảnh là hạng mục hay trễ nhất và không thể thay thế (xem [PRD rủi ro](./PRD.md#10-rủi-ro--phương-án-giảm-thiểu)) → khởi động sớm nhất có thể.

---

## 2. Tổng quan các phase

```
T+0 ──────── T+2 ──────── T+3 ──────────────── T+8 ─────────── T+12 ──────▶
│  PHASE 0: Chuẩn bị đầu vào (info + ảnh + domain + GBP)  │
│  PHASE 1: Docs Batch 1→7      │
                    │  PHASE 2: Build MVP (5–6 tuần)      │
                                              │ PHASE 3: Launch & SEO │
                                                          │ PHASE 4: Tăng trưởng… (liên tục)
```

| Phase | Thời lượng dự kiến | Kết quả bàn giao |
|---|---|---|
| 0 — Chuẩn bị | T+0 → T+2 | Thông tin đầy đủ, domain, GBP, bộ ảnh đợt 1, logo được duyệt |
| 1 — Docs | T+0 → T+3 | 27 tài liệu trạng thái 🟢 |
| 2 — Build MVP | T+3 → T+8 | Website 7 trang chạy trên domain thật (staging → production) |
| 3 — Launch & SEO | T+8 → T+12 | Live + index Google + GBP tối ưu + tracking hoạt động |
| 4 — Tăng trưởng | T+12 → … | Blog cluster, testimonial, cải tiến theo số liệu |

---

## 3. Phase 0 — Chuẩn bị đầu vào

**Người thực hiện chính: chủ dự án + chủ xưởng.** Chạy song song Phase 1.

| # | Việc | Chi tiết | Deadline |
|---|---|---|---|
| 0.1 | Điền thông tin còn thiếu | Toàn bộ bảng [README mục 7](../README.md#7-thông-tin-cần-bổ-sung): SĐT, Zalo, email, giờ hoạt động, năm thành lập, chính sách công khai giá | T+1 |
| 0.2 | Đăng ký domain | Đề xuất `banhhoithanhphuong.vn` (kiểm tra khả dụng); ưu tiên `.vn` vì tín hiệu Local SEO + niềm tin khách nội địa. Trade-off: `.vn` đắt hơn `.com` (~700k/năm vs ~300k) nhưng đáng giá cho doanh nghiệp địa phương | T+1 |
| 0.3 | Tạo & xác minh Google Business Profile | Đúng NAP theo README; chọn category "Cửa hàng thực phẩm/Cơ sở sản xuất"; xác minh qua thư/video theo yêu cầu Google (có thể mất 1–2 tuần → làm sớm) | T+1 (bắt đầu) |
| 0.4 | Duyệt logo concept | Concept sẽ nằm trong Batch 2 [BRAND.md](../02-brand/BRAND.md); chủ xưởng chọn 1 trong các hướng đề xuất | T+2 |
| 0.5 | Chụp ảnh đợt 1 | Theo shot list trong [PHOTOGRAPHY_GUIDE.md](../02-brand/PHOTOGRAPHY_GUIDE.md) (Batch 2): xưởng, quy trình một đêm sản xuất, 3 sản phẩm, con người, đóng gói, giao hàng | T+2 → T+3 |

**DoD Phase 0:**
- [ ] Bảng thông tin README mục 7 không còn dòng ⚠️
- [ ] Domain đã trỏ được (dù chưa có site)
- [ ] GBP đã gửi xác minh
- [ ] Có tối thiểu 30 ảnh đạt chuẩn art direction (đủ cho MVP)
- [ ] Logo được duyệt ở mức concept + màu

---

## 4. Phase 1 — Hoàn thiện Documentation

Thứ tự batch theo **dependency giữa tài liệu** (tài liệu sau tham chiếu tài liệu trước):

| Batch | Tài liệu | Phụ thuộc vào | Trạng thái |
|---|---|---|---|
| 1 | README, PRD, VISION, ROADMAP | — | 🟡 Chờ duyệt |
| 2 | BRAND, COPYWRITING, PHOTOGRAPHY_GUIDE | Batch 1 + thông tin 0.1 | ⚪ |
| 3 | SITE_MAP, INFORMATION_ARCHITECTURE, USER_FLOW, UX_RULE | PRD (personas, scope) | ⚪ |
| 4 | DESIGN_SYSTEM, COLOR_SYSTEM, TYPOGRAPHY, COMPONENT_LIBRARY, ICONOGRAPHY, UI_RULE, MOTION, RESPONSIVE, ACCESSIBILITY | BRAND (thẩm mỹ) + SITE_MAP (component nào cần) | ⚪ |
| 5 | CONTENT_GUIDE, SEO | SITE_MAP (URL) + COPYWRITING (giọng văn) | ⚪ |
| 6 | AI_PROMPT | Tất cả batch trước (prompt tham chiếu docs) | ⚪ |
| 7 | FRONTEND_RULE, DEVELOPMENT_PLAN, DEPLOYMENT, CHECKLIST | Design System + SEO (yêu cầu kỹ thuật) | ⚪ |

**Quy trình mỗi batch:** viết → chủ dự án review → sửa theo feedback → chuyển 🟢 → sang batch kế.

**DoD Phase 1:**
- [ ] 27/27 tài liệu trạng thái 🟢
- [ ] Không còn cross-link gãy giữa các tài liệu
- [ ] Bảng trạng thái trong README được cập nhật

---

## 5. Phase 2 — Build MVP Website

Chi tiết sprint-by-sprint sẽ nằm ở [DEVELOPMENT_PLAN.md](../06-engineering/DEVELOPMENT_PLAN.md) (Batch 7). Roadmap chỉ chốt khung:

| Tuần | Hạng mục | Ghi chú |
|---|---|---|
| T+3 | Setup project: Next.js + Tailwind + shadcn/ui; cấu hình design tokens từ [DESIGN_SYSTEM](../04-design-system/DESIGN_SYSTEM.md); repo + CI deploy Vercel | Deploy "Hello world" lên staging ngay tuần đầu — phát hiện sớm vấn đề hạ tầng |
| T+4 → T+5 | Build component library: Button, Card, Navbar, Footer, Section, FAQ accordion, Sticky contact bar, Form | Component xong trước, trang lắp sau — tránh mỗi trang tự chế một kiểu |
| T+5 → T+6 | Build 7 trang MVP + đổ nội dung thật từ [COPYWRITING](../02-brand/COPYWRITING.md) + ảnh Phase 0 | |
| T+7 | SEO kỹ thuật: metadata, JSON-LD, sitemap, robots; GA4 events; form backend | |
| T+8 | QA tổng: Lighthouse ≥ 90, test mobile thật, accessibility audit, checklist [CHECKLIST.md](../06-engineering/CHECKLIST.md) | |

**DoD Phase 2:**
- [ ] 7 trang hoàn chỉnh với nội dung + ảnh thật (không lorem ipsum, không ảnh stock)
- [ ] Lighthouse ≥ 90 cả 4 hạng mục trên trang chủ và trang sản phẩm
- [ ] Form đặt sỉ gửi thành công đến email/Sheet đích
- [ ] GA4 events (`click_call`, `click_zalo`, `submit_wholesale_form`, `click_direction`) bắn đúng
- [ ] Chủ xưởng duyệt nội dung + hình ảnh cuối cùng

---

## 6. Phase 3 — Launch & SEO

| Việc | Chi tiết |
|---|---|
| Go-live | Trỏ domain production, kiểm tra SSL, redirect www |
| Google Search Console | Xác minh domain, submit sitemap, theo dõi index 7 trang |
| GBP tối ưu | Đổ ảnh thật, mô tả chuẩn NAP, link website, tạo bài đăng đầu tiên |
| Thu thập review | Nhờ 10–15 khách quen (sỉ + lẻ) đánh giá GBP — bàn đạp cho map pack |
| Baseline số liệu | Chốt số liệu tháng đầu làm mốc so sánh với target 6 tháng của [PRD mục 3](./PRD.md#3-mục-tiêu--success-metrics) |

**DoD Phase 3:**
- [ ] 7/7 trang được Google index
- [ ] GBP xác minh xong, ≥ 10 review
- [ ] Dashboard GA4 đọc được đủ 4 event

---

## 7. Phase 4 — Tăng trưởng & mở rộng

Liên tục sau launch, ưu tiên theo số liệu thực tế:

- **Blog cluster** (2 bài/tháng) theo keyword map trong [SEO.md](../05-content-seo/SEO.md) — MDX trong repo.
- **Trang `/gioi-thieu`** — brand story đầy đủ.
- **Testimonial khách sỉ** — thu thập sau 2–3 tháng vận hành.
- **Review số liệu hàng quý:** so metric thực tế với target PRD → quyết định hạng mục kế tiếp.
- **Horizon 2 ([VISION](./VISION.md#4-ba-chân-trời-phát-triển-3-horizons)):** thêm sản phẩm (chỉ cần thêm content file nhờ kiến trúc `/san-pham/[slug]`), location pages nếu mở điểm giao mới.

---

## 8. Bản đồ phụ thuộc (dependencies)

```
0.1 Thông tin ──▶ Batch 2 (BRAND/COPY) ──▶ Batch 4 (Design System) ──▶ Phase 2 Build
0.4 Logo     ──▶ Batch 4 ────────────────────────────────────────────▶ Phase 2 Build
0.5 Ảnh thật ─────────────────────────────────────────▶ Phase 2 tuần T+5 (đổ nội dung)
0.2 Domain + 0.3 GBP ────────────────────────────────────────────────▶ Phase 3 Launch
Batch 3 (SITE_MAP) ──▶ Batch 4 + Batch 5 (SEO)
Batch 1..5 ──▶ Batch 6 (AI_PROMPT) ──▶ AI agent tham gia Phase 2
```

**Critical path:** `0.5 Ảnh thật` — mọi thứ khác có thể chạy song song, riêng ảnh không có thì không launch được (nguyên tắc "không ảnh stock" ở [VISION mục 6](./VISION.md#6-những-điều-thương-hiệu-không-bao-giờ-làm)).

---

## 9. Rủi ro lịch trình

| Rủi ro | Ảnh hưởng | Phương án |
|---|---|---|
| Chụp ảnh trễ | Trễ toàn bộ Phase 2 tuần T+5 trở đi | Build UI với placeholder xám đúng tỷ lệ; chỉ chặn bước "đổ nội dung", không chặn build component |
| GBP xác minh lâu (Google gửi thư bưu điện) | Trễ Phase 3 mục map pack | Bắt đầu 0.3 ngay T+0; website vẫn launch bình thường |
| Feedback duyệt docs chậm | Trễ Phase 1 | Mỗi batch đặt hạn review 3 ngày; quá hạn coi như duyệt tạm (🟡→ thực thi) và ghi chú lại |
| Domain đề xuất đã bị lấy | Nhỏ | Chuẩn bị 2–3 phương án dự phòng khi thực hiện 0.2 |

---

## 10. Checklist quản lý roadmap

- [ ] Sau khi duyệt Batch 1: thay `T+n` bằng ngày thực tế, tăng version file này
- [ ] Cuối mỗi phase: chạy DoD checklist, cập nhật trạng thái trong README
- [ ] Khi một hạng mục trễ > 1 tuần: cập nhật roadmap thay vì để lịch ảo
- [ ] Review roadmap cùng số liệu mỗi quý sau launch (Phase 4)
