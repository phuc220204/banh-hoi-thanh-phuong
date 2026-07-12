# CHECKLIST — Kiểm tra tổng trước launch

| Thuộc tính | Giá trị |
|---|---|
| Tài liệu | CHECKLIST — Thanh Phượng |
| Version | 1.0.0 |
| Cập nhật | 2026-07-11 |
| Trạng thái | 🟡 Draft — chờ duyệt |
| Vai trò | **Cổng chất lượng cuối cùng** — 100% mục dưới đây tick xong mới được go-live ([DEPLOYMENT mục 8](./DEPLOYMENT.md#8-checklist-go-live)) |

> Đây là bản **tổng hợp** — mỗi dòng trỏ về checklist chi tiết trong tài liệu gốc. Cách dùng: copy file này thành issue/note cho đợt launch, tick từng dòng kèm tên người kiểm và ngày. Mục nào fail: sửa xong tick lại, không "tick nợ".

---

## 1. Dữ kiện & nội dung

- [ ] Mọi ⚠️ trong toàn bộ docs đã được thay bằng giá trị thật, có xác nhận của chủ xưởng (grep "⚠️" trong docs/ = 0 kết quả, trừ file này và các mẫu prompt)
- [ ] README mục 1 đầy đủ: SĐT, Zalo, email, giờ hoạt động, domain — và khớp từng ký tự với `content/site-config.ts`, footer, schema, GBP
- [ ] Toàn bộ copy trên site nguyên văn từ COPYWRITING/content model; không lorem ipsum, không đoạn "tạm"
- [ ] Chủ xưởng đã đọc duyệt: trang chủ, /dat-si (chính sách!), FAQ — bằng preview trên điện thoại
- [ ] Chính tả: người thứ hai đọc lại toàn site ([CONTENT_GUIDE mục 7](../05-content-seo/CONTENT_GUIDE.md#7-kiểm-soát-chất-lượng-trước-khi-đăng))
- [ ] Đã phân công người nhận form + trực Zalo, cam kết "gọi lại trong hôm nay" ([USER_FLOW Flow 4](../03-product-ux/USER_FLOW.md#5-flow-4--ngoài-giờ-form-là-lưới-an-toàn))

## 2. Hình ảnh

- [ ] Đủ 19 shot P0, đã hậu kỳ đúng quy tắc, KHÔNG còn placeholder/ảnh stock ([PHOTOGRAPHY mục 3, 5](../02-brand/PHOTOGRAPHY_GUIDE.md#3-shot-list))
- [ ] Tên file + alt đúng convention; hero có negative space cho chữ
- [ ] Mapping ảnh → vị trí đúng bảng PHOTOGRAPHY mục 4; ảnh GBP đã tải lên

## 3. UI / UX

- [ ] 5 bài test persona pass trên thiết bị thật ([UX_RULE mục 5](../03-product-ux/UX_RULE.md#5-quy-trình-review-ux))
- [ ] Không anti-pattern nào ([UX_RULE mục 4](../03-product-ux/UX_RULE.md#4-anti-patterns--cấm-tuyệt-đối)); bảng cấm thẩm mỹ sạch ([UI_RULE mục 6](../04-design-system/UI_RULE.md#6-bảng-cấm-thẩm-mỹ))
- [ ] Ma trận responsive đủ, gồm 2 thiết bị thật ([RESPONSIVE mục 5](../04-design-system/RESPONSIVE.md#5-ma-trận-thiết-bị-kiểm-thử))
- [ ] Sticky bar: safe-area iPhone, ẩn khi focus input, đúng spec ([USER_FLOW mục 7](../03-product-ux/USER_FLOW.md#7-spec-sticky-contact-bar))
- [ ] Motion: reduced-motion test thật; không gì > 400ms ([MOTION mục 6](../04-design-system/MOTION.md#6-checklist))

## 4. Accessibility

- [ ] Đủ 6 bước quy trình, gồm VoiceOver trên iPhone thật ([ACCESSIBILITY mục 8](../04-design-system/ACCESSIBILITY.md#8-quy-trình-kiểm-tra))
- [ ] Lighthouse Accessibility ≥ 95 mọi trang; axe: 0 lỗi critical/serious
- [ ] Không chặn zoom; form đạt chuẩn label/aria/aria-live

## 5. Hiệu năng

- [ ] Lighthouse ≥ 90 cả 4 hạng mục trên `/`, `/san-pham/banh-hoi`, `/dat-si` (mobile, Slow 4G)
- [ ] LCP < 2.5s; CLS < 0.1; tổng JS < 150KB gzip (`next build` output)
- [ ] Mọi `next/image` có `sizes`; chỉ hero `priority`; MapEmbed là facade (không iframe khi load)

## 6. SEO

- [ ] Title/description 8 trang nguyên văn [SEO mục 3](../05-content-seo/SEO.md#3-on-page-title--meta-description-8-trang); không trùng nhau
- [ ] JSON-LD (LocalBusiness, Product ×3, Breadcrumb, FAQPage, WebSite) pass Rich Results Test
- [ ] sitemap.xml đủ 8 URL, robots.txt đúng; canonical + www redirect hoạt động
- [ ] OG image mỗi trang; **test share thử qua Zalo** hiện đúng ảnh + title
- [ ] 1 H1/trang, heading đúng cấp; internal link đủ ma trận [IA mục 6](../03-product-ux/INFORMATION_ARCHITECTURE.md#6-ma-trận-internal-link)

## 7. Tracking & Form

- [ ] 5 GA4 events bắn đúng từng `location` (test tay từng nút, xem Realtime) — không PII trong param
- [ ] Form: gửi thật đến đúng hộp thư; validate + honeypot + rate limit hoạt động; error message có SĐT dự phòng
- [ ] GA4 key events đánh dấu: `click_call`, `click_zalo`, `submit_wholesale_form`

## 8. Hạ tầng & bảo mật

- [ ] Toàn bộ [DEPLOYMENT mục 8](./DEPLOYMENT.md#8-checklist-go-live) (domain, SSL, env, GSC, Resend)
- [ ] 404 tùy chỉnh hoạt động; favicon + icon các cỡ từ symbol logo
- [ ] Secret không có trong repo/git history; 2FA bật đủ tài khoản; bảng sở hữu tài khoản đã điền ([DEPLOYMENT mục 6](./DEPLOYMENT.md#6-sở-hữu-tài-khoản--bảo-mật))
- [ ] Code gates xanh: tsc, ESLint, Prettier; grep vi phạm cứng sạch ([AI_PROMPT mục 9](../07-ai/AI_PROMPT.md#9-nghiệm-thu-output-ai))

## 9. Local SEO (song song launch)

- [ ] GBP: xác minh xong, đúng NAP, mô tả + ảnh + sản phẩm theo [SEO mục 6](../05-content-seo/SEO.md#6-local-seo--google-business-profile)
- [ ] Link website gắn vào GBP sau go-live
- [ ] Chuẩn bị sẵn tin nhắn xin review + danh sách 10–15 khách quen sẽ nhờ

## 10. Tuần đầu sau launch

- [ ] GSC: 8/8 trang được index (kiểm tra sau 3–7 ngày, dùng URL Inspection nếu chậm)
- [ ] Gửi chiến dịch xin review đợt 1; trả lời review mới trong vài ngày
- [ ] GBP post đầu tiên (ảnh mẻ bánh + giới thiệu website)
- [ ] Ghi baseline: sessions, events, thứ hạng 5 keyword chính — làm mốc cho mục tiêu 6 tháng [PRD mục 3](../01-foundation/PRD.md#3-mục-tiêu--success-metrics)
- [ ] Hẹn lịch review số liệu quý đầu ([SEO mục 8](../05-content-seo/SEO.md#8-đo-lường--nhịp-review)) + bài blog #5, #7 ([CONTENT_GUIDE mục 5](../05-content-seo/CONTENT_GUIDE.md#5-lịch-biên-tập-3-tháng-đầu))
