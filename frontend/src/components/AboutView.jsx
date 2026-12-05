"use client";

import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";

export function AboutView({ teamMembers = [], aboutValues = [], timeline = [] }) {
  return (
    <main data-testid="about-page">
      <section className="relative min-h-[85vh] flex items-end overflow-hidden bg-[#0A2540]">
        <div className="absolute inset-0 -z-0">
          <img
            src="/about-banner.webp"
            alt="Kailash Group team"
            className="w-full h-full object-cover opacity-95"
            style={{ objectPosition: "center 0%" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540] via-[#0A2540]/55 to-[#0A2540]/10" />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 sm:px-12 pb-20 pt-40 w-full text-white">
          <div className="max-w-[1400px] mx-auto px-6 sm:px-12">
            <Reveal>
              <h2 className="font-display font-semibold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[#0A2540] leading-[1.1]">
                The <span className="italic font-accent text-champagne">journey.</span>
              </h2>
            </Reveal>
            <div className="grid md:grid-cols-4 gap-8">
              {timeline.map((t) => (
                <div key={t.year}>
                  <Reveal delay={0}>
                    <div className="w-3.5 h-3.5 rounded-full bg-champagne border-2 border-white ring-2 ring-champagne relative mb-6" />
                    <div className="font-display font-semibold text-3xl text-[#0A2540]">{t.year}</div>
                    <div className="mt-2 font-medium text-sm text-[#0A2540]">{t.title}</div>
                    <p className="mt-2 text-sm text-[#5B6B7F] font-light">{t.desc}</p>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
