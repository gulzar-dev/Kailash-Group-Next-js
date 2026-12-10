"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Footer } from "@/components/Footer";
import { NavySeparator } from "@/components/NavySeparator";
import { MaskLines, Reveal } from "@/components/Reveal";

const COMPANY_AWARDS = [
  {
    key: "kailash-lawyers",
    name: "Kailash Lawyers & Consultants",
    color: "#0A2540",
    items: [
      { year: "2021", title: "Parramatta Local Business Awards", note: "Winner", image: "/awards/kailash-lawyers-2021-local-business-winner.webp" },
      { year: "2022", title: "Parramatta Local Business Awards, Outstanding Professional Services", note: "Finalist", image: "/awards/kailash-lawyers-2022-parramatta-finalist-landscape.jpg" },
      { year: "2023", title: "Australian Small Business Champion Awards, Legal Services", note: "Finalist", image: "/awards/kailash-lawyers-2023-sbc-finalist.jpg" },
      { year: "2025", title: "Australian Professionals Small Business Champion Awards, Legal Services", note: "Finalist", image: "/awards/kailash-lawyers-2025-sbc-finalist.jpg" },
    ],
  },
  {
    key: "koala-invest",
    name: "Koala Invest",
    color: "#1E4E8C",
    items: [
      { year: "2021", title: "Parramatta City Local Business Awards", note: "Finalist", image: "/awards/koala-invest-2021-parramatta-finalist-landscape.jpg" },
      { year: "2022", title: "Parramatta Local Business Awards", note: "Finalist", image: "/awards/koala-invest-2022-parramatta-finalist-landscape.jpg" },
      { year: "2023", title: "Australian Small Business Champion Awards", note: "Finalist", image: "/awards/koala-invest-2023-sbc-finalist.webp" },
      { year: "2025", title: "Parramatta Local Business Awards", note: "Finalist", image: "/awards/koala-invest-2025-parramatta-finalist-landscape.jpg" },
      { year: "2026", title: "Parramatta Local Business Awards", note: "Finalist", image: "/awards/koala-invest-2026-parramatta-finalist-landscape.jpg" },
    ],
  },
  {
    key: "kuber-projects",
    name: "Kuber Projects",
    color: "#C6A15B",
    frame: "aspect-[4/5]",
    items: [
      { year: "2025", title: "PropertyGuru Asia Property Awards (Australia), Best Breakthrough Developer", note: "Winner", image: "/awards/kuber-projects-2025-best-breakthrough-developer.webp" },
      { year: "2025", title: "PropertyGuru Asia Property Awards (Australia), Best Housing Development (Western Australia), Kuber Villas, Mandurah", note: "Winner", image: "/awards/kuber-projects-2025-best-housing-development.webp" },
      { year: "2025", title: "PropertyGuru Asia Property Awards (Australia), Best Investment Housing Development, Kuber Villas, Golden Bay", note: "Winner", image: "/awards/kuber-projects-2025-best-investment-housing-development.webp" },
    ],
  },
  {
    key: "notable-recognitions",
    name: "Notable Recognitions",
    color: "#B8912F",
    items: [
      { year: "2022", title: "NSW Volunteer of the Year Award", note: "Recognition", image: "/awards/notable-2022-nsw-volunteer.jpg" },
      { year: "2025", title: "Certificate of Excellence", note: "Winner", image: "/awards/notable-2025-certificate-excellence.jpg" },
      { year: "2026", title: "Certificate of Excellence", note: "Winner", image: "/awards/notable-2026-certificate-excellence.jpg" },
    ],
  },
];

// To add a new award: append an entry to the company's `items` (year, title, note, image in /public/awards).
// Items are auto-sorted oldest -> newest, so order in the list doesn't matter; the grid wraps automatically.
COMPANY_AWARDS.forEach((co) => {
  co.items.sort((x, y) => Number(x.year) - Number(y.year));
});

const NOTE_VERB = {
  Winner: "won",
  Finalist: "was a finalist for",
  Recognition: "was recognised for",
};

const awardSentence = (companyName, item) =>
  `${companyName} ${NOTE_VERB[item.note] || "was recognised for"} ${item.title} in ${item.year}.`;

export function AwardsView({ awardPages, contact, awardsSection }) {
  const awardData = Array.isArray(awardPages) && awardPages.length ? awardPages : COMPANY_AWARDS;
  useEffect(() => { window.scrollTo(0, 0); }, []);

  // Lightbox: { companyKey, index } of the certificate being viewed
  const [open, setOpen] = useState(null);
  const openLightbox = (companyKey, index) => setOpen({ companyKey, index });
  const closeLightbox = useCallback(() => setOpen(null), []);
  const company = open ? awardData.find((c) => c.key === open.companyKey) : null;
  const active = company ? { company, index: open.index, item: company.items[open.index] } : null;
  const step = useCallback((dir) => {
    setOpen((cur) => {
      if (!cur) return cur;
      const c = awardData.find((x) => x.key === cur.companyKey);
      const n = c.items.length;
      return { ...cur, index: (cur.index + dir + n) % n };
    });
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open, closeLightbox, step]);

  return (
    <main data-testid="awards-page">
      {/* Hero with group photo */}
      <section className="relative min-h-[85vh] flex items-end overflow-hidden bg-[#0A2540]">
        <div className="absolute inset-0 -z-0">
          <img
            src={awardsSection?.pageHeroImage || "/awards-group.png"}
            alt={awardsSection?.pageHeroImageAlt || "Kailash Group team celebrating at the PropertyGuru Asia Property Awards Australia"}
            className="w-full h-full object-cover opacity-95"
            style={{ objectPosition: "center 0%" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540] via-[#0A2540]/55 to-[#0A2540]/10" />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 sm:px-12 pb-20 pt-40 w-full text-white">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-white/80 mb-10 link-underline">
            <ArrowLeft size={16} /> Kailash Group
          </Link>
          <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.08] max-w-4xl">
            <MaskLines lines={[awardsSection?.pageTitle || "Awards &"]} />
            <span className="reveal-mask block">
              <motion.span
                className="block italic font-accent text-champagne"
                initial={{ y: "110%" }} animate={{ y: "0%" }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
              >
                {awardsSection?.pageTitleAccent || "Recognition."}
              </motion.span>
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/70 font-light leading-relaxed">
            {awardsSection?.pageSubtitle || "Nearly two decades of trust, expertise and community, recognised by juries, peers and the industries we serve across Australia."}
          </p>
        </div>
      </section>

      {/* Companies + awards — chronological timeline of uniformly matted frames */}
      <section className="bg-white py-20 md:py-24">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-12 space-y-24">
          {awardData.map((co) => {
            const years = co.items.map((a) => a.year);
            const range = years[0] === years[years.length - 1] ? years[0] : `${years[0]} – ${years[years.length - 1]}`;
            return (
              <Reveal key={co.key}>
                <div data-testid={`awards-company-${co.key}`}>
                  {/* Section header */}
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-10 border-b border-[#0A2540]/10">
                    <div>
                      <span className="inline-block w-14 h-1 mb-5" style={{ background: co.color }} />
                      <h2 className="font-display font-semibold text-3xl sm:text-4xl text-[#0A2540] leading-tight">
                        {co.name}
                      </h2>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-[#5B6B7F] font-light">
                      <span>
                        <span className="font-display font-semibold text-[#0A2540] text-lg mr-1">
                          {String(co.items.length).padStart(2, "0")}
                        </span>
                        recognition{co.items.length !== 1 ? "s" : ""}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-champagne" />
                      <span className="tracking-wide">{range}</span>
                    </div>
                  </div>

                  {/* Award grid: fixed card size that simply wraps onto new rows as awards are added each year */}
                  <ol className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
                    {co.items.map((a, i) => {
                      return (
                        <li key={`${co.key}-${i}`} className="flex flex-col" data-testid={`award-item-${co.key}-${i}`}>
                          {/* Uniform mat: portrait & landscape certificates sit centred in identical frames */}
                          <motion.button
                            type="button"
                            onClick={() => openLightbox(co.key, i)}
                            whileHover={{ y: -4 }}
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className={`group relative w-full ${co.frame || "aspect-square"} rounded-2xl bg-gradient-to-br from-[#F5F1E8] via-[#FAF8F3] to-[#F1ECE1] border border-[#0A2540]/[0.06] hover:border-[#C6A15B]/60 transition-colors overflow-hidden cursor-zoom-in`}
                            aria-label={`View ${a.title} (${a.year}) certificate`}
                            data-testid={`award-frame-${co.key}-${i}`}
                          >
                            <span className="absolute inset-0 p-5 sm:p-6 flex items-center justify-center">
                              <img
                                src={a.image}
                                alt={`${co.name} — ${a.title} (${a.year})`}
                                loading="lazy"
                                className="max-w-full max-h-full w-auto h-auto object-contain rounded-[3px] shadow-[0_12px_30px_rgba(10,37,64,0.18)] transition-transform duration-500 group-hover:scale-[1.03]"
                              />
                            </span>
                            <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/90 text-[#0A2540] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow">
                              <Expand size={14} />
                            </span>
                          </motion.button>

                          {/* Caption */}
                          <div className="mt-4">
                            <div className="flex items-center gap-2.5">
                              <span className="font-display font-semibold text-xl text-[#0A2540] leading-none">{a.year}</span>
                              {a.note && (
                                <>
                                  <span aria-hidden className="w-1 h-1 rounded-full bg-champagne" />
                                  <span className="text-[10px] tracking-widest uppercase text-champagne font-semibold">
                                    {a.note}
                                  </span>
                                </>
                              )}
                            </div>
                            <div className="mt-2 text-sm text-[#334155] leading-snug">{a.title}</div>
                            <span className="sr-only">{awardSentence(co.name, a)}</span>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            key="award-lightbox"
            data-testid="award-lightbox"
            data-lenis-prevent
            className="fixed inset-0 z-[100] bg-[#0A2540]/[0.92] backdrop-blur-sm flex items-center justify-center p-4 sm:p-10"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
              aria-label="Close"
              data-testid="award-lightbox-close"
            >
              <X size={20} />
            </button>
            {active.company.items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); step(-1); }}
                  className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
                  aria-label="Previous award"
                  data-testid="award-lightbox-prev"
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); step(1); }}
                  className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
                  aria-label="Next award"
                  data-testid="award-lightbox-next"
                >
                  <ChevronRight size={22} />
                </button>
              </>
            )}
            <motion.figure
              key={`${active.company.key}-${active.index}`}
              initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center max-w-[90vw]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={active.item.image}
                alt={`${active.company.name} — ${active.item.title} (${active.item.year})`}
                className="max-h-[78vh] max-w-[84vw] w-auto h-auto object-contain rounded-md shadow-2xl bg-white"
              />
              <figcaption className="mt-5 text-center text-white">
                <div className="text-[10px] tracking-widest uppercase text-champagne font-semibold">
                  {active.item.year} · {active.item.note}
                </div>
                <div className="mt-1 text-sm text-white/80 max-w-xl">{active.item.title}</div>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA */}
      <section className="bg-[#0A2540] py-16 md:py-20 text-white">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl">{awardsSection?.pageCtaTitle || "Work with an award-winning team."}</h2>
            <p className="mt-3 text-white/60 font-light">{awardsSection?.pageCtaSubtitle || "Legal advisor, investment research, and property development, under one roof."}</p>
          </div>
          <Link href={awardsSection?.pageCtaButtonLink || "/#contact"} className="inline-flex px-8 py-4 text-sm items-center gap-2 bg-champagne text-[#0A2540] rounded-[10px] font-medium hover:bg-white transition-colors">
            {awardsSection?.pageCtaButtonText || "Reach out to us"}
          </Link>
        </div>
      </section>

      <NavySeparator testId="awards-cta-footer-separator" />
      <Footer contact={contact} />
    </main>
  );
}
