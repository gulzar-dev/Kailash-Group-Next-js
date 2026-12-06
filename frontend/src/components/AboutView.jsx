"use client";

import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";

export function AboutView({ teamMembers = [], aboutValues = [], timeline = [], contact }) {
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
      {aboutValues.length > 0 && (
        <section className="bg-white py-20 md:py-24">
          <div className="max-w-[1400px] mx-auto px-6 sm:px-12">
            <Reveal>
              <h2 className="font-display font-semibold text-3xl sm:text-4xl text-[#0A2540] leading-[1.1]">
                Our <span className="italic font-accent text-champagne">values.</span>
              </h2>
            </Reveal>
            <div className="mt-10 grid md:grid-cols-3 gap-6">
              {aboutValues.map((v, i) => (
                <Reveal key={v.title} delay={i * 0.08}>
                  <div className="rounded-2xl border border-[#0A2540]/10 bg-[#FAF8F3] p-7 h-full">
                    <div className="font-display font-semibold text-xl text-[#0A2540]">{v.title}</div>
                    <p className="mt-3 text-sm text-[#5B6B7F] font-light leading-relaxed">{v.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
      {teamMembers.length > 0 && (
        <section className="bg-[#F5F8FC] py-20 md:py-24">
          <div className="max-w-[1400px] mx-auto px-6 sm:px-12">
            <Reveal>
              <h2 className="font-display font-semibold text-3xl sm:text-4xl text-[#0A2540] leading-[1.1]">
                Our <span className="italic font-accent text-champagne">team.</span>
              </h2>
            </Reveal>
            <div className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-6">
              {teamMembers.map((m, i) => (
                <Reveal key={m.name} delay={i * 0.05}>
                  <div className="rounded-2xl bg-white border border-[#0A2540]/10 p-6 h-full text-center">
                    {typeof m.image === "string" && m.image ? (
                      <img src={m.image} alt={m.name} className="w-24 h-24 mx-auto rounded-full object-cover" loading="lazy" />
                    ) : (
                      <div className="w-24 h-24 mx-auto rounded-full flex items-center justify-center font-display font-semibold text-white text-xl" style={{ background: m.color || "#0A2540" }}>{m.initials}</div>
                    )}
                    <div className="mt-4 font-display font-semibold text-[#0A2540]">{m.name}</div>
                    <div className="mt-1 text-sm text-[#5B6B7F] font-light">{m.role}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
      <Footer contact={contact} />
    </main>
  );
}
