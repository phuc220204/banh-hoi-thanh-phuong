export interface ProcessStep {
  order: number;
  title: string;
  description: string;
  image: {
    shotCode: string;
    imageFileName: string;
    imageAlt: string;
  };
}

export interface FaqItem {
  question: string;
  answer: string;
  audience: "chung" | "si" | "le";
  showOnHome: boolean;
}

export interface GalleryImage {
  src: string;
  alt: string;
  group: "xuong" | "quy-trinh" | "san-pham" | "con-nguoi" | "dong-goi";
  aspectRatio: "16/9" | "4/5" | "1/1";
  shotCode: string;
  imageFileName: string;
}
