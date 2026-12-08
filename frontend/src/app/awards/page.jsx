import { AwardsView } from "@/components/AwardsView";
import { buildMetadata } from "@/lib/seo";
import { getAwardPages, getContact, getSeoForPage, getAwardsSection } from "@/lib/data";

export const revalidate = 0;

export async function generateMetadata() {
  const seo = await getSeoForPage("awards");
  return buildMetadata({
    path: "/awards",
    title: seo?.title || "Awards & Recognition, Kailash Group",
    description: seo?.description || "Awards and recognition earned by Kailash Group companies, Kailash Lawyers & Consultants, Koala Invest and Kuber Projects.",
    image: seo?.ogImageUrl || undefined,
  });
}

export default async function AwardsPage() {
  let awardPages = [];
  try {
    awardPages = await getAwardPages();
  } catch (e) {
    console.error("Error fetching awardPages:", e);
  }
  const contact = await getContact();
  const awardsSection = await getAwardsSection();
  return <AwardsView awardPages={awardPages} contact={contact} awardsSection={awardsSection} />;
}