"use client";

import { FaqItem } from "@/types/content";
import { faqContent } from "@/content/faq";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FAQProps {
  items: FaqItem[];
}

export function FAQ({ items }: FAQProps) {
  // Homepage displays the items marked with showOnHome as per instructions
  const homeItems = items.filter((item) => item.showOnHome);

  return (
    <section className="bg-background-alt py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 lg:px-8">
        {/* Section Heading */}
        <div className="mb-10 text-center">
          <p className="text-eyebrow uppercase tracking-[0.08em] text-leaf-700 font-semibold mb-3">
            {faqContent.eyebrow}
          </p>
          <h2 className="text-h2 lg:text-h2-lg mb-4 text-heading font-semibold">
            {faqContent.title}
          </h2>
          <p className="text-body text-brown-700 max-w-2xl mx-auto">
            {faqContent.lead}
          </p>
        </div>

        {/* Accordion List */}
        <Accordion multiple className="w-full space-y-3">
          {homeItems.map((item, index) => (
            <AccordionItem
              key={index}
              value={`faq-${index}`}
              className="border border-border rounded-xl bg-white px-5 py-2.5 transition-all hover:border-brown-300"
            >
              <AccordionTrigger className="text-body-lg font-semibold text-brown-900 hover:text-leaf-700 py-3">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-body text-brown-700 pt-1 pb-3 leading-relaxed">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
