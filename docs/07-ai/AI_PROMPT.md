# AI PROMPT — Thư viện prompt cho AI Agent

| Thuộc tính | Giá trị |
|---|---|
| Tài liệu | AI_PROMPT — Thanh Phượng |
| Version | 1.0.0 |
| Cập nhật | 2026-07-11 |
| Trạng thái | 🟡 Draft — chờ duyệt |
| Công cụ mục tiêu | Stitch (UI) · Google AI Studio (prototype) · Antigravity / Codex / Claude Code (dev) · LLM bất kỳ (content) |
| Tài liệu liên quan | Toàn bộ docs/ — file này là "cổng vào" cho AI |

> **Vấn đề file này giải quyết:** AI agent làm sai không phải vì kém, mà vì **thiếu context hoặc context sai**. File này chuẩn hóa (1) nạp context nào cho task nào, (2) prompt mẫu đã nhúng sẵn ràng buộc, (3) cách nghiệm thu output — để bất kỳ ai (kể cả AI khác) tiếp tục dự án mà không mất ngữ cảnh.

---

## Mục lục

1. [Nguyên tắc vàng](#1-nguyên-tắc-vàng)
2. [Context Bundles — nạp gì cho task nào](#2-context-bundles--nạp-gì-cho-task-nào)
3. [Master Context Prompt](#3-master-context-prompt)
4. [Prompt cho Stitch — thiết kế UI](#4-prompt-cho-stitch--thiết-kế-ui)
5. [Prompt cho AI Studio — prototype](#5-prompt-cho-ai-studio--prototype)
6. [Prompt cho Antigravity / Codex / Claude Code — dev](#6-prompt-cho-antigravity--codex--claude-code--dev)
7. [Prompt content: Copywriting & Blog SEO](#7-prompt-content-copywriting--blog-seo)
8. [Khối quy tắc kỹ thuật nhúng (React/Next/Tailwind/shadcn/Motion)](#8-khối-quy-tắc-kỹ-thuật-nhúng-reactnexttailwindshadcnmotion)
9. [Nghiệm thu output AI](#9-nghiệm-thu-output-ai)
10. [Anti-patterns khi prompt](#10-anti-patterns-khi-prompt)
11. [Checklist](#11-checklist)

---

## 1. Nguyên tắc vàng

1. **Docs là nguồn chân lý, AI là người thi công.** AI không được "sáng tạo lại" quyết định đã chốt (màu, copy, cấu trúc) — muốn đổi thì đổi docs trước.
2. **Không bịa dữ kiện doanh nghiệp.** SĐT, giờ, chính sách chỉ lấy từ `README mục 1`; thiếu → hỏi, không đoán. Đây là lệnh cứng trong mọi prompt.
3. **Một task — một phiên — một bundle context.** Nạp đúng và đủ; nạp cả 27 file cho một task nhỏ làm loãng attention của model, dễ sai ngang thiếu context.
4. **Output nhỏ, nghiệm thu liền.** Yêu cầu AI làm từng component/section, review bằng checklist mục 9 rồi mới sang phần kế — không "làm cả trang chủ một phát".
5. **AI viết nháp, người quyết cam kết.** Nội dung mang tính lời hứa (giờ giao, chính sách) phải qua xác nhận chủ xưởng ([CONTENT_GUIDE mục 2](../05-content-seo/CONTENT_GUIDE.md#2-quy-trình-cập-nhật-nội-dung-website)).

---

## 2. Context Bundles — nạp gì cho task nào

| Task | Bundle (nạp theo thứ tự) |
|---|---|
| **B0 — Mọi task** | `README.md` (luôn luôn) |
| **B1 — Thiết kế UI (Stitch)** | Khối token [DESIGN_SYSTEM mục 7](../04-design-system/DESIGN_SYSTEM.md#7-khối-token-handoff-cho-ai-tools) + section list trang từ `SITE_MAP mục 3–4` + copy trang từ `COPYWRITING` |
| **B2 — Prototype (AI Studio)** | Như B1 + `USER_FLOW` (hành vi) + `UX_RULE` |
| **B3 — Setup project** | `FRONTEND_RULE` + `DESIGN_SYSTEM` + `COLOR_SYSTEM mục 5` + `TYPOGRAPHY mục 5` |
| **B4 — Build component** | `COMPONENT_LIBRARY` (spec component đó) + `UI_RULE` + `ICONOGRAPHY` + `MOTION` + `ACCESSIBILITY` |
| **B5 — Build page/section** | B4 + `SITE_MAP` + `IA` (content model) + `COPYWRITING` (đúng mục) + `RESPONSIVE` |
| **B6 — SEO kỹ thuật** | `SEO.md` + `SITE_MAP mục 2, 6` |
| **B7 — Viết copy mới** | `BRAND mục 3–4` + `COPYWRITING mục 1–2` |
| **B8 — Viết bài blog** | `CONTENT_GUIDE mục 3–4` + `SEO mục 4` + dữ kiện phỏng vấn chủ xưởng |
| **B9 — Cập nhật nội dung** | `CONTENT_GUIDE mục 1–2` + diff docs vừa sửa |
| **B10 — Fix bug** | File lỗi + spec liên quan trong `COMPONENT_LIBRARY`/`FRONTEND_RULE` |

Với agent đọc được repo (Claude Code, Antigravity): đưa **đường dẫn file**, agent tự đọc. Với tool không đọc repo (Stitch, chat LLM): **dán nội dung** các mục được chỉ định.

---

## 3. Master Context Prompt

Dán đầu **mọi phiên làm việc** với agent dev/content (Stitch dùng bản riêng mục 4):

```
Bạn đang làm việc trong dự án website THANH PHƯỢNG — xưởng sản xuất bánh hỏi,
bánh ướt, bánh bèo truyền thống (từ 2003) tại 210 Sư Vạn Hạnh, Pleiku, Gia Lai.
Website mục tiêu: brand + lead khách sỉ (KHÔNG phải e-commerce). Conversion
chính: gọi điện / Zalo 0395 637 279.

NGUỒN CHÂN LÝ: thư mục docs/. Quy tắc bắt buộc:
1. Đọc docs/README.md trước; thông tin doanh nghiệp CHỈ lấy từ README mục 1.
2. Đọc đúng context bundle của task (docs/07-ai/AI_PROMPT.md mục 2).
3. Thiếu thông tin → HỎI, tuyệt đối không bịa/không đoán.
4. Không thay đổi quyết định đã chốt trong docs; thấy mâu thuẫn giữa các docs
   → dừng lại và báo, kèm trích dẫn hai chỗ mâu thuẫn.

RÀNG BUỘC CỨNG (vi phạm = làm lại):
- Stack: Next.js App Router (SSG) + Tailwind CSS + shadcn/ui + TypeScript.
- Cấm: màu xanh dương, gradient, glassmorphism, dark mode, popup,
  carousel tự chạy, font ngoài Be Vietnam Pro, magic number ngoài token.
- Copy tiếng Việt hiển thị: lấy nguyên văn từ docs/02-brand/COPYWRITING.md
  và content model — không tự viết lại, không hardcode trong component.
- Mọi nút gọi/Zalo là thẻ <a> với tel:0395637279 / https://zalo.me/0395637279
  + GA4 event theo docs/03-product-ux/USER_FLOW.md mục 8.

CÁCH LÀM VIỆC: chia nhỏ, làm từng phần, nêu rõ đã đổi file nào và vì sao.
Kết thúc mỗi phần: tự chạy checklist trong file spec tương ứng.
```

---

## 4. Prompt cho Stitch — thiết kế UI

Stitch nhận tiếng Anh tốt hơn. Công thức: **[khối token] + [mô tả trang] + [rào chắn]**.

### 4.1. Template

```
[DÁN NGUYÊN KHỐI "DESIGN TOKENS — THANH PHUONG" từ docs/04-design-system/DESIGN_SYSTEM.md mục 7]

Design the {PAGE NAME} page (mobile-first, 390px frame first, then desktop 1440px)
for Thanh Phuong — a family-run traditional Vietnamese rice-noodle (bánh hỏi)
factory in Pleiku, est. 2003. Audience: restaurant/eatery owners (B2B wholesale,
primary) and local retail customers. Goal of this page: {GOAL}.

Sections top to bottom:
{DANH SÁCH SECTION từ SITE_MAP mục 3–4, mỗi section 1 dòng kèm nội dung chính}

Copy (use verbatim, Vietnamese): 
{DÁN COPY TƯƠNG ỨNG từ COPYWRITING}

Hard rules:
- Photography placeholders only: warm documentary photos of a real noodle factory
  (steam, hands at work, bamboo trays) — never 3D illustrations or tech-style stock.
- Max ONE solid primary button per screen; secondary = outlined.
- Generous whitespace; alternate section backgrounds #FBF8F3 / #F5EFE4.
- Sticky bottom contact bar on mobile: two buttons "Gọi ngay" + "Nhắn Zalo".
- No blue, no gradients, no glassmorphism, no dark sections except one
  dark-brown wholesale CTA band and the footer.
```

### 4.2. Ví dụ điền sẵn — Trang chủ

`{PAGE NAME}` = Homepage · `{GOAL}` = build trust in 5 seconds and drive phone/Zalo contact · sections = 10 section theo [SITE_MAP mục 4](../03-product-ux/SITE_MAP.md#4-thứ-tự-section-trang-chủ--lý-do) (Hero → USP → About → Products → Process → Wholesale band → Gallery → FAQ → Contact → Footer) · copy = [COPYWRITING mục 3](../02-brand/COPYWRITING.md#3-copy-trang-chủ-theo-section).

**Nghiệm thu design Stitch:** so với [UI_RULE checklist mục 8](../04-design-system/UI_RULE.md#8-checklist-review-ui) — đạt mới chuyển sang bước prototype/code; design sai mà cứ code là sai nhân đôi.

---

## 5. Prompt cho AI Studio — prototype

Mục đích prototype: **duyệt bố cục + flow với chủ xưởng trước khi code thật** — code prototype là code vứt đi, không mang sang repo chính.

```
[MASTER CONTEXT PROMPT mục 3]

Nhiệm vụ: dựng PROTOTYPE một trang HTML duy nhất (single file, Tailwind qua CDN)
cho {trang}, đúng section và copy như context. Mục đích: demo bố cục và flow
cho chủ xưởng duyệt trên điện thoại — KHÔNG phải code production.

Yêu cầu:
- Ảnh dùng placeholder xám ghi chú nội dung ảnh (vd "Ảnh: lò hấp bốc hơi — B6")
  theo shot list docs/02-brand/PHOTOGRAPHY_GUIDE.md — không dùng ảnh stock.
- Sticky contact bar hoạt động thật (tel: và zalo.me link).
- Mọi section đủ, copy tiếng Việt nguyên văn.
- Không cần form backend — nút submit hiện message success tĩnh.
Giao: 1 file index.html chạy được ngay.
```

---

## 6. Prompt cho Antigravity / Codex / Claude Code — dev

Luôn mở đầu bằng Master Context Prompt (hoặc đặt nó vào file cấu hình agent — `CLAUDE.md` / `AGENTS.md` ở root repo, trỏ về docs/). Các prompt tác vụ:

### P1 — Khởi tạo project

```
Task: khởi tạo project theo docs/06-engineering/FRONTEND_RULE.md (cấu trúc thư mục,
conventions) — đọc file đó trước và làm đúng từng mục.
Các bước: create-next-app (TypeScript, App Router, Tailwind) → cài shadcn/ui →
cấu hình design tokens theo docs/04-design-system/COLOR_SYSTEM.md mục 5 và
TYPOGRAPHY.md mục 5 (next/font Be Vietnam Pro, subset vietnamese) →
tạo content/site-config.ts theo docs/03-product-ux/INFORMATION_ARCHITECTURE.md mục 3.1
→ deploy "hello" lên Vercel.
Definition of Done: chạy được local + preview Vercel; token đúng docs; chưa build UI nào.
```

### P2 — Build component

```
Task: build component {TênComponent}.
Context: đọc spec tại docs/04-design-system/COMPONENT_LIBRARY.md mục {N},
kèm UI_RULE / ICONOGRAPHY / MOTION / ACCESSIBILITY (bundle B4).
Yêu cầu:
- Khớp spec TỪNG DÒNG; điểm nào spec chưa nói rõ → hỏi trước khi tự quyết.
- Server Component mặc định; "use client" chỉ khi có tương tác, và giải thích vì sao.
- Props theo quy ước COMPONENT_LIBRARY mục 5 (data qua props, không import content).
- Kèm ví dụ sử dụng trong comment đầu file.
Kết thúc: tự chạy checklist cuối COMPONENT_LIBRARY + liệt kê file đã tạo/sửa và lý do.
```

### P3 — Build page/section

```
Task: build trang {URL} theo bundle B5.
- Section đúng thứ tự SITE_MAP mục 3–4; lắp từ component sẵn có — thiếu component
  nào thì DỪNG, báo để bổ sung spec trước (không tự chế component mới).
- Copy nguyên văn COPYWRITING; data từ content model; metadata (title/description)
  nguyên văn SEO.md mục 3; schema theo SEO.md mục 5.
- Responsive theo RESPONSIVE.md mục 3; ảnh next/image có sizes đúng.
DoD: Lighthouse ≥ 90 cả 4 mục trên preview; checklist UI_RULE + UX_RULE pass.
```

### P4 — Cập nhật nội dung (task thường xuyên nhất sau launch)

```
Task: cập nhật nội dung theo thay đổi docs sau: {dán diff hoặc mô tả thay đổi
+ tên file docs đã sửa}.
- CHỈ sửa content file tương ứng (content/*.ts, *.mdx) cho khớp docs.
- KHÔNG sửa component/style/logic trong task này.
- Liệt kê: file sửa, dòng đổi, đối chiếu về mục nào trong docs.
```

### P5 — Fix bug

```
Task: fix bug: {mô tả + cách tái hiện + ảnh chụp nếu có}.
- Tìm NGUYÊN NHÂN GỐC và giải thích trước khi sửa — không vá triệu chứng.
- Nếu nguyên nhân là spec docs sai/thiếu: đề xuất sửa docs, chờ duyệt rồi mới sửa code.
- Sau khi sửa: nêu vì sao bug xảy ra + cách tránh lặp lại.
```

---

## 7. Prompt content: Copywriting & Blog SEO

### 7.1. Viết copy mới (bundle B7)

```
[MASTER CONTEXT PROMPT]
Task: viết {loại copy} cho {vị trí}.
Giọng: theo docs/02-brand/BRAND.md mục 4 — chân thật, cụ thể, điềm đạm;
đối chiếu bảng từ vựng cấm/ưu tiên COPYWRITING mục 2.
Mọi câu phải quy về được 1 trong 3 trụ Messaging House (COPYWRITING mục 1).
Cho 3 phương án + giải thích 1 dòng mỗi phương án; dữ kiện chưa chắc đánh dấu ⚠️.
```

### 7.2. Viết bài blog (bundle B8)

```
[MASTER CONTEXT PROMPT]
Task: viết bài "{title}" — slug {slug}, keyword "{keyword}" (SEO.md mục 4, bài #{n}).
Dữ kiện thật từ chủ xưởng (bắt buộc dùng, không thay bằng kiến thức chung):
{dán ghi chú phỏng vấn}
Chuẩn: CONTENT_GUIDE mục 4 — frontmatter đủ, mở bài trả lời thẳng ≤ 3 câu,
800–1.200 từ, 3–6 H2, internal link về {trang pillar}, keyword tự nhiên.
Đánh dấu vị trí cần ảnh bằng [ẢNH: mô tả] theo shot list.
```

---

## 8. Khối quy tắc kỹ thuật nhúng (React/Next/Tailwind/shadcn/Motion)

Khối rút gọn dán kèm prompt dev khi agent không đọc được cả FRONTEND_RULE:

```
REACT/NEXT: Server Component mặc định; "use client" tối thiểu và đặt ở lá của cây
component. Trang trong app/, section trong components/sections/, UI trong
components/ui/. Data build-time từ content/ — không fetch client cho nội dung tĩnh.
next/image cho mọi ảnh (sizes bắt buộc, priority chỉ hero); next/font cho font.

TAILWIND: chỉ dùng class map từ token (colors/fontSize/radius đã extend trong
config) — cấm giá trị tùy ý kiểu text-[17px], bg-[#abc]. Mobile-first: base là
mobile, prefix để mở rộng lên. Không @apply tràn lan — component hóa thay vì
tạo class CSS mới.

SHADCN: component copy trong components/ui/ — tùy biến trực tiếp theo token,
không wrap thêm lớp, không cài lib UI thứ hai. Giữ nguyên phần accessibility
(aria, keyboard) mà Radix cung cấp.

FRAMER MOTION: chỉ trong <RevealSection> (client wrapper mỏng); whileInView +
viewport once; chỉ animate transform/opacity; tôn trọng useReducedMotion.
Mọi hiệu ứng khác dùng CSS transition theo token MOTION.md mục 1.

TYPESCRIPT: strict; đặt tên biến/hàm tiếng Anh camelCase, component PascalCase;
không any; secret trong .env (không hardcode).
```

---

## 9. Nghiệm thu output AI

Chạy sau **mỗi** task trước khi merge/chấp nhận:

- [ ] Output có trỏ về đúng docs được giao không? (AI nêu được "làm theo mục nào")
- [ ] Grep nhanh vi phạm cứng: `blue|gradient|backdrop-blur|dark:|text-\[|bg-\[#` và copy tiếng Việt hardcode trong `components/`
- [ ] NAP/SĐT nếu xuất hiện: khớp README từng ký tự
- [ ] Chạy checklist cuối file spec liên quan (mỗi doc đều có sẵn)
- [ ] AI có tự bịa dữ kiện nào không — dò mọi con số/lời hứa mới xuất hiện
- [ ] Xem kết quả trên điện thoại thật (UI task) hoặc đọc to (content task)

---

## 10. Anti-patterns khi prompt

| ❌ Tránh | ✅ Thay bằng |
|---|---|
| "Làm cho đẹp hơn / xịn hơn" | Chỉ ra tiêu chí cụ thể từ UI_RULE đang bị vi phạm |
| Nạp cả 27 file cho task nhỏ | Đúng bundle mục 2 |
| Để AI vừa quyết định vừa thi công ("em thấy nên đổi màu gì thì đổi") | Quyết định ở docs, AI thi công; muốn đổi → sửa docs trước |
| Một prompt yêu cầu cả trang + SEO + form backend | Chia P2/P3 từng phần, nghiệm thu giữa chừng |
| Chấp nhận output vì "chạy được" | Chạy được ≠ đúng spec — checklist mục 9 |
| Sửa tay output AI rồi không ghi lại | Sửa xong cập nhật docs/spec nếu lệch — giữ vòng lặp docs-code khép kín |

---

## 11. Checklist

- [ ] Repo có file `CLAUDE.md`/`AGENTS.md` chứa Master Context Prompt trỏ về docs/
- [ ] Mỗi phiên AI bắt đầu bằng Master Context + đúng bundle
- [ ] Design Stitch được nghiệm thu bằng UI_RULE trước khi sang code
- [ ] Prototype AI Studio chỉ dùng để duyệt — không copy code sang repo chính
- [ ] Mọi output qua mục 9 trước khi merge
- [ ] Prompt mới hiệu quả → bổ sung vào file này (thư viện sống)
