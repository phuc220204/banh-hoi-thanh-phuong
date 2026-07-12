# ICONOGRAPHY — Hệ thống icon

| Thuộc tính | Giá trị |
|---|---|
| Tài liệu | ICONOGRAPHY — Thanh Phượng |
| Version | 1.0.0 |
| Cập nhật | 2026-07-11 |
| Trạng thái | 🟡 Draft — chờ duyệt |
| Tài liệu liên quan | [UI_RULE](./UI_RULE.md) · [COMPONENT_LIBRARY](./COMPONENT_LIBRARY.md) · [ACCESSIBILITY](./ACCESSIBILITY.md) |

---

## Mục lục

1. [Bộ icon & lý do chọn](#1-bộ-icon--lý-do-chọn)
2. [Thông số chuẩn](#2-thông-số-chuẩn)
3. [Bảng map icon chính thức](#3-bảng-map-icon-chính-thức)
4. [Icon đặc biệt: Zalo](#4-icon-đặc-biệt-zalo)
5. [Quy tắc sử dụng](#5-quy-tắc-sử-dụng)
6. [Checklist](#6-checklist)

---

## 1. Bộ icon & lý do chọn

**Bộ duy nhất: `lucide-react`.**

- Đồng bộ sinh thái: shadcn/ui dùng lucide mặc định — không thêm dependency.
- Style stroke mảnh, hình học tiết chế — khớp thẩm mỹ minimal của [DESIGN_SYSTEM](./DESIGN_SYSTEM.md).
- Tree-shakable: import icon nào bundle chứa icon đó, không tải cả bộ.

Cấm trộn bộ khác (FontAwesome, Heroicons…) — hai bộ icon trong một giao diện lệch nét ngay lập tức, mắt thường cũng thấy "gợn".

---

## 2. Thông số chuẩn

| Thuộc tính | Giá trị |
|---|---|
| Stroke width | **1.5** thống nhất toàn site (mặc định lucide là 2 — 1.5 thanh mảnh, premium hơn; set một lần qua props mặc định) |
| Size | 16px (inline trong text/badge) · 20px (trong nút, bảng) · 28px (USP disc) — chỉ 3 cỡ |
| Màu | Kế thừa `currentColor` từ ngữ cảnh chữ; trong USP disc: `leaf-600`; icon cảnh báo/lỗi: `error-600` |
| Căn | Icon inline căn giữa theo cap-height chữ (`vertical-align` qua flex + `items-center`) |

---

## 3. Bảng map icon chính thức

Một khái niệm — một icon, dùng thống nhất mọi nơi (cùng logic với labeling [IA mục 4](../03-product-ux/INFORMATION_ARCHITECTURE.md#4-hệ-thống-nhãn-labeling-system)):

| Khái niệm | Icon lucide | Xuất hiện tại |
|---|---|---|
| Gọi điện | `phone` | Nút gọi, sticky bar, footer |
| Chỉ đường / vị trí | `map-pin` | Liên hệ, footer, nút chỉ đường |
| Giờ hoạt động | `clock` | Liên hệ, footer, bảng chính sách |
| Giao hàng | `truck` | USP "Giao đúng hẹn", chính sách sỉ |
| Làm mới mỗi đêm | `moon-star` | USP card 1 |
| Giá tận xưởng | `factory` | USP card 2, khối sỉ |
| Nghề gia truyền / sạch | `leaf` | USP card 4 |
| Sản phẩm / khẩu phần | `wheat` | Bảng thông tin sản phẩm |
| Xác nhận / thành công | `circle-check` | Form success, list cam kết |
| Cảnh báo / lỗi | `circle-alert` | Form error |
| Mở rộng accordion | `chevron-down` | FAQ |
| Điều hướng tiếp | `arrow-right` | Ghost link, breadcrumb dùng `chevron-right` |
| Email (nếu dùng) | `mail` | Footer, liên hệ |
| Menu mobile | `menu` / `x` | Navbar |

Cần icon cho khái niệm mới → thêm dòng vào bảng này trước, code sau.

---

## 4. Icon đặc biệt: Zalo

Lucide không có logo Zalo. Quy định:

- Dùng **logo Zalo chính thức bản đơn sắc** (SVG), tô `currentColor` để ăn theo ngữ cảnh (nâu trong nút secondary, cream trên nền đậm).
- Đặt tại `components/icons/zalo-icon.tsx` — component SVG nội bộ, cùng viewBox 24 và stroke/optical size tương thích lucide.
- Không dùng logo Zalo bản màu xanh dương trong UI (vi phạm [COLOR_SYSTEM](./COLOR_SYSTEM.md) cấm blue); bản màu chỉ xuất hiện nếu nền tảng bắt buộc (nút chia sẻ chuẩn của Zalo — hiện không dùng).

---

## 5. Quy tắc sử dụng

1. **Icon là chức năng, không phải trang trí.** Chỉ xuất hiện ở: USP card, bảng thông tin, nút, form state, footer contact, navigation. **Không** icon cạnh heading section, không icon "cho vui" đầu đoạn văn.
2. **Icon luôn đi kèm text** cho hành động chính — nút chỉ-icon duy nhất được phép là hamburger/close menu (có `aria-label`).
3. **Decorative icon** (trong USP card đã có title text) đặt `aria-hidden="true"` — screen reader không đọc trùng.
4. Không tự vẽ icon mới khi lucide có sẵn khái niệm tương đương; không chỉnh path icon lucide.
5. Mật độ: một màn hình không quá ~6 icon nhìn thấy cùng lúc (trừ bảng thông tin) — brief cấm "quá nhiều icon".

---

## 6. Checklist

- [ ] Toàn site chỉ import từ `lucide-react` + `ZaloIcon` nội bộ
- [ ] Stroke 1.5 thống nhất; chỉ 3 cỡ 16/20/28
- [ ] Mỗi khái niệm dùng đúng icon trong bảng mục 3
- [ ] Icon decorative có `aria-hidden`; nút chỉ-icon có `aria-label`
- [ ] Không icon cạnh heading; đếm icon/màn hình ≤ 6
