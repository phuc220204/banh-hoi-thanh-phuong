import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProcessStep } from "@/types/content";
import { processContent } from "@/content/process-steps";

interface ProductionProcessProps {
  steps: ProcessStep[];
}

export function ProductionProcess({ steps }: ProductionProcessProps) {
  // Homepage preview displays the first 4 steps as per instructions and content model
  const previewSteps = steps.slice(0, 4);

  return (
    <section className="bg-background-alt py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Section Heading */}
        <div className="mb-12 lg:mb-16">
          <p className="text-eyebrow uppercase tracking-[0.08em] text-leaf-700 font-semibold mb-3">
            {processContent.eyebrow}
          </p>
          <h2 className="text-h2 lg:text-h2-lg mb-4 text-heading font-semibold">
            {processContent.title}
          </h2>
          <p className="text-body-lg text-brown-700 max-w-2xl">
            {processContent.lead}
          </p>
        </div>

        {/* Steps Grid: 1 → 2 → 4 columns */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {previewSteps.map((step) => {
            const formattedNumber = String(step.order).padStart(2, "0");
            return (
              <div key={step.order} className="flex flex-col items-start gap-4">
                {/* Step Number */}
                <span
                  className="font-sans text-display text-brown-300 font-bold"
                  data-tabular-nums
                >
                  {formattedNumber}
                </span>

                {/* Image Placeholder */}
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-cream-200 border border-border">
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-brown-500 p-4 text-center">
                    <span className="text-small font-medium mb-1">
                      Shot: {step.image.shotCode}
                    </span>
                    <span className="text-eyebrow text-brown-300">
                      {step.image.imageAlt}
                    </span>
                    <span className="text-eyebrow text-brown-300 mt-1">
                      {step.image.imageFileName}
                    </span>
                  </div>
                </div>

                {/* Step Content */}
                <div>
                  <h3 className="text-h3 font-semibold text-heading mb-2">
                    {step.title}
                  </h3>
                  <p className="text-body text-brown-700 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA at the bottom */}
        <div className="mt-12 lg:mt-16 flex justify-center lg:justify-start">
          <Link
            href="/quy-trinh-san-xuat"
            className="group inline-flex items-center gap-1.5 text-body font-semibold text-brown-900 transition-all hover:gap-2.5"
          >
            {processContent.cta}
            <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
