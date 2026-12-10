import { AboutView } from "@/components/AboutView";
import { buildMetadata } from "@/lib/seo";
import { getTeamMembers, getAboutValues, getTimeline, getContact, getSeoForPage, getAboutPage } from "@/lib/data";

export const revalidate = 0;

export async function generateMetadata() {
  const seo = await getSeoForPage("about");
  return buildMetadata({
    path: "/about",
    title: seo?.title || "About Kailash Group – Our Team, Values & Journey",
    description: seo?.description || "Meet the team behind Kailash Group. Legal, investment and development under one roof since 2011. Our values, journey and leadership.",
    image: seo?.ogImageUrl || undefined,
  });
}

export default async function AboutPage() {
  const teamMembers = await getTeamMembers();
  const aboutValues = await getAboutValues();
  const timeline = await getTimeline();
  const contact = await getContact();
  const aboutPage = await getAboutPage();

  return <AboutView teamMembers={teamMembers} aboutValues={aboutValues} timeline={timeline} contact={contact} aboutPage={aboutPage} />;
}
