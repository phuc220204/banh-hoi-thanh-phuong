import { ProcessStep } from "@/types/content";

export const processContent = {
  eyebrow: "Quy trình",
  title: "Quy trình làm bánh hỏi truyền thống",
  lead: "Từng vỉ bánh được làm thủ công tỉ mỉ, chuẩn hóa vệ sinh từ năm 2003 — cho sợi bánh mảnh dẻ, dẻo dai và an toàn.",
  cta: "Xem đầy đủ quy trình & hình ảnh xưởng",
} as const;

export const processSteps: ProcessStep[] = [
  {
    order: 1,
    title: "Chọn & ngâm gạo",
    description: "Gạo được chọn đều hạt, ngâm đủ giờ để bột xay ra mịn và thơm. ⚠️ loại gạo/giờ ngâm",
    image: {
      shotCode: "B1",
      imageFileName: "quy-trinh-ngam-gao-01.jpg",
      imageAlt: "Chọn gạo đều hạt và ngâm nước sạch tại xưởng Thanh Phượng",
    },
  },
  {
    order: 2,
    title: "Xay bột",
    description: "Xay ướt cho bột mịn; bột đạt là bột không lợn cợn, trắng ngà tự nhiên.",
    image: {
      shotCode: "B2",
      imageFileName: "quy-trinh-xay-bot-01.jpg",
      imageAlt: "Xay bột gạo ướt mịn màng chuẩn bị làm bánh hỏi",
    },
  },
  {
    order: 3,
    title: "Hấp & nhồi bột",
    description: "Bột được làm chín sơ và nhồi tới độ dẻo chuẩn — công đoạn quyết định độ dai của sợi bánh.",
    image: {
      shotCode: "B3",
      imageFileName: "quy-trinh-nhoi-bot-01.jpg",
      imageAlt: "Nhồi khối bột gạo dẻo mịn đều tay tại xưởng Thanh Phượng",
    },
  },
  {
    order: 4,
    title: "Ép sợi & hấp chín",
    description: "Bột ép qua khuôn thành sợi mảnh, xếp vỉ, hấp chín bằng hơi.",
    image: {
      shotCode: "B4",
      imageFileName: "quy-trinh-ep-soi-banh-hoi-01.jpg",
      imageAlt: "Sợi bánh hỏi siêu mảnh ép khuôn hấp chín bằng hơi nước",
    },
  },
  {
    order: 5,
    title: "Kiểm & đóng gói",
    description: "Từng vỉ được kiểm đều tay, đóng gói sạch, dán tem ngày sản xuất.",
    image: {
      shotCode: "B5",
      imageFileName: "quy-trinh-dong-goi-banh-hoi-01.jpg",
      imageAlt: "Đóng gói vỉ bánh hỏi sạch sẽ gắn tem ngày sản xuất",
    },
  },
  {
    order: 6,
    title: "Giao trước giờ bán sáng",
    description: "Xe của xưởng tỏa đi từ rạng sáng ⚠️, đến quán trước giờ dọn hàng.",
    image: {
      shotCode: "E2",
      imageFileName: "giao-banh-hoi-sang-som-pleiku-01.jpg",
      imageAlt: "Xe giao bánh hỏi tỏa đi khắp Pleiku từ rạng sáng",
    },
  },
];
