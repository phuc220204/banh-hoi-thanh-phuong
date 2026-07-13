import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import { siteConfig, footerNav } from "@/content/site-config";

/**
 * Footer — Component Layout
 *
 * Ref: COMPONENT_LIBRARY mục 3.2, COPYWRITING mục 3.9
 *
 * 3 cột:
 *   Cột 1: Logo + tagline + mô tả ngắn
 *   Cột 2: Điều hướng (Sản phẩm · Thông tin)
 *   Cột 3: NAP (Address + Phone + Zalo)
 *
 * Nền brown-950, chữ cream-100
 * NAP render từ siteConfig — nguồn chân lý duy nhất
 */

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brown-950 text-cream-100">
      <div className="mx-auto max-w-7xl px-4 lg:px-8 py-12 lg:py-16">
        {/* Grid: 1 cột mobile → 2 cột md → 3 cột lg */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">

          {/* === CỘT 1: Thương hiệu === */}
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-block text-xl font-bold text-cream-50"
            >
              {siteConfig.brandName}
            </Link>
            <p className="text-sm text-cream-200 font-medium">
              {siteConfig.tagline}
            </p>
            <p className="text-sm text-brown-300 leading-relaxed max-w-xs">
              Xưởng sản xuất bánh hỏi, bánh ướt, bánh bèo truyền thống tại{" "}
              {siteConfig.address.city}, {siteConfig.address.province}.
            </p>
          </div>

          {/* === CỘT 2: Điều hướng === */}
          <div className="grid grid-cols-2 gap-8">
            {/* Sản phẩm */}
            <div>
              <h3 className="text-sm font-semibold text-cream-50 uppercase tracking-wider mb-4">
                Sản phẩm
              </h3>
              <ul className="space-y-2.5">
                {footerNav.sanPham.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-brown-300 transition-colors hover:text-cream-50 hover:underline underline-offset-4"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            {/* Thông tin */}
            <div>
              <h3 className="text-sm font-semibold text-cream-50 uppercase tracking-wider mb-4">
                Thông tin
              </h3>
              <ul className="space-y-2.5">
                {footerNav.thongTin.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-brown-300 transition-colors hover:text-cream-50 hover:underline underline-offset-4"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* === CỘT 3: NAP (Name-Address-Phone) === */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-cream-50 uppercase tracking-wider mb-4">
              Liên hệ
            </h3>

            {/* Địa chỉ */}
            <div className="flex items-start gap-3">
              <MapPin className="size-4 mt-0.5 shrink-0 text-brown-300" />
              <address className="not-italic text-sm text-brown-300 leading-relaxed">
                {siteConfig.address.street},{" "}
                {siteConfig.address.city},{" "}
                {siteConfig.address.province}
              </address>
            </div>

            {/* SĐT */}
            <div className="flex items-center gap-3">
              <Phone className="size-4 shrink-0 text-brown-300" />
              <a
                href={`tel:${siteConfig.phone}`}
                className="text-sm text-brown-300 transition-colors hover:text-cream-50 hover:underline underline-offset-4"
                data-tabular-nums
              >
                {siteConfig.phoneDisplay}
              </a>
            </div>

            {/* Zalo */}
            <div className="flex items-center gap-3">
              {/* Zalo icon placeholder — using text label */}
              <span className="size-4 shrink-0 text-center text-xs font-bold text-brown-300">Z</span>
              <a
                href={siteConfig.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-brown-300 transition-colors hover:text-cream-50 hover:underline underline-offset-4"
              >
                Nhắn Zalo: {siteConfig.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* === DIVIDER + COPYRIGHT === */}
        <div className="mt-10 pt-6 border-t border-brown-700">
          <p className="text-center text-sm text-brown-500">
            © {currentYear} {siteConfig.brandName}.
          </p>
        </div>
      </div>
    </footer>
  );
}
