import { HomeClient } from "@/components/HomeClient";
import { buildMetadata } from "@/lib/seo";
import { getCompanies, getServices, getTimeline, getAwards, getFaqs, getCommunity } from "@/lib/data";

export const revalidate = 0;

export async function generateMetadata() {
  return buildMetadata({
    path: "/",
    title: "Kailash Group | Legal, Property Investment & Development",
    description:
      "Legal advisor, research-led property investment and low-rise development from one Australian group. Serving clients nationwide from Parramatta, NSW.",
  });
}

export default async function HomePage() {
  const companies = (await getCompanies()).map((c) => ({
    slug: c.slug,
    name: c.name,
    short: c.short,
    tagline: c.tagline,
    intro: c.intro,
    practice: c.practice || [],
    body: c.body,
    accent: c.accent,
    image: c.image,
    website: c.website,
  }));

  const services = (await getServices()).map((s) => ({
    slug: s.slug,
    title: s.title,
    desc: s.desc,
    image: s.image,
  }));

  const timeline = (await getTimeline()).map((t) => ({
    year: t.year,
    title: t.title,
    desc: t.desc,
  }));

  const awards = (await getAwards()).map((a) => ({
    year: a.year,
    title: a.title,
    org: a.org,
    sentence: a.sentence,
  }));

  const faqs = (await getFaqs()).map((f) => ({
    q: f.q,
    a: f.a,
  }));

  const community = (await getCommunity()).map((c) => ({
    title: c.title,
    desc: c.desc,
    tag: c.tag,
    image: c.image,
  }));

  const contact = await getContact();

  return (
    <HomeClient
      companies={companies}
      services={services}
      timeline={timeline}
      awards={awards}
      faqs={faqs}
      community={community}
      contact={contact}
    />
  );
}
