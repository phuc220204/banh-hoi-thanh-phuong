# PRD — Product Requirements Document

| Thuộc tính | Giá trị |
|---|---|
| Tài liệu | PRD — Website thương hiệu Thanh Phượng |
| Version | 1.1.0 |
| Cập nhật | 2026-07-11 |
| Trạng thái | 🟢 Đã duyệt — v1.1.0 bổ sung trang hub `/san-pham` (đề xuất từ SITE_MAP) |
| Tài liệu liên quan | [VISION](./VISION.md) · [ROADMAP](./ROADMAP.md) · [README](../README.md) |

---

## Mục lục

1. [Tổng quan](#1-tổng-quan)
2. [Bối cảnh & vấn đề](#2-bối-cảnh--vấn-đề)
3. [Mục tiêu & Success Metrics](#3-mục-tiêu--success-metrics)
4. [Non-goals — những gì website KHÔNG làm](#4-non-goals--những-gì-website-không-làm)
5. [Personas](#5-personas)
6. [User Stories](#6-user-stories)
7. [Phạm vi chức năng](#7-phạm-vi-chức-năng)
8. [Yêu cầu phi chức năng](#8-yêu-cầu-phi-chức-năng)
9. [Ràng buộc & giả định](#9-ràng-buộc--giả-định)
10. [Rủi ro & phương án giảm thiểu](#10-rủi-ro--phương-án-giảm-thiểu)
11. [Checklist duyệt PRD](#11-checklist-duyệt-prd)

---

## 1. Tổng quan

**Sản phẩm:** website giới thiệu thương hiệu (brand website) cho Xưởng bánh hỏi truyền thống Thanh Phượng — 210 Sư Vạn Hạnh, Pleiku, Gia Lai.

**Một câu định nghĩa:**
> Website là "mặt tiền số" của xưởng: nơi khách sỉ kiểm chứng năng lực sản xuất trước khi gọi điện, và nơi Google dẫn khách địa phương đến tận cửa.

**Loại sản phẩm:** brand website + lead generation. **KHÔNG phải** e-commerce (xem Non-goals).

**Chuyển đổi (conversion) quan trọng nhất:** khách **gọi điện hoặc nhắn Zalo**. Mọi quyết định thiết kế đều phải trả lời được câu hỏi: *"Điều này có làm khách tin hơn và dễ liên hệ hơn không?"*

---

## 2. Bối cảnh & vấn đề

### Hiện trạng

- Xưởng hoạt động theo mô hình gia đình, khách sỉ đến chủ yếu qua **truyền miệng và quan hệ sẵn có**.
- Chưa có hiện diện online chính thức: không website, chưa khai thác Google Business Profile.
- Khách sỉ mới (quán ăn, nhà hàng mở mới, đại lý) khi tìm nguồn hàng trên Google **không tìm thấy Thanh Phượng** → cơ hội rơi vào đối thủ hoặc chợ đầu mối.

### Vấn đề cần giải

| Vấn đề | Ai gặp | Website giải bằng gì |
|---|---|---|
| Không kiểm chứng được quy mô & vệ sinh của xưởng trước khi hợp tác | Khách sỉ mới | Trang Quy trình sản xuất + ảnh xưởng thật + Gallery |
| Không biết xưởng nhận đơn số lượng lớn không, chính sách sỉ thế nào | Nhà hàng, đại lý | Trang Đặt sỉ với chính sách rõ ràng + form/CTA Zalo |
| Tìm "bánh hỏi Pleiku" trên Google không ra Thanh Phượng | Khách lẻ + sỉ | Local SEO + Google Business Profile ([SEO.md](../05-content-seo/SEO.md)) |
| Khó tìm số điện thoại, địa chỉ, giờ mở cửa | Mọi khách | NAP hiển thị mọi trang, nút gọi/Zalo cố định trên mobile |

---

## 3. Mục tiêu & Success Metrics

Đo bằng GA4 (event tracking) + Google Business Profile Insights + Google Search Console. Mốc: **6 tháng sau khi launch**.

| # | Mục tiêu | Metric | Target 6 tháng |
|---|---|---|---|
| G1 | Sinh lead khách sỉ | Click `tel:` + click Zalo + submit form đặt sỉ | ≥ 30 lượt/tháng, trong đó ≥ 10 lead sỉ |
| G2 | Thống trị Local Search | Vị trí map pack cho "bánh hỏi pleiku" | Top 3 map pack |
| G3 | Organic traffic | Sessions từ Google | ≥ 500 sessions/tháng |
| G4 | Từ khóa mục tiêu | Ranking 5 từ khóa chính (xem SEO.md) | Top 3 |
| G5 | Chất lượng kỹ thuật | Lighthouse (Performance/SEO/A11y/Best Practices) | ≥ 90 cả 4 mục |
| G6 | Uy tín trên GBP | Số review + điểm trung bình | ≥ 20 review, ≥ 4.5★ |

> **Lưu ý đo lường:** vì conversion chính xảy ra *ngoài* website (cuộc gọi, Zalo), bắt buộc gắn GA4 event vào mọi nút `tel:` và link Zalo ngay từ MVP — nếu không sẽ không có số liệu đánh giá G1.

---

## 4. Non-goals — những gì website KHÔNG làm

Viết rõ non-goals để tránh scope creep (phình phạm vi) — mỗi tính năng thêm vào đều tăng chi phí bảo trì mà không phục vụ mục tiêu lead generation.

| Non-goal | Lý do |
|---|---|
| ❌ Giỏ hàng, thanh toán online | Khách sỉ đặt qua điện thoại/Zalo theo thói quen ngành; bánh tươi giao trong ngày không phù hợp checkout online |
| ❌ Tài khoản người dùng, đăng nhập | Không có nhu cầu; tăng bề mặt bảo mật vô ích |
| ❌ Hệ thống đặt hàng/quản lý đơn tự động | Giai đoạn này quy mô vận hành chưa cần; cân nhắc lại ở Horizon 2 ([VISION](./VISION.md)) |
| ❌ Đa ngôn ngữ | Khách hàng 100% nội địa; tiếng Việt duy nhất |
| ❌ CMS phức tạp (WordPress, Strapi…) | Nội dung tĩnh, ít thay đổi; blog Phase 2 dùng MDX trong repo — đơn giản, không tốn server |
| ❌ Hiệu ứng animation nặng | Trái nguyên tắc thiết kế minimal-premium; hại performance trên mạng 4G địa phương |

---

## 5. Personas

> Insight cốt lõi: website phục vụ **2 luồng khách khác bản chất** — khách sỉ (B2B, quyết định dựa trên *niềm tin vào năng lực sản xuất*) và khách lẻ (B2C, quyết định dựa trên *tiện lợi + ngon*). Ưu tiên trải nghiệm cho khách sỉ vì đây là nguồn doanh thu chính, nhưng không được làm khó khách lẻ.

### P1 — Cô Lan, 45 tuổi, chủ quán ăn sáng tại Pleiku *(khách sỉ hằng ngày — ưu tiên cao nhất)*

- **Nhu cầu:** nhập bánh hỏi + bánh ướt mỗi sáng sớm, số lượng ổn định.
- **Điều quan tâm:** bánh làm mới trong đêm, giao **đúng giờ trước giờ bán sáng**, giá sỉ ổn định, nguồn hàng không đứt kể cả lễ Tết.
- **Rào cản:** đã có mối quen; chỉ đổi nếu tin rằng Thanh Phượng ổn định hơn/ngon hơn.
- **Kênh:** gọi điện, Zalo. Dùng smartphone, ít gõ form.
- **Website phải có:** số điện thoại nổi bật ngay hero, cam kết "làm mới mỗi ngày – giao sớm", chính sách sỉ minh bạch.

### P2 — Anh Tuấn, 35 tuổi, quản lý nhà hàng tiệc cưới *(khách đơn lớn theo sự kiện)*

- **Nhu cầu:** đặt 30–80kg bánh hỏi cho tiệc, báo trước 2–5 ngày.
- **Điều quan tâm:** năng lực sản xuất (làm nổi đơn lớn trong một đêm không?), vệ sinh an toàn thực phẩm, độ đồng đều của bánh, hóa đơn chứng từ.
- **Hành vi:** search Google "xưởng bánh hỏi Gia Lai", xem website để **thẩm định** trước khi gọi.
- **Website phải có:** trang Quy trình + quy mô xưởng với ảnh thật, thông tin công suất, mục đặt số lượng lớn.

### P3 — Chị Hòa, 40 tuổi, đại lý/sạp chợ *(khách sỉ phân phối)*

- **Nhu cầu:** lấy hàng hằng ngày để bán lại, quan tâm chiết khấu theo số lượng và độ tươi giữ được trong ngày.
- **Điều quan tâm:** giá sỉ, chính sách đổi trả hàng lỗi, giao tận nơi.
- **Website phải có:** trang Đặt sỉ nêu rõ mức số lượng tối thiểu, hình thức giao.

### P4 — Chị My, 28 tuổi, nhân viên văn phòng *(khách lẻ)*

- **Nhu cầu:** mua bánh hỏi/bánh bèo cho bữa gia đình cuối tuần; tìm "bánh hỏi ngon Pleiku" trên Google Maps.
- **Điều quan tâm:** địa chỉ, giờ mở cửa, ảnh món hấp dẫn, giá lẻ.
- **Website phải có:** NAP + nút chỉ đường Google Maps, ảnh sản phẩm đẹp, gợi ý món ăn kèm.

### P5 — Cô Bảy, 55 tuổi, đặt tiệc gia đình *(đám giỗ, cưới hỏi tại nhà)*

- **Nhu cầu:** đặt trước 1–3 ngày, số lượng vừa (5–15kg).
- **Điều quan tâm:** đặt trước thế nào, có giao tận nhà không.
- **Website phải có:** hướng dẫn đặt trước đơn giản, số điện thoại to rõ.

---

## 6. User Stories

Ưu tiên theo **MoSCoW**: M = Must have (MVP), S = Should have, C = Could have.

| ID | Persona | Story | Ưu tiên |
|---|---|---|---|
| US-01 | Tất cả | Là khách truy cập bằng điện thoại, tôi muốn **bấm gọi/Zalo trong 1 chạm ở bất kỳ vị trí nào trên trang** để liên hệ ngay khi có ý định | M |
| US-02 | P2, P3 | Là khách sỉ tiềm năng, tôi muốn **xem ảnh xưởng và quy trình sản xuất thật** để đánh giá vệ sinh và quy mô trước khi hợp tác | M |
| US-03 | P1, P3 | Là chủ quán/đại lý, tôi muốn **đọc chính sách sỉ (số lượng tối thiểu, giao hàng, giờ giao)** để biết có phù hợp không | M |
| US-04 | P4 | Là khách lẻ tìm trên Google, tôi muốn **thấy địa chỉ, giờ mở cửa và nút chỉ đường** để ghé mua trực tiếp | M |
| US-05 | Tất cả | Là khách, tôi muốn **xem thông tin từng sản phẩm (mô tả, quy cách, bảo quản, món ăn kèm)** để quyết định mua | M |
| US-06 | P2 | Là quản lý nhà hàng, tôi muốn **gửi yêu cầu báo giá đơn lớn qua form hoặc Zalo** kèm số lượng và ngày cần | M |
| US-07 | Tất cả | Là khách, tôi muốn **đọc câu trả lời cho các thắc mắc thường gặp (FAQ)** — bảo quản bao lâu, giao khu vực nào, đặt trước bao lâu | S |
| US-08 | P2, P4 | Là khách, tôi muốn **xem gallery ảnh sản phẩm và xưởng** để cảm nhận chất lượng | S |
| US-09 | P4 | Là khách lẻ, tôi muốn **đọc bài viết về cách ăn/bảo quản bánh hỏi** (blog) | C — Phase 2 |
| US-10 | Tất cả | Là khách, tôi muốn **đọc câu chuyện gia đình làm nghề** để thêm tin tưởng | C — Phase 2 (About rút gọn có ở trang chủ từ MVP) |

---

## 7. Phạm vi chức năng

### 7.1. Sơ đồ trang MVP

Chi tiết section-by-section sẽ nằm ở [SITE_MAP.md](../03-product-ux/SITE_MAP.md); PRD chỉ chốt phạm vi.

| Trang | URL | Mục đích chính | Persona chính |
|---|---|---|---|
| Trang chủ | `/` | Gây tin tưởng trong 5 giây đầu, điều hướng 2 luồng sỉ/lẻ | Tất cả |
| Sản phẩm (hub) | `/san-pham` | Danh mục 3 sản phẩm — hub internal link + breadcrumb hợp lệ | Tất cả |
| Bánh hỏi | `/san-pham/banh-hoi` | Trang đích SEO cho từ khóa sản phẩm chủ lực | P1, P4 |
| Bánh ướt | `/san-pham/banh-uot` | Trang đích SEO | P1, P4 |
| Bánh bèo | `/san-pham/banh-beo` | Trang đích SEO | P4 |
| Quy trình & Xưởng | `/quy-trinh-san-xuat` | Thẩm định năng lực — "vũ khí" thuyết phục khách sỉ | P2, P3 |
| Đặt sỉ | `/dat-si` | Chuyển đổi lead sỉ: chính sách + form + Zalo | P1, P2, P3 |
| Liên hệ | `/lien-he` | NAP, bản đồ, giờ mở cửa, form | Tất cả |

**Section trang chủ (theo brief):** Hero → Why Choose Us (USP) → About rút gọn → Products → Production Process preview → Wholesale CTA → Gallery → FAQ → Contact → Footer.

### 7.2. Thành phần chức năng bắt buộc (MVP)

1. **Sticky contact bar (mobile):** thanh cố định đáy màn hình với 2 nút *Gọi ngay* + *Zalo* — vì conversion chính là liên hệ, không được để khách phải cuộn tìm số.
2. **Form đặt sỉ:** trường tối giản (tên, SĐT, sản phẩm, số lượng ước tính, ghi chú). Gửi qua Next.js API route → email/Google Sheet. *Không* bắt đăng nhập, *không* quá 5 trường — mỗi trường thêm là một tỉ lệ rớt form.
3. **Google Maps embed** ở trang Liên hệ + nút "Chỉ đường".
4. **FAQ accordion** với schema `FAQPage` (SEO rich result).
5. **Gallery** ảnh thật, lazy-load.

### 7.3. Phase 2 (sau launch)

- `/gioi-thieu` — brand story đầy đủ (câu chuyện gia đình).
- `/blog` — content cluster SEO (MDX), 2 bài/tháng theo [SEO.md](../05-content-seo/SEO.md).
- Section review/testimonial khách sỉ (cần thu thập sau launch).

---

## 8. Yêu cầu phi chức năng

| Hạng mục | Yêu cầu | Lý do |
|---|---|---|
| **Rendering** | SSG (Static Site Generation) 100% trang | Nội dung ít thay đổi; SSG cho tốc độ tối đa + SEO tốt nhất, hosting rẻ |
| **Performance** | LCP < 2.5s trên 4G; ảnh qua `next/image` (WebP/AVIF, lazy-load); tổng JS < 150KB gzipped | Khách địa phương dùng mobile 4G là chủ yếu |
| **SEO kỹ thuật** | Metadata riêng từng trang; JSON-LD: `LocalBusiness` (subtype `FoodEstablishment`), `Product`, `FAQPage`, `BreadcrumbList`; `sitemap.xml`, `robots.txt`; slug tiếng Việt không dấu | Chi tiết ở [SEO.md](../05-content-seo/SEO.md) |
| **Accessibility** | WCAG 2.1 mức AA: contrast ≥ 4.5:1, semantic HTML, focus visible, alt text mọi ảnh | Chi tiết ở [ACCESSIBILITY.md](../04-design-system/ACCESSIBILITY.md) |
| **Responsive** | Mobile-first; test 360px → 1440px | Ước tính > 70% traffic từ mobile |
| **Analytics** | GA4 + event: `click_call`, `click_zalo`, `submit_wholesale_form`, `click_direction` | Phục vụ đo G1 (mục 3) |
| **Bảo mật** | Secret (API key email service…) trong `.env`, không commit; form có honeypot chống spam bot | Nguyên tắc không hardcode secret |
| **Hosting** | Vercel, auto-deploy từ Git branch `main` | Chi tiết ở [DEPLOYMENT.md](../06-engineering/DEPLOYMENT.md) |

---

## 9. Ràng buộc & giả định

**Ràng buộc:**
- Ngân sách nhỏ (doanh nghiệp gia đình) → ưu tiên free tier (Vercel, GA4, GBP), chi phí chính là domain + chụp ảnh.
- Chủ xưởng không rành kỹ thuật → mọi cập nhật nội dung sau này thực hiện qua AI agent + docs, quy trình mô tả ở [AI_PROMPT.md](../07-ai/AI_PROMPT.md).
- Nội dung ảnh phụ thuộc buổi chụp thực tế ([PHOTOGRAPHY_GUIDE.md](../02-brand/PHOTOGRAPHY_GUIDE.md)).

**Giả định (cần xác nhận):**
- Xưởng có khả năng nhận thêm khách sỉ mới (còn công suất).
- Giá sỉ **không công khai** trên web, chỉ báo khi liên hệ *(cần chủ xưởng xác nhận — xem README mục 7)*.
- Khu vực giao hàng: nội thành Pleiku và vùng lân cận *(cần xác nhận bán kính)*.

---

## 10. Rủi ro & phương án giảm thiểu

| Rủi ro | Mức độ | Giảm thiểu |
|---|---|---|
| Chưa có ảnh thật khi build UI → dùng ảnh stock làm mất chất "xưởng thật" | 🔴 Cao | Chốt shot list và chụp ảnh **trong Phase 0**, trước khi build ([ROADMAP](./ROADMAP.md)); nếu chậm, build với ảnh placeholder xám có ghi kích thước, tuyệt đối không launch bằng ảnh stock |
| Thông tin doanh nghiệp (SĐT, giờ mở…) cung cấp chậm | 🟡 Vừa | Gom toàn bộ câu hỏi vào README mục 7, hỏi chủ xưởng một lần |
| Không ai trực Zalo/điện thoại giờ cao điểm → lead rớt | 🟡 Vừa | FAQ trả lời trước câu hỏi phổ biến; form đặt sỉ là kênh dự phòng không cần trực |
| Đối thủ địa phương chạy SEO trước | 🟢 Thấp | Thị trường ngách địa phương, đối thủ hầu như chưa làm SEO bài bản; launch sớm là lợi thế |

---

## 11. Checklist duyệt PRD

- [ ] Chủ dự án xác nhận mục tiêu & metrics (mục 3) khả thi
- [ ] Xác nhận Non-goals (mục 4) — đặc biệt: không e-commerce
- [ ] Xác nhận 5 personas phản ánh đúng tệp khách thật
- [ ] Xác nhận phạm vi 7 trang MVP (mục 7.1)
- [ ] Trả lời 3 giả định ở mục 9
- [ ] Bổ sung thông tin còn thiếu trong [README mục 7](../README.md#7-thông-tin-cần-bổ-sung)
