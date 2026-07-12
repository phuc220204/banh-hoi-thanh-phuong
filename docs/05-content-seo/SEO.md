# SEO — Chiến lược tối ưu tìm kiếm

| Thuộc tính | Giá trị |
|---|---|
| Tài liệu | SEO — Thanh Phượng |
| Version | 1.0.0 |
| Cập nhật | 2026-07-11 |
| Trạng thái | 🟡 Draft — chờ duyệt (⚠️ domain + giờ hoạt động + tọa độ) |
| Tài liệu liên quan | [SITE_MAP](../03-product-ux/SITE_MAP.md) · [COPYWRITING](../02-brand/COPYWRITING.md) · [CONTENT_GUIDE](./CONTENT_GUIDE.md) · [PRD metrics](../01-foundation/PRD.md#3-mục-tiêu--success-metrics) |

---

## Mục lục

1. [Chiến lược tổng & bối cảnh cạnh tranh](#1-chiến-lược-tổng--bối-cảnh-cạnh-tranh)
2. [Keyword Map](#2-keyword-map)
3. [On-page: Title & Meta Description 8 trang](#3-on-page-title--meta-description-8-trang)
4. [Content Cluster (blog Phase 2)](#4-content-cluster-blog-phase-2)
5. [Schema JSON-LD](#5-schema-json-ld)
6. [Local SEO & Google Business Profile](#6-local-seo--google-business-profile)
7. [Technical SEO](#7-technical-seo)
8. [Đo lường & nhịp review](#8-đo-lường--nhịp-review)
9. [Checklist](#9-checklist)

---

## 1. Chiến lược tổng & bối cảnh cạnh tranh

**Bối cảnh:** thị trường ngách địa phương, volume tìm kiếm thấp nhưng **intent cực cao** (người gõ "bánh hỏi sỉ pleiku" là người sắp mua), và đối thủ trực tiếp gần như chưa làm SEO bài bản. Chiến lược vì thế không phải "cạnh tranh thứ hạng" mà là **phủ kín intent trước khi ai kịp làm**:

1. **Local-first:** ưu tiên map pack (Google Business Profile) + từ khóa gắn địa danh — nơi khách sỉ lẫn lẻ thực sự tìm.
2. **Trang sản phẩm = trang đích SEO:** mỗi sản phẩm một URL riêng nhắm một cụm keyword ([SITE_MAP](../03-product-ux/SITE_MAP.md)).
3. **E-E-A-T bằng bằng chứng thật:** ảnh xưởng thật, quy trình minh bạch, 20 năm nghề, NAP nhất quán — đúng thứ Google muốn thấy ở local business, và ta có thật.
4. Không thủ thuật: không nhồi keyword, không mua backlink, không spin content — sai giá trị thương hiệu và rủi ro phạt không đáng với thị trường mà ta đang một mình một sân.

---

## 2. Keyword Map

### Nhóm A — Local + sản phẩm (ưu tiên cao nhất, MVP)

| Keyword | Intent | Trang đích |
|---|---|---|
| bánh hỏi pleiku · bánh hỏi gia lai | Mua lẻ/tìm chỗ | `/` + `/san-pham/banh-hoi` |
| xưởng bánh hỏi pleiku · lò bánh hỏi pleiku · cơ sở sản xuất bánh hỏi gia lai | B2B thẩm định | `/` + `/quy-trinh-san-xuat` |
| bánh ướt pleiku | Mua lẻ | `/san-pham/banh-uot` |
| bánh bèo pleiku | Mua lẻ/tiệc | `/san-pham/banh-beo` |

### Nhóm B — B2B / sỉ (giá trị cao nhất trên mỗi khách)

| Keyword | Intent | Trang đích |
|---|---|---|
| bánh hỏi sỉ pleiku · bỏ sỉ bánh hỏi gia lai | Đặt sỉ | `/dat-si` |
| nguồn bánh hỏi cho quán ăn · giao bánh hỏi tận nơi pleiku | Đặt sỉ | `/dat-si` |
| bánh hỏi đám cưới/đám hỏi pleiku · đặt bánh hỏi số lượng lớn | Đơn tiệc | `/san-pham/banh-hoi` + `/dat-si` |

### Nhóm C — Informational (blog Phase 2, kéo traffic đầu phễu)

bánh hỏi ăn với gì · cách bảo quản bánh hỏi · bánh hỏi làm từ gì · bánh hỏi và bún khác nhau thế nào · bánh hỏi cháo lòng · đãi tiệc cần bao nhiêu kg bánh hỏi · bánh ướt khác bánh cuốn → chi tiết ở mục 4.

**Quy tắc phân bổ:** mỗi trang nhắm **1 cụm keyword chính + 2–3 biến thể**; hai trang không được nhắm cùng cụm (keyword cannibalization — hai trang tự cạnh tranh nhau, cả hai cùng yếu đi).

---

## 3. On-page: Title & Meta Description 8 trang

Quy ước: title ≤ 60 ký tự, pattern `{Nội dung} | Thanh Phượng`; description 140–155 ký tự, chứa keyword + SĐT hoặc CTA. **Dùng nguyên văn** khi build:

| Trang | Title | Meta description |
|---|---|---|
| `/` | Xưởng Bánh Hỏi Thanh Phượng — Tươi Mỗi Sáng tại Pleiku | Xưởng bánh hỏi, bánh ướt, bánh bèo truyền thống hơn 20 năm tại Pleiku, Gia Lai. Làm mới mỗi đêm, giao sỉ & lẻ tận nơi. Gọi 0395 637 279. |
| `/san-pham` | Sản Phẩm: Bánh Hỏi, Bánh Ướt, Bánh Bèo \| Thanh Phượng | Ba món bánh truyền thống làm mới mỗi đêm tại xưởng Thanh Phượng, Pleiku. Xem chi tiết từng sản phẩm, quy cách và cách bảo quản. |
| `/san-pham/banh-hoi` | Bánh Hỏi Pleiku — Làm Mới Mỗi Đêm, Sỉ & Lẻ \| Thanh Phượng | Bánh hỏi sợi mảnh, mềm thơm mùi gạo mới, ra lò rạng sáng mỗi ngày tại Pleiku. Giao sỉ cho quán ăn, nhà hàng và đơn tiệc. Gọi 0395 637 279. |
| `/san-pham/banh-uot` | Bánh Ướt Pleiku — Tráng Mỏng, Giao Mỗi Sáng \| Thanh Phượng | Bánh ướt tráng mỏng, dẻo mịn từ xưởng Thanh Phượng, Pleiku — làm trong đêm, giao trước giờ bán sáng cho quán và gia đình. Gọi 0395 637 279. |
| `/san-pham/banh-beo` | Bánh Bèo Pleiku — Sẵn Số Lượng Lớn Cho Quán & Tiệc | Bánh bèo chén trắng mịn từ xưởng Thanh Phượng, Pleiku. Nhận đơn số lượng lớn cho quán ăn và tiệc, đặt trước 1–2 ngày. Gọi 0395 637 279. |
| `/quy-trinh-san-xuat` | Quy Trình Sản Xuất — Một Đêm Ở Xưởng \| Thanh Phượng | Xem đầy đủ quy trình làm bánh hỏi mỗi đêm tại xưởng Thanh Phượng: chọn gạo, xay bột, ép sợi, hấp chín, giao trước giờ bán sáng. Ảnh thật tại xưởng. |
| `/dat-si` | Đặt Sỉ Bánh Hỏi Tại Pleiku — Báo Giá Trong Ngày | Nguồn bánh hỏi, bánh ướt, bánh bèo sỉ ổn định cho quán ăn, nhà hàng, đại lý tại Pleiku. Giá tận xưởng, giao thử đơn đầu. Gọi 0395 637 279. |
| `/lien-he` | Liên Hệ Xưởng Thanh Phượng — 210 Sư Vạn Hạnh, Pleiku | Địa chỉ, giờ mở cửa và chỉ đường đến xưởng bánh hỏi Thanh Phượng, 210 Sư Vạn Hạnh, Pleiku, Gia Lai. Điện thoại & Zalo: 0395 637 279. |

Ghi chú: description là "quảng cáo miễn phí" trên trang kết quả — viết để *người* bấm, không phải để nhồi keyword; Google có thể tự thay nhưng bản viết tốt thường được giữ.

---

## 4. Content Cluster (blog Phase 2)

Mô hình **pillar–cluster**: trang sản phẩm là pillar; bài blog trả lời câu hỏi xoay quanh và link về pillar — Google hiểu site là "chuyên gia bánh hỏi", pillar mạnh lên nhờ cả cụm.

| # | Bài (H1 dự kiến) | Slug | Keyword chính | Link về |
|---|---|---|---|---|
| 1 | Bánh hỏi ăn với gì ngon? 7 cách ăn kinh điển | `banh-hoi-an-voi-gi` | bánh hỏi ăn với gì | banh-hoi |
| 2 | Cách bảo quản bánh hỏi qua đêm không bị cứng | `cach-bao-quan-banh-hoi` | cách bảo quản bánh hỏi | banh-hoi |
| 3 | Bánh hỏi làm từ gì? Quy trình một đêm ở xưởng | `banh-hoi-lam-tu-gi` | bánh hỏi làm từ gì | quy-trinh-san-xuat |
| 4 | Bánh hỏi cháo lòng — món sáng "quốc dân" của Pleiku | `banh-hoi-chao-long-pleiku` | bánh hỏi cháo lòng | banh-hoi + dat-si |
| 5 | Đãi tiệc cần bao nhiêu kg bánh hỏi? Cách tính theo mâm | `tinh-so-luong-banh-hoi-dai-tiec` | bánh hỏi đãi tiệc | dat-si |
| 6 | Bánh hỏi và bún khác nhau thế nào? | `banh-hoi-khac-bun-the-nao` | bánh hỏi và bún | banh-hoi |
| 7 | Mở quán ăn sáng: tìm nguồn bánh hỏi, bánh ướt ổn định ở đâu? | `nguon-banh-hoi-cho-quan-an` | nguồn bánh hỏi quán ăn | dat-si |
| 8 | Bánh ướt khác bánh cuốn chỗ nào? | `banh-uot-khac-banh-cuon` | bánh ướt bánh cuốn | banh-uot |

Nhịp đăng 2 bài/tháng (bài 5 & 7 ưu tiên sớm — intent B2B, ít cạnh tranh, giá trị lead cao nhất). Chuẩn viết bài ở [CONTENT_GUIDE mục 4](./CONTENT_GUIDE.md).

---

## 5. Schema JSON-LD

### 5.1. `LocalBusiness` — gắn ở layout (mọi trang)

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://{domain}/#business",
  "name": "Xưởng bánh hỏi truyền thống Thanh Phượng",
  "url": "https://{domain}",
  "telephone": "+84395637279",
  "image": "https://{domain}/images/xuong-banh-hoi-pleiku-toan-canh-01.jpg",
  "logo": "https://{domain}/images/logo.png",
  "foundingDate": "2003",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "210 Sư Vạn Hạnh",
    "addressLocality": "Pleiku",
    "addressRegion": "Gia Lai",
    "addressCountry": "VN"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": "⚠️ lấy từ Google Maps", "longitude": "⚠️" },
  "openingHours": "⚠️ CẦN BỔ SUNG (vd Mo-Su 04:00-18:00)",
  "priceRange": "₫",
  "sameAs": ["⚠️ URL Google Business Profile", "⚠️ Facebook/Zalo OA nếu có"]
}
```

**Vì sao `LocalBusiness` chung mà không phải `Bakery`/`Restaurant`:** Bakery ám chỉ tiệm bánh nướng, Restaurant ám chỉ phục vụ tại chỗ — cả hai sai bản chất "xưởng sản xuất + bán". Type chung + nội dung mô tả đúng an toàn hơn type cụ thể mà sai. SĐT trong schema dùng định dạng quốc tế `+84…` (chuẩn máy đọc), khác với hiển thị `0395 637 279` cho người.

### 5.2. Các schema khác

| Schema | Gắn ở | Ghi chú |
|---|---|---|
| `Product` | 3 trang sản phẩm | name, description, image; **không** thêm `offers` giá vì giá không công khai (chờ xác nhận [PRD mục 9](../01-foundation/PRD.md#9-ràng-buộc--giả-định)) — Product không bắt buộc có giá |
| `BreadcrumbList` | Mọi trang cấp 2+ | Theo [IA mục 7](../03-product-ux/INFORMATION_ARCHITECTURE.md#7-breadcrumb) |
| `FAQPage` | `/` (khối FAQ) | Vẫn gắn cho chuẩn dữ liệu, nhưng **không kỳ vọng rich result** — từ 8/2023 Google giới hạn hiển thị FAQ rich result cho site chính phủ/y tế; gắn để máy hiểu nội dung, không phải để "ăn sao" |
| `WebSite` | `/` | name + url |

Sinh schema từ `siteConfig` + content model — **không hardcode chuỗi trong JSON-LD**, tránh NAP lệch giữa schema và UI.

---

## 6. Local SEO & Google Business Profile

GBP là "trang chủ thứ hai" — với khách lẻ còn quan trọng hơn website ([USER_FLOW Flow 2](../03-product-ux/USER_FLOW.md#3-flow-2--khách-lẻ-từ-google-maps)).

### 6.1. Thiết lập

| Hạng mục | Giá trị |
|---|---|
| Tên GBP | `Xưởng bánh hỏi Thanh Phượng` — đúng tên thật, **không** nhồi keyword kiểu "Bánh Hỏi Ngon Rẻ Pleiku Giao Tận Nơi" (vi phạm guideline, dễ bị khóa) |
| Category chính | "Nhà cung cấp sản phẩm thực phẩm" (Food products supplier) — chọn mục gần nhất có trong danh sách GBP tại thời điểm tạo |
| Category phụ | "Cơ sở sản xuất" / "Cửa hàng thực phẩm" (bán lẻ tại chỗ) |
| NAP | Nguyên văn [README mục 1](../README.md#1-thông-tin-doanh-nghiệp--single-source-of-truth) |
| Mô tả (viết sẵn) | *"Xưởng sản xuất bánh hỏi, bánh ướt, bánh bèo truyền thống hơn 20 năm tại Pleiku, Gia Lai. Bánh làm mới mỗi đêm, giao trước giờ bán sáng cho quán ăn, nhà hàng, đại lý và bán lẻ tại xưởng. Sản xuất trực tiếp, không qua trung gian. Liên hệ 0395 637 279 (Zalo cùng số)."* |
| Ảnh | Theo mapping [PHOTOGRAPHY_GUIDE mục 4](../02-brand/PHOTOGRAPHY_GUIDE.md#4-mapping-ảnh--vị-trí-website): mặt tiền A2 (ảnh bìa), sản phẩm C1/C4/C7, xưởng B6, logo |
| Sản phẩm/Dịch vụ | Khai 3 sản phẩm + mục "Đặt sỉ" link về `/dat-si` |

### 6.2. Review — yếu tố xếp hạng map pack mạnh nhất có thể chủ động

- Mục tiêu [PRD G6](../01-foundation/PRD.md#3-mục-tiêu--success-metrics): ≥ 20 review, ≥ 4.5★.
- Cách làm: nhờ khách quen qua Zalo với **link review trực tiếp** (GBP cung cấp short link). Tin nhắn mẫu: *"Xưởng Thanh Phượng cảm ơn anh/chị đã ủng hộ lâu nay. Nếu anh/chị thấy bánh ổn, cho xưởng xin một đánh giá trên Google tại link này giúp xưởng có thêm khách mới nhé: {link}. Cảm ơn anh/chị nhiều!"*
- **Trả lời 100% review** (kể cả chê — xin lỗi, nhận, mời quay lại) trong vòng vài ngày; giọng theo [BRAND voice](../02-brand/BRAND.md#4-voice--tone).
- Cấm: mua review, review chéo người nhà hàng loạt trong 1 ngày (pattern Google phát hiện được).

### 6.3. Citations (danh bạ)

Đăng NAP đồng nhất lên các nền tảng phổ biến ở VN: Google Maps (GBP), Facebook Page, Zalo OA (nếu tạo), Cốc Cốc Map, Foody/ShopeeFood (nếu phù hợp), Trang Vàng. Nguyên tắc: **ít mà đúng** — 5 citation chuẩn NAP hơn 50 cái lệch nhau.

---

## 7. Technical SEO

Phần lớn đã quy định rải rác — đây là bảng gom để audit:

| Hạng mục | Yêu cầu | Nguồn quy định |
|---|---|---|
| Rendering | SSG toàn bộ | [PRD mục 8](../01-foundation/PRD.md#8-yêu-cầu-phi-chức-năng) |
| Tốc độ | LCP < 2.5s 4G; Lighthouse ≥ 90 | PRD |
| URL, canonical, redirect | Theo [SITE_MAP mục 2 & 6](../03-product-ux/SITE_MAP.md) | SITE_MAP |
| sitemap.xml + robots.txt | Tự sinh, submit GSC | SITE_MAP |
| Heading | 1 H1/trang, đúng cấp | TYPOGRAPHY |
| Ảnh | Tên file + alt chứa keyword tự nhiên | PHOTOGRAPHY + IA |
| Internal link | Ma trận [IA mục 6](../03-product-ux/INFORMATION_ARCHITECTURE.md#6-ma-trận-internal-link) | IA |
| Open Graph | `og:title/description/image` mỗi trang (ảnh 1200×630 từ bộ ảnh thật) — link share Zalo/Facebook hiện đẹp; với khách Việt, **share Zalo là kênh lan truyền chính** | Mới — bổ sung tại đây |
| Favicon + icon | Symbol logo Concept A các cỡ | BRAND |

---

## 8. Đo lường & nhịp review

- **Google Search Console:** queries thật khách gõ (nguồn keyword mới cho blog), vị trí trung bình, trang được index. Check 2 tuần/lần tháng đầu, sau đó hằng tháng.
- **GA4:** funnel + events theo [USER_FLOW mục 8](../03-product-ux/USER_FLOW.md#8-đo-lường-flow-bằng-ga4).
- **GBP Insights:** lượt gọi, lượt chỉ đường, lượt xem ảnh — so mục tiêu G2/G6.
- **Ranking check thủ công** (thị trường nhỏ không cần tool trả phí): mỗi tháng search 5 keyword nhóm A+B ở chế độ ẩn danh + vị trí Pleiku, ghi vào bảng theo dõi.
- Nhịp: review toàn bộ số liệu mỗi quý → quyết định bài blog/cải tiến kế tiếp ([ROADMAP Phase 4](../01-foundation/ROADMAP.md#7-phase-4--tăng-trưởng--mở-rộng)).

---

## 9. Checklist

- [ ] Thay `{domain}` toàn tài liệu khi chốt domain; điền giờ hoạt động + tọa độ + sameAs vào schema
- [ ] Title/description đúng nguyên văn bảng mục 3; không trang nào trùng title
- [ ] Không hai trang nhắm cùng cụm keyword (mục 2)
- [ ] Schema sinh từ siteConfig, validate bằng Rich Results Test trước launch
- [ ] GBP: đúng tên thật, đủ ảnh, mô tả mục 6.1; bắt đầu xin review tuần đầu sau launch
- [ ] OG image mỗi trang; test share thử qua Zalo
- [ ] Submit sitemap lên GSC ngay ngày launch; xác nhận 8 trang index trong 2 tuần
