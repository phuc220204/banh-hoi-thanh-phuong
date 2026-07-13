import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

/**
 * Font: Be Vietnam Pro — thiết kế gốc cho tiếng Việt
 * Ref: docs/04-design-system/TYPOGRAPHY.md mục 1 & 5
 *
 * - subsets: ["vietnamese", "latin"] — BẮT BUỘC có "vietnamese"
 * - display: "swap" — hiện fallback trong lúc tải, không màn hình trắng
 * - variable: "--font-sans" — map vào Tailwind font-sans qua @theme inline
 */
const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://banhhoithanhphuong.vn"),
  title: {
    template: "%s | Thanh Phượng",
    default: "Xưởng Bánh Hỏi Thanh Phượng — Tươi Mỗi Sáng tại Pleiku",
  },
  description:
    "Xưởng bánh hỏi, bánh ướt, bánh bèo truyền thống hơn 20 năm tại Pleiku, Gia Lai. Làm mới mỗi đêm, giao sỉ & lẻ tận nơi. Gọi 0395 637 279.",
  openGraph: {
    title: "Xưởng Bánh Hỏi Thanh Phượng — Tươi Mỗi Sáng tại Pleiku",
    description:
      "Xưởng bánh hỏi, bánh ướt, bánh bèo truyền thống hơn 20 năm tại Pleiku, Gia Lai. Làm mới mỗi đêm, giao sỉ & lẻ tận nơi. Gọi 0395 637 279.",
    url: "https://banhhoithanhphuong.vn",
    siteName: "Thanh Phượng",
    locale: "vi_VN",
    type: "website",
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
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${beVietnamPro.variable} antialiased`}>
      <body className="min-h-dvh flex flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "@id": "https://banhhoithanhphuong.vn/#business",
              "name": "Xưởng bánh hỏi truyền thống Thanh Phượng",
              "url": "https://banhhoithanhphuong.vn",
              "telephone": "+84395637279",
              "image": "https://banhhoithanhphuong.vn/images/gallery/xuong-san-xuat-toan-canh-01.jpg",
              "foundingDate": "2003",
              "priceRange": "₫",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "210 Sư Vạn Hạnh",
                "addressLocality": "Pleiku",
                "addressRegion": "Gia Lai",
                "addressCountry": "VN",
              },
              "description": "Xưởng sản xuất bánh hỏi, bánh ướt, bánh bèo truyền thống hơn 20 năm tại Pleiku, Gia Lai. Bánh làm mới mỗi đêm, giao sỉ & lẻ tận nơi.",
            }),
          }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
