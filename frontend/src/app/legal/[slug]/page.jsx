import { LegalView } from "@/components/LegalView";
import { buildMetadata } from "@/lib/seo";
import { getContact, getSeoForPage } from "@/lib/data";

export const revalidate = 0;

const TITLES = {
  privacy: "Privacy Policy",
  disclaimer: "Disclaimer",
};

const SEO = {
  privacy: {
    title: "Privacy Policy | Kailash Group",
    description:
      "How Kailash Group collects, uses, stores and protects personal information under the Privacy Act 1988 and the Australian Privacy Principles.",
  },
  disclaimer: {
    title: "Disclaimer | Kailash Group",
    description:
      "Terms governing the use of this website and the information published by Kailash Group and its associated businesses.",
  },
};

export function generateStaticParams() {
  return Object.keys(TITLES).map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const doc = await getSeoForPage(`legal/${slug}`);
  const fallback = SEO[slug] || { title: `${TITLES[slug] ?? "Legal"}, Kailash Group`, description: "" };
  return buildMetadata({
    path: `/legal/${slug}`,
    title: doc?.title || fallback.title,
    description: doc?.description || fallback.description,
    image: doc?.ogImageUrl || undefined,
  });
}

export default async function LegalPage({ params }) {
  const { slug } = await params;
  const contact = await getContact();
  return <LegalView slug={slug} contact={contact} />;
}
