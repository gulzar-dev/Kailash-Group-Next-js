import { AwardsView } from "@/components/AwardsView";
import { getAwardPages } from "@/lib/data";

export const metadata = {
  title: "Awards & Recognition, Kailash Group",
  description:
    "Awards and recognition earned by Kailash Group companies, Kailash Lawyers & Consultants, Koala Invest and Kuber Projects.",
};

export default async function AwardsPage() {
  let awardPages = [];
  try {
    awardPages = await getAwardPages();
  } catch (e) {
    console.error("Error fetching awardPages:", e);
  }
  return <AwardsView awardPages={awardPages} />;
}