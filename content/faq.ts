import { FaqItem } from "@/types/content";

export const faqContent = {
  eyebrow: "Giải đáp thắc mắc",
  title: "Câu hỏi thường gặp",
  lead: "Các câu hỏi thường gặp về giao hàng, giá sỉ và hướng dẫn bảo quản bánh từ xưởng.",
} as const;

export const faqItems: FaqItem[] = [
  {
    question: "Bánh để được bao lâu?",
    answer: "Ngon nhất trong ngày. Nếu chưa dùng hết, bọc kín để ngăn mát 1–2 ngày và hấp lại 3–5 phút trước khi ăn ⚠️.",
    audience: "chung",
    showOnHome: true,
  },
  {
    question: "Đặt sỉ tối thiểu bao nhiêu?",
    answer: "⚠️ [số lượng] trở lên là có giá sỉ và giao tận nơi. Gọi để được báo giá theo số lượng thực tế.",
    audience: "si",
    showOnHome: true,
  },
  {
    question: "Xưởng giao hàng khu vực nào?",
    answer: "Nội thành Pleiku và vùng lân cận ⚠️ [bán kính]. Khu vực xa hơn, gọi để xưởng sắp xếp.",
    audience: "chung",
    showOnHome: true,
  },
  {
    question: "Đặt tiệc, đám cần báo trước bao lâu?",
    answer: "Báo trước 1–2 ngày ⚠️ để xưởng xếp mẻ riêng, đảm bảo bánh mới ra lò đúng giờ đãi tiệc.",
    audience: "chung",
    showOnHome: true,
  },
  {
    question: "Muốn giao trước giờ bán sáng có được không?",
    answer: "Được. Đây là khung giờ giao chính của xưởng cho các quán ăn sáng ⚠️ [giờ cụ thể].",
    audience: "si",
    showOnHome: true,
  },
  {
    question: "Bánh hỏi ăn kèm gì ngon?",
    answer: "Kinh điển nhất: heo quay, lòng heo, thịt nướng cuốn rau sống. Bánh ướt hợp chả lụa, nem; bánh bèo ăn với tôm chấy, mỡ hành.",
    audience: "chung",
    showOnHome: true,
  },
  {
    question: "Có xuất hóa đơn cho nhà hàng, công ty không?",
    answer: "⚠️ [xác nhận có/không và loại hóa đơn].",
    audience: "si",
    showOnHome: true,
  },
  {
    question: "Mua lẻ ở đâu, có cần đặt trước không?",
    answer: "Ghé trực tiếp 210 Sư Vạn Hạnh, Pleiku trong giờ mở cửa ⚠️. Mua số lượng nhiều nên gọi trước để chắc chắn còn hàng.",
    audience: "le",
    showOnHome: true,
  },
];
