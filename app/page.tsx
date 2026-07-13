import { Hero } from "@/components/sections/hero";
import { UspSection } from "@/components/sections/usp";
import { ProductShowcase } from "@/components/sections/product-showcase";
import { WholesaleForm } from "@/components/sections/wholesale-form";

/**
 * Trang chủ — Lắp ráp sections theo thứ tự SITE_MAP mục 4
 *
 * Thứ tự section = thang tin tưởng (trust ladder):
 *   1. Hero      — "Đây là ai, bán gì, ở đâu?"
 *   2. USP       — "Sao phải chọn chỗ này?"
 *   4. Products  — "Có đúng thứ mình cần không?"
 *   +  Form sỉ   — "Muốn hợp tác thì liên hệ thế nào?"
 *
 * Sections #3 (About), #5-10 sẽ bổ sung ở Sprint tiếp theo.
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
      <WholesaleForm />
    </>
  );
}
