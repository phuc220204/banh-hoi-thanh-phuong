"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig, mainNav } from "@/content/site-config";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
  SheetFooter,
} from "@/components/ui/sheet";

/**
 * Navbar — Component Layout
 *
 * Ref: COMPONENT_LIBRARY mục 3.1, SITE_MAP mục 5
 *
 * Desktop (lg+): Logo trái · Nav giữa · Button "Gọi ngay" phải
 * Mobile (<lg):  Logo trái · Hamburger phải → Sheet menu fullscreen
 *
 * Nền cream-50 + viền dưới border ấm (KHÔNG blur / glassmorphism)
 * Sticky top, z-50
 */

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <header
      className="sticky top-0 z-50 w-full border-b border-border bg-cream-50"
    >
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-8"
        aria-label="Điều hướng chính"
      >
        {/* === LOGO === */}
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-heading text-lg"
          aria-label={`${siteConfig.brandName} — Về trang chủ`}
        >
          <span className="text-h3 font-bold">{siteConfig.brandName}</span>
        </Link>

        {/* === DESKTOP NAV (lg+) === */}
        <ul className="hidden lg:flex items-center gap-1">
          {mainNav.map((item) => {
            // "Trang chủ" chỉ hiện trong mobile menu, desktop dùng logo
            if (item.href === "/") return null;

            const isActive = pathname === item.href;

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "relative px-3 py-2 text-body font-medium transition-colors rounded-lg",
                    "hover:bg-cream-100",
                    isActive
                      ? "text-brown-950 font-semibold after:absolute after:bottom-0 after:left-3 after:right-3 after:h-0.5 after:bg-leaf-600 after:rounded-full"
                      : "text-brown-700"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* === DESKTOP CTA (lg+) === */}
        <a
          href={`tel:${siteConfig.phone}`}
          className="hidden lg:inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-brown-950"
        >
          <Phone className="size-4" />
          Gọi ngay
        </a>

        {/* === MOBILE HAMBURGER (<lg) === */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger
            className="lg:hidden inline-flex items-center justify-center size-11 rounded-lg text-brown-700 hover:bg-cream-100 transition-colors"
            aria-label="Mở menu"
          >
            <Menu className="size-6" />
          </SheetTrigger>

          <SheetContent
            side="right"
            className="w-full sm:max-w-sm bg-cream-50 p-0 flex flex-col"
            showCloseButton={false}
          >
            {/* Sheet Header */}
            <SheetHeader className="flex flex-row items-center justify-between border-b border-border px-4 py-3">
              <SheetTitle className="text-lg font-bold text-heading">
                {siteConfig.brandName}
              </SheetTitle>
              <SheetClose
                className="inline-flex items-center justify-center size-10 rounded-lg text-brown-700 hover:bg-cream-100 transition-colors"
                aria-label="Đóng menu"
              >
                <X className="size-5" />
              </SheetClose>
            </SheetHeader>

            {/* Mobile Nav Links */}
            <div className="flex-1 overflow-y-auto px-4 py-4">
              <ul className="space-y-1">
                {mainNav.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <SheetClose render={<span />}>
                        <Link
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className={cn(
                            "flex items-center rounded-lg px-4 py-3 text-lg transition-colors",
                            isActive
                              ? "bg-cream-100 text-brown-950 font-semibold border-l-2 border-leaf-600"
                              : "text-brown-700 hover:bg-cream-100"
                          )}
                        >
                          {item.label}
                        </Link>
                      </SheetClose>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Mobile Footer CTA — luôn ghim cuối sheet */}
            <SheetFooter className="border-t border-border px-4 py-4 space-y-3">
              <a
                href={`tel:${siteConfig.phone}`}
                className="flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground transition-colors hover:bg-brown-950"
              >
                <Phone className="size-4" />
                Gọi {siteConfig.phoneDisplay}
              </a>
              <a
                href={siteConfig.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-lg border border-brown-900 px-5 py-3 font-semibold text-brown-900 transition-colors hover:bg-cream-100"
              >
                Nhắn Zalo
              </a>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
