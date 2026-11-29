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
import { COMPANIES, CONTACT, SERVICES, TIMELINE, AWARDS, FAQS, COMMUNITY, HERO } from "@/lib/data";

export function HomeClient({
  companies = COMPANIES,
  services = SERVICES,
  timeline = TIMELINE,
  awards = AWARDS,
  faqs = FAQS,
  community = COMMUNITY,
  contact = CONTACT,
  hero = HERO,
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
      <Hero onExplore={() => scrollTo("#companies")} onContact={() => scrollTo("#contact")} hero={hero} />
      <ValueMarquee />
      <Ecosystem companies={companies} />
      <Services services={services} />
      <About timeline={timeline} />
      <Awards />
      <FounderQuote />
      <Community community={community} />
      <FAQ faqs={faqs} />
      <Contact contact={contact} companies={companies} />
      <Footer companies={companies} contact={contact} />
    </main>
  );
}
