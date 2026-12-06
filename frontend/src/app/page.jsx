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
} from "@/lib/data";

export const revalidate = 0;

export async function generateMetadata() {
  return buildMetadata({
    path: "/",
    title: "Kailash Group | Legal, Property Investment & Development",
    description: "Legal advisor, research-led property investment and low-rise development from one Australian group. Serving clients nationwide from Parramatta, NSW.",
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
    />
  );
}
