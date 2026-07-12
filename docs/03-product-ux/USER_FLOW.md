# USER FLOW — Luồng người dùng & Điểm chuyển đổi

| Thuộc tính | Giá trị |
|---|---|
| Tài liệu | USER_FLOW — Thanh Phượng |
| Version | 1.0.0 |
| Cập nhật | 2026-07-11 |
| Trạng thái | 🟡 Draft — chờ duyệt |
| Tài liệu liên quan | [PRD personas](../01-foundation/PRD.md#5-personas) · [IA](./INFORMATION_ARCHITECTURE.md) · [UX_RULE](./UX_RULE.md) · [SEO](../05-content-seo/SEO.md) |

> **Cách đọc:** mỗi flow mô tả *câu hỏi trong đầu khách ở từng bước* và *nội dung nào trả lời câu hỏi đó*. Thiết kế trang nào, hãy mở flow tương ứng để biết trang đó phải "nói" gì tại thời điểm khách ghé.

---

## Mục lục

1. [Bản đồ phễu tổng](#1-bản-đồ-phễu-tổng)
2. [Flow 1 — Khách sỉ mới từ Google](#2-flow-1--khách-sỉ-mới-từ-google)
3. [Flow 2 — Khách lẻ từ Google Maps](#3-flow-2--khách-lẻ-từ-google-maps)
4. [Flow 3 — Khách đặt tiệc](#4-flow-3--khách-đặt-tiệc)
5. [Flow 4 — Ngoài giờ: form là lưới an toàn](#5-flow-4--ngoài-giờ-form-là-lưới-an-toàn)
6. [Tổng hợp failure points](#6-tổng-hợp-failure-points)
7. [Spec: Sticky Contact Bar](#7-spec-sticky-contact-bar)
8. [Đo lường flow bằng GA4](#8-đo-lường-flow-bằng-ga4)
9. [Checklist](#9-checklist)

---

## 1. Bản đồ phễu tổng

```
  NGUỒN VÀO                    WEBSITE                      CHUYỂN ĐỔI
┌──────────────┐      ┌─────────────────────────┐      ┌──────────────────┐
│ Google Search │ ──▶ │ /  ·  /san-pham/*       │      │ Gọi (tel:)        │
│ Google Maps   │ ──▶ │ /quy-trinh  ·  /dat-si  │ ──▶  │ Zalo              │
│ GBP           │ ──▶ │ /lien-he                │      │ Form đặt sỉ       │
│ Truyền miệng  │      └─────────────────────────┘      │ Chỉ đường (lẻ)    │
└──────────────┘                                        └──────────────────┘
```

Khách có thể đáp xuống (landing) **bất kỳ trang nào** từ Google — vì vậy *mọi trang* phải tự đứng được: có định danh thương hiệu, có bằng chứng, có lối liên hệ. Không được thiết kế kiểu "khách chắc chắn xem trang chủ trước".

---

## 2. Flow 1 — Khách sỉ mới từ Google

**Persona:** P2 Anh Tuấn (nhà hàng), P1 Cô Lan (quán ăn), P3 Chị Hòa (đại lý). **Đây là flow quan trọng nhất** — phục vụ North Star.

```
Google: "xưởng bánh hỏi gia lai" / "bánh hỏi sỉ pleiku"
   │
   ▼
Landing: /  hoặc  /quy-trinh-san-xuat
   │  ❓ "Chỗ này có thật không? Đủ lớn không? Có sạch không?"
   │  ✅ Trả lời bằng: ảnh xưởng thật (A1, B6), 20 năm nghề, timeline quy trình
   ▼
/dat-si
   │  ❓ "Điều kiện thế nào? Tối thiểu bao nhiêu? Giao khu nào, mấy giờ?"
   │  ✅ Trả lời bằng: 3 bước hợp tác + bảng chính sách + lời mời giao thử
   ▼
   ❓ "OK, giờ liên hệ kiểu gì tiện nhất?"
   ├── Giờ làm việc  → GỌI (sticky bar / SĐT text trên trang)   ✅ conversion
   ├── Ngại gọi      → ZALO                                      ✅ conversion
   └── Ngoài giờ     → FORM (Flow 4)                             ✅ conversion
```

**Chi tiết quyết định thiết kế rút ra từ flow này:**
- `/quy-trinh-san-xuat` phải là landing page hoàn chỉnh (Google có thể xếp hạng nó cho "xưởng bánh hỏi") — có định danh + CTA, không chỉ là "trang phụ".
- Lời mời **"giao thử đơn đầu tiên"** ([COPYWRITING mục 6](../02-brand/COPYWRITING.md#6-copy-trang-đặt-sỉ)) là cơ chế giảm rủi ro cảm nhận (risk reversal) — hạ rào cản "đổi mối" của Cô Lan, người đã có nguồn quen.
- SĐT trên `/dat-si` hiển thị dạng text bấm được, không chỉ trong nút ([IA mục 5](./INFORMATION_ARCHITECTURE.md#5-ưu-tiên-thông-tin-trong-từng-trang)) — khách B2B hay *lưu số gọi sau*, đó vẫn là conversion dù GA4 không thấy.

---

## 3. Flow 2 — Khách lẻ từ Google Maps

**Persona:** P4 Chị My.

```
Google Maps / GBP: "bánh hỏi gần đây" / "bánh hỏi ngon pleiku"
   │
   ├── Nhánh A (phần lớn): GBP đủ thông tin → bấm Chỉ đường ngay,
   │    KHÔNG vào website  → conversion xảy ra hoàn toàn trên GBP ✅
   │
   └── Nhánh B: bấm link website từ GBP → / hoặc /lien-he
        │  ❓ "Mở cửa chưa? Đường đi thế nào? Trông có ngon không?"
        │  ✅ Giờ mở cửa ⚠️ + nút Chỉ đường + ảnh sản phẩm (C1/C4/C7)
        ▼
        Chỉ đường / Gọi hỏi còn hàng   ✅ conversion
```

**Bài học cho scope:** với khách lẻ, **GBP quan trọng ngang website** — vì vậy GBP nằm trong Phase 0 của [ROADMAP](../01-foundation/ROADMAP.md#3-phase-0--chuẩn-bị-đầu-vào) chứ không phải việc "làm sau". Website hỗ trợ nhánh này bằng NAP nhất quán để Google tin và xếp hạng GBP cao hơn.

---

## 4. Flow 3 — Khách đặt tiệc

**Persona:** P5 Cô Bảy (đám giỗ, cưới hỏi) và P2 (tiệc nhà hàng).

```
Nguồn: người quen giới thiệu ("vào web nó coi") / Google "bánh hỏi đám hỏi pleiku"
   │
   ▼
/san-pham/banh-hoi
   │  ❓ "Bánh có ngon/đẹp không? Đặt nhiều có làm nổi không?"
   │  ✅ Ảnh macro sợi bánh + khối sỉ "ổn định kể cả lễ Tết khi đặt trước"
   ▼
FAQ (trang chủ hoặc /dat-si)
   │  ❓ "Phải báo trước bao lâu?"  →  ✅ FAQ #4: 1–2 ngày ⚠️
   ▼
GỌI để chốt số lượng + ngày   ✅ conversion
```

**Đặc thù:** khách tiệc *luôn chốt qua điện thoại* (cần trao đổi ngày giờ, món kèm) — website chỉ cần trả lời đúng 2 câu hỏi trên rồi đưa số, đừng cố làm form đặt tiệc phức tạp.

---

## 5. Flow 4 — Ngoài giờ: form là lưới an toàn

Xưởng sản xuất ban đêm, nghe máy ban ngày ⚠️ — sẽ có khách vào site lúc không ai trực:

```
Khách vào /dat-si lúc 22h
   ├── Gọi → không ai nghe → ❌ nguy cơ mất lead vĩnh viễn
   └── Form "Để lại thông tin — xưởng gọi lại trong hôm nay"
        → submit → màn hình success + hẹn rõ thời điểm gọi lại ✅ lead được giữ
```

**Ràng buộc vận hành đi kèm (ghi vào quy trình xưởng):** form chỉ có giá trị nếu **thật sự gọi lại trong ngày** — lời hứa ở microcopy success là cam kết thương hiệu, không phải câu trang trí. Ai là người check email/Sheet nhận form mỗi sáng? ⚠️ cần phân công trước launch.

---

## 6. Tổng hợp failure points

| # | Điểm rớt | Flow | Biện pháp chặn |
|---|---|---|---|
| F1 | Landing không thấy bằng chứng thật trong 5s → thoát | 1 | Ảnh thật P0 above-the-fold; không ảnh stock ([VISION mục 6](../01-foundation/VISION.md)) |
| F2 | Không tìm thấy số điện thoại khi đã muốn gọi | 1,3 | Sticky bar mọi trang + SĐT text ở `/dat-si`, footer |
| F3 | Gọi ngoài giờ không ai nghe → bỏ đi | 4 | Form + microcopy hẹn gọi lại; FAQ trả lời trước câu hỏi phổ biến |
| F4 | Chính sách sỉ mơ hồ → "thôi hỏi chỗ khác" | 1 | Bảng chính sách số liệu cụ thể (cần xác nhận các ⚠️ trước launch) |
| F5 | Giờ mở cửa sai/thiếu → khách lẻ đến nơi đóng cửa → review xấu | 2 | `openingHours` bắt buộc trước launch; đồng bộ GBP |
| F6 | Form lỗi/không gửi được → mất lead im lặng | 4 | Error message kèm SĐT dự phòng; GA4 event lỗi form để phát hiện |

---

## 7. Spec: Sticky Contact Bar

Component chuyển đổi quan trọng nhất trên mobile — spec chốt tại đây, [COMPONENT_LIBRARY](../04-design-system/COMPONENT_LIBRARY.md) sẽ kế thừa:

| Thuộc tính | Quy định | Lý do |
|---|---|---|
| Hiển thị | Chỉ mobile/tablet (< breakpoint `lg`); desktop dùng nút "Gọi ngay" trong navbar | Desktop không gọi trực tiếp từ trình duyệt, sticky bar chiếm chỗ vô ích |
| Vị trí | Cố định đáy màn hình, tôn trọng `safe-area-inset-bottom` (iPhone) | Vùng ngón cái với tới dễ nhất |
| Nội dung | 2 nút 50/50: **Gọi ngay** (primary, `tel:0395637279`) · **Nhắn Zalo** (secondary, `https://zalo.me/0395637279`) | Đúng 2 kênh liên hệ thật của xưởng; không thêm nút thứ 3 gây phân vân |
| Khi nào ẩn | Khi input trong form đang focus (bàn phím mở) | Không che form khách đang điền |
| Chiều cao | 56–64px + safe area | Touch target ≥ 44px ([UX_RULE](./UX_RULE.md)) |
| Tracking | `click_call` / `click_zalo` với param `location: "sticky_bar"` | Đo kênh nào hiệu quả |

**Trade-off "luôn hiện" vs "hiện sau khi cuộn qua hero":** chọn **luôn hiện** — mất ~60px màn hình nhưng conversion là gọi điện, và khách lớn tuổi (Cô Lan, Cô Bảy) không nên phải "khám phá" ra nút gọi. Nhược điểm chiếm chỗ được bù bằng thiết kế bar mỏng, nền cream không che nội dung quan trọng.

---

## 8. Đo lường flow bằng GA4

### Bảng event

| Event | Param | Bắn khi |
|---|---|---|
| `click_call` | `location: hero \| sticky_bar \| navbar \| wholesale_band \| dat_si \| footer \| lien_he` | Bấm bất kỳ link `tel:` |
| `click_zalo` | `location` (như trên) | Bấm link Zalo |
| `submit_wholesale_form` | `products` (danh sách chọn) | Form gửi thành công. **Không gửi SĐT/tên khách vào GA4** — tránh đẩy PII (personally identifiable information) vào analytics, vừa sai chính sách Google vừa rủi ro dữ liệu cá nhân |
| `form_error` | `error_type: validation \| server` | Form gửi thất bại (phát hiện F6) |
| `click_direction` | — | Bấm nút Chỉ đường |

### Funnel chuẩn (đối chiếu metric [PRD mục 3](../01-foundation/PRD.md#3-mục-tiêu--success-metrics))

```
Sessions → page_view /dat-si → (click_call | click_zalo | submit_wholesale_form)
```

Xem theo `location` để biết điểm chuyển đổi mạnh nhất — dữ liệu này quyết định cải tiến Phase 4, thay vì đoán.

---

## 9. Checklist

- [ ] Mỗi trang landing được (tự đứng): định danh + bằng chứng + CTA
- [ ] 6 failure points đều có biện pháp chặn được implement
- [ ] Sticky bar đúng spec mục 7, đã test trên iPhone (safe area) và Android
- [ ] 5 GA4 events bắn đúng, param `location` đầy đủ, không chứa PII
- [ ] Phân công người trực nhận form + cam kết gọi lại trong ngày (F3, Flow 4)
- [ ] Các ⚠️ về giờ giấc được xác nhận trước khi viết vào chính sách
