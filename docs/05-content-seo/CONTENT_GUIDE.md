# CONTENT GUIDE — Quy trình & tiêu chuẩn nội dung

| Thuộc tính | Giá trị |
|---|---|
| Tài liệu | CONTENT_GUIDE — Thanh Phượng |
| Version | 1.0.0 |
| Cập nhật | 2026-07-11 |
| Trạng thái | 🟡 Draft — chờ duyệt |
| Tài liệu liên quan | [COPYWRITING](../02-brand/COPYWRITING.md) (viết gì, giọng nào) · [SEO](./SEO.md) (viết cho keyword nào) · [IA content model](../03-product-ux/INFORMATION_ARCHITECTURE.md#3-content-model) |

> **Phân vai 3 tài liệu nội dung:** COPYWRITING = *nội dung chuẩn + giọng văn* · SEO = *chiến lược từ khóa* · CONTENT_GUIDE (file này) = *quy trình sản xuất, định dạng và duy trì nội dung theo thời gian*. Ai viết gì mới đều đi qua file này.

---

## Mục lục

1. [Bản đồ nội dung & nguồn chân lý](#1-bản-đồ-nội-dung--nguồn-chân-lý)
2. [Quy trình cập nhật nội dung website](#2-quy-trình-cập-nhật-nội-dung-website)
3. [Nguyên tắc E-E-A-T cho nội dung](#3-nguyên-tắc-e-e-a-t-cho-nội-dung)
4. [Chuẩn bài blog (Phase 2)](#4-chuẩn-bài-blog-phase-2)
5. [Lịch biên tập 3 tháng đầu](#5-lịch-biên-tập-3-tháng-đầu)
6. [Nội dung Google Business Profile định kỳ](#6-nội-dung-google-business-profile-định-kỳ)
7. [Kiểm soát chất lượng trước khi đăng](#7-kiểm-soát-chất-lượng-trước-khi-đăng)
8. [Checklist](#8-checklist)

---

## 1. Bản đồ nội dung & nguồn chân lý

| Loại nội dung | Nguồn chân lý | Nơi sống trong code | Ai được sửa |
|---|---|---|---|
| NAP, giờ, SĐT | [README mục 1](../README.md#1-thông-tin-doanh-nghiệp--single-source-of-truth) | `content/site-config.ts` | Chủ dự án (sửa README trước, code sau) |
| Copy trang (hero, USP, FAQ…) | [COPYWRITING](../02-brand/COPYWRITING.md) | `content/*.ts` | Chủ dự án / AI agent theo quy trình mục 2 |
| Thông số sản phẩm | COPYWRITING mục 4 | `content/products/*.ts` | Như trên |
| Bài blog | File này mục 4 + [SEO mục 4](./SEO.md#4-content-cluster-blog-phase-2) | `content/blog/*.mdx` | Người viết + review |
| Ảnh | [PHOTOGRAPHY_GUIDE](../02-brand/PHOTOGRAPHY_GUIDE.md) | `public/images/` | Chủ dự án |

**Luật vàng:** phát hiện nội dung trên web sai → sửa **tài liệu nguồn trước**, rồi mới sửa code/content file. Sửa thẳng code mà quên docs là mầm mống "hai sự thật".

---

## 2. Quy trình cập nhật nội dung website

Áp dụng cho mọi thay đổi nội dung sau launch (đổi giờ giao, thêm món kèm, sửa FAQ…):

```
1. ĐỀ XUẤT   Chủ xưởng/chủ dự án nêu thay đổi (nhắn Zalo/ghi chú là đủ)
2. CẬP DOCS  Sửa tài liệu nguồn tương ứng (bump version + ngày)
3. CẬP CODE  Sửa content file khớp docs — việc này giao được cho AI agent
             (prompt "Cập nhật nội dung" trong AI_PROMPT.md, kèm diff docs)
4. REVIEW    Xem preview deploy (Vercel preview URL) trên điện thoại thật
5. DEPLOY    Merge → production; tick checklist mục 7
```

Thay đổi thuộc nhóm "cam kết" (giờ giao, số lượng tối thiểu, chính sách) phải được **chủ xưởng xác nhận bằng chữ** (tin nhắn) trước bước 2 — vì đăng lên web là hứa với khách.

---

## 3. Nguyên tắc E-E-A-T cho nội dung

E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness) — khung Google đánh giá chất lượng. Với xưởng 20 năm nghề, ta có E-E-A-T *thật*, chỉ cần thể hiện ra:

| Yếu tố | Cách thể hiện trong nội dung |
|---|---|
| **Experience** | Viết từ trải nghiệm làm nghề: "bột đạt là bột không lợn cợn" — chi tiết chỉ người làm thật mới biết; ảnh chụp tại xưởng trong mọi bài |
| **Expertise** | Bài blog trả lời chính xác, có con số (kg/mâm, giờ ngâm gạo) do chủ xưởng cung cấp — **người viết phỏng vấn chủ xưởng trước khi viết**, không tự Google rồi xào lại |
| **Authoritativeness** | Nhất quán một chủ đề (bánh truyền thống); mọi bài ký danh nghĩa "Xưởng Thanh Phượng" |
| **Trustworthiness** | NAP rõ mọi trang, chính sách cụ thể, không hứa quá ([BRAND voice](../02-brand/BRAND.md#4-voice--tone)) |

**Quy tắc dùng AI viết nội dung:** AI được dùng để *soạn thảo và biên tập*, nhưng dữ kiện nghề (con số, mẹo, quy trình) phải đến từ chủ xưởng — bài AI viết 100% từ kiến thức chung sẽ giống hàng nghìn bài khác trên mạng, vô giá trị với cả Google lẫn người đọc.

---

## 4. Chuẩn bài blog (Phase 2)

### 4.1. Frontmatter MDX bắt buộc

```mdx
---
title: "Bánh hỏi ăn với gì ngon? 7 cách ăn kinh điển"
slug: "banh-hoi-an-voi-gi"
description: "Meta description 140–155 ký tự…"
publishedAt: "2026-09-15"
updatedAt: "2026-09-15"
cover: "/images/blog/banh-hoi-heo-quay-01.jpg"
coverAlt: "Bánh hỏi ăn kèm heo quay và rau sống"
keywords: ["bánh hỏi ăn với gì"]
---
```

### 4.2. Cấu trúc bài chuẩn

1. **Mở bài ≤ 3 câu** — trả lời thẳng câu hỏi của title (người tìm muốn đáp án, không muốn "trong bài viết này chúng ta sẽ…").
2. **Thân bài:** H2 cho từng ý lớn (3–6 H2), mỗi H2 ≤ 4 đoạn; bảng/danh sách cho thông tin liệt kê; ≥ 2 ảnh thật.
3. **Khối liên hệ tự nhiên:** 1 đoạn nối về sản phẩm/dịch vụ + internal link theo [SEO mục 4](./SEO.md#4-content-cluster-blog-phase-2) — đặt ở nơi hợp ngữ cảnh, không chèn quảng cáo thô giữa bài.
4. **Kết + CTA nhẹ:** 2 câu, link `/san-pham/...` hoặc `/dat-si`.

### 4.3. Tiêu chuẩn

| Tiêu chí | Chuẩn |
|---|---|
| Độ dài | 800–1.200 từ — đủ trả lời trọn vẹn; **không** kéo 2.000 từ "cho chuẩn SEO" (tư duy cũ; Google xếp hạng câu trả lời tốt, không xếp hạng độ dài) |
| Keyword | Có mặt trong: title, đoạn mở, 1–2 H2, alt một ảnh — xuất hiện *tự nhiên*, đọc to không sượng |
| Giọng văn | Theo [BRAND mục 4](../02-brand/BRAND.md#4-voice--tone); blog được thân mật hơn trang chính một bậc |
| Internal link | 2–4 link (về pillar + 1 bài cùng cụm); anchor mô tả |
| Ảnh | Ảnh thật của xưởng; tên file + alt theo convention [PHOTOGRAPHY mục 5](../02-brand/PHOTOGRAPHY_GUIDE.md#5-hậu-kỳ--đặt-tên-file) |
| Cập nhật | Bài có số liệu theo mùa/giá → review lại mỗi 6 tháng, sửa thì cập `updatedAt` |

---

## 5. Lịch biên tập 3 tháng đầu

Thứ tự ưu tiên bài B2B trước (lead giá trị cao, cạnh tranh thấp — theo [SEO mục 4](./SEO.md#4-content-cluster-blog-phase-2)):

| Tháng | Bài |
|---|---|
| Launch +1 | #5 Tính số lượng bánh hỏi đãi tiệc · #7 Nguồn bánh hỏi cho quán ăn |
| Launch +2 | #1 Bánh hỏi ăn với gì · #3 Bánh hỏi làm từ gì |
| Launch +3 | #2 Cách bảo quản bánh hỏi · #4 Bánh hỏi cháo lòng Pleiku |

Mỗi bài: phỏng vấn chủ xưởng 15 phút (thu dữ kiện thật) → viết → review → đăng. Bài #6, #8 xếp tháng 4–5 hoặc thay bằng chủ đề mới từ queries thật trong Search Console ([SEO mục 8](./SEO.md#8-đo-lường--nhịp-review)).

---

## 6. Nội dung Google Business Profile định kỳ

GBP có mục "Bài đăng" — tín hiệu hoạt động cho Google + nội dung tươi cho khách xem profile:

- **Nhịp:** 2 tuần/lần, 1 ảnh + 2–4 câu, có thể tái sử dụng nội dung blog rút gọn.
- **Gợi ý chủ đề xoay vòng:** mẻ bánh sáng nay (ảnh mới) · nhắc đặt trước dịp lễ/Tết/rằm · giới thiệu một món ăn kèm · hậu trường một công đoạn · cảm ơn khách/review nổi bật.
- Mỗi bài kèm nút "Gọi ngay" hoặc link `/dat-si`.
- Người phụ trách: chủ dự án (5–10 phút/lần, chụp bằng điện thoại theo art direction là đủ — GBP không cần ảnh studio).

---

## 7. Kiểm soát chất lượng trước khi đăng

Checklist bắt buộc cho **mọi** nội dung mới (trang, bài blog, GBP post):

- [ ] Dữ kiện cam kết (giờ, số lượng, giá trị hứa hẹn) đã được chủ xưởng xác nhận; không còn ⚠️
- [ ] Không dùng từ cấm ([COPYWRITING mục 2](../02-brand/COPYWRITING.md#2-từ-vựng-thương-hiệu)); đọc to nghe tự nhiên
- [ ] Chính tả tiếng Việt — đọc lại 1 lượt bởi người khác người viết (hoặc AI check rồi người duyệt)
- [ ] SĐT/NAP nếu xuất hiện: khớp README từng ký tự
- [ ] Link hoạt động; internal link đúng ma trận IA
- [ ] Ảnh: thật, có alt, tên file đúng convention, đã nén bản web
- [ ] Bài blog: đủ frontmatter, keyword tự nhiên, 800–1.200 từ
- [ ] Xem preview trên điện thoại thật trước khi publish

---

## 8. Checklist

- [ ] Mọi nội dung mới đi qua quy trình mục 2 (docs trước, code sau)
- [ ] Không đăng nội dung "AI thuần" thiếu dữ kiện thật từ xưởng (mục 3)
- [ ] Lịch biên tập tháng được giữ nhịp; trễ thì dồn chất lượng, không dồn số lượng
- [ ] GBP post đều 2 tuần/lần
- [ ] QC mục 7 tick đủ trước mỗi lần publish
- [ ] Mỗi quý: đối chiếu queries GSC → cập nhật kế hoạch bài viết
