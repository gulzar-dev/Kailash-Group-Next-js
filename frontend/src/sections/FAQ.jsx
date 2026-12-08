"use client";

import { Reveal } from "@/components/Reveal";
import { PortableText } from "@/components/PortableText";
import { FAQS } from "@/lib/data";
import { faqPageJsonLd } from "@/lib/jsonld";

export const FAQ = ({ faqs = FAQS, section }) => (
  <section id="faq" data-testid="faq-section" className="relative z-10 bg-[#F5F8FC] py-20 md:py-28">
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(faqs)) }}
    />
    <div className="max-w-[1400px] mx-auto px-6 sm:px-12">
      <Reveal className="max-w-2xl mb-12">
        <h2 className="font-display font-semibold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#0A2540] leading-[1.1]">
          {(() => { const h = section?.heading || "Frequently asked."; const i = h.lastIndexOf(" "); return i > -1 ? <>{h.slice(0, i + 1)}<span className="italic font-accent text-champagne">{h.slice(i + 1)}</span></> : h; })()}
        </h2>
      </Reveal>

      <div className="max-w-3xl space-y-4" data-testid="faq-list">
        {faqs.map((f, i) => (
          <Reveal key={f.q} delay={i * 0.06}>
            <details
              data-testid={`faq-item-${i}`}
              className="group rounded-2xl border border-[#D9E1EC] bg-white px-6 py-5 [&::-webkit-details-marker]:hidden"
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display font-medium text-lg text-[#0A2540]">
                {f.q}
                <span className="shrink-0 text-champagne text-2xl leading-none transition-transform duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>
              <div className="mt-3 text-[#475569] font-light leading-relaxed space-y-3"><PortableText value={f.a} /></div>
            </details>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
