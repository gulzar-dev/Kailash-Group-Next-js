import { AboutView } from "@/components/AboutView";
import { getTeamMembers, getAboutValues, getTimeline, getContact } from "@/lib/data";

export const metadata = {
  title: "About Kailash Group – Our Team, Values & Journey",
  description:
    "Meet the team behind Kailash Group. Legal, investment and development under one roof since 2011. Our values, journey and leadership.",
};

export default async function AboutPage() {
  const teamMembers = await getTeamMembers();
  const aboutValues = await getAboutValues();
  const timeline = await getTimeline();
  const contact = await getContact();

  return <AboutView teamMembers={teamMembers} aboutValues={aboutValues} timeline={timeline} contact={contact} />;
}
