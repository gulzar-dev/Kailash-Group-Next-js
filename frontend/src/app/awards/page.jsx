"use client";

import { AwardsView } from "@/components/AwardsView";
import { getAwardPages } from "@/lib/data";

export default async function AwardsPage() {
  const awardPages = await getAwardPages();
  return <AwardsView awardPages={awardPages} />;
}