import { siteConfig } from "@/content/site-config";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 py-24">
      <div className="max-w-2xl text-center">
        {/* Eyebrow */}
        <p className="text-eyebrow uppercase tracking-[0.08em] text-leaf-700 font-semibold mb-4">
          Từ năm {siteConfig.foundedYear}
        </p>

        {/* H1 */}
        <h1 className="text-display lg:text-display-lg text-heading mb-6">
          {siteConfig.fullName}
        </h1>

        {/* Tagline */}
        <p className="text-body-lg text-brown-700 mb-10">
          {siteConfig.tagline} — {siteConfig.address.city},{" "}
          {siteConfig.address.province}
        </p>

        {/* CTA — verify primary token */}
        <a
          href={`tel:${siteConfig.phone}`}
          className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-3.5 text-primary-foreground font-semibold transition-colors hover:bg-brown-950"
        >
          Gọi đặt hàng: {siteConfig.phoneDisplay}
        </a>

        {/* Footer note — verify muted token */}
        <p className="mt-12 text-small text-muted-foreground">
          {siteConfig.address.street}, {siteConfig.address.city},{" "}
          {siteConfig.address.province}
        </p>
      </div>
    </div>
  );
}
