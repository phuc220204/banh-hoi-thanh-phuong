import { MoonStar, Factory, Truck, Leaf, type LucideIcon } from "lucide-react";

/**
 * USP Section — Why Choose Us (4 cards)
 *
 * Ref: SITE_MAP mục 4 (#2), COPYWRITING mục 3.2
 *      COMPONENT_LIBRARY mục 3.4 (UspCard), ICONOGRAPHY mục 3
 *
 * Pattern: SectionHeading + 4 UspCards (grid 1→2→4)
 * Nền: cream-100 (xen kẽ với Hero cream-50)
 *
 * Icon mapping (ICONOGRAPHY mục 3):
 *   - Làm mới mỗi đêm → moon-star
 *   - Giá tận xưởng → factory
 *   - Giao đúng hẹn → truck
 *   - Nghề gia truyền → leaf
 */

interface UspItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

const uspItems: UspItem[] = [
  {
    icon: MoonStar,
    title: "Làm mới mỗi đêm",
    description:
      "Sản xuất theo đơn từng ngày. Không tồn kho, không trữ đông, không bán hàng cũ.",
  },
  {
    icon: Factory,
    title: "Giá tận xưởng",
    description:
      "Mua trực tiếp nơi sản xuất — không qua trung gian, giá sỉ tốt và ổn định quanh năm.",
  },
  {
    icon: Truck,
    title: "Giao đúng hẹn",
    description:
      "Bánh đến trước giờ bán sáng của quán. Lễ Tết vẫn đủ hàng khi đặt trước.",
  },
  {
    icon: Leaf,
    title: "Nghề gia truyền, xưởng sạch",
    description:
      "Hơn 20 năm giữ nghề (từ 2003) trong quy trình vệ sinh chuẩn hóa — xem tận mắt ở trang Quy trình.",
  },
];

export function UspSection() {
  return (
    <section className="bg-background-alt py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section Heading — TYPOGRAPHY mục 4 pattern */}
        <div className="mb-12 lg:mb-16">
          <p className="text-eyebrow uppercase tracking-[0.08em] text-leaf-700 font-semibold mb-3">
            Vì sao chọn Thanh Phượng
          </p>
          <h2 className="text-h2 lg:text-h2-lg">
            Đặc trưng của xưởng
          </h2>
        </div>

        {/* USP Grid: 1 cột → 2 cột → 4 cột (RESPONSIVE mục 3) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {uspItems.map((item) => (
            <UspCard key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * UspCard — COMPONENT_LIBRARY mục 3.4 (UspCard)
 *
 * Icon disc leaf-100 48px chứa lucide 28px leaf-600
 * → H3 → mô tả 1-2 câu
 * Không viền (4 card đặt trên nền cream-100 đã đủ tách)
 */
function UspCard({ icon: Icon, title, description }: UspItem) {
  return (
    <div className="flex flex-col items-start gap-4">
      {/* Icon disc */}
      <div
        className="flex size-12 items-center justify-center rounded-full bg-leaf-100"
        aria-hidden="true"
      >
        <Icon className="size-7 text-leaf-600" strokeWidth={1.5} />
      </div>

      {/* Title */}
      <h3 className="text-h3 font-semibold">
        {title}
      </h3>

      {/* Description */}
      <p className="text-body text-brown-700 leading-relaxed">
        {description}
      </p>
    </div>
  );
}
