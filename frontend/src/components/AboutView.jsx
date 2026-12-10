"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Footer } from "@/components/Footer";
import { NavySeparator } from "@/components/NavySeparator";
import { Reveal } from "@/components/Reveal";
import { TIMELINE } from "@/lib/data";

const SENIOR_TEAM = [
  {
    name: "Amit Pall",
    role: "CEO & Founder",
    initials: "AP",
    image: "/amit-pall.webp",
    color: "#0A2540",
  },
  { name: "Sumeet Gupta", role: "Business Head – India Operations", initials: "SG", image: "/sumeet-gupta.webp", color: "#1E4E8C" },
  { name: "CA Parvesh Goyal", role: "Group Finance Manager", initials: "PG", image: "/parvesh-goyal.webp", color: "#1E4E8C" },
  { name: "Siddharth Aggarwal", role: "Group Operations Manager", initials: "SA", image: "/siddharth-aggarwal.webp", color: "#1E4E8C" },
  { name: "Kunal Roy", role: "Head of Marketing", initials: "KR", image: "/kunal-roy.webp", color: "#1E4E8C" },
];

const EXECUTIVE_TEAM = [
  { name: "Victoria Soldatova", role: "Operations Administrator", initials: "VS", image: "/victoria-soldatova.webp", color: "#5B6B7F" },
  { name: "Himanshu Kushwaha", role: "IT Support", initials: "HK", image: "/himanshu-kushwaha.webp", color: "#5B6B7F" },
  { name: "Anshika Garg", role: "Human Resource", initials: "AG", image: "/anshika-garg.webp", color: "#5B6B7F" },
  { name: "Hema Rawat", role: "Junior Accountant", initials: "HR", image: "/hema-rawat.webp", color: "#5B6B7F" },
];

const values = [
  { n: "01", t: "Integrity above all", d: "Every recommendation, contract and project is answerable to the client's long-term interest, never the short-term win." },
  { n: "02", t: "Expertise that connects", d: "Legal, investment and development under one roof means the right specialist is never more than one conversation away." },
  { n: "03", t: "Purpose beyond profit", d: "We measure success not only in value created but in the koalas protected, the elders supported and the communities strengthened." },
];

const Avatar = ({ person, size = "square" }) => {
  if (person.image) {
    return (
      <div className={`${size === "square" ? "aspect-square" : "aspect-[4/5]"} w-full overflow-hidden rounded-2xl border border-[#D9E1EC]`}>
        <img src={person.image} alt={person.name} className="w-full h-full object-cover" />
      </div>
    );
  }
  return (
    <div className={`${size === "square" ? "aspect-square" : "aspect-[4/5]"} w-full rounded-2xl border border-[#D9E1EC] flex items-center justify-center`} style={{ background: `${person.color}12` }}>
      <div className="w-24 h-24 rounded-full flex items-center justify-center font-display font-semibold text-3xl text-white" style={{ background: person.color }}>
        {person.initials}
      </div>
    </div>
  );
};

export function AboutView({ teamMembers, aboutValues, timeline = TIMELINE, contact, aboutPage }) {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const sortedTeam = Array.isArray(teamMembers) && teamMembers.length
    ? [...teamMembers].sort((x, y) => (x.order ?? 0) - (y.order ?? 0))
    : null;
  const seniorTeam = sortedTeam ? sortedTeam.slice(0, 5) : SENIOR_TEAM;
  const executiveTeam = sortedTeam ? sortedTeam.slice(5) : EXECUTIVE_TEAM;
  const valueList = Array.isArray(aboutValues) && aboutValues.length
    ? aboutValues.map((v, i) => ({ n: v.n || String(i + 1).padStart(2, "0"), t: v.title, d: v.description }))
    : values;

  return (
    <main data-testid="about-page">
      {/* Banner + values */}
      <section className="bg-white pt-32 md:pt-40 pb-16 md:pb-24">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-12 grid lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden border border-[#D9E1EC] aspect-[4/3] shadow-[0_30px_80px_rgba(10,37,64,0.12)]">
              <img src={aboutPage?.bannerImage || "/about-banner.webp"} alt={aboutPage?.bannerImageAlt || "Kailash Group team"} className="w-full h-full object-cover" />
            </div>
          </Reveal>
          <Reveal delay={0.15} className="lg:col-span-6">
            <div className="text-[11px] tracking-[0.28em] uppercase text-champagne font-semibold mb-3">
              {aboutPage?.eyebrow || "Our team"}
            </div>
            <h1 className="font-display font-semibold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[#0A2540] leading-[1.2]">
              {aboutPage?.headingMain || "One Group. Three specialisms."} <span className="italic font-accent text-champagne">{aboutPage?.headingAccent || "One shared standard."}</span>
            </h1>
            <div className="mt-7 space-y-5">
              {valueList.map((v) => (
                <div key={v.n} className="flex gap-5">
                  <span className="font-accent italic text-2xl text-champagne shrink-0 leading-none pt-0.5">{v.n}</span>
                  <div>
                    <h3 className="font-display font-semibold text-lg text-[#0A2540]">{v.t}</h3>
                    <p className="mt-1 text-sm text-[#475569] font-light leading-relaxed">{v.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Senior Leadership Team — larger, more prominent */}
      <section className="bg-[#F5F8FC] py-16 md:py-24">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-12">
          <Reveal className="max-w-2xl mb-14">
            <h2 className="font-display font-semibold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[#0A2540] leading-[1.1] whitespace-nowrap">
              {(() => { const h = aboutPage?.seniorTitle || "Senior Leadership team."; const i = h.lastIndexOf(" "); return i > -1 ? <>{h.slice(0, i + 1)}<span className="italic font-accent text-champagne">{h.slice(i + 1)}</span></> : h; })()}
            </h2>
            <p className="mt-2 text-lg text-[#475569] font-light">
              {aboutPage?.seniorSubtitle || "The advisors and operators steering Kailash Group's strategy and standards."}
            </p>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {seniorTeam.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 220, damping: 22 }}
                  data-testid={`senior-team-${p.initials.toLowerCase()}`}
                  className="bg-white rounded-3xl overflow-hidden border border-[#D9E1EC] h-full flex flex-col"
                >
                  <div className="p-4">
                    <Avatar person={p} />
                  </div>
                  <div className="px-6 pb-6 pt-1 flex-1 flex flex-col">
                    <div className="font-display font-semibold text-xl text-[#0A2540]">{p.name}</div>
                    <div className="mt-1 text-sm text-champagne font-medium tracking-wide uppercase">{p.role}</div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Executive Leadership Team — compact, distinct from Senior */}
      <section className="bg-white py-14 md:py-20">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-12">
          <Reveal className="max-w-2xl mb-10">
            <h3 className="font-display font-semibold text-2xl sm:text-3xl tracking-tight text-[#0A2540] leading-[1.15]">
              {(() => { const h = aboutPage?.executiveTitle || "Executive Leadership team."; const i = h.lastIndexOf(" "); return i > -1 ? <>{h.slice(0, i + 1)}<span className="italic font-accent text-champagne">{h.slice(i + 1)}</span></> : h; })()}
            </h3>
            <p className="mt-3 text-sm text-[#5B6B7F] font-light">
              {aboutPage?.executiveSubtitle || "The people keeping day-to-day operations running smoothly."}
            </p>
          </Reveal>
          <div className="grid grid-cols-4 gap-3 sm:gap-6">
            {executiveTeam.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.06}>
                <div data-testid={`executive-team-${p.initials.toLowerCase()}`} className="bg-[#F5F8FC] rounded-2xl p-3 sm:p-8 text-center flex flex-col items-center justify-center min-h-[180px] sm:min-h-[360px]">
                  <div className="w-14 h-14 sm:w-44 sm:h-44 mx-auto rounded-full overflow-hidden border border-[#D9E1EC] flex items-center justify-center" style={{ background: `${p.color}14` }}>
                    {p.image ? (
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                    ) : (
                      <span className="font-display font-semibold text-2xl text-white w-full h-full flex items-center justify-center" style={{ background: p.color }}>
                        {p.initials}
                      </span>
                    )}
                  </div>
                  <div className="mt-3 sm:mt-6 font-display font-semibold text-sm sm:text-xl text-[#0A2540]">{p.name}</div>
                  <div className="mt-1 sm:mt-2 text-[10px] sm:text-sm text-champagne font-medium uppercase tracking-wide">{p.role}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Journey timeline */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-12">
          <Reveal className="mb-14">
            <h2 className="font-display font-semibold text-4xl sm:text-5xl tracking-tight text-[#0A2540] leading-[1.1]">
              {(() => { const h = aboutPage?.journeyTitle || "The journey."; const i = h.lastIndexOf(" "); return i > -1 ? <>{h.slice(0, i + 1)}<span className="italic font-accent text-champagne">{h.slice(i + 1)}</span></> : h; })()}
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-4 gap-8">
            {timeline.map((t, i) => (
              <div key={`${t.year}-${i}`} className="relative">
                {i < TIMELINE.length - 1 && (
                  <div className="hidden md:block absolute top-[7px] left-1/2 w-full h-px bg-[#D9E1EC] z-0" />
                )}
                <Reveal delay={i * 0.08}>
                  <div className="w-3.5 h-3.5 rounded-full bg-champagne border-2 border-white ring-2 ring-champagne/25 relative z-10 mb-6" />
                  <div className="font-display font-semibold text-3xl text-[#0A2540]">{t.year}</div>
                  <div className="mt-2 font-medium text-sm text-[#0A2540]">{t.title}</div>
                  <p className="mt-2 text-sm text-[#5B6B7F] font-light">{t.desc}</p>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA - navy band, gold button (matches Awards CTA) */}
      <section className="bg-[#0A2540] py-16 md:py-20 text-white" data-testid="about-cta">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl leading-[1.15]">
              {aboutPage?.ctaTitle || "Ready to work with a team that means it?"}
            </h2>
            <p className="mt-3 text-white/60 font-light">
              {aboutPage?.ctaSubtitle || "Start a conversation with our advisors today."}
            </p>
          </div>
          <Link href={aboutPage?.ctaButtonLink || "/#contact"} data-testid="about-get-in-touch" className="inline-flex px-8 py-4 text-sm items-center gap-2 bg-champagne text-[#0A2540] rounded-[10px] font-medium hover:bg-white transition-colors">
            {aboutPage?.ctaButtonText || "Get in Touch"} <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      <NavySeparator testId="about-cta-footer-separator" />
      <Footer contact={contact} />
    </main>
  );
}
