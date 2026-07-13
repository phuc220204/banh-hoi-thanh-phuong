import Link from "next/link";
import { Phone } from "lucide-react";
import { siteConfig } from "@/content/site-config";

/**
 * Hero Section — Trang chủ
 *
 * Ref: SITE_MAP mục 4 (#1), COPYWRITING mục 3.1 (Phương án A)
 *      COMPONENT_LIBRARY mục 4 (Hero section)
 *
 * Copy chính thức:
 *   H1: "Bánh hỏi tươi mỗi sáng, thẳng từ xưởng Pleiku"
 *   Sub: "Xưởng Thanh Phượng làm mới từng mẻ bánh hỏi, bánh ướt, bánh bèo
 *         mỗi đêm — giao tận nơi cho quán ăn, nhà hàng và gia đình tại Gia Lai."
 *   CTA chính: Gọi đặt hàng
 *   CTA phụ: Xem chính sách sỉ
 *
 * Ảnh: A1 hoặc B6 (PHOTOGRAPHY_GUIDE mục 4)
 *       → placeholder div cho đến khi có ảnh thật
 */

export function Hero() {
  return (
    <section className="relative bg-cream-50">
      {/* Desktop: 2 cột (text trái — ảnh phải); Mobile: xếp dọc */}
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center py-16 lg:py-24">

          {/* === TEXT BLOCK === */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            {/* Eyebrow */}
            <p className="text-eyebrow uppercase tracking-[0.08em] text-leaf-700 font-semibold mb-4">
              Từ năm {siteConfig.foundedYear} · {siteConfig.address.city},{" "}
              {siteConfig.address.province}
            </p>

            {/* H1 — COPYWRITING mục 3.1 phương án A */}
            <h1 className="text-display lg:text-display-lg text-heading mb-6">
              Bánh hỏi tươi mỗi sáng, thẳng từ xưởng Pleiku
            </h1>

            {/* Sub */}
            <p className="text-body-lg text-brown-700 mb-10 max-w-xl mx-auto lg:mx-0">
              Xưởng {siteConfig.brandName} làm mới từng mẻ bánh hỏi, bánh ướt,
              bánh bèo mỗi đêm — giao tận nơi cho quán ăn, nhà hàng và gia đình
              tại {siteConfig.address.province}.
            </p>

            {/* CTA pair — 1 primary + 1 secondary */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              {/* CTA chính: Gọi đặt hàng — <a> tag với tel: */}
              <a
                href={`tel:${siteConfig.phone}`}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-colors hover:bg-brown-950"
              >
                <Phone className="size-4" aria-hidden="true" />
                Gọi đặt hàng
              </a>

              {/* CTA phụ: Xem chính sách sỉ */}
              <Link
                href="/dat-si"
                className="inline-flex items-center justify-center rounded-lg border-[1.5px] border-brown-900 px-6 py-3.5 font-semibold text-brown-900 transition-colors hover:bg-cream-100"
              >
                Xem chính sách sỉ
              </Link>
            </div>
          </div>

          {/* === IMAGE PLACEHOLDER === */}
          {/* Ảnh: A1 (toàn cảnh xưởng có hơi nước) hoặc B6 (mở nắp lò hơi tỏa) */}
          {/* PHOTOGRAPHY_GUIDE mục 4: Hero 16:9 desktop · 4:5 mobile */}
          <div className="order-1 lg:order-2">
            <div className="relative aspect-[4/5] lg:aspect-[16/10] w-full overflow-hidden rounded-2xl bg-cream-200">
              {/* Placeholder content — thay bằng next/image khi có ảnh thật */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-brown-500 p-6 text-center">
                <span className="text-small font-medium mb-1">Shot: A1 / B6</span>
                <span className="text-eyebrow text-brown-300">
                  Toàn cảnh xưởng đang hoạt động, có hơi nước
                </span>
                <span className="text-eyebrow text-brown-300 mt-1">
                  banh-hoi-xuong-toan-canh-01.jpg
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
