# SITE MAP — Sơ đồ trang & URL Structure

| Thuộc tính | Giá trị |
|---|---|
| Tài liệu | SITE_MAP — Thanh Phượng |
| Version | 1.0.0 |
| Cập nhật | 2026-07-11 |
| Trạng thái | 🟡 Draft — chờ duyệt |
| Tài liệu liên quan | [PRD](../01-foundation/PRD.md) · [IA](./INFORMATION_ARCHITECTURE.md) · [COPYWRITING](../02-brand/COPYWRITING.md) · [SEO](../05-content-seo/SEO.md) |

---

## Mục lục

1. [Sơ đồ cây trang](#1-sơ-đồ-cây-trang)
2. [Quy ước URL](#2-quy-ước-url)
3. [Chi tiết từng trang](#3-chi-tiết-từng-trang)
4. [Thứ tự section trang chủ & lý do](#4-thứ-tự-section-trang-chủ--lý-do)
5. [Navigation](#5-navigation)
6. [Redirect, 404 & sitemap.xml](#6-redirect-404--sitemapxml)
7. [Mở rộng Phase 2](#7-mở-rộng-phase-2)
8. [Checklist](#8-checklist)

---

## 1. Sơ đồ cây trang

```
/                             Trang chủ
├── /san-pham                 Hub sản phẩm (danh mục)
│   ├── /san-pham/banh-hoi    Bánh hỏi
│   ├── /san-pham/banh-uot    Bánh ướt
│   └── /san-pham/banh-beo    Bánh bèo
├── /quy-trinh-san-xuat       Quy trình & Xưởng
├── /dat-si                   Đặt sỉ (trang chuyển đổi chính)
├── /lien-he                  Liên hệ
│
└── Phase 2:
    ├── /gioi-thieu           Câu chuyện gia đình (brand story đầy đủ)
    ├── /blog                 Danh sách bài viết
    └── /blog/[slug]          Bài viết (MDX)
```

**Ghi chú so với PRD:** bổ sung trang hub `/san-pham` (PRD v1.0.0 chỉ có 7 trang). **Lý do:** (1) breadcrumb `Trang chủ / Sản phẩm / Bánh hỏi` cần node cha có thật để hợp lệ với schema `BreadcrumbList`; (2) hub là điểm gom internal link cho cả cluster sản phẩm — mỗi sản phẩm mới ở Horizon 2 chỉ cần thêm vào hub. Chi phí gần bằng 0 vì trang lắp từ 3 product card sẵn có. Đã đồng bộ ngược vào PRD v1.1.0.

**Độ sâu tối đa: 2 cấp** — mọi trang cách trang chủ không quá 2 click. Website nhỏ, phân cấp sâu chỉ làm khó cả người dùng lẫn Google crawl.

---

## 2. Quy ước URL

| Quy tắc | Ví dụ đúng | Ví dụ sai | Lý do |
|---|---|---|---|
| Chữ thường, tiếng Việt **không dấu**, ngăn bằng gạch nối | `/quy-trinh-san-xuat` | `/QuyTrinh`, `/quy_trinh` | Chuẩn URL an toàn mọi trình duyệt/hệ thống; gạch nối là ký tự phân tách từ mà Google hiểu |
| Slug chứa keyword tiếng Việt | `/san-pham/banh-hoi` | `/products/item-1` | Slug là tín hiệu SEO — khách tìm bằng tiếng Việt |
| Không trailing slash | `/dat-si` | `/dat-si/` | Chọn 1 chuẩn duy nhất tránh duplicate URL; Next.js mặc định không trailing slash |
| Danh từ, không động từ trong slug trang thông tin | `/lien-he` | `/hay-lien-he-ngay` | Ngắn, bền, không lỗi thời |
| Canonical tự trỏ về chính nó trên mỗi trang | `<link rel="canonical" href="https://{domain}/dat-si">` | — | Chống duplicate khi có query param (`?utm_source=...`) |

**Route pattern trong code:** trang sản phẩm dùng dynamic route `app/san-pham/[slug]/page.tsx` đọc data từ content model ([IA mục 3](./INFORMATION_ARCHITECTURE.md)) — thêm sản phẩm mới = thêm 1 file content, không tạo page mới. Đây là yêu cầu kiến trúc từ [VISION Horizon 2](../01-foundation/VISION.md#4-ba-chân-trời-phát-triển-3-horizons).

---

## 3. Chi tiết từng trang

H1 lấy nguyên văn từ [COPYWRITING](../02-brand/COPYWRITING.md); schema chi tiết chốt ở [SEO.md](../05-content-seo/SEO.md).

| URL | Mục đích | H1 | Sections | CTA chính | Schema |
|---|---|---|---|---|---|
| `/` | Tạo tin tưởng 5 giây đầu, phân luồng sỉ/lẻ | Bánh hỏi tươi mỗi sáng, thẳng từ xưởng Pleiku | 10 section (mục 4) | Gọi đặt hàng | `LocalBusiness` (layout) + `WebSite` + `FAQPage` |
| `/san-pham` | Hub danh mục, gom internal link | Sản phẩm từ xưởng Thanh Phượng | Intro + 3 product card + Wholesale band | Vào trang sản phẩm | `ItemList` + `BreadcrumbList` |
| `/san-pham/banh-hoi` | Trang đích SEO sản phẩm chủ lực | Bánh hỏi Thanh Phượng — làm mới mỗi đêm tại Pleiku | Hero ảnh · mô tả · bảng thông tin · ăn kèm · khối sỉ · sản phẩm khác | Gọi đặt hàng | `Product` + `BreadcrumbList` |
| `/san-pham/banh-uot` | Trang đích SEO | (theo template COPYWRITING 4.1) | như trên | Gọi đặt hàng | `Product` + `BreadcrumbList` |
| `/san-pham/banh-beo` | Trang đích SEO | (theo template COPYWRITING 4.1) | như trên | Gọi đặt hàng | `Product` + `BreadcrumbList` |
| `/quy-trinh-san-xuat` | Bằng chứng năng lực cho khách sỉ | Một đêm ở xưởng Thanh Phượng | Intro · timeline 6 bước có ảnh · khối trust (mời tham quan) · CTA sỉ | Trở thành khách sỉ | `BreadcrumbList` |
| `/dat-si` | **Trang chuyển đổi chính** | Đặt sỉ bánh hỏi, bánh ướt, bánh bèo tại Pleiku | Intro · 3 bước hợp tác · bảng chính sách · form · FAQ sỉ | Gọi 0395 637 279 / Gửi form | `BreadcrumbList` |
| `/lien-he` | NAP + chỉ đường | Liên hệ xưởng Thanh Phượng | NAP · giờ mở cửa · bản đồ · ảnh mặt tiền (A2) · form ngắn | Chỉ đường / Gọi | `ContactPage` + `BreadcrumbList` |

---

## 4. Thứ tự section trang chủ & lý do

Thứ tự section = **thang tin tưởng (trust ladder)** — mỗi section trả lời đúng câu hỏi tiếp theo trong đầu khách:

| # | Section | Câu hỏi của khách được trả lời |
|---|---|---|
| 1 | Hero | "Đây là ai, bán gì, ở đâu?" — trả lời trong 5 giây + CTA gọi |
| 2 | Why Choose Us (4 USP) | "Sao phải chọn chỗ này?" |
| 3 | About (rút gọn) | "Ai đứng sau? Có đáng tin không?" — 20 năm nghề, gia đình |
| 4 | Products (3 card) | "Có đúng thứ mình cần không?" |
| 5 | Production Process (preview) | "Làm có sạch, có bài bản không?" — bằng chứng |
| 6 | Wholesale CTA (band) | "Mình lấy sỉ được không?" — **đặt sau Process có chủ đích**: khách sỉ cần thấy bằng chứng năng lực trước khi gặp lời mời hợp tác |
| 7 | Gallery | "Cho xem thực tế đi" — bằng chứng thị giác |
| 8 | FAQ | "Còn mấy thắc mắc nhỏ…" — gỡ nghi ngại cuối |
| 9 | Contact | "OK, liên hệ thế nào?" — chốt |
| 10 | Footer | Điều hướng + NAP nhắc lại |

---

## 5. Navigation

### Navbar (sticky)

```
[Logo → /]   Sản phẩm ▾   Quy trình   Đặt sỉ   Liên hệ   [Nút: Gọi ngay]
```

- Tối đa **5 mục** — quá 5 mục là dấu hiệu IA có vấn đề, không phải navbar thiếu chỗ.
- "Sản phẩm" là dropdown (desktop) / accordion (mobile menu) chứa hub + 3 sản phẩm.
- "Đặt sỉ" là mục điều hướng quan trọng nhất với khách B2B — luôn hiển thị, không giấu trong dropdown.
- Nút "Gọi ngay" (desktop) là CTA thường trực; trên mobile vai trò này thuộc về sticky contact bar ([UX_RULE mục 2](./UX_RULE.md)).
- Label chính thức theo bảng labeling của [IA mục 4](./INFORMATION_ARCHITECTURE.md) — không tự đổi chữ.

### Footer navigation

3 cột theo [COPYWRITING mục 3.9](../02-brand/COPYWRITING.md#39-footer): thương hiệu · điều hướng (đủ 7 trang) · NAP. Footer là "lưới an toàn" — khách cuộn hết trang luôn có lối đi tiếp.

---

## 6. Redirect, 404 & sitemap.xml

| Hạng mục | Quy định |
|---|---|
| HTTPS | Bắt buộc, Vercel tự redirect http → https |
| www vs non-www | Canonical là **non-www** (`{domain}`); `www.{domain}` redirect 308 về non-www. Chọn 1 chuẩn ngay từ đầu tránh chia đôi tín hiệu SEO |
| 404 | Trang 404 tùy chỉnh theo copy [COPYWRITING mục 9](../02-brand/COPYWRITING.md#9-microcopy), có link về trang chủ + sản phẩm |
| sitemap.xml | Sinh tự động (Next.js `sitemap.ts`), priority: `/` 1.0 · sản phẩm & `/dat-si` 0.9 · `/quy-trinh-san-xuat` 0.8 · `/lien-he` 0.7 · `/san-pham` 0.6 |
| robots.txt | Allow all + trỏ sitemap; không có trang cần chặn ở MVP |

---

## 7. Mở rộng Phase 2

| Trang | URL | Ghi chú |
|---|---|---|
| Giới thiệu | `/gioi-thieu` | Brand story đầy đủ từ [BRAND mục 2](../02-brand/BRAND.md); thêm mục "Giới thiệu" vào navbar → lúc đó navbar 6 mục, cân nhắc gom "Quy trình" vào dưới "Giới thiệu" |
| Blog hub | `/blog` | Danh sách bài MDX |
| Bài viết | `/blog/{slug-chua-keyword}` | Cluster theo [SEO.md](../05-content-seo/SEO.md); slug không chứa ngày tháng (URL bền, dễ cập nhật bài) |
| Sản phẩm mới (Horizon 2) | `/san-pham/{slug}` | Chỉ thêm content file — kiến trúc dynamic route đã sẵn |

---

## 8. Checklist

- [ ] Mọi URL trong code khớp bảng mục 3 từng ký tự
- [ ] Không trang nào sâu quá 2 cấp
- [ ] Navbar đúng 5 mục, label khớp bảng labeling của IA
- [ ] Canonical + redirect www cấu hình trước khi launch
- [ ] sitemap.xml sinh đủ 8 URL, priority đúng mục 6
- [ ] Khi thêm trang mới: cập nhật file này trước, code sau (DDD)
