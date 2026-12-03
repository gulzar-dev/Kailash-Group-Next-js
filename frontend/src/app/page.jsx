import { HomeClient } from "@/components/HomeClient";
import { buildMetadata } from "@/lib/seo";
import { getHero } from "@/lib/data";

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

  return (
    <HomeClient
      hero={hero}
    />
  );
}