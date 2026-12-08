import { HomeClient } from "@/components/HomeClient";
import { buildMetadata } from "@/lib/seo";
import { getHero } from "@/lib/data";
import {
  getCompanies,
  getContact,
  getServices,
  getTimeline,
  getAwards,
  getFaqs,
  getCommunity,
  getFounderQuote,
  getValueMarquee,
  getEcosystemSection,
  getServicesSection,
  getAboutSection,
  getCommunitySection,
  getFaqSection,
  getAwardsSection,
  getContactSection,
  getSeoForPage,
} from "@/lib/data";

export const revalidate = 0;

export async function generateMetadata() {
  const seo = await getSeoForPage("home");
  return buildMetadata({
    path: "/",
    title: seo?.title || "Kailash Group | Legal, Property Investment & Development",
    description: seo?.description || "Legal advisor, research-led property investment and low-rise development from one Australian group. Serving clients nationwide from Parramatta, NSW.",
    image: seo?.ogImageUrl || undefined,
  });
}

export default async function HomePage() {
  const hero = await getHero();
  const companies = await getCompanies();
  const contact = await getContact();
  const services = await getServices();
  const timeline = await getTimeline();
  const awards = await getAwards();
  const faqs = await getFaqs();
  const community = await getCommunity();
  const founderQuote = await getFounderQuote();
  const valueMarquee = await getValueMarquee();
  const ecosystemSection = await getEcosystemSection();
  const servicesSection = await getServicesSection();
  const aboutSection = await getAboutSection();
  const communitySection = await getCommunitySection();
  const faqSection = await getFaqSection();
  const awardsSection = await getAwardsSection();
  const contactSection = await getContactSection();

  return (
    <HomeClient
      hero={hero}
      companies={companies}
      services={services}
      timeline={timeline}
      awards={awards}
      faqs={faqs}
      community={community}
      contact={contact}
      founderQuote={founderQuote}
      valueMarquee={valueMarquee}
      ecosystemSection={ecosystemSection}
      servicesSection={servicesSection}
      aboutSection={aboutSection}
      communitySection={communitySection}
      faqSection={faqSection}
      contactSection={contactSection}
      awardsSection={awardsSection}
    />
  );
}
