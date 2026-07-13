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
  title: "Bánh Hỏi Thanh Phượng — Xưởng bánh hỏi truyền thống Pleiku",
  description:
    "Xưởng bánh hỏi truyền thống Thanh Phượng tại Pleiku, Gia Lai. Tươi mới mỗi ngày từ năm 2003. Bánh hỏi, bánh ướt, bánh bèo — đặt sỉ giao tận nơi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${beVietnamPro.variable} antialiased`}>
      <body className="min-h-dvh flex flex-col bg-background text-foreground">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
