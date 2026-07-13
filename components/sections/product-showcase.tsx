import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * Product Showcase Section — Danh mục sản phẩm (3 cards)
 *
 * Ref: SITE_MAP mục 4 (#4), COPYWRITING mục 3.4
 *      COMPONENT_LIBRARY mục 3.4 (ProductCard), mục 4 (ProductGrid)
 *
 * Copy:
 *   Eyebrow: "SẢN PHẨM"
 *   H2: "Sản phẩm từ xưởng"
 *   Lead: "Ba món bánh truyền thống, một nguyên tắc chung:
 *          làm từ gạo chọn, ra lò trong đêm, giao trong ngày."
 *
 * Ảnh placeholder: C1 (bánh hỏi), C4 (bánh ướt), C7 (bánh bèo)
 *   → PHOTOGRAPHY_GUIDE mục 3, nhóm C
 *   → PHOTOGRAPHY_GUIDE mục 4: Product cards dùng 4:5
 *
 * Grid: 1 cột → 2 cột → 3 cột (RESPONSIVE mục 3)
 * Nền: cream-50 (xen kẽ với USP cream-100)
 */

interface ProductCardData {
  slug: string;
  name: string;
  shortDescription: string;
  shotCode: string;
  imageFileName: string;
  imageAlt: string;
}

const products: ProductCardData[] = [
  {
    slug: "banh-hoi",
    name: "Bánh hỏi",
    shortDescription:
      "Sợi mảnh, mềm mà không nát — món chủ lực của xưởng, hợp thịt quay, lòng heo, cuốn rau sống.",
    shotCode: "C1",
    imageFileName: "banh-hoi-vi-tre-01.jpg",
    imageAlt: "Bánh hỏi trên vỉ tre tại xưởng Thanh Phượng Pleiku",
  },
  {
    slug: "banh-uot",
    name: "Bánh ướt",
    shortDescription:
      "Tráng mỏng, dẻo mịn, dùng cho bữa sáng của quán hay cuốn chả tại nhà.",
    shotCode: "C4",
    imageFileName: "banh-uot-xep-lop-01.jpg",
    imageAlt: "Bánh ướt xếp lớp mỏng dẻo từ xưởng Thanh Phượng",
  },
  {
    slug: "banh-beo",
    name: "Bánh bèo",
    shortDescription:
      "Chén bánh trắng mịn, xoáy đều giữa lòng — sẵn số lượng lớn cho quán và tiệc.",
    shotCode: "C7",
    imageFileName: "banh-beo-khay-chen-01.jpg",
    imageAlt: "Khay bánh bèo chén từ xưởng Thanh Phượng Pleiku",
  },
];

export function ProductShowcase() {
  return (
    <section className="bg-cream-50 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section Heading — TYPOGRAPHY mục 4 pattern */}
        <div className="mb-12 lg:mb-16">
          <p className="text-eyebrow uppercase tracking-[0.08em] text-leaf-700 font-semibold mb-3">
            Sản phẩm
          </p>
          <h2 className="text-h2 lg:text-h2-lg mb-4">
            Sản phẩm từ xưởng
          </h2>
          <p className="text-body-lg text-brown-700 max-w-2xl">
            Ba món bánh truyền thống, một nguyên tắc chung: làm từ gạo chọn, ra
            lò trong đêm, giao trong ngày.
          </p>
        </div>

        {/* Product Grid: 1 → 2 → 3 cột */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {products.map((product) => (
            <ProductCard key={product.slug} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * ProductCard — COMPONENT_LIBRARY mục 3.4 (ProductCard)
 *
 * Cấu trúc: Ảnh 4:5 (bo trên theo radius card) → H3 tên → shortDescription → ghost link
 * Cả card bấm được (link trang sản phẩm)
 * Hover: nâng nhẹ shadow + translateY(-2px)
 * Nền white trên cream-50, viền border ấm
 */
function ProductCard({
  slug,
  name,
  shortDescription,
  shotCode,
  imageFileName,
  imageAlt,
}: ProductCardData) {
  return (
    <Link
      href={`/san-pham/${slug}`}
      className="group block overflow-hidden rounded-2xl border border-border bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
    >
      {/* Image placeholder — PHOTOGRAPHY_GUIDE: product cards use 4:5 */}
      <div className="relative aspect-[4/5] w-full bg-cream-200 overflow-hidden">
        {/* Placeholder — thay bằng next/image khi có ảnh thật */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-brown-500 p-4 text-center">
          <span className="text-small font-medium mb-1">Shot: {shotCode}</span>
          <span className="text-eyebrow text-brown-300">{imageAlt}</span>
          <span className="text-eyebrow text-brown-300 mt-1">
            {imageFileName}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-h3 font-semibold mb-2 group-hover:text-brown-950 transition-colors">
          {name}
        </h3>
        <p className="text-body text-brown-700 leading-relaxed mb-4">
          {shortDescription}
        </p>

        {/* Ghost link — COMPONENT_LIBRARY mục 2.1 (ghost variant) */}
        <span className="inline-flex items-center gap-1 text-body font-medium text-brown-900 group-hover:gap-2 transition-all">
          Xem chi tiết
          <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
