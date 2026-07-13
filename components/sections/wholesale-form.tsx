"use client";

import * as React from "react";
import { z } from "zod";
import { CircleCheck, Loader2, Phone } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { siteConfig } from "@/content/site-config";

/**
 * WholesaleForm Section — Form đặt sỉ
 *
 * Ref: COMPONENT_LIBRARY mục 3.7, COPYWRITING mục 6 & 9,
 *      FRONTEND_RULE mục 7 (validation + honeypot)
 *
 * Fields (theo COPYWRITING mục 9 + user request):
 *   1. Tên của bạn (≥ 2 ký tự)
 *   2. Số điện thoại (regex VN, bắt buộc)
 *   3. Tên quán ăn / nhà hàng (không bắt buộc)
 *   4. Bạn cần sản phẩm nào? (checkbox 3 món, ≥ 1)
 *   5. Số lượng dự kiến (text tự do)
 *   6. Ghi chú (không bắt buộc)
 *   + Honeypot: input ẩn "website"
 *
 * States: idle → loading → success / error
 * Hiện tại chưa kết nối API — simulate delay rồi show success.
 *
 * Microcopy 100% từ COPYWRITING mục 9
 */

// === ZOD SCHEMA (FRONTEND_RULE mục 7) ===
const phoneRegex = /^(0|\+84)\d{9}$/;

const wholesaleFormSchema = z.object({
  name: z.string().min(2, "Bạn điền giúp tên để xưởng liên hệ lại nhé."),
  phone: z
    .string()
    .regex(phoneRegex, "Số điện thoại chưa đúng định dạng (VD: 0395637279)."),
  shopName: z.string().optional(),
  products: z
    .array(z.string())
    .min(1, "Bạn chọn ít nhất một sản phẩm nhé."),
  quantity: z.string().min(1, "Bạn điền giúp số lượng dự kiến nhé."),
  note: z.string().optional(),
  website: z.string().optional(), // Honeypot
});

type WholesaleFormData = z.infer<typeof wholesaleFormSchema>;

const productOptions = [
  { value: "banh-hoi", label: "Bánh hỏi" },
  { value: "banh-uot", label: "Bánh ướt" },
  { value: "banh-beo", label: "Bánh bèo" },
] as const;

type FormState = "idle" | "loading" | "success" | "error";

export function WholesaleForm() {
  const [formState, setFormState] = React.useState<FormState>("idle");
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [selectedProducts, setSelectedProducts] = React.useState<string[]>([]);

  function toggleProduct(value: string) {
    setSelectedProducts((prev) =>
      prev.includes(value)
        ? prev.filter((p) => p !== value)
        : [...prev, value]
    );
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors({});

    const formData = new FormData(e.currentTarget);

    const data: WholesaleFormData = {
      name: formData.get("name") as string,
      phone: (formData.get("phone") as string).replace(/\s/g, ""),
      shopName: formData.get("shopName") as string,
      products: selectedProducts,
      quantity: formData.get("quantity") as string,
      note: formData.get("note") as string,
      website: formData.get("website") as string,
    };

    // Honeypot check — bot điền field "website" → giả thành công
    if (data.website && data.website.trim() !== "") {
      setFormState("success");
      return;
    }

    // Validate with Zod
    const result = wholesaleFormSchema.safeParse(data);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const path = issue.path[0];
        if (typeof path === "string") {
          fieldErrors[path] = issue.message;
        }
      }
      setErrors(fieldErrors);
      return;
    }

    setFormState("loading");
    try {
      const response = await fetch("/api/lien-he", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("API request failed");
      }

      const resData = await response.json();
      if (resData.success) {
        setFormState("success");
      } else {
        setFormState("error");
      }
    } catch (err) {
      console.error("Submit wholesale form error:", err);
      setFormState("error");
    }
  }

  // === SUCCESS STATE ===
  if (formState === "success") {
    return (
      <section className="bg-background-alt py-16 lg:py-24">
        <div className="mx-auto max-w-xl px-4 lg:px-8 text-center">
          <div className="rounded-2xl border border-border bg-white p-8 lg:p-12">
            <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-full bg-leaf-100">
              <CircleCheck
                className="size-8 text-leaf-600"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>
            <h2 className="text-h2 mb-4">Đã nhận yêu cầu</h2>
            <p className="text-body-lg text-brown-700 mb-6">
              Cảm ơn bạn! Xưởng {siteConfig.brandName} đã nhận thông tin và sẽ
              liên hệ lại qua Zalo/SĐT trong vòng 15 phút.
            </p>
            <p className="text-small text-muted-foreground">
              Hoặc gọi trực tiếp:{" "}
              <a
                href={`tel:${siteConfig.phone}`}
                className="font-semibold text-brown-900 underline underline-offset-4"
                data-tabular-nums
              >
                {siteConfig.phoneDisplay}
              </a>
            </p>
          </div>
        </div>
      </section>
    );
  }

  // === FORM STATE (idle / loading / error) ===
  return (
    <section className="bg-background-alt py-16 lg:py-24">
      <div className="mx-auto max-w-xl px-4 lg:px-8">
        {/* Section Heading */}
        <div className="mb-10 text-center">
          <p className="text-eyebrow uppercase tracking-[0.08em] text-leaf-700 font-semibold mb-3">
            Đặt sỉ
          </p>
          <h2 className="text-h2 lg:text-h2-lg mb-4">
            Để lại thông tin — xưởng gọi lại trong hôm nay
          </h2>
          <p className="text-body text-brown-700">
            Thanh Phượng giao sỉ hằng ngày cho quán ăn, nhà hàng và đại lý tại
            Pleiku.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-2xl border border-border bg-white p-6 lg:p-8 space-y-5"
        >
          {/* Honeypot — ẩn, bot điền → server bỏ qua */}
          <div className="absolute -left-[9999px]" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input
              type="text"
              id="website"
              name="website"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          {/* 1. Tên */}
          <FormField
            label="Tên của bạn"
            id="name"
            required
            error={errors.name}
          >
            <Input
              id="name"
              name="name"
              placeholder="VD: Anh Minh"
              required
              disabled={formState === "loading"}
              className="h-12"
              aria-invalid={!!errors.name}
            />
          </FormField>

          {/* 2. SĐT */}
          <FormField
            label="Số điện thoại"
            id="phone"
            required
            error={errors.phone}
          >
            <Input
              id="phone"
              name="phone"
              type="tel"
              placeholder="VD: 0395637279"
              required
              disabled={formState === "loading"}
              className="h-12"
              aria-invalid={!!errors.phone}
              data-tabular-nums
            />
          </FormField>

          {/* 3. Tên quán (optional) */}
          <FormField
            label="Tên quán ăn / nhà hàng"
            id="shopName"
            hint="Không bắt buộc"
          >
            <Input
              id="shopName"
              name="shopName"
              placeholder="VD: Quán Cơm Bà Năm"
              disabled={formState === "loading"}
              className="h-12"
            />
          </FormField>

          {/* 4. Sản phẩm (checkbox multi-select) */}
          <div className="space-y-2">
            <Label className="text-sm font-medium text-brown-700">
              Bạn cần sản phẩm nào? <span className="text-destructive">*</span>
            </Label>
            <div className="flex flex-wrap gap-3">
              {productOptions.map((opt) => {
                const isChecked = selectedProducts.includes(opt.value);
                return (
                  <label
                    key={opt.value}
                    className={`
                      inline-flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2.5
                      text-sm font-medium transition-colors
                      ${
                        isChecked
                          ? "border-leaf-600 bg-leaf-100 text-leaf-700"
                          : "border-border bg-white text-brown-700 hover:bg-cream-100"
                      }
                      ${formState === "loading" ? "pointer-events-none opacity-50" : ""}
                    `}
                  >
                    <input
                      type="checkbox"
                      value={opt.value}
                      checked={isChecked}
                      onChange={() => toggleProduct(opt.value)}
                      className="sr-only"
                      disabled={formState === "loading"}
                    />
                    {opt.label}
                  </label>
                );
              })}
            </div>
            {errors.products && (
              <p className="text-sm text-destructive">{errors.products}</p>
            )}
          </div>

          {/* 5. Số lượng dự kiến */}
          <FormField
            label="Số lượng dự kiến"
            id="quantity"
            required
            error={errors.quantity}
          >
            <Input
              id="quantity"
              name="quantity"
              placeholder="VD: 20kg mỗi sáng"
              required
              disabled={formState === "loading"}
              className="h-12"
              aria-invalid={!!errors.quantity}
            />
          </FormField>

          {/* 6. Ghi chú (optional) */}
          <FormField
            label="Ghi chú"
            id="note"
            hint="Không bắt buộc"
          >
            <textarea
              id="note"
              name="note"
              rows={3}
              placeholder="VD: Giao trước 5h sáng, cần hóa đơn..."
              disabled={formState === "loading"}
              className="w-full min-h-24 rounded-lg border border-input bg-transparent px-2.5 py-2 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50"
            />
          </FormField>

          {/* Error banner */}
          {formState === "error" && (
            <div className="rounded-lg bg-destructive/10 p-4 text-sm text-destructive">
              Gửi chưa thành công. Bạn gọi trực tiếp{" "}
              <a
                href={`tel:${siteConfig.phone}`}
                className="font-semibold underline underline-offset-2"
              >
                {siteConfig.phoneDisplay}
              </a>{" "}
              hoặc thử lại giúp xưởng.
            </div>
          )}

          {/* Submit button — COMPONENT_LIBRARY: nút primary, label giữ nguyên khi loading */}
          <button
            type="submit"
            disabled={formState === "loading"}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-colors hover:bg-brown-950 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {formState === "loading" ? (
              <>
                <Loader2
                  className="size-4 animate-spin"
                  aria-hidden="true"
                />
                Gửi yêu cầu báo giá
              </>
            ) : (
              "Gửi yêu cầu báo giá"
            )}
          </button>

          {/* Dòng phụ bên dưới nút */}
          <p className="text-center text-small text-muted-foreground">
            Hoặc gọi trực tiếp{" "}
            <a
              href={`tel:${siteConfig.phone}`}
              className="font-semibold text-brown-900 underline underline-offset-4"
              data-tabular-nums
            >
              {siteConfig.phoneDisplay}
            </a>{" "}
            ·{" "}
            <a
              href={siteConfig.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brown-900 underline underline-offset-4"
            >
              Nhắn Zalo
            </a>
          </p>
        </form>
      </div>
    </section>
  );
}

// === HELPER: FormField wrapper ===
function FormField({
  label,
  id,
  required,
  hint,
  error,
  children,
}: {
  label: string;
  id: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="text-sm font-medium text-brown-700">
        {label}
        {required && <span className="text-destructive ml-0.5">*</span>}
        {hint && (
          <span className="ml-2 font-normal text-muted-foreground">
            ({hint})
          </span>
        )}
      </Label>
      {children}
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
