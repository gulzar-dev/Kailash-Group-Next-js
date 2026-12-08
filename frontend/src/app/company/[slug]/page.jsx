import { CompanyView } from "@/components/CompanyView";
import { buildMetadata } from "@/lib/seo";
import { getCompanyBySlug, getContact } from "@/lib/data";

export const revalidate = 0;

const SEO = {
  "kailash-lawyers": {
    title: "Property & Commercial Lawyers Australia | Kailash Lawyers & Consultants",
    description:
      "Australian law firm led by Amit Pall. Property, conveyancing and commercial law, with pro bono support.",
  },
  "koala-invest": {
    title: "Property Investment Advisory Australia | Koala Invest",
    description:
      "Licensed, research-led residential property advisory. Suburb research, portfolio strategy and buyer representation across Australia.",
  },
  "kuber-projects": {
    title: "Low-Rise Property Developer Australia | Kuber Projects",
    description:
      "End-to-end delivery of low-rise residential developments, from site acquisition and feasibility through to handover and investor returns.",
  },
};

export async function generateStaticParams() {
  return [
    { slug: "kailash-lawyers" },
    { slug: "koala-invest" },
    { slug: "kuber-projects" },
  ];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const company = await getCompanyBySlug(slug);
  const seo = company?.seo?.title ? { title: company.seo.title, description: company.seo.description || company?.intro } : (SEO[slug] || { title: company ? company.name : "Kailash Group", description: company?.intro });
  return buildMetadata({ path: `/company/${slug}`, ...seo });
}

export default async function CompanyPage({ params }) {
  const { slug } = await params;
  const company = await getCompanyBySlug(slug);
  const contact = await getContact();

  if (!company) {
    return <CompanyView slug={slug} contact={contact} />;
  }

  return (
    <>
      {slug === "kailash-lawyers" && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "LegalService", name: company.name, url: company.website || `https://kailashgroup.com.au/company/${slug}`, image: company.image, address: { "@type": "PostalAddress", streetAddress: "Suite 1, Level 2, 60 Phillip Street", addressLocality: "Parramatta", addressRegion: "NSW", postalCode: "2150", addressCountry: "AU" }, telephone: "+61 2 9633 4233" }) }}
        />
      )}
      <CompanyView slug={slug} company={company} contact={contact} />
    </>
  );
}
