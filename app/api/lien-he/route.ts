import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

// Zod Schema để re-validate ở server side
const phoneRegex = /^(0|\+84)\d{9}$/;

const contactSchema = z.object({
  name: z.string().min(2),
  phone: z.string().regex(phoneRegex),
  shopName: z.string().optional(),
  products: z.array(z.string()).min(1),
  quantity: z.string().min(1),
  note: z.string().optional(),
  website: z.string().optional(), // Honeypot
});

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // 1. Kiểm tra honeypot chống spam
    if (body.website && body.website.trim() !== "") {
      // Trả về success giả lập 200 để bot tưởng đã gửi thành công
      return NextResponse.json(
        { success: true, message: "Fake success for bot detection" },
        { status: 200 }
      );
    }

    // 2. Re-validate dữ liệu phía server
    const validation = contactSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { success: false, errors: validation.error.format() },
        { status: 400 }
      );
    }

    const { name, phone, shopName, products, quantity, note } = validation.data;

    // 3. Khởi tạo Resend
    const resendApiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.FROM_EMAIL || "onboarding@resend.dev";
    const toEmail = process.env.TO_EMAIL;

    if (!resendApiKey || !toEmail) {
      console.error("Missing email configuration: RESEND_API_KEY or TO_EMAIL");
      return NextResponse.json(
        { success: false, error: "Cấu hình gửi email chưa hoàn tất." },
        { status: 500 }
      );
    }

    const resend = new Resend(resendApiKey);

    // Định dạng danh sách sản phẩm hiển thị trong email
    const productLabels: Record<string, string> = {
      "banh-hoi": "Bánh hỏi",
      "banh-uot": "Bánh ướt",
      "banh-beo": "Bánh bèo",
    };
    const formattedProducts = products
      .map((p) => productLabels[p] || p)
      .join(", ");

    // Gửi email qua Resend
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      subject: `[Yêu cầu báo giá sỉ] - ${name} - ${phone}`,
      html: `
        <h2>Yêu cầu báo giá sỉ mới</h2>
        <p><strong>Họ và tên:</strong> ${name}</p>
        <p><strong>Số điện thoại:</strong> ${phone} (Zalo/SĐT)</p>
        <p><strong>Tên quán ăn/nhà hàng:</strong> ${shopName || "Không cung cấp"}</p>
        <p><strong>Sản phẩm quan tâm:</strong> ${formattedProducts}</p>
        <p><strong>Số lượng dự kiến:</strong> ${quantity}</p>
        <p><strong>Ghi chú thêm:</strong> ${note || "Không có"}</p>
        <br />
        <p>---</p>
        <p>Email được gửi tự động từ hệ thống website Bánh Hỏi Thanh Phượng.</p>
      `,
    });

    if (error) {
      console.error("Resend sending error:", error);
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, data },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("API Route /api/lien-he error:", error);
    return NextResponse.json(
      { success: false, error: "Đã xảy ra lỗi hệ thống." },
      { status: 500 }
    );
  }
}
