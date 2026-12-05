"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Footer } from "@/components/Footer";
import { NavySeparator } from "@/components/NavySeparator";
import { Reveal } from "@/components/Reveal";
import { TIMELINE } from "@/lib/data";
import { TEAM_MEMBERS_FALLBACK, ABOUT_VALUES_FALLBACK } from "@/lib/data";

export function AboutView({ teamMembers = [], aboutValues = [], timeline = [] }) {
  const [isLoaded, setLoaded] = useState(false);

  useEffect(() => {
    if (isLoaded) {
      setTimeout(() => {
        document.querySelector("body")?.scrollTo(0, 0);
      }, 100);
    }
  }, [isLoaded]);

  return (
    <main data-testid="about-page">
      {/* Banner */}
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
          <Reveal className="relative">
            <div className="max-w-[1400px] mx-auto px-6 sm:px-12">
              <Reveal className="mb-14">
                <h2 className="font-display font-semibold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[#0A2540] leading-[1.1]">
                  The <span className="italic font-accent text-champagne">journey.</span>
                </h2>
              </Reveal>
              <div className="grid md:grid-cols-4 gap-8">
                {timeline.map((t, i) => (
                  <div key={`${t.year}-${i}`} className="relative">
                    {i < timeline.length - 1 && (
                      <div className="hidden md:block absolute top-[7px] left-1/2 w-full h-px bg-[#D9E1EC] z-0" />
                    )}
                    <Reveal delay={i * 0.08}>
                      <div className="w-3.5 h-3.5 rounded-full bg-champagne border-2 border-white ring-2 ring-champagne/25 relative z-10 mb-6">
                        <div className="font-display font-semibold text-3xl text-[#0A2540]">{t.year}</div>
                        <div className="mt-2 font-medium text-sm text-[#0A2540]">{t.title}</div>
                        <p className="mt-2 text-sm text-[#5B6B7F] font-light">{t.desc}</p>
                      </div>
                    </Reveal>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA - navy band, gold button (matches Awards CTA) */}
      <section className="bg-[#0A2540] py-16 md:py-20 text-white" data-testid="about-cta">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl leading-[1.15]">
              Ready to work with a team that means it?
            </h2>
            <p className="mt-2 text-lg text-[#475569] font-light">
              Start a conversation with our advisors today.
            </p>
          </div>
          <Link href="/#contact" className="inline-flex px-8 py-4 text-sm items-center gap-2 bg-champagne text-[#0A2540] rounded-[10px] font-medium hover:bg-white transition-colors">
            Get in Touch <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      <NavySeparator testId="about-cta-footer-separator" />
      <Footer />
    </main>
  );
}