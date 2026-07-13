import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { UspSection } from "@/components/sections/usp";
import { ProductShowcase } from "@/components/sections/product-showcase";
import { ProductionProcess } from "@/components/sections/ProductionProcess";
import { ImageGallery } from "@/components/sections/ImageGallery";
import { FAQ } from "@/components/sections/FAQ";
import { WholesaleForm } from "@/components/sections/wholesale-form";

// Content Data Imports
import { processSteps } from "@/content/process-steps";
import { galleryImages } from "@/content/gallery";
import { faqItems } from "@/content/faq";

export const metadata: Metadata = {
  title: "Xưởng Bánh Hỏi Thanh Phượng — Tươi Mỗi Sáng tại Pleiku",
  description:
    "Xưởng bánh hỏi, bánh ướt, bánh bèo truyền thống hơn 20 năm tại Pleiku, Gia Lai. Làm mới mỗi đêm, giao sỉ & lẻ tận nơi. Gọi 0395 637 279.",
  openGraph: {
    title: "Xưởng Bánh Hỏi Thanh Phượng — Tươi Mỗi Sáng tại Pleiku",
    description:
      "Xưởng bánh hỏi, bánh ướt, bánh bèo truyền thống hơn 20 năm tại Pleiku, Gia Lai. Làm mới mỗi đêm, giao sỉ & lẻ tận nơi. Gọi 0395 637 279.",
    url: "https://banhhoithanhphuong.vn",
    images: [
      {
        url: "/images/gallery/xuong-san-xuat-toan-canh-01.jpg",
        width: 1200,
        height: 630,
        alt: "Toàn cảnh xưởng bánh hỏi truyền thống Thanh Phượng Pleiku",
      },
    ],
  },
  alternates: {
    canonical: "https://banhhoithanhphuong.vn",
  },
};


/**
 * Trang chủ — Lắp ráp sections theo thứ tự SITE_MAP mục 4
 *
 * Thứ tự section = thang tin tưởng (trust ladder):
 *   1. Hero              — "Đây là ai, bán gì, ở đâu?"
 *   2. USP               — "Sao phải chọn chỗ này?"
 *   4. Products          — "Có đúng thứ mình cần không?"
 *   5. ProductionProcess — "Làm có sạch, có bài bản không?" (preview)
 *   7. ImageGallery      — "Cho xem thực tế đi" (bằng chứng thị giác)
 *   8. FAQ               — "Còn mấy thắc mắc nhỏ..." (gỡ nghi ngại cuối)
 *   9. WholesaleForm     — "Muốn hợp tác thì liên hệ thế nào?" (chốt)
 *
 * Quy tắc (FRONTEND_RULE mục 1):
 *   - Page chỉ lắp ráp (import section + đổ data)
 *   - Logic và UI nằm ở components/
 *   - Trang nào dài quá ~80 dòng → đang viết UI trực tiếp trong page
 */
export default function Home() {
  return (
    <>
      <Hero />
      <UspSection />
      <ProductShowcase />
      <ProductionProcess steps={processSteps} />
      <ImageGallery images={galleryImages} />
      <FAQ items={faqItems} />
      <WholesaleForm />
    </>
  );
}

