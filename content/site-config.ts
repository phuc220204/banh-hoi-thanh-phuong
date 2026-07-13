/**
 * Site Configuration — Nguồn NAP (Name-Address-Phone) duy nhất trong code
 *
 * Ref: docs/03-product-ux/INFORMATION_ARCHITECTURE.md mục 3.1
 *      Giá trị ánh xạ 1:1 từ tài liệu, KHÔNG tự bịa.
 *
 * ⚠️ Các field đánh dấu CẦN BỔ SUNG sẽ được điền khi có thông tin từ chủ xưởng.
 */

export const siteConfig = {
  brandName: "Thanh Phượng",
  fullName: "Xưởng bánh hỏi truyền thống Thanh Phượng",
  tagline: "Tươi mới mỗi ngày",
  foundedYear: 2003,
  address: {
    street: "210 Sư Vạn Hạnh",
    city: "Pleiku",
    province: "Gia Lai",
  },
  phone: "0395637279",
  phoneDisplay: "0395 637 279",
  zaloUrl: "https://zalo.me/0395637279",
  email: "",           // ⚠️ CẦN BỔ SUNG
  openingHours: "",    // ⚠️ CẦN BỔ SUNG — format schema.org, vd "Mo-Su 04:00-18:00"
} as const;

/**
 * Main Navigation — Nhãn chính thức theo IA mục 4
 *
 * Quy tắc: dùng NGUYÊN VĂN nhãn này ở mọi nơi (navbar, footer, breadcrumb, button).
 * Cấm thay thế bằng từ đồng nghĩa (Home, Shop, Contact, v.v.)
 */
export const mainNav = [
  { label: "Trang chủ", href: "/" },
  { label: "Sản phẩm", href: "/san-pham" },
  { label: "Quy trình", href: "/quy-trinh-san-xuat" },
  { label: "Đặt sỉ", href: "/dat-si" },
  { label: "Liên hệ", href: "/lien-he" },
] as const;

/**
 * Footer Navigation — nhóm liên kết cho footer
 */
export const footerNav = {
  sanPham: [
    { label: "Bánh hỏi", href: "/san-pham/banh-hoi" },
    { label: "Bánh ướt", href: "/san-pham/banh-uot" },
    { label: "Bánh bèo", href: "/san-pham/banh-beo" },
  ],
  thongTin: [
    { label: "Quy trình", href: "/quy-trinh-san-xuat" },
    { label: "Đặt sỉ", href: "/dat-si" },
    { label: "Liên hệ", href: "/lien-he" },
  ],
} as const;
