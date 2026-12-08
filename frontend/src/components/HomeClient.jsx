"use client";

import { useCallback, useEffect } from "react";
import { Hero } from "@/sections/Hero";
import { ValueMarquee } from "@/sections/ValueMarquee";
import { Ecosystem } from "@/sections/Ecosystem";
import { Services } from "@/sections/Services";
import { About } from "@/sections/About";
import { Awards } from "@/sections/Awards";
import { FounderQuote } from "@/sections/FounderQuote";
import { Community } from "@/sections/Community";
import { FAQ } from "@/sections/FAQ";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/components/Footer";
import { COMPANIES, CONTACT, SERVICES, TIMELINE, AWARDS, FAQS, COMMUNITY, HERO, FOUNDERQUOTE_FALLBACK, VALUEMARQUEE_FALLBACK, AWARDPAGE_FALLBACK } from "@/lib/data";

export function HomeClient({
  companies = COMPANIES,
  services = SERVICES,
  timeline = TIMELINE,
  awards = AWARDS,
  faqs = FAQS,
  community = COMMUNITY,
  contact = CONTACT,
  hero = HERO,
  founderQuote = FOUNDERQUOTE_FALLBACK,
  valueMarquee = VALUEMARQUEE_FALLBACK,
  awardPage = AWARDPAGE_FALLBACK,
  awardsSection,
  ecosystemSection,
  servicesSection,
  aboutSection,
  communitySection,
  faqSection,
  contactSection,
}) {
  const scrollTo = useCallback((id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash) {
      const hash = window.location.hash;
      setTimeout(() => scrollTo(hash), 400);
    }
  }, [scrollTo]);

  return (
    <main data-testid="home-page">
      <Hero onExplore={() => scrollTo(hero?.cta1Link?.startsWith("#") ? hero.cta1Link : "#companies")} onContact={() => scrollTo(hero?.cta2Link?.startsWith("#") ? hero.cta2Link : "#contact")} hero={hero} />
      <ValueMarquee valueMarquee={valueMarquee} />
      <Ecosystem companies={companies} section={ecosystemSection} />
      <Services services={services} section={servicesSection} />
      <About timeline={timeline} section={aboutSection} />
      <Awards awards={awards} section={awardsSection} />
      <FounderQuote founderQuote={founderQuote} />
      <Community community={community} section={communitySection} />
      <FAQ faqs={faqs} section={faqSection} />
      <Contact contact={contact} companies={companies} section={contactSection} />
      <Footer companies={companies} contact={contact} />
    </main>
  );
}
