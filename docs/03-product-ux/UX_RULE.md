# UX RULE — Nguyên tắc trải nghiệm người dùng

| Thuộc tính | Giá trị |
|---|---|
| Tài liệu | UX_RULE — Thanh Phượng |
| Version | 1.0.0 |
| Cập nhật | 2026-07-11 |
| Trạng thái | 🟡 Draft — chờ duyệt |
| Tài liệu liên quan | [USER_FLOW](./USER_FLOW.md) · [UI_RULE](../04-design-system/UI_RULE.md) · [ACCESSIBILITY](../04-design-system/ACCESSIBILITY.md) · [RESPONSIVE](../04-design-system/RESPONSIVE.md) |

> **Bối cảnh người dùng thật (đọc trước khi thiết kế):** một phần lớn khách của Thanh Phượng là chủ quán 40–60 tuổi, dùng smartphone tầm trung trên mạng 4G, thao tác một tay, không rành "quy ước web". Mọi nguyên tắc dưới đây suy ra từ bối cảnh đó — không phải sở thích thẩm mỹ.

---

## Mục lục

1. [10 nguyên tắc UX](#1-10-nguyên-tắc-ux)
2. [Quy tắc tương tác cụ thể](#2-quy-tắc-tương-tác-cụ-thể)
3. [Khả năng đọc (Readability)](#3-khả-năng-đọc-readability)
4. [Anti-patterns — cấm tuyệt đối](#4-anti-patterns--cấm-tuyệt-đối)
5. [Quy trình review UX](#5-quy-trình-review-ux)
6. [Checklist](#6-checklist)

---

## 1. 10 nguyên tắc UX

1. **Liên hệ 1 chạm ở mọi vị trí cuộn.** Kim chỉ nam số một — vì conversion là cuộc gọi. Sticky bar mobile + nút navbar desktop ([USER_FLOW mục 7](./USER_FLOW.md#7-spec-sticky-contact-bar)).
2. **5 giây đầu trả lời đủ 4 câu:** đây là ai · bán gì · ở đâu · liên hệ thế nào. Khách không tìm thấy 1 trong 4 ở màn hình đầu = thiết kế fail.
3. **Mobile-first, duyệt ở 360px trước.** Thiết kế đạt trên màn nhỏ rồi mới mở rộng lên desktop — chiều ngược lại luôn tạo ra mobile chật chội.
4. **Tốc độ là một tính năng UX.** LCP < 2.5s trên 4G không phải chỉ tiêu kỹ thuật — với khách 4G, mỗi giây chờ là một phần khách bỏ đi.
5. **Viết cho người đọc lướt.** Khách không "đọc" web, họ quét: heading rõ, đoạn ngắn, bảng cho số liệu. Nếu thông tin quan trọng nằm giữa đoạn văn dài — coi như không tồn tại.
6. **Không bao giờ chặn người dùng.** Không popup, không overlay chào mừng, không xin notification. Khách đến để xem bánh, không phải để đóng hộp thoại.
7. **Form ngắn nhất có thể, lỗi chỉ cách sửa.** Mỗi trường thêm là một tỉ lệ rớt; thông báo lỗi nói *làm gì tiếp* chứ không chỉ *sai rồi*.
8. **Trạng thái luôn hữu hình.** Đang gửi → nút loading; gửi xong → success rõ ràng; lỗi → error kèm lối thoát (SĐT dự phòng). Không bao giờ để khách bấm rồi... im lặng.
9. **Nhất quán tuyệt đối.** Một nhãn = một khái niệm ([IA mục 4](./INFORMATION_ARCHITECTURE.md#4-hệ-thống-nhãn-labeling-system)); một kiểu nút = một cấp hành động; vị trí các thành phần lặp lại giống nhau giữa các trang.
10. **Accessibility là mặc định.** Contrast, focus state, touch target, alt text — làm ngay từ đầu ([ACCESSIBILITY](../04-design-system/ACCESSIBILITY.md)); "bổ sung sau" trong thực tế nghĩa là không bao giờ.

---

## 2. Quy tắc tương tác cụ thể

### 2.1. Touch & điều hướng

| Quy tắc | Chi tiết |
|---|---|
| Touch target | ≥ 44×44px cho mọi phần tử bấm được; khoảng cách giữa 2 target ≥ 8px |
| Navbar mobile | Hamburger mở fullscreen menu; đóng bằng nút X, nút back, hoặc chạm ngoài. "Đặt sỉ" và "Gọi ngay" hiển thị nổi bật trong menu |
| Navbar khi cuộn | Sticky; thu mỏng khi cuộn xuống, hiện lại đầy đủ khi cuộn lên — giữ điều hướng trong tầm tay mà không chiếm màn hình |
| Anchor scroll | Cuộn mượt tới section (vd từ nav trang chủ), offset trừ chiều cao navbar để heading không bị che |
| Link ngoài | Zalo mở app nếu có; bản đồ mở Google Maps app; `target="_blank"` + `rel="noopener"` |

### 2.2. Form (áp dụng cho form đặt sỉ & liên hệ)

| Quy tắc | Chi tiết | Lý do |
|---|---|---|
| Bàn phím đúng loại | Trường SĐT: `type="tel"` + `inputmode="tel"` | Mở bàn phím số — khách lớn tuổi gõ nhanh và ít lỗi hơn hẳn |
| Validate on blur | Kiểm tra khi rời trường, không phải từng phím gõ | Báo lỗi khi đang gõ dở gây ức chế |
| Lỗi tại chỗ | Hiện dưới đúng trường sai, viền trường chuyển màu error; copy theo [COPYWRITING mục 9](../02-brand/COPYWRITING.md#9-microcopy) | Khách biết sửa chỗ nào |
| Giữ dữ liệu khi lỗi | Submit fail không được xóa những gì đã điền | Bắt điền lại = mất lead |
| Không CAPTCHA hiển thị | Chống spam bằng honeypot field ẩn + kiểm tra server | CAPTCHA là rào cản lớn với người lớn tuổi |
| Label luôn hiển thị | Không dùng placeholder thay label (placeholder biến mất khi gõ) | Khách quên đang điền gì — lỗi kinh điển |

### 2.3. Hình ảnh & nội dung động

| Quy tắc | Chi tiết | Lý do |
|---|---|---|
| Đặt trước `aspect-ratio` cho mọi ảnh | Khung ảnh giữ chỗ trước khi ảnh tải xong | Chống CLS (Cumulative Layout Shift) — trang "nhảy" khi ảnh về làm khách bấm nhầm |
| Lazy-load dưới màn hình đầu | Ảnh hero tải ngay (`priority`), còn lại lazy | LCP nhanh |
| Skeleton màu nền nhạt khi chờ | Không spinner giữa trang trắng | Cảm giác nhanh hơn thực tế |
| FAQ accordion | Mở nhiều mục cùng lúc được; **không** tự đóng mục khác | Khách so sánh 2 câu trả lời — tự đóng là giành quyền điều khiển của khách |

---

## 3. Khả năng đọc (Readability)

- Đoạn văn tối đa **3 câu** trên web; một ý — một đoạn.
- Độ dài dòng body text 60–75 ký tự (khống chế bằng `max-width` container, chi tiết ở [TYPOGRAPHY](../04-design-system/TYPOGRAPHY.md)).
- Không căn đều 2 lề (justify) — tạo "sông trắng" khó đọc, đặc biệt tiếng Việt nhiều từ ngắn.
- Số liệu quan trọng (giờ giao, số lượng tối thiểu, SĐT) trình bày dạng bảng hoặc highlight — không vùi trong câu.
- Font size body ≥ 16px mobile — nhỏ hơn là khách 45+ phải zoom.

---

## 4. Anti-patterns — cấm tuyệt đối

| ❌ Cấm | Vì sao |
|---|---|
| Popup/modal chào mừng, xin email, xin notification | Nguyên tắc 6; site không có newsletter để xin |
| Carousel/slider tự chạy cho nội dung chính | Khách đọc dở thì trượt mất; CTR các slide sau ≈ 0; hero là 1 ảnh tĩnh + 1 thông điệp |
| Video autoplay có tiếng | Phá trải nghiệm + tốn 4G của khách |
| Fake urgency ("chỉ còn hôm nay!") | Vi phạm [VISION mục 6](../01-foundation/VISION.md#6-những-điều-thương-hiệu-không-bao-giờ-làm) — thương hiệu sống bằng chữ tín |
| Link "bấm vào đây", "xem thêm" trơ trọi | Anchor phải mô tả đích đến ([IA mục 6](./INFORMATION_ARCHITECTURE.md#6-ma-trận-internal-link)) |
| Chat widget bên thứ ba | Chậm trang + trùng vai với Zalo; Zalo là kênh chat của khách Việt |
| Hiệu ứng cuộn cướp quyền điều khiển (scroll-jacking, parallax nặng) | Chóng mặt trên mobile; trái brief minimal ([MOTION](../04-design-system/MOTION.md) sẽ quy định mức cho phép) |
| Ẩn thông tin sau hover trên mobile | Mobile không có hover — thông tin biến mất với 70% khách |

---

## 5. Quy trình review UX

Trước khi duyệt bất kỳ trang nào, chạy bài test **đóng vai persona** trên điện thoại thật (không phải DevTools):

1. **Vai Cô Lan (45t, chủ quán):** mở trang chủ bằng 4G → *đếm giây* đến khi thấy được xưởng bán gì và gọi được. Chuẩn: gọi được trong ≤ 10 giây kể cả thời gian tải, không cần cuộn.
2. **Vai Anh Tuấn (35t, nhà hàng):** vào từ Google với ý định thẩm định → tìm bằng chứng xưởng thật + chính sách sỉ. Chuẩn: ≤ 3 chạm từ landing đến bảng chính sách.
3. **Vai Chị My (28t, khách lẻ):** tìm địa chỉ + giờ mở cửa + chỉ đường. Chuẩn: ≤ 2 chạm từ bất kỳ trang nào.
4. **Bài test một tay:** mọi hành động chính thực hiện được bằng ngón cái một tay trên màn 6".
5. **Bài test mạng chậm:** throttle "Slow 4G" — trang có dùng được (đọc + gọi) trước khi tải xong 100% không?

Fail bất kỳ bài nào → sửa trước khi duyệt, không ghi nợ.

---

## 6. Checklist

- [ ] Cả 5 bài test persona (mục 5) pass trên thiết bị thật
- [ ] Không xuất hiện bất kỳ anti-pattern nào ở mục 4
- [ ] Form đạt đủ 6 quy tắc mục 2.2
- [ ] Mọi ảnh có `aspect-ratio` đặt trước; CLS < 0.1
- [ ] Touch target ≥ 44px kiểm tra bằng DevTools + tay thật
- [ ] Body text ≥ 16px; đoạn ≤ 3 câu; số liệu không vùi trong văn xuôi
